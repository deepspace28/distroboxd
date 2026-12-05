import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignUpForm } from "@/components/auth/forms";
import { textLink } from "@/components/ui";
import { authHref } from "@/lib/auth/next-path";
import { AuthHeading, AuthSwitch } from "../auth-heading";
import { RedirectIfSignedIn } from "../redirect-if-signed-in";
import { nextParam } from "../search-params";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <>
      <RedirectIfSignedIn searchParams={searchParams} />
      <AuthHeading title="Create account">
        Start a diary of every distro you&apos;ve run. It&apos;s free.
      </AuthHeading>
      {/* The static shell shows the form; ?next= streams in with the request. */}
      <Suspense fallback={<SignUp />}>
        <SignUpWithNext searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SignUpWithNext({ searchParams }: Pick<PageProps<"/sign-up">, "searchParams">) {
  return <SignUp next={await nextParam(searchParams)} />;
}

function SignUp({ next }: { next?: string }) {
  return (
    <>
      <SignUpForm next={next} />
      <AuthSwitch>
        Already have an account?{" "}
        <Link href={authHref("/sign-in", { next })} className={textLink}>
          Sign in
        </Link>
      </AuthSwitch>
    </>
  );
}
