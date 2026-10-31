/** Keeps post-sign-in redirects on this site: only same-site paths like "/account" are allowed. */
export function safeRedirectPath(next: string | null, fallback = "/account") {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}
