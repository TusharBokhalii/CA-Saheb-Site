import type {Metadata} from "next";import {notFound} from "next/navigation";import {services,ServiceDetail} from "@/components/pages";
export function generateStaticParams(){return services.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const s=services.find(x=>x.slug===slug);return s?{title:`${s.name} in Surat`,description:s.desc,alternates:{canonical:`/services/${s.slug}`}}:{title:"Service not found"}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const service=services.find(x=>x.slug===slug);if(!service)notFound();return <ServiceDetail service={service}/>}
