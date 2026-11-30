import { Heatmap } from "@/components/Heatmap";
import { SiteFooter } from "@/components/SiteFooter";
import { WaitlistForm } from "@/components/WaitlistForm";

const FACTS = ["Typed by hand.", "No bank, no budgets.", "Stays on your phone."];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <main className="mx-auto flex w-full max-w-[640px] flex-1 flex-col items-center px-6 pb-16 pt-14 text-center sm:pt-[clamp(2.5rem,5vh,4rem)]">
        <h1 translate="no" className="enter font-serif text-wordmark font-normal text-primary">
          Coinote
        </h1>

        <p className="enter mt-5 text-headline text-secondary" style={delay(80)}>
          A quiet place for your spending.
        </p>

        <p className="enter mt-4 max-w-[28rem] text-lead text-tertiary" style={delay(160)}>
          A money journal for iPhone. Type what you spend, and see your month as a gold heatmap.
        </p>

        {/* On desktop the card is wider than the text column so the day card fits beside the grid. */}
        <div className="enter mt-8 w-full md:w-[42.5rem]" style={delay(200)}>
          <Heatmap />
        </div>

        <ul
          className="enter mt-5 flex flex-col items-center gap-1 text-label text-tertiary sm:flex-row sm:gap-0"
          style={delay(260)}
        >
          {FACTS.map((fact, i) => (
            <li key={fact} className="flex items-center">
              {i > 0 && (
                <span aria-hidden="true" className="hidden px-2.5 text-muted sm:inline">
                  ·
                </span>
              )}
              {fact}
            </li>
          ))}
        </ul>

        <section
          aria-label="Join the waitlist"
          className="enter mt-8 flex w-full max-w-[360px] flex-col items-center"
          style={delay(320)}
        >
          <p className="text-body text-tertiary">Coming soon to iPhone. Be the first to know.</p>
          <div className="mt-5 w-full">
            <WaitlistForm />
          </div>
        </section>
      </main>

      <div className="enter" style={delay(400)}>
        <SiteFooter />
      </div>
    </div>
  );
}
