import type { Metadata } from "next";
import { Anton, Geist, Press_Start_2P } from "next/font/google";
import { siteConfig } from "@/lib/data";
import QuickMenu from "@/components/QuickMenu";
import CrewOverlay from "@/components/Crew";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Muhammad Hammad is a Computer Science undergraduate focused on AI, data science, machine learning, deep learning, and computer vision.",
  keywords: [
    "Muhammad Hammad",
    "AI Engineer",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Python",
    "Scikit-learn",
    "PyTorch",
  ],
  authors: [
    {
      name: siteConfig.name,
      ...(siteUrl ? { url: siteUrl } : {}),
    },
  ],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.tagline,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.email}`,
  ...(siteUrl ? { url: siteUrl } : {}),
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  knowsAbout: [
    "Python",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${anton.variable} ${pressStart.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <QuickMenu />
        <CrewOverlay />
        <CustomCursor />
      </body>
    </html>
  );
}
