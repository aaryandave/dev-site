import "../global.css";
import type { Metadata } from "next";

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
  viewport: {
    width: "device-width",
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased dark" style={{ colorScheme: 'dark' }}>
      <head>
        <meta name="theme-color" content="#1a1816" />
      </head>
      <body className="bg-background min-h-screen font-mono text-text-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
