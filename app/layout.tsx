import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { getSiteData } from "@/lib/site-data";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { content } = await getSiteData();
  return {
    title: `${content.brandName} — ${content.heroTitle}`,
    description: content.heroSubtitle,
    icons: { icon: "/hematite-mark.svg" },
    openGraph: { title: content.brandName, description: content.heroSubtitle, type: "website" },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <ClerkProvider><html lang="en"><body>{children}</body></html></ClerkProvider>;
}
