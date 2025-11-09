"use server";

import { prisma } from "@/lib/prisma";
import { actionClient } from "@/lib/safe-action";
import { authorize } from "@/lib/safe-action/middlewares";
import { purgeCache } from "@/services/caching/utils";
import { updateContactSchema } from "../../schemas/contact";

export const updateContactAction = actionClient
  .inputSchema(updateContactSchema)
  .use(authorize("ADMIN"))
  .action(async ({ parsedInput: { officialEmail, supportEmail, supportPhone, officeHours } }) => {
    try {
      // Check if contact info exists, if not create it
      const existingContact = await prisma.contact.findFirst();

      let contact;
      if (existingContact) {
        // Update existing contact info
        contact = await prisma.contact.update({
          where: { id: existingContact.id },
          data: {
            officialEmail,
            supportEmail,
            supportPhone,
            officeHours,
          },
        });
      } else {
        // Create new contact info if none exists
        contact = await prisma.contact.create({
          data: {
            officialEmail,
            supportEmail,
            supportPhone,
            officeHours,
          },
        });
      }

      // Revalidate cache
      purgeCache([
        {
          mode: "immediate",
          model: "Contact",
          id: contact.id,
        },
      ]);

      return {
        success: true,
        message: "Contact info updated successfully",
        payload: contact,
        pagination: false,
        logged: true,
      };
    } catch {
      return {
        success: false,
        message: "Failed to update contact info",
        logged: true,
      };
    }
  });