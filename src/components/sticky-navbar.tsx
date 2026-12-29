"use client";

import { useEffect } from "react";

export function StickyNavbarState() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const shell = document.querySelector<HTMLElement>(".header-shell");
    const contactBar = document.querySelector<HTMLElement>(".top-info");
    if (!header || !shell || !contactBar) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      header.classList.toggle("has-sticky-nav", window.scrollY >= contactBar.offsetHeight);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
