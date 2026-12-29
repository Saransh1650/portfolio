import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import PostHogProvider from "@/components/PostHogProvider";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Saransh Singhal", "mobile developer", "iOS engineer", "Flutter", "Swift", "SwiftUI", "React Native"],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@SaaranshSinghal",
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
    },
    {
      "@type": "ProfilePage",
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: {
        "@type": "Person",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        jobTitle: "Software Engineer",
        description: SITE_DESCRIPTION,
        knowsAbout: ["iOS development", "Swift", "SwiftUI", "Flutter", "React Native"],
        sameAs: [
          "https://github.com/Saransh1650",
          "https://www.linkedin.com/in/saransh-singhal-359082238/",
          "https://twitter.com/SaaranshSinghal",
          "https://medium.com/@singhalsaransh40",
          "https://apps.apple.com/us/developer/saransh-singhal/id1843048542",
        ],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
