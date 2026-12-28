import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Calculator, FileText, Landmark, BookOpenCheck, ShieldCheck, BriefcaseBusiness, Check, Star, Phone, Mail, MapPin, Clock3, Award, Layers3, CalendarDays, Clock } from "lucide-react";
import {siteConfig as firm} from "@/lib/site-config";
import {services} from "@/components/pages";

const serviceIcons=[Calculator,FileText,Landmark,BookOpenCheck,ShieldCheck,BriefcaseBusiness];
const commitments=[
 {icon:Award,title:"Accuracy in the details",text:"Careful work supports dependable taxation, accounting and financial reporting."},
 {icon:Layers3,title:"Transparent communication",text:"Clear explanations help you understand the requirements and the work involved."},
 {icon:CalendarDays,title:"Compliance with care",text:"Organized records and attentive follow-through help keep recurring requirements on track."},
 {icon:ShieldCheck,title:"Professional excellence",text:"Our practice is grounded in taxation, Cost Records & Audit, bookkeeping and reporting."},
];
const process=[
 ["01","Understand","We listen to your requirements and learn about your records and priorities."],
 ["02","Review","We review the details and outline the relevant work and next steps."],
 ["03","Deliver","We carry out the agreed work with accuracy and clear communication."],
 ["04","Support","We remain available to help with follow-up and ongoing requirements."],
];
const principles=[
 ["Reliable financial information","Accurate books and reporting help make business information easier to understand."],
 ["A clear compliance process","Organized records and timely communication support routine filings and requirements."],
 ["Guidance for business decisions","Tax and financial context can help owners consider their next steps."],
];
const focus=[
 {name:"Taxation & compliance",image:"/images/service-tax.jpg",alt:"Tax documents and calculations",href:"/services/income-tax-filing"},
 {name:"Cost Records & Audit",image:"/images/service-audit.jpg",alt:"Financial records under review",href:"/services/audit-assurance"},
 {name:"Bookkeeping & reporting",image:"/images/service-accounting.jpg",alt:"Accounting records and financial reporting",href:"/services/accounting-bookkeeping"},
];
const insights=[
 {title:"Preparing for income tax filing",text:"Organize income details and supporting records before beginning your return filing.",image:"/images/service-tax.jpg",href:"/services/income-tax-filing"},
 {title:"Keeping GST records in order",text:"Consistent invoices and transaction records can make regular GST compliance easier to manage.",image:"/images/service-gst.jpg",href:"/services/gst-services"},
 {title:"Starting a business entity",text:"Understand your registration requirements and accounting needs as you plan a new business.",image:"/images/service-incorporation.jpg",href:"/services/company-incorporation"},
];

function SectionHeading({first,accent,sub}:{first:string,accent:string,sub:string}){return <div className="landing-heading"><h2>{first} <span>{accent}</span></h2><p>{sub}</p></div>}

