import type { Metadata } from "next";
import "./globals.css"; // Tailwind 4 theme lives here

// Using your preferred font (PT Sans), no need for Geist now
import { PT_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

// Load your fonts
const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pt-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Workflow Builder",
  description:
    "Visual workflow automation builder using Next.js and Tailwind CSS 4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ptSans.variable} font-body bg-background text-foreground antialiased min-h-screen`}
      >
        <div className="w-full">
          {children}
          <Toaster />
        </div>
      </body>
    </html>
  );
}
