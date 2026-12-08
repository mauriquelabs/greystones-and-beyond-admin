const DEFAULT_NEXT = "/events";

/**
 * Allow only same-origin relative paths after login.
 * Rejects protocol-relative URLs, absolute URLs, backslashes, and the login page.
 */
export function safeNextPath(value: string | null | undefined): string {
  if (!value) return DEFAULT_NEXT;

  const trimmed = value.trim();
  if (!trimmed.startsWith("/")) return DEFAULT_NEXT;
  if (trimmed.startsWith("//")) return DEFAULT_NEXT;
  if (trimmed.includes("://")) return DEFAULT_NEXT;
  if (trimmed.includes("\\")) return DEFAULT_NEXT;
  if (trimmed === "/login" || trimmed.startsWith("/login?")) return DEFAULT_NEXT;

  return trimmed;
}
