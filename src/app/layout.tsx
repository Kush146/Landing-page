import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
  "https://trainers-locker.vercel.app";

export const metadata: Metadata = {
  title: "The Trainers Locker | High-Performance Horse Racing Supplements",
  description:
    "Scientifically formulated racehorse supplements from the home of champions. Trusted by the elite trainers across New Zealand and Australia.",
  openGraph: {
    title: "The Trainers Locker | Horse Racing Supplements",
    description:
      "Scientifically formulated racehorse supplements. Trusted by trainers across New Zealand and Australia.",
    url: siteUrl,
    siteName: "The Trainers Locker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Trainers Locker | Horse Racing Supplements",
    description:
      "Scientifically formulated racehorse supplements. Trusted by trainers across NZ and Australia.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined"
          rel="stylesheet"
        />
        <link
          href="https://fonts.cdnfonts.com/css/lufga"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300`}
      >
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
