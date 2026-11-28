import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

export const CONTACT_EMAIL = "trycoinote@gmail.com";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const linkClass = `text-secondary underline decoration-tertiary/50 underline-offset-4 transition-colors hover:text-primary hover:decoration-secondary rounded-sm ${focusRing}`;

/** Shared layout for the plain-language pages (privacy, support). */
export function DocPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto w-full max-w-[640px] px-6 pt-8">
        <Link
          href="/"
          translate="no"
          className={`inline-flex min-h-11 items-center rounded-sm font-serif text-[1.75rem] leading-none text-primary transition-colors hover:text-secondary ${focusRing}`}
        >
          Coinote
        </Link>
      </header>

      <main className="mx-auto w-full max-w-[640px] flex-1 px-6 pb-20 pt-10 sm:pt-14">
        <h1 className="font-serif text-[clamp(2.75rem,11vw,3.5rem)] font-normal leading-none text-primary">
          {title}
        </h1>
        {intro && <div className="mt-5 text-lead text-tertiary">{intro}</div>}
        {updated && <p className="mt-3 text-fine text-tertiary">Last updated {updated}</p>}

        <div className="doc mt-12 space-y-12 text-body text-secondary">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lead font-medium text-primary">{title}</h2>
      {children}
    </section>
  );
}

export function Bullets({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">{children}</ul>
  );
}