export function HomePage(){return <main className="landing-page">
 <section className="landing-hero"><Image className="landing-hero-photo" src="/images/office-workspace.jpg" alt="A professional office workspace" fill priority sizes="100vw"/><div className="landing-hero-shade"/><div className="landing-hero-content"><h1>Trusted Accounting &amp; Taxation<br/><span>for Your Financial Growth</span></h1><p>Professional accounting, taxation and business advisory support in Surat.</p><div className="landing-hero-actions"><Link className="landing-button landing-button-gold" href="/contact">Book a Consultation <ArrowRight size={17}/></Link><Link className="landing-button landing-button-outline" href="/services">Explore Services</Link></div></div></section>
 <section className="landing-stats" aria-label="Firm information"><div className="landing-wrap landing-stats-grid">{[{icon:Award,value:"6",label:"Core Services"},{icon:Layers3,value:"4",label:"Practice Areas"},{icon:CalendarDays,value:"6",label:"Office Days Weekly"},{icon:Clock,value:"9 hrs",label:"Office Hours Daily"}].map(({icon:Icon,value,label})=><article className="landing-stat" key={label}><Icon/><strong>{value}</strong><span>{label}</span></article>)}</div></section>
 <section className="landing-about"><div className="landing-wrap landing-about-grid"><div className="landing-about-photo"><Image src="/images/business-meeting.jpg" alt="Professionals reviewing business information" fill sizes="(max-width: 760px) 100vw, 44vw"/></div><div className="landing-about-copy"><p className="landing-kicker">About the firm</p><h2>About <span>VIJAY KACHARIYA &amp; CO.</span></h2><p>VIJAY KACHARIYA &amp; CO. is a professional accounting and taxation practice focused on accuracy, transparency and professional excellence.</p><p>We provide expertise in taxation, Cost Records &amp; Audit, bookkeeping and financial reporting, helping individuals and businesses approach their financial responsibilities with clarity.</p><Link className="landing-button landing-button-blue" href="/about">Read More <ArrowRight size={16}/></Link></div></div></section>
 <section className="landing-services" id="services"><div className="landing-wrap"><SectionHeading first="Our" accent="Services" sub="Comprehensive financial solutions tailored to your business needs"/><div className="landing-service-grid">{services.map((service,i)=>{const Icon=serviceIcons[i];return <article className="landing-service-card" key={service.slug}><span className="landing-service-icon"><Icon/></span><h3>{service.name}</h3><p>{service.desc}</p><Link href={`/services/${service.slug}`}>Learn More <ArrowRight size={15}/></Link></article>})}</div></div></section>
 <section className="landing-why"><div className="landing-wrap"><SectionHeading first="Why Choose" accent="Us" sub="A professional approach to dependable financial work"/><div className="landing-why-grid">{commitments.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="landing-process"><div className="landing-wrap"><SectionHeading first="Our" accent="Process" sub="A clear and considered approach to your requirements"/><div className="landing-process-grid">{process.map(([n,title,text])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="landing-principles"><div className="landing-wrap"><SectionHeading first="Professional" accent="Commitments" sub="The standards we bring to our work and client relationships"/><div className="landing-principles-grid">{principles.map(([title,text],i)=><article key={title}><div className="landing-stars" aria-label="Professional standard"><Star/><Star/><Star/><Star/><Star/></div><p className="landing-principle-quote">{text}</p><strong>{title}</strong><span>VIJAY KACHARIYA &amp; CO.</span></article>)}</div></div></section>
 <section className="landing-focus"><div className="landing-wrap"><SectionHeading first="Our Areas of" accent="Expertise" sub="Professional support across core accounting and taxation disciplines"/><div className="landing-focus-grid">{focus.map(item=><Link className="landing-focus-card" href={item.href} key={item.name}><div><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw"/></div><h3>{item.name}</h3><ArrowUpRight size={18}/></Link>)}</div><Link className="landing-button landing-button-blue landing-team-link" href="/team">View Our Practice <ArrowRight size={16}/></Link></div></section>
 <section className="landing-cta"><div className="landing-wrap"><h2>Need Help with Taxation or Business Compliance?</h2><p>Contact VIJAY KACHARIYA &amp; CO. to discuss your accounting, taxation or advisory requirements.</p><Link className="landing-button landing-button-gold" href="/contact">Contact Now <ArrowRight size={17}/></Link></div></section>
 <section className="landing-insights"><div className="landing-wrap"><SectionHeading first="Helpful" accent="Guidance" sub="Useful starting points for common accounting and taxation needs"/><div className="landing-insight-grid">{insights.map(item=><article className="landing-insight-card" key={item.title}><Link href={item.href} className="landing-insight-image"><Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 33vw"/></Link><div><h3><Link href={item.href}>{item.title}</Link></h3><p>{item.text}</p><Link className="landing-insight-link" href={item.href}>Read More <ArrowRight size={15}/></Link></div></article>)}</div></div></section>
 <section className="landing-contact"><div className="landing-wrap landing-contact-grid"><a href={`tel:+91${firm.phone}`}><span><Phone/></span><strong>Phone</strong><small>+91 {firm.phone}</small></a><a href={`mailto:${firm.email}`}><span><Mail/></span><strong>Email</strong><small>{firm.email}</small></a><a href="https://maps.google.com/?q=210+Yamuna+Park+Dabholi+Road+Surat+Gujarat+395004" target="_blank" rel="noreferrer"><span><MapPin/></span><strong>Address</strong><small>{firm.address}</small></a><div><span><Clock3/></span><strong>Office Hours</strong><small>Monday-Saturday<br/>10:00 AM-7:00 PM</small></div></div></section>
 </main>}
