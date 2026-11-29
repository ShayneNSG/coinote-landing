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

      {/* TODO: add "How do I restore a purchase?" back when the unlock ships. See README. */}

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
