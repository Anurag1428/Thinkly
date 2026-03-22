import React from "react";
import type { Metadata } from "next";
import "98.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Windows 98 Internet Troubleshooter",
  description: "Get tech support for modern coding problems from 1998. Powered by Chip, your certified Windows 98 tech support agent.",
  keywords: ["Windows 98", "tech support", "retro", "chat", "programming help", "1998"],
  authors: [{ name: "Chipsoft", url: "https://chipsoft1998.example.com" }],
  openGraph: {
    title: "Windows 98 Internet Troubleshooter",
    description: "Get tech support for modern coding problems from 1998.",
    type: "website",
    siteName: "Internet Troubleshooter.exe",
  },
  twitter: {
    card: "summary",
    title: "Windows 98 Internet Troubleshooter",
    description: "Get tech support for modern coding problems from 1998.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#008080" />
        <meta name="application-name" content="Internet Troubleshooter" />
      </head>
      <body>{children}</body>
    </html>
  );
}
