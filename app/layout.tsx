import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Progress Predictor – Predict Course Completion Likelihood",
  description: "Analyze student engagement patterns in your LMS to predict dropout risk and suggest intervention strategies. Built for online course creators and educational institutions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c945aac8-1227-4a6c-88b6-546ec89b7aab"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
