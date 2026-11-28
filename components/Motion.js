"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll reveals, count-ups, cursor glow and card tilt. Re-runs on every route change.
export default function Motion() {
  const path = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (el) => {
      if (el.dataset.done || reduce) return;
      el.dataset.done = "1";
      const n = +el.dataset.n, p = el.dataset.p || "", s = el.dataset.s || "";
      let t0;
      const f = (t) => {
        t0 = t0 || t;
        const k = Math.min((t - t0) / 1300, 1);
        el.textContent = p + Math.round(n * (1 - Math.pow(1 - k, 3))) + s;
        if (k < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        e.target.querySelectorAll("[data-n]").forEach(count);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".rv").forEach((el) => { el.classList.remove("in"); io.observe(el); });
    window.scrollTo(0, 0);
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const g = document.getElementById("glow");
    const onMove = (e) => {
      if (g) { g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; }
      const c = e.target.closest && e.target.closest(".card");
      document.querySelectorAll(".card").forEach((x) => { if (x !== c) x.style.transform = ""; });
      if (c && matchMedia("(hover:hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-6px)`;
      }
    };
    addEventListener("pointermove", onMove);
    return () => removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
