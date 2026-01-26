import "../global.css";
import type { Metadata } from "next";
import { Analytics } from "./components/analytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://aaryandave.dev"),
  title: {
    default: "Aaryan Dave",
    template: "%s | Aaryan Dave",
  },
  description: "Software Engineer at Apple · Agentic SDLC, Platform Eng",
  openGraph: {
    title: "Aaryan Dave",
    description: "Software Engineer at Apple · Agentic SDLC, Platform Eng",
    url: "https://aaryandave.dev",
    siteName: "Aaryan Dave",
    images: [
      {
        url: "https://aaryandave.dev/og.png",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en-US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <Analytics />
      </head>
      <body className="bg-background min-h-screen font-sans text-text-primary">
        {children}
      </body>
    </html>
  );
}
