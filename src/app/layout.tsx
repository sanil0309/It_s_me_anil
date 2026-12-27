import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion-provider";
import { site, siteUrl } from "@/data/site";
import { hanken, jetbrains, oxanium } from "@/lib/fonts";
import "@/styles/globals.css";

const title = `${site.name} | Aspiring Software Developer`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: ["Anil", "software developer", "web developer", "computer science student", "portfolio", "C", "C++", "Java", "JavaScript"],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: `${site.name}'s portfolio`, title, description: site.description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#070c22", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${oxanium.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
