import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const title = "Coinote · A quiet place for your spending";
const description =
  "A money journal for iPhone. Type what you spend, and see your month as a gold heatmap. Coming soon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://coinoteapp.com"),
  title: {
    default: title,
    template: "%s · Coinote",
  },
  description,
  applicationName: "Coinote",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Coinote",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@coinoteapp",
    creator: "@ShayneNSG",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#1A130D",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body className="min-h-dvh bg-background font-sans text-secondary antialiased">
        {children}
      </body>
    </html>
  );
}
