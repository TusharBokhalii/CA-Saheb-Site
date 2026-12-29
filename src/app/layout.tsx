import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header, WhatsApp, Footer } from "@/components/site";
import { ScrollReveals } from "@/components/scroll-reveals";
import { CustomScrollbar } from "@/components/custom-scrollbar";
import { StickyNavbarState } from "@/components/sticky-navbar";
import { siteConfig } from "@/lib/site-config";
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const playfairDisplay = Playfair_Display({ subsets: ["latin"], display: "swap", variable: "--font-playfair" });
export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: { default: `${siteConfig.firmName} | Tax, GST & Accounting in Surat`, template: `%s | ${siteConfig.firmName}` }, description: "Professional income tax filing, GST returns, company incorporation, bookkeeping and financial reporting in Surat, Gujarat from VIJAY KACHARIYA & CO.", alternates: {canonical:"/"}, openGraph: { title: siteConfig.firmName, description: "Professional tax, GST and accounting services in Surat, Gujarat.", type: "website", locale:"en_IN", url:"/" }, twitter:{card:"summary",title:siteConfig.firmName,description:"Professional tax, GST and accounting services in Surat, Gujarat."} };
export default function RootLayout({children}:{children:React.ReactNode}){const business={"@context":"https://schema.org","@type":"AccountingService","name":siteConfig.firmName,"telephone":"+91 8866944023","email":siteConfig.email,"address":{"@type":"PostalAddress","streetAddress":"210 Yamuna Park, Dabholi Road","addressLocality":"Surat","addressRegion":"Gujarat","postalCode":"395004","addressCountry":"IN"},"openingHours":"Mo-Sa 10:00-19:00","url":siteConfig.url};return <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}><body><Header/>{children}<Footer/><WhatsApp/><ScrollReveals/><CustomScrollbar/><StickyNavbarState/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(business)}}/></body></html>}
