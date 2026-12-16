import { Bullets, CONTACT_EMAIL, DocPage, Section, linkClass } from "@/components/DocPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Privacy",
  "Coinote's iPhone app collects no data. The website keeps only the email you give for the waitlist.",
  "/privacy",
);

const mail = `mailto:${CONTACT_EMAIL}`;

export default function PrivacyPage() {
  return (
    <DocPage
      title="Privacy"
      updated="16 December 2026"
      intro={
        <p>
          The short version: the Coinote app collects nothing. This website keeps only the email you
          choose to give us for the waitlist.
        </p>
      }
    >
      <Section title="The iPhone app">
        <p>
          Coinote doesn&rsquo;t collect any data. Your entries stay on your iPhone and, if you use
          iCloud Drive, in your own iCloud.
        </p>
        <Bullets>
          <li>There are no accounts. You never sign up or log in.</li>
          <li>There are no analytics, no tracking, and no advertising.</li>
          <li>
            The app doesn&rsquo;t send your entries to us or anyone else. It has no server, and it
            doesn&rsquo;t include any third-party code that collects data.
          </li>
          <li>
            When you copy a month, the text goes to your clipboard. Where you paste it is up to you.
          </li>
        </Bullets>
        <p>
          If iCloud Drive is on, Coinote keeps a backup of your journal (your entries, your
          categories and their order, and your currency) in iCloud Drive, in a folder only Coinote
          uses. It&rsquo;s stored in your own iCloud account, under Apple&rsquo;s terms, and we
          can&rsquo;t see or reach it. It&rsquo;s there so you can get your journal back on a new
          iPhone or after reinstalling. Coinote keeps the last three days&rsquo; backups and
          replaces older ones. If iCloud Drive is off, nothing is backed up. To delete the backup, go
          to the Settings app, tap your name, then iCloud, and manage Coinote&rsquo;s storage there.
        </p>
        <p>
          Separately, if you back up your iPhone to iCloud or a computer, that backup can include Coinote&rsquo;s
          data, the same as other apps. Apple handles those backups under your own settings. If you
          delete the app, your entries are deleted from the iPhone; the iCloud Drive backup stays
          in your iCloud until you delete it.
        </p>
      </Section>

      <Section title="Purchases">
        <p>
          Coinote is free to use. If you buy Coinote Gold, the optional one-time unlock, Apple handles the purchase.
          Coinote never sees your name, your card, or any payment details. Apple only tells the app
          whether the unlock has been bought, so it can open it for you.
        </p>
      </Section>

      <Section title="This website">
        <p>
          The only personal information this site collects is the email you enter to join the
          waitlist. If you tick &ldquo;I&rsquo;d use Coinote on desktop,&rdquo; we save that answer
          with your email.
        </p>
        <Bullets>
          <li>
            Your email is stored with{" "}
            <a href="https://supabase.com/privacy" className={linkClass}>
              Supabase
            </a>
            , a database service.
          </li>
          <li>
            The site is hosted on{" "}
            <a href="https://vercel.com/legal/privacy-policy" className={linkClass}>
              Vercel
            </a>
            . Like any web host, Vercel handles basic technical data, such as IP addresses, to
            deliver pages and keep the site secure. We don&rsquo;t use it to track you.
          </li>
          <li>The site uses no cookies, no analytics, and no ads.</li>
        </Bullets>
        <p>
          We use your email only to tell you about Coinote: the beta invite and the launch. We never
          sell it or share it with anyone else.
        </p>
      </Section>

      <Section title="Removing your email">
        <p>
          You can ask to be taken off the list at any time. Email{" "}
          <a href={mail} className={linkClass}>
            {CONTACT_EMAIL}
          </a>{" "}
          from the address you signed up with, and we&rsquo;ll delete it.
        </p>
      </Section>

      <Section title="Changes">
        <p>
          If anything here changes, we&rsquo;ll update this page and the date at the top.
        </p>
      </Section>

      <Section title="Contact">
        <p>
          Questions about privacy? Email{" "}
          <a href={mail} className={linkClass}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </Section>
    </DocPage>
  );
}
