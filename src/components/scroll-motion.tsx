"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TEXT = ".chapter-copy > :not(h2), .section-head, .promo > :not(img), .extra > :not(img), .facts > div, .pdp-detail section > :not(dl), .specs > div, .footer-inner > *";

/**
 * Scroll animation for every store page. Content is only hidden once this runs,
 * so the page is complete without JavaScript or with reduced motion.
 * Must be rendered after <main>, so Next has already reset the scroll position.
 */
export function ScrollMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Whatever is on the first screen stays put.
        const below = (selector: string) =>
          gsap.utils
            .toArray<HTMLElement>(selector)
            .filter((el) => el.getBoundingClientRect().top + window.scrollY > window.innerHeight * 0.95);

        // Hero: the product sinks back as you leave it.
        if (document.querySelector(".hero")) {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".hero", start: "top top+=110", end: "bottom top", scrub: 0.6 } })
            .to(".hero-inner", { yPercent: -14, opacity: 0, duration: 0.7 }, 0)
            .to(".hero > img", { yPercent: 14, scale: 1.12, duration: 1 }, 0);
        }

        // Category photos: slow push tied to the scrollbar, then the title rises.
        gsap.utils.toArray<HTMLElement>(".chapter-photo").forEach((photo) => {
          gsap.fromTo(
            photo.querySelector("img"),
            { scale: 1.28, yPercent: -7 },
            { scale: 1.08, yPercent: 3, ease: "none", scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: 0.8 } }
          );
        });
        below(".chapter-copy h2").forEach((h) => {
          gsap.from(h, {
            yPercent: 70,
            clipPath: "inset(-10% -5% 100% -5%)",
            duration: 1.1,
            ease: "expo.out",
            clearProps: "transform,clipPath",
            scrollTrigger: { trigger: h.parentElement, start: "top 88%", once: true },
          });
        });

        // Product cards: the tile wipes open, then its text follows, left to right.
        const cards = below(".pcard");
        const tile = (c: Element) => c.querySelector(".pcard-tile");
        const text = (c: Element) => c.querySelectorAll(":scope > :not(.pcard-tile)");
        cards.forEach((c) => {
          gsap.set(tile(c), { clipPath: "inset(100% 0% 0% 0%)" });
          gsap.set(text(c), { opacity: 0, y: 18 });
        });
        ScrollTrigger.batch(cards, {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            batch.forEach((c, i) => {
              gsap.to(tile(c), { clipPath: "inset(0% 0% 0% 0%)", duration: 1, delay: i * 0.09, ease: "expo.out", clearProps: "clipPath" });
              gsap.to(text(c), { opacity: 1, y: 0, duration: 0.7, delay: 0.25 + i * 0.09, stagger: 0.05, ease: "power3.out", clearProps: "opacity,transform" });
            }),
        });

        // Everything else fades up.
        const rest = below(TEXT);
        gsap.set(rest, { opacity: 0, y: 28 });
        ScrollTrigger.batch(rest, {
          // clamp(): the last items on a page must still be reachable
          start: "clamp(top 94%)",
          once: true,
          onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power3.out", clearProps: "opacity,transform" }),
        });

        if (document.querySelector(".footer-wordmark")) {
          gsap.from(".footer-wordmark", {
            yPercent: 60,
            opacity: 0,
            ease: "none",
            scrollTrigger: { trigger: ".footer", start: "clamp(top 70%)", end: "max", scrub: 0.5 },
          });
        }

        // Filters and "Show more" change the page height, which moves every trigger.
        let timer = 0;
        const resize = new ResizeObserver(() => {
          window.clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
        });
        resize.observe(document.body);
        return () => {
          window.clearTimeout(timer);
          resize.disconnect();
        };
      });
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return null;
}
