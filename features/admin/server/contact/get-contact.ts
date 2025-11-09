import "server-only";

import { prisma } from "@/lib/prisma";
import { enrollToCaching } from "@/services/caching/utils";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";

export const getContact = actionClient
  .use(authorize("ADMIN"))
  .action(async () => {
    try {
      const contactInfo = await fetchContactWithCaching();

      return {
        success: true,
        message: "Contact info retrieved successfully.",
        payload: contactInfo,
        pagination: false,
        logged: false,
      };
    } catch (error) {
      console.error("Error fetching contact info:", error);
      return {
        success: false,
        message: "Failed to retrieve contact info. Please try again later.",
        logged: true,
      };
    }
  });

async function fetchContactWithCaching() {
  "use cache";

  // Enroll to caching for Contact model
  enrollToCaching({ model: "Contact" });

  const contactInfo = await prisma.contact.findFirst({
    orderBy: { createdAt: "desc" },
  });

  return contactInfo;
}