import type {MetadataRoute} from "next";
import {siteConfig} from "@/lib/site-config";
const routes=["/","/about","/services","/industries","/team","/contact","/privacy","/terms","/disclaimer","/services/income-tax-filing","/services/gst-services","/services/company-incorporation","/services/accounting-bookkeeping","/services/audit-assurance","/services/business-advisory"];
export default function sitemap():MetadataRoute.Sitemap{return routes.map((route,index)=>({url:new URL(route,siteConfig.url).toString(),lastModified:new Date(),changeFrequency:"monthly",priority:index===0?1:route.startsWith("/services/")?.8:.6}))}
