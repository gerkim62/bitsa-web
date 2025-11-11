// Produces a beautiful human-readable diff for shallow objects.
// Format: Shows additions, modifications, and deletions in organized sections

import { formatDateTime } from "@/lib/formaters";

const MAX_VALUE_LENGTH = 150;
const MAX_NESTED_DEPTH = 3;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export function diffObjects<T extends Record<string, unknown>>(
  before: T,
  after: T
): string {
  const beforeKeys = new Set(before ? Object.keys(before) : []);
  const afterKeys = new Set(after ? Object.keys(after) : []);
  const allKeys = Array.from(new Set([...beforeKeys, ...afterKeys]));

  const added: string[] = [];
  const modified: string[] = [];
  const removed: string[] = [];

  for (const key of allKeys) {
    const oldVal = before?.[key];
    const newVal = after?.[key];

    const hadKey = beforeKeys.has(key);
    const hasKey = afterKeys.has(key);

    if (!hadKey && hasKey) {
      // Key was added
      added.push(`  ✦ ${key}: ${formatVal(newVal)}`);
    } else if (hadKey && !hasKey) {
      // Key was removed
      removed.push(`  ✦ ${key}: ${formatVal(oldVal)}`);
    } else if (!isSame(oldVal, newVal)) {
      // Key was modified
      modified.push(formatChange(key, oldVal, newVal));
    }
  }

  const sections: string[] = [];

  if (modified.length > 0) {
    sections.push(`└─ Modified (${modified.length}):\n${modified.join("\n")}`);
  }

  if (added.length > 0) {
    sections.push(`└─ Added (${added.length}):\n${added.join("\n")}`);
  }

  if (removed.length > 0) {
    sections.push(`└─ Removed (${removed.length}):\n${removed.join("\n")}`);
  }

  return sections.length > 0 ? sections.join("\n\n") : "└─ No changes detected";
}

function formatChange(key: string, oldVal: unknown, newVal: unknown): string {
  const oldFormatted = formatVal(oldVal);
  const newFormatted = formatVal(newVal);

  // If both values are short, show inline
  if (oldFormatted.length + newFormatted.length < 80) {
    return `  ✦ ${key}: ${oldFormatted} → ${newFormatted}`;
  }

  // For longer values, show on separate lines
  return `  ✦ ${key}:\n      Before: ${oldFormatted}\n      After:  ${newFormatted}`;
}

function isSame(a: unknown, b: unknown): boolean {
  if (a === b) return true;

  // Handle null/undefined equivalence
  if ((a === null || a === undefined) && (b === null || b === undefined)) {
    return a === b;
  }

  // Deep compare for objects
  if (isRecord(a) && isRecord(b)) {
    try {
      return JSON.stringify(a) === JSON.stringify(b);
    } catch {
      return false;
    }
  }

  return false;
}

function formatVal(v: unknown, depth: number = 0): string {
  // Prevent infinite recursion
  if (depth > MAX_NESTED_DEPTH) return "[nested...]";

  if (v === undefined) return "∅";
  if (v === null) return "null";
  if (v instanceof Date) return formatDateTime(v);

  const t = typeof v;

  if (t === "string") {
    if (!isString(v)) return String(v);

    if (v.length === 0) return '""';

    // Handle multiline strings
    if (v.includes("\n")) {
      const lines = v.split("\n");
      if (lines.length > 3) {
        return `"""${lines[0]}...""" (${lines.length} lines)`;
      }
      return `"""${v}"""`;
    }

    // Truncate long strings
    if (v.length > MAX_VALUE_LENGTH) {
      return `"${v.slice(0, MAX_VALUE_LENGTH)}..." (${v.length} chars)`;
    }

    return `"${v}"`;
  }

  if (t === "number") return String(v);
  if (t === "boolean") return v ? "✓ true" : "✗ false";
  if (t === "function") return "ƒ()";

  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";

    // Show array summary
    const preview = v
      .slice(0, 3)
      .map((item) => formatVal(item, depth + 1))
      .join(", ");

    if (v.length > 3) {
      return `[${preview}, ... +${v.length - 3} more]`;
    }
    return `[${preview}]`;
  }

  if (isRecord(v)) {
    try {
      const keys = Object.keys(v);

      if (keys.length === 0) return "{}";

      const json = JSON.stringify(v);

      // Short objects can be shown inline
      if (json.length <= 100) {
        return json;
      }

      // Show object summary
      const preview = keys
        .slice(0, 2)
        .map((k) => {
          const value = v[k];
          return `${k}: ${formatVal(value, depth + 1)}`;
        })
        .join(", ");

      if (keys.length > 2) {
        return `{ ${preview}, ... +${keys.length - 2} more }`;
      }
      return `{ ${preview} }`;
    } catch {
      return "[object]";
    }
  }

  return String(v);
}
