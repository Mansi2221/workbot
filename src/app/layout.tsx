import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "WorkBot",
    template: "%s | WorkBot",
  },
  description:
    "AI-powered workspace assistant. Automate tasks, track projects, and ship faster.",
  metadataBase: new URL("https://workbot.vercel.app"),
  keywords: [
    "AI",
    "workspace",
    "assistant",
    "automation",
    "project management",
  ],
  authors: [{ name: "Mansi Patil", url: "https://github.com/Mansi2221" }],
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "WorkBot",
    description:
      "AI-powered workspace assistant. Automate tasks, track projects, and ship faster.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mt-auto border-t py-6 text-center text-sm text-muted-foreground">
          WorkBot &copy; 2026
        </footer>
      </body>
    </html>
  );
}
