"use client";

import { useEffect, useRef } from "react";
import { runIntro } from "@/lib/intro-scene";

const KEY = "hog-intro";
const DPI_FROM = 400;
const DPI_TO = 35000;

/**
 * Runs before first paint. The loader is only ever visible when this sets data-intro,
 * so it never shows without JavaScript, with reduced motion, or twice in one visit.
 */
const GATE = `try{if(!sessionStorage.getItem("${KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="on"}catch(e){}`;

export function Intro() {
  const host = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLSpanElement>(null);
  const skip = useRef<() => void>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "on" || !host.current) return;

    const scene = runIntro(host.current, {
      onProgress: (p) => {
        // DPI doubles at a steady rate, the way the steps on a mouse do.
        const dpi = DPI_FROM * (DPI_TO / DPI_FROM) ** p;
        if (figure.current) figure.current.textContent = (p < 1 ? Math.round(dpi / 50) * 50 : DPI_TO).toLocaleString("en");
      },
      onReveal: () => { root.dataset.intro = "reveal"; },
      onDone: () => {
        root.dataset.intro = "done";
        try { sessionStorage.setItem(KEY, "1"); } catch {}
      },
    });
    skip.current = scene.skip;

    // Scrolling or pressing a key means "let me in".
    window.addEventListener("wheel", scene.skip, { passive: true });
    window.addEventListener("touchmove", scene.skip, { passive: true });
    window.addEventListener("keydown", scene.skip);
    return () => {
      window.removeEventListener("wheel", scene.skip);
      window.removeEventListener("touchmove", scene.skip);
      window.removeEventListener("keydown", scene.skip);
      scene.stop();
    };
  }, []);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE }} />
      <div ref={host} className="intro">
        <p className="sr-only" role="status">Loading House of Gaming</p>
        <p className="intro-dpi" aria-hidden="true"><span ref={figure}>400</span> <small>DPI</small></p>
        <button type="button" className="intro-skip" onClick={() => skip.current?.()}>Skip</button>
      </div>
    </>
  );
}
