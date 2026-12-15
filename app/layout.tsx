import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Provider from "@/app/Provider";
import siteConfig from "@/config/site";
import KonamiCode from "@/components/EasterEgg/KonamiCode";
import { resolveDiscordSocial } from "@/lib/utils";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-italic",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.name} (${siteConfig.handle})`,
  description: siteConfig.headline,
  openGraph: {
    title: `${siteConfig.name} (${siteConfig.handle})`,
    description: siteConfig.headline,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    ...(siteConfig.ogImage
      ? {
          images: [
            {
              url: siteConfig.ogImage,
              width: 1200,
              height: 630,
              alt: `${siteConfig.name} — ${siteConfig.role}`,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: siteConfig.ogImage ? "summary_large_image" : "summary",
    title: `${siteConfig.name} (${siteConfig.handle})`,
    description: siteConfig.headline,
    creator: siteConfig.handle,
    ...(siteConfig.ogImage ? { images: [siteConfig.ogImage] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.headline,
    image: siteConfig.githubUsername
      ? `https://github.com/${siteConfig.githubUsername}.png`
      : "/profile.jpg",
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.twitter,
      siteConfig.socials.telegram,
      resolveDiscordSocial(siteConfig.socials.discord).href,
      siteConfig.socials.chess,
    ].filter(Boolean),
    knowsAbout: ["Next.js", "React", "TypeScript", "JavaScript", "Node.js", "Design Systems"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} font-sans h-full antialiased`}
    >
      <body className="flex relative flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Provider>
          {children}
          <KonamiCode />
        </Provider>
      </body>
    </html>
  );
}
