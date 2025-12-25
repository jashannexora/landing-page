import type React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Winfix - 600% Welcome Bonus | The Goat of Online Book",
  description:
    "Join Winfix and get 600% welcome bonus. Best user experience, 24x7 customer support, 400+ games, cricket, football, tennis, casino, and instant deposits & withdrawals.",
  viewport: "width=device-width, initial-scale=1.0",
  keywords: [
    "online betting",
    "sports betting",
    "cricket betting",
    "football betting",
    "tennis betting",
    "casino games",
    "online casino",
    "welcome bonus",
    "deposit bonus",
    "instant withdrawal",
    "winfix",
    "online gaming",
    "best bookies",
    "betting site",
    "sports gaming",
  ],
  authors: [{ name: "Winfix" }],
  creator: "Winfix",
  publisher: "Winfix",
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://chat-and-get.lovable.app",
    title: "Winfix - 600% Welcome Bonus | The Goat of Online Book",
    description:
      "Join Winfix and get 600% welcome bonus. Best user experience, 24x7 customer support, 400+ games.",
    siteName: "Winfix",
    images: [
      {
        url: "/images/attachments-gen-images-public-header-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Winfix - 600% Welcome Bonus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Winfix - 600% Welcome Bonus | The Goat of Online Book",
    description:
      "Join Winfix and get 600% welcome bonus. Best user experience, 24x7 customer support.",
    images: ["/images/attachments-gen-images-public-header-banner.jpg"],
  },
  alternates: {
    canonical: "https://chat-and-get.lovable.app",
  },
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />

        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="theme-color" content="#FFD700" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
        <link rel="canonical" href="https://chat-and-get.lovable.app" />
      </head>

      <body className="font-sans antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}
