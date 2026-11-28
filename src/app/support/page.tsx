import Link from "next/link";
import { CONTACT_EMAIL, DocPage, Section, linkClass } from "@/components/DocPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Support",
  "Answers to common questions about Coinote, and how to get in touch.",
  "/support",
);

const mail = `mailto:${CONTACT_EMAIL}`;

export default function SupportPage() {
  return (
    <DocPage
      title="Support"
      intro={<p>Short answers to common questions. If yours isn&rsquo;t here, just email.</p>}
    >
      <Section title="What is Coinote?">
        <p>
          Coinote is a quiet money journal for iPhone. You type each expense yourself, and a gold
          heatmap shows your spending day by day. There are no bank connections, no budgets, and no
          accounts.
        </p>
      </Section>

      <Section title="Where does my data live?">
        <p>
          On your iPhone, and nowhere else. Coinote has no server and no accounts, so your entries
          never leave the device. If you back up your iPhone with iCloud or a computer, that backup
          can include Coinote&rsquo;s data.
        </p>
        <p>
          Deleting the app deletes your entries. Because nothing is stored online, we can&rsquo;t
          recover them for you. Read the full{" "}
          <Link href="/privacy" className={linkClass}>
            privacy policy
          </Link>
          .
        </p>
      </Section>

      <Section title="How do I restore a purchase?">
        <ol className="list-decimal space-y-2 pl-5 marker:text-tertiary">
          <li>Make sure you&rsquo;re signed in with the Apple ID you used to buy the unlock.</li>
          <li>Open Coinote and go to Settings.</li>
          <li>Tap Restore Purchases. (It&rsquo;s also on the unlock screen.)</li>
        </ol>
        <p>
          If you&rsquo;re in a Family Sharing group with the person who bought it, the unlock works
          for you too. If it still doesn&rsquo;t show up, email us and we&rsquo;ll help.
        </p>
      </Section>

      <Section title="How do I get in touch?">
        <p>
          Email{" "}
          <a href={mail} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          . Coinote is made by one person, and every message gets read.
        </p>
      </Section>
    </DocPage>
  );
}
