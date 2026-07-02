import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "EnquiryOS Hackathon Edition",
  description: "Turn messy enquiries into qualified leads and ready-to-send replies.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="border-b border-stone-200 bg-white/90">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main navigation">
            <Link href="/" className="text-lg font-bold tracking-tight">EnquiryOS <span className="text-teal-700">/ Hackathon</span></Link>
            <div className="flex gap-5 text-sm font-medium">
              <Link href="/workspace" className="hover:text-teal-700">Workspace</Link>
              <Link href="/enquiries/new" className="hover:text-teal-700">New enquiry</Link>
              <Link data-testid="loop-evidence-link" href="/loop" className="hover:text-teal-700">TestSprite Evidence</Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
