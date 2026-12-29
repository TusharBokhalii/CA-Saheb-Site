"use client";

import { useEffect, useRef } from "react";

export function CustomScrollbar() {
  const thumbRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const thumb = thumbRef.current;
    if (!thumb) return;

    const root = document.documentElement;
    let frame = 0;
    let scrollRange = 0;
    let thumbTravel = 0;
    let dragStartY = 0;
    let dragStartScroll = 0;
    let dragging = false;

    const measure = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const pageHeight = Math.max(root.scrollHeight, document.body.scrollHeight);
      scrollRange = Math.max(0, pageHeight - viewport);

      if (scrollRange <= 0) {
        thumb.hidden = true;
        return;
      }

      thumb.hidden = false;
      const height = Math.min(viewport, Math.max(38, (viewport * viewport) / pageHeight));
      thumbTravel = Math.max(0, viewport - height);
      const top = (window.scrollY / scrollRange) * thumbTravel;

      thumb.style.height = `${height}px`;
      thumb.style.transform = `translate3d(0, ${top}px, 0)`;
      thumb.setAttribute("aria-valuenow", String(Math.round((window.scrollY / scrollRange) * 100)));
    };

    const scheduleMeasure = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      event.preventDefault();
      dragging = true;
      dragStartY = event.clientY;
      dragStartScroll = window.scrollY;
      thumb.classList.add("is-dragging");
      thumb.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || thumbTravel <= 0) return;
      const delta = event.clientY - dragStartY;
      const nextScroll = Math.min(scrollRange, Math.max(0, dragStartScroll + (delta / thumbTravel) * scrollRange));
      window.scrollTo({ top: nextScroll, behavior: "instant" });
    };

    const stopDragging = (event: PointerEvent) => {
      dragging = false;
      thumb.classList.remove("is-dragging");
      if (thumb.hasPointerCapture(event.pointerId)) thumb.releasePointerCapture(event.pointerId);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const step = Math.max(48, window.innerHeight * 0.12);
      let nextScroll: number | undefined;
      if (event.key === "ArrowDown") nextScroll = window.scrollY + step;
      if (event.key === "ArrowUp") nextScroll = window.scrollY - step;
      if (event.key === "PageDown") nextScroll = window.scrollY + window.innerHeight * 0.85;
      if (event.key === "PageUp") nextScroll = window.scrollY - window.innerHeight * 0.85;
      if (event.key === "Home") nextScroll = 0;
      if (event.key === "End") nextScroll = scrollRange;
      if (nextScroll === undefined) return;
      event.preventDefault();
      window.scrollTo({ top: Math.min(scrollRange, Math.max(0, nextScroll)), behavior: "smooth" });
    };

    thumb.addEventListener("pointerdown", onPointerDown);
    thumb.addEventListener("pointermove", onPointerMove);
    thumb.addEventListener("pointerup", stopDragging);
    thumb.addEventListener("pointercancel", stopDragging);
    thumb.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleMeasure);
    resizeObserver.observe(root);
    resizeObserver.observe(document.body);
    void document.fonts?.ready.then(scheduleMeasure);
    scheduleMeasure();

    return () => {
      thumb.removeEventListener("pointerdown", onPointerDown);
      thumb.removeEventListener("pointermove", onPointerMove);
      thumb.removeEventListener("pointerup", stopDragging);
      thumb.removeEventListener("pointercancel", stopDragging);
      thumb.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      ref={thumbRef}
      className="custom-scrollbar-thumb"
      type="button"
      role="scrollbar"
      aria-label="Page scroll position"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      hidden
    />
  );
}
