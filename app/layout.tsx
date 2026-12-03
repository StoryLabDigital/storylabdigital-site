import type { Metadata, Viewport } from "next";

import { shareImage } from "@/data/share";
import "./globals.css";

const siteUrl = "https://www.storylabdigital.co.za";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "StoryLabDigital | Animated films and learning people remember",
    template: "%s | StoryLabDigital",
  },

  description:
    "StoryLabDigital is a Cape Town creative studio making brand films, animated learning series, explainers and digital academies, with Quill, Employee #1.",

  applicationName: "StoryLabDigital",

  authors: [
    {
      name: "StoryLabDigital",
      url: siteUrl,
    },
  ],

  creator: "StoryLabDigital",
  publisher: "StoryLabDigital",

  category: "Creative Studio",

  keywords: [
    "StoryLabDigital",
    "independent creative studio",
    "creative studio Cape Town",
    "visual storytelling",
    "animation studio",
    "AI video production",
    "corporate video production",
    "digital experiences",
    "animated learning",
    "explainer videos",
    "digital academies",
    "Quill",
  ],

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
  },

  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: siteUrl,
    siteName: "StoryLabDigital",
    title: "StoryLabDigital | Animated films and learning people remember",
    description: "Brand films, explainers and digital academies, made in Cape Town.",
    images: [shareImage],
  },

  twitter: {
    card: "summary_large_image",
    title: "StoryLabDigital | Animated films and learning people remember",
    description: "Brand films, explainers and digital academies, made in Cape Town.",
    images: [shareImage.url],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {},

  other: {
    "theme-color": "#f7f7f5",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f7f7f5",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#0b0f17",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-ZA"
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="sld-skip-link">
          Skip to content
        </a>

        {children}
      </body>
    </html>
  );
}