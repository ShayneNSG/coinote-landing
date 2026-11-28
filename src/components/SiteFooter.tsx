import Link from "next/link";

const linkClass =
  "inline-flex min-h-11 items-center rounded-sm px-1 text-tertiary underline decoration-tertiary/40 underline-offset-4 transition-colors hover:text-secondary hover:decoration-secondary/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Dot() {
  return (
    <span aria-hidden="true" className="hidden px-2 text-muted sm:inline">
      ·
    </span>
  );
}

export function SiteFooter({ className = "" }: { className?: string }) {
  return (
    <footer className={`px-6 pb-10 text-label ${className}`}>
      <nav aria-label="Footer" className="flex flex-col items-center gap-1">
        <ul className="flex flex-col items-center sm:flex-row">
          <li>
            <a
              href="https://x.com/coinoteapp"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Follow @coinoteapp on X
            </a>
          </li>
          <li className="flex items-center">
            <Dot />
            <a
              href="https://x.com/ShayneNSG"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Building in public: @ShayneNSG
            </a>
          </li>
        </ul>
        <ul className="flex items-center">
          <li>
            <Link href="/privacy" className={linkClass}>
              Privacy
            </Link>
          </li>
          <li className="flex items-center">
            <span aria-hidden="true" className="px-2 text-muted">
              ·
            </span>
            <Link href="/support" className={linkClass}>
              Support
            </Link>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
