import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getSession } from "@/lib/auth/session";
import { nextParam } from "./search-params";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/**
 * Sends a signed-in user on to ?next= (or `/`) instead of showing an auth
 * form. Renders nothing, and streams in so the page's shell isn't held up by
 * the session read.
 */
export function RedirectIfSignedIn({ searchParams }: Props) {
  return (
    <Suspense>
      <SessionRedirect searchParams={searchParams} />
    </Suspense>
  );
}

async function SessionRedirect({ searchParams }: Props) {
  const [session, next] = await Promise.all([getSession(), nextParam(searchParams)]);
  if (session) redirect(next);
  return null;
}
