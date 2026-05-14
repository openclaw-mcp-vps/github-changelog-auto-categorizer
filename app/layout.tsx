import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChangelogAI — Auto-categorize GitHub commits into changelogs",
  description: "Connect to GitHub, analyze commits and PRs with AI, and generate beautiful categorized changelogs automatically. Built for engineering managers and DevOps teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e12d7042-09d2-4663-80da-ee8066496a95"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
