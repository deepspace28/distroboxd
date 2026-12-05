import { safeNextPath } from "@/lib/auth/next-path";
import { validateEmail } from "@/lib/auth/validation";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** The ?email= a code page was opened with, if it looks like an email. */
export async function emailParam(searchParams: SearchParams) {
  const { email } = await searchParams;
  if (typeof email !== "string") return undefined;
  const value = email.trim().toLowerCase();
  return validateEmail(value) ? undefined : value;
}

/** The ?next= page to return to after signing in, or `/` when it's missing or unsafe. */
export async function nextParam(searchParams: SearchParams) {
  const { next } = await searchParams;
  return safeNextPath(next);
}
