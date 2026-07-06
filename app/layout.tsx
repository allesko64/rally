import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Rally — Internal Event Dashboard",
    template: "%s | Rally",
  },
  description:
    "Rally is an internal event and ticketing dashboard for tracking events, RSVPs, and attendee activity.",
  keywords: ["events", "ticketing", "dashboard", "RSVP", "Rally"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-text-primary antialiased">
        <Navbar />
        <main className="max-w-7xl mx-auto px-6 py-8">
          <PageTransition>{children}</PageTransition>
        </main>
      </body>
    </html>
  );
}
