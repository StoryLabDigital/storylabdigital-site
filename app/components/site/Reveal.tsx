"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections in as they scroll into view.
 * Content is visible by default: an element is only hidden ("armed") once this
 * script is running and the element is below the fold, so a missed script,
 * a slow load or a client-side navigation can never leave content invisible.
 * Runs again on every route change.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (!items.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-in");
      } else {
        el.setAttribute("data-armed", "");
        io.observe(el);
      }
    });

    // Safety net: whatever is still waiting after a few seconds is shown anyway.
    const fallback = window.setTimeout(() => {
      document.querySelectorAll("[data-reveal][data-armed]:not(.is-in)").forEach((el) => el.classList.add("is-in"));
    }, 4000);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}
