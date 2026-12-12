import Script from "next/script";
import type { Metadata } from "next";
import { env } from "~/env";
import { Footer } from "~/components/Footer";
import { Navigation } from "~/components/Navigation";
import { SiteFrame } from "~/components/SiteFrame";

import { description, name } from "~/lib/data";
import "~/styles/globals.css";
import "~/styles/reading.css";
import "~/styles/directory.css";
import "~/styles/postcards.css";
import { Newsreader, Caveat, DM_Sans } from "next/font/google";

const book = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-book",
  display: "swap",
});
const handwriting = Caveat({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-pen",
  display: "swap",
});
const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${name[0]?.first} ${name[0]?.last}`,
  description: description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 64x64" },
      { url: "/interlock-icon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`font-sans ${book.variable} ${handwriting.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-screen flex-col bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        {env.NEXT_PUBLIC_UMAMI_WEBSITE_ID && (
          <Script
            defer
            src={
              env.NEXT_PUBLIC_UMAMI_SCRIPT_URL ??
              "https://analytics.umami.is/script.js"
            }
            data-website-id={env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
          />
        )}

        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <Navigation />
        <SiteFrame>{children}</SiteFrame>
        <Footer />
      </body>
    </html>
  );
}
