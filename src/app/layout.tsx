import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Peroxia Technology — AI, Software & Robotics",
  description:
    "Building advanced AI agents, custom CRM, and next-gen robotic operating systems. Peroxia Technologies delivers production-grade AI systems and data platforms.",
  keywords: ["AI", "Software", "Robotics", "Machine Learning", "Data Platforms", "Peroxia"],
  openGraph: {
    title: "Peroxia Technology — AI, Software & Robotics",
    description: "Building advanced AI agents, custom CRM, and next-gen robotic operating systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={inter.variable}>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

