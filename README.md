# VIJAY KACHARIYA & CO.

### Chartered Accountants · Surat, Gujarat

A professional website for VIJAY KACHARIYA & CO., presenting the firm’s accounting, taxation, audit, and business advisory services.

---

## Website

**Live site:** [vijaykachariyaandco.in](https://vijaykachariyaandco.in)  
**Office:** 210 Yamuna Park, Dabholi Road, Surat, Gujarat – 395004  
**Phone:** +91 8866944023 · **Email:** cmawork2018@gmail.com

## Experience

- Responsive layouts for desktop, tablet, and mobile
- Clear service pages, business information, and enquiry form
- Playfair Display headings with Inter for body text and interface elements
- Sticky primary navigation and an accessible mobile menu
- Subtle scroll reveals and hover feedback, with reduced-motion support
- Custom draggable scrollbar that preserves native page scrolling

## Pages

| Page | Purpose |
| --- | --- |
| `/` | Firm introduction, services, expertise, and contact details |
| `/about` | Practice overview, values, and professional approach |
| `/services` | Service directory |
| `/services/[slug]` | Details for each accounting and advisory service |
| `/industries` | Industries supported by the practice |
| `/team` | Practice and professional information |
| `/contact` | Contact details, enquiry form, and FAQs |
| `/privacy`, `/terms`, `/disclaimer` | Website policies |

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The project uses Next.js App Router, React, TypeScript, and Tailwind CSS 4.

## Production

```bash
npm run build
npm start
```

The production server uses port `3000` by default. Set `PORT` if your host provides a different port.

## Enquiry email configuration

The contact form sends enquiries through SMTP. Configure these server-side environment variables in `.env.local` for local development and in the hosting provider’s environment settings for production:

| Variable | Required | Description |
| --- | --- | --- |
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_USER` | Yes | SMTP account username |
| `SMTP_PASSWORD` | Yes | SMTP account password or app password |
| `SMTP_PORT` | No | SMTP port; defaults to `587` |
| `SMTP_SECURE` | No | Set to `true` when using implicit TLS, such as port `465` |
| `SMTP_FROM` | No | Sender address; defaults to `SMTP_USER` |

Keep credentials on the server and out of source control. If SMTP is not configured, the form returns a message asking visitors to contact the office directly.

## Project structure

```text
src/
├── app/              Routes, shared styles, and the enquiry API
├── components/       Shared layout, page content, and interactive UI
└── lib/              Firm configuration and shared data
public/               Logos and website imagery
```

