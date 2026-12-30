import "./globals.css";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { Toaster } from "sonner";
import { siteUrl } from "@/lib/site";

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-heading" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

const description = "Post a small task, hire a freelancer, and release the money only when you approve the work.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "SkillSwap | Freelance micro-task marketplace", template: "%s | SkillSwap" },
  description,
  openGraph: { type: "website", siteName: "SkillSwap", description },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#content" className="sr-only z-[100] rounded-lg bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Navbar />
        <Toaster richColors position="top-center" />
        <div id="content" className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
