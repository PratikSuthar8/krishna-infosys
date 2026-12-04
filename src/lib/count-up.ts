import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates static business statistics when they enter the viewport.
 *
 * Keep the final server-rendered values until the animation starts.
 * Preserve those values when JavaScript is disabled or reduced motion
 * is preferred.
 *
 * Register the returned cleanup function through gsap.context().add()
 * so the original text is restored when the animation context reverts.
 */
export function setupCountUps(scope: Element, start = "top 86%") {
  if (typeof window === "undefined") return;

  const mm = gsap.matchMedia(scope);

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const originalValues: {
      element: HTMLElement;
      text: string | null;
    }[] = [];

    scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals ?? 0);

      if (
        !Number.isFinite(target) ||
        target < 0 ||
        !Number.isInteger(decimals) ||
        decimals < 0 ||
        decimals > 20
      ) {
        return;
      }

      const format = (value: number) =>
        decimals > 0
          ? value.toFixed(decimals)
          : Math.round(value).toLocaleString("en-IN");

      originalValues.push({
        element: el,
        text: el.textContent,
      });

      const counter = { value: 0 };

      gsap.to(counter, {
        value: target,
        duration: 1.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
        onStart: () => {
          el.textContent = format(0);
        },
        onUpdate: () => {
          el.textContent = format(counter.value);
        },
        onComplete: () => {
          el.textContent = format(target);
        },
      });
    });

    return () => {
      for (const { element, text } of originalValues) {
        element.textContent = text;
      }
    };
  });

  return () => mm.revert();
}
