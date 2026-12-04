"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function enableSmoothScroll() {
      const lenis = new Lenis({
        autoRaf: true,
        lerp: 0.072,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: true,
        syncTouchLerp: 0.075,
        allowNestedScroll: "smooth",
        stopInertiaOnNavigate: true,
        respectReducedMotion: false,
        anchors: { offset: -92, lerp: 0.08 },
        prevent: (node) => !!node.closest?.("iframe"),
      });
      window.__lenis = lenis;

      const obs = new MutationObserver(() => {
        document.querySelector("dialog[open], .booking-drawer[open]")
          ? lenis.stop()
          : lenis.start();
      });
      obs.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["open"],
      });

      const root = document.documentElement;
      const onScroll = ({ scroll, progress }) => {
        root.classList.toggle("is-scrolled", scroll > 8);
        root.style.setProperty("--scroll-progress", String(progress || 0));
      };
      lenis.on("scroll", onScroll);

      return () => {
        obs.disconnect();
        lenis.destroy();
        root.style.removeProperty("--scroll-progress");
        window.__lenis = undefined;
      };
    }
    let cleanup;
    function syncViewport() {
      cleanup?.();
      cleanup = desktop.matches ? enableSmoothScroll() : undefined;
    }
    syncViewport();
    desktop.addEventListener("change", syncViewport);
    return () => {
      desktop.removeEventListener("change", syncViewport);
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const lenis = window.__lenis;
    const raf = requestAnimationFrame(() => {
      lenis?.resize();
      if (window.location.hash) {
        lenis?.scrollTo(window.location.hash, { offset: -92, lerp: 0.08 });
      } else if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}
