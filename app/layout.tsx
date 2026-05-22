import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retro Console Design Generator",
  description: "AI-powered tool to create PCB layouts and case designs for homebrew gaming consoles."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cf22a477-426c-45e1-859f-2e69314d29fb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
