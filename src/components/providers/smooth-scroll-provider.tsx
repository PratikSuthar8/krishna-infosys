"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Avoid unnecessary pinned-section recalculations
    // when mobile browser chrome changes viewport height.
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    const desktopPointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let lenis: Lenis | null = null;

    const tick = () => {
      lenis?.raf(performance.now());
    };

    const updateScrollTrigger = () => {
      ScrollTrigger.update();
    };

    function shouldEnableSmoothScroll() {
      return (
        desktopPointer.matches &&
        !reducedMotion.matches &&
        !document.hidden &&
        document.body.style.overflow !== "hidden" &&
        document.body.style.overflowY !== "hidden"
      );
    }

    function destroySmoothScroll() {
      gsap.ticker.remove(tick);

      if (!lenis) return;

      lenis.off("scroll", updateScrollTrigger);
      lenis.destroy();

      lenis = null;
    }

    function initializeSmoothScroll() {
      if (lenis || !shouldEnableSmoothScroll()) {
        return;
      }

      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1,
        syncTouch: false,
        autoRaf: false,
        anchors: false,

        // Preserve native scrolling inside nested panels,
        // including third-party assistant interfaces.
        allowNestedScroll: true,

        prevent: (element) =>
          element.matches(
            "textarea, select, [contenteditable='true']"
          ),
      });

      lenis.on("scroll", updateScrollTrigger);

      // Reuse the existing GSAP animation scheduler.
      // Keep actual elapsed time independent of GSAP's
      // global lag smoothing configuration.
      gsap.ticker.add(tick);

      ScrollTrigger.update();
    }

    function synchronizeSmoothScroll() {
      if (shouldEnableSmoothScroll()) {
        initializeSmoothScroll();
      } else {
        destroySmoothScroll();
      }
    }

    // Observe the existing mobile-navigation scroll lock.
    // Only initialize or destroy when eligibility changes.
    const scrollLockObserver = new MutationObserver(
      synchronizeSmoothScroll
    );

    scrollLockObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    desktopPointer.addEventListener(
      "change",
      synchronizeSmoothScroll
    );

    reducedMotion.addEventListener(
      "change",
      synchronizeSmoothScroll
    );

    document.addEventListener(
      "visibilitychange",
      synchronizeSmoothScroll
    );

    window.addEventListener(
      "pageshow",
      synchronizeSmoothScroll
    );

    window.addEventListener(
      "pagehide",
      destroySmoothScroll
    );

    synchronizeSmoothScroll();

    return () => {
      scrollLockObserver.disconnect();

      desktopPointer.removeEventListener(
        "change",
        synchronizeSmoothScroll
      );

      reducedMotion.removeEventListener(
        "change",
        synchronizeSmoothScroll
      );

      document.removeEventListener(
        "visibilitychange",
        synchronizeSmoothScroll
      );

      window.removeEventListener(
        "pageshow",
        synchronizeSmoothScroll
      );

      window.removeEventListener(
        "pagehide",
        destroySmoothScroll
      );

      destroySmoothScroll();
    };
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
    </MotionConfig>
  );
}
