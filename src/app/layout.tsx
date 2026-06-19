import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ram Chandra Reddy | Data Analyst",
  description:
    "Portfolio of Ram Chandra Reddy — Data Analyst, Analytics Engineer & BI Developer. Specializing in data pipelines, BI dashboards, and automation systems.",
  keywords: [
    "Data Analyst",
    "Analytics Engineer",
    "BI Developer",
    "BigQuery",
    "Looker Studio",
    "n8n",
    "Supabase",
    "Python",
    "SQL",
  ],
  authors: [{ name: "Ram Chandra Reddy" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📊</text></svg>",
  },
  openGraph: {
    title: "Ram Chandra Reddy | Data Analyst",
    description: "Data Analyst, Analytics Engineer & BI Developer — Building production-grade data products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ram Chandra Reddy | Data Analyst",
    description: "Data Analyst, Analytics Engineer & BI Developer",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
