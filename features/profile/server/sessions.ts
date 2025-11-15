import { actionClient } from "@/lib/safe-action";
import { authenticate } from "@/lib/safe-action/middlewares";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { UAParser } from "ua-parser-js";
import { headers } from "next/headers";

const action = actionClient.use(authenticate);

export const listUserSessions = action
  .inputSchema(z.object({}))
  .action(async () => {
    const headersList = await headers();

    // Get the current session to identify which one is active
    const currentSession = await auth.api.getSession({
      headers: headersList,
    });

    const sessions = await auth.api.listSessions({
      headers: headersList,
    });

    // Parse user agents for better display
    const parsedSessions = sessions.map((sessionData) => {
      const parser = new UAParser(sessionData.userAgent || "");
      const device = parser.getDevice();
      const browser = parser.getBrowser();
      const os = parser.getOS();
     console.log("Parsed device:", device);

      return {
        ...sessionData,
        deviceInfo: {
          device: `${device.vendor || ""} ${device.model || ""} ${device.type || ""}`.trim() || "Desktop", 
          //https://github.com/faisalman/ua-parser-js/issues/182
          browser: `${browser.name || ""} ${browser.version || ""}`.trim() || "Unknown Browser",
          os: `${os.name || ""} ${os.version || ""}`.trim() || "Unknown OS",
        },
        isCurrentSession: currentSession?.session?.id === sessionData.id,
      };
    });

    return {
      success: true,
      message: "Sessions retrieved successfully",
      payload: parsedSessions,
      pagination: false,
      logged: true,
    };
  });
