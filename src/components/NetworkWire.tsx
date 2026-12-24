"use client";

import { useEffect, useRef } from "react";

type Equipment = "tower" | "pole" | "olt" | "splitter" | "phone";

const STOPS: Array<{ section: string; label: string; detail: string; equipment: Equipment; marker: string }> = [
  { section: "top", label: "Tower", detail: "Origin", equipment: "tower", marker: ".eyebrow-location" },
  { section: "work", label: "Work", detail: "Street pole", equipment: "pole", marker: "#work .section-index" },
  { section: "experience", label: "Experience", detail: "OLT node", equipment: "olt", marker: "#experience .section-index" },
  { section: "skills", label: "Skills", detail: "Fiber splitter", equipment: "splitter", marker: "#skills .section-index" },
  { section: "contact", label: "Contact", detail: "Cell phone", equipment: "phone", marker: "#contact .section-index" },
];

function EquipmentIcon({ equipment }: { equipment: Equipment }) {
  const drawings = {
    tower: (
      <>
        <path d="M20 4 9 36h22L20 4Zm-5 23h10m-8-8h6m-11 17h18" />
        <path d="M12 8c-3 2-5 6-5 10m21-10c3 2 5 6 5 10M16 11c-2 2-3 4-3 7m11-7c2 2 3 4 3 7" />
      </>
    ),
    pole: (
      <>
        <path d="M20 5v31M8 12h24M11 12v6h18v-6M13 22h14v8H13zM15 36h10" />
        <path d="M29 14c3 2 5 5 5 8M11 14c-3 2-5 5-5 8" />
      </>
    ),
    olt: (
      <>
        <rect x="7" y="6" width="26" height="29" rx="2" />
        <path d="M7 14h26M7 22h26M7 30h26" />
        <circle cx="11" cy="10" r="1" /><circle cx="15" cy="10" r="1" />
        <circle cx="11" cy="18" r="1" /><circle cx="15" cy="18" r="1" />
        <circle cx="11" cy="26" r="1" /><circle cx="15" cy="26" r="1" />
      </>
    ),
    splitter: (
      <>
        <rect x="13" y="14" width="14" height="12" rx="2" />
        <path d="M3 7h8l7 8m11-8h8l-8 8M3 33h8l7-7m11 7h8l-8-7M20 26v9" />
        <circle cx="20" cy="20" r="2" />
      </>
    ),
    phone: (
      <>
        <rect x="11" y="3" width="18" height="34" rx="4" />
        <path d="M17 8h6M18 32h4" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {drawings[equipment]}
    </svg>
  );
}

export default function NetworkWire() {
  const barRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const packetRef = useRef<HTMLSpanElement>(null);
  const stopRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    let frame = 0;
    const updateRoute = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const rawStops = [0, ...STOPS.slice(1).map((stop) => {
          const target = document.getElementById(stop.section);
          const targetTop = target ? target.getBoundingClientRect().top + window.scrollY : window.scrollY;
          return Math.min(maxScroll, Math.max(0, targetTop - scrollPadding));
        })];
        const minimumGap = Math.min(48, maxScroll / (STOPS.length - 1));
        const scrollStops = rawStops.map((stop, index) => {
          if (index === 0) return stop;
          const latestAllowed = maxScroll - minimumGap * (STOPS.length - 1 - index);
          return Math.min(latestAllowed, Math.max(stop, rawStops[index - 1] + minimumGap));
        });
        const position = Math.min(maxScroll, Math.max(0, window.scrollY));

        let segment = 0;
        while (segment < STOPS.length - 2 && position >= scrollStops[segment + 1]) segment += 1;

        const start = scrollStops[segment];
        const end = scrollStops[segment + 1];
        const fraction = end > start ? Math.min(1, Math.max(0, (position - start) / (end - start))) : 1;
        const progress = (segment + fraction) / (STOPS.length - 1);
        const activeStop = fraction >= 0.98 ? segment + 1 : segment;

        if (fillRef.current) fillRef.current.style.width = `${progress * 100}%`;
        if (packetRef.current) packetRef.current.style.left = `${10 + progress * 80}%`;
        stopRefs.current.forEach((stop, index) => {
          stop?.classList.toggle("is-active", index === activeStop);
          stop?.classList.toggle("is-passed", index < activeStop);
          if (index === activeStop) stop?.setAttribute("aria-current", "location");
          else stop?.removeAttribute("aria-current");
          document.querySelector(STOPS[index].marker)?.classList.toggle("is-live", index === activeStop);
        });
      });
    };

    updateRoute();
    const resizeObserver = new ResizeObserver(updateRoute);
    resizeObserver.observe(document.documentElement);
    window.addEventListener("scroll", updateRoute, { passive: true });
    window.addEventListener("resize", updateRoute);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateRoute);
      window.removeEventListener("resize", updateRoute);
    };
  }, []);

  return (
    <nav className="network-route" ref={barRef} aria-label="Network route to portfolio sections">
      <div className="network-route-inner">
        <div className="route-track" aria-hidden="true"><span ref={fillRef} /></div>
        <span className="route-packet" ref={packetRef} aria-hidden="true" />
        <div className="route-stops">
          {STOPS.map((stop, index) => (
            <a
              className={`route-stop ${index === 0 ? "is-active route-origin" : ""}`}
              href={`#${stop.section}`}
              aria-current={index === 0 ? "location" : undefined}
              aria-label={`${stop.label}: ${stop.detail}`}
              key={stop.section}
              ref={(element) => { stopRefs.current[index] = element; }}
            >
              <span className="route-equipment"><EquipmentIcon equipment={stop.equipment} /></span>
              <span className="route-label">{stop.label}</span>
              <span className="route-detail">{stop.detail}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}