import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonPrimary, buttonSecondary } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

// Shares the home page's container and type scale so a 404 reads as part of
// the site rather than a framework fallback.
export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 pb-24 sm:px-8 sm:pt-40 sm:pb-32">
        <p className="font-billing text-lg text-ember">404</p>
        <h1 className="font-display mt-3 max-w-[16ch] text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.04]">
          This page isn&apos;t in the repos.
        </h1>
        <pre className="mt-8 max-w-full overflow-x-auto rounded-xl border border-line bg-panel px-4 py-3 font-mono text-sm text-soft sm:w-fit">
          <span className="text-muted">$</span> sudo pacman -S this-page{"\n"}
          <span className="text-danger">error:</span> target not found: this-page
        </pre>
        <p className="mt-8 max-w-[40ch] text-[1.0625rem] leading-relaxed text-soft sm:text-lead">
          It may have been moved, renamed, or never packaged at all.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonPrimary}>
            Back to home
          </Link>
          <Link href="/sign-in" className={buttonSecondary}>
            Sign in
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
