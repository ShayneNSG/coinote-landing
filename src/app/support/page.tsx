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
          Your entries stay on your iPhone. Coinote has no server and no accounts, and it never sends
          your entries to us. If iCloud Drive is on, Coinote also keeps a backup of your journal in
          your own iCloud, so you can get it back on a new iPhone or after reinstalling.
        </p>
        <p>
          To get it back, install Coinote while signed in with the same Apple Account, with iCloud
          Drive on. When you open it, Coinote finds the backup and offers to restore your journal.
        </p>
        <p>
          If iCloud Drive is off, Coinote keeps no backup, and deleting the app deletes your entries
          for good. The only exception is a backup of your whole iPhone, to iCloud or a computer,
          which can include Coinote&rsquo;s data. Read the full{" "}
          <Link href="/privacy" className={linkClass}>
            privacy policy
          </Link>
          .
        </p>
      </Section>

      <Section title="How do I get Coinote Gold back on a new iPhone?">
        <p>
          Open Coinote, go to Settings, and under About, tap Restore purchase. Make sure
          you&rsquo;re signed in with the same Apple Account you bought it with. Coinote Gold
          isn&rsquo;t part of the iCloud backup, so restore it this way even after your journal
          comes back. If someone in your Family Sharing group bought it, it works for you too.
        </p>
      </Section>

      <Section title="How do I reorder my categories?">
        <p>
          In Coinote, go to Settings, tap Manage categories, then tap Reorder. Or, while adding an
          expense, press and hold a category and tap Move to front.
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
