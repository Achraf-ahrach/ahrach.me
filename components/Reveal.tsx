"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Fades in elements marked data-reveal as they scroll into view. Elements are hidden only
 * from here, so the page stays complete without JavaScript or with reduced motion.
 */
export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (element) => element.getBoundingClientRect().top > innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything already scrolled past, such as after a jump to a section, shows at once.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.classList.remove("waiting");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const element of waiting) {
      element.classList.add("waiting");
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of waiting) element.classList.remove("waiting");
    };
  }, [pathname]);

  return null;
}
