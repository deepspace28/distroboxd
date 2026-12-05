import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "@/components/auth/forms";
import { textLink } from "@/components/ui";
import { authHref } from "@/lib/auth/next-path";
import { AuthHeading, AuthSwitch } from "../auth-heading";
import { RedirectIfSignedIn } from "../redirect-if-signed-in";
import { nextParam } from "../search-params";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <>
      <RedirectIfSignedIn searchParams={searchParams} />
      <AuthHeading title="Sign in">Pick up your diary where you left off.</AuthHeading>
      {/* The static shell shows the form; ?next= streams in with the request. */}
      <Suspense fallback={<SignIn />}>
        <SignInWithNext searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SignInWithNext({ searchParams }: Pick<PageProps<"/sign-in">, "searchParams">) {
  return <SignIn next={await nextParam(searchParams)} />;
}

function SignIn({ next }: { next?: string }) {
  return (
    <>
      <SignInForm next={next} />
      <AuthSwitch>
        New to distroboxd?{" "}
        <Link href={authHref("/sign-up", { next })} className={textLink}>
          Create account
        </Link>
      </AuthSwitch>
    </>
  );
}
