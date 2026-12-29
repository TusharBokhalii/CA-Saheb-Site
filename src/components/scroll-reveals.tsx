"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll<HTMLElement>([
      ".landing-page > section:not(.landing-hero)",
      ".landing-heading",
      ".landing-service-card",
      ".landing-why-grid article",
      ".landing-process-grid article",
      ".landing-principles-grid article",
      ".landing-focus-card",
      ".landing-insight-card",
      ".landing-contact-grid > *",
      ".inner-hero-copy h1",
      ".inner-hero-copy > p",
      ".inner-body section",
      ".inner-body article",
      ".policy-page-content > *",
    ].join(","));

    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    targets.forEach((target, index) => {
      target.classList.add("scroll-reveal");
      if (target.matches(".landing-service-card, .landing-why-grid article, .landing-process-grid article, .landing-principles-grid article, .landing-focus-card, .landing-insight-card")) {
        target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 45}ms`);
      }
      observer.observe(target);
    });
    document.documentElement.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
