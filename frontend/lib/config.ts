/** Base URL of the separate API, without a trailing slash. Empty = local data. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
