import { formatDateTime } from "@/lib/formaters";

/**
 * Mapping of technical field names to user-friendly labels
 */
const FIELD_LABELS: Record<string, string> = {
  // Common fields
  id: "ID",
  createdAt: "Creation Date",
  updatedAt: "Last Updated",

  // Announcement fields
  title: "Title",
  content: "Content",

  // Leadership fields
  name: "Name",
  role: "Role",
  phone: "Phone",
  email: "Email",
  imageUrl: "Profile Image",
  displayOrder: "Display Order",

  // Event fields
  description: "Description",
  date: "Event Date",
  attendeesCount: "No. of Attendees",
  isFeatured: "Featured Event",
  bannerImage: "Banner Image",

  // Article fields
  body: "Body",
  tags: "Tags",
  slug: "Slug",
  status: "Status",

  // User fields
  targetName: "Target User",
  targetEmail: "Target Email",
  before: "Previous Values",
  after: "New Values",
  method: "Method",

  // File fields
  filename: "File Name",
  size: "Size",
  type: "Type",
};

/**
 * Formats data objects in a user-friendly way for activity logs
 * Truncates long strings and limits array/object display
 */
export function formatDataForUser(
  data: Record<string, unknown>,
  indent: number = 2
): string {
  const MAX_STRING_LENGTH = 200;
  const MAX_MULTILINE_LINES = 5;
  const MAX_ARRAY_ITEMS = 10;
  const MAX_OBJECT_FIELDS = 15;

  const entries = Object.entries(data);
  if (entries.length === 0) return "∅ No data";

  const indentStr = " ".repeat(indent);
  const nestedIndent = indent + 2;

  const formatted = entries.map(([key, value]) => {
    let displayValue: string;

    if (value === null) {
      displayValue = "null";
    } else if (value === undefined) {
      displayValue = "undefined";
    } else if (typeof value === "string") {
      // Truncate long strings
      if (value.length > MAX_STRING_LENGTH) {
        displayValue = `"${value.slice(0, MAX_STRING_LENGTH)}..." (${
          value.length
        } chars)`;
      } else if (value.includes("\n")) {
        const lines = value.split("\n");
        if (lines.length > MAX_MULTILINE_LINES) {
          const shownLines = lines.slice(0, MAX_MULTILINE_LINES);
          displayValue = `"""\n${shownLines
            .map((line) => indentStr + "  " + line)
            .join("\n")}\n${indentStr}  ... (${
            lines.length - MAX_MULTILINE_LINES
          } more lines)\n${indentStr}"""`;
        } else {
          displayValue = `"""\n${lines
            .map((line) => indentStr + "  " + line)
            .join("\n")}\n${indentStr}"""`;
        }
      } else {
        displayValue = `"${value}"`;
      }
    } else if (typeof value === "boolean") {
      displayValue = value.toString();
    } else if (typeof value === "number") {
      displayValue = value.toString();
    } else if (value instanceof Date) {
      displayValue = formatDateTime(value);
    } else if (Array.isArray(value)) {
      if (value.length === 0) {
        displayValue = "[]";
      } else {
        const itemsToShow = value.slice(0, MAX_ARRAY_ITEMS);
        const remaining = value.length - MAX_ARRAY_ITEMS;

        const arrayItems = itemsToShow.map((item, idx) => {
          const itemIndent = " ".repeat(nestedIndent);
          if (
            item === null ||
            item === undefined ||
            typeof item === "string" ||
            typeof item === "boolean" ||
            typeof item === "number"
          ) {
            let itemValue: string;
            if (item === null) itemValue = "null";
            else if (item === undefined) itemValue = "undefined";
            else if (typeof item === "string") {
              if (item.length > MAX_STRING_LENGTH) {
                itemValue = `"${item.slice(0, MAX_STRING_LENGTH)}..."`;
              } else {
                itemValue = `"${item}"`;
              }
            } else {
              itemValue = String(item);
            }
            return `${itemIndent}[${idx}] ${itemValue}`;
          } else if (typeof item === "object") {
            const objStr = JSON.stringify(item, null, 2)
              .split("\n")
              .slice(0, 10) // Limit nested object lines
              .map((line, i) =>
                i === 0 ? `${itemIndent}[${idx}] ${line}` : itemIndent + line
              )
              .join("\n");
            return objStr;
          }
          return `${itemIndent}[${idx}] ${String(item)}`;
        });

        if (remaining > 0) {
          arrayItems.push(
            `${" ".repeat(nestedIndent)}... (${remaining} more items)`
          );
        }

        displayValue = `[\n${arrayItems.join("\n")}\n${indentStr}]`;
      }
    } else if (typeof value === "object") {
      const nestedObj = value;
      const nestedEntries = Object.entries(nestedObj);

      if (nestedEntries.length === 0) {
        displayValue = "{}";
      } else {
        const entriesToShow = nestedEntries.slice(0, MAX_OBJECT_FIELDS);
        const remaining = nestedEntries.length - MAX_OBJECT_FIELDS;

        const nestedFormatted = entriesToShow
          .map(([k, v]) => {
            const nestedIndentStr = " ".repeat(nestedIndent);
            if (v === null) return `${nestedIndentStr}${k}: null`;
            if (v === undefined) return `${nestedIndentStr}${k}: undefined`;
            if (typeof v === "string") {
              if (v.length > MAX_STRING_LENGTH) {
                return `${nestedIndentStr}${k}: "${v.slice(
                  0,
                  MAX_STRING_LENGTH
                )}..."`;
              }
              return `${nestedIndentStr}${k}: "${v}"`;
            }
            if (typeof v === "boolean" || typeof v === "number")
              return `${nestedIndentStr}${k}: ${v}`;
            if (v instanceof Date)
              return `${nestedIndentStr}${k}: ${formatDateTime(v)}`;
            if (Array.isArray(v) || typeof v === "object") {
              const formatted = JSON.stringify(v, null, 2)
                .split("\n")
                .slice(0, 8) // Limit nested structure lines
                .map((line, i) =>
                  i === 0
                    ? `${nestedIndentStr}${k}: ${line}`
                    : nestedIndentStr + line
                )
                .join("\n");
              return formatted;
            }
            return `${nestedIndentStr}${k}: ${String(v)}`;
          })
          .join("\n");

        if (remaining > 0) {
          displayValue = `{\n${nestedFormatted}\n${" ".repeat(
            nestedIndent
          )}... (${remaining} more fields)\n${indentStr}}`;
        } else {
          displayValue = `{\n${nestedFormatted}\n${indentStr}}`;
        }
      }
    } else {
      displayValue = String(value);
    }

    return `${indentStr}• ${FIELD_LABELS[key] || key}: ${displayValue}`;
  });

  return formatted.join("\n");
}
