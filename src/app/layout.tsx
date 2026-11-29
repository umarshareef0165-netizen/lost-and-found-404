import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lost & Found — The 404 You'll Never Forget",
  description:
    "This page doesn't exist. So instead of a dead end, you get a game, three suspicious doors, and one very lost pixel. Built for the 404 Hackathon.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
