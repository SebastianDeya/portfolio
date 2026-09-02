import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { OrbHandle } from "./orb";

gsap.registerPlugin(ScrollTrigger);

interface AnchorConfig {
  x: string;
  y: string;
  scale: number;
  opacity: number;
}

const ANCHORS: Record<string, AnchorConfig> = {
  center: { x: "50vw", y: "50vh", scale: 1, opacity: 1 },
  right: { x: "82vw", y: "42vh", scale: 0.48, opacity: 0.85 },
  left: { x: "18vw", y: "42vh", scale: 0.48, opacity: 0.85 },
};

const MOBILE_ANCHORS: Record<string, AnchorConfig> = {
  center: { x: "50vw", y: "16vh", scale: 0.85, opacity: 1 },
  right: { x: "78vw", y: "9vh", scale: 0.4, opacity: 0.8 },
  left: { x: "22vw", y: "9vh", scale: 0.4, opacity: 0.8 },
};

function applyAnchor(root: HTMLElement, key: keyof typeof ANCHORS) {
  const table = window.innerWidth < 720 ? MOBILE_ANCHORS : ANCHORS;
  const target = table[key];
  root.style.setProperty("--orb-x", target.x);
  root.style.setProperty("--orb-y", target.y);
  root.style.setProperty("--orb-scale", String(target.scale));
  root.style.setProperty("--orb-opacity", String(target.opacity));
}

export function initScrollCompanion(orbRoot: HTMLElement, orb: OrbHandle) {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-orb-anchor]"));

  applyAnchor(orbRoot, "center");

  sections.forEach((section) => {
    const key = section.dataset.orbAnchor as keyof typeof ANCHORS;

    ScrollTrigger.create({
      trigger: section,
      start: "top 65%",
      onEnter: () => {
        applyAnchor(orbRoot, key);
        orb.setPulse(0.7);
      },
      onEnterBack: () => {
        applyAnchor(orbRoot, key);
        orb.setPulse(0.7);
      },
      onLeave: () => orb.setPulse(0.15),
      onLeaveBack: () => orb.setPulse(0.15),
    });
  });

  window.addEventListener("resize", () => {
    const current = sections.find(
      (s) => s.getBoundingClientRect().top < window.innerHeight * 0.65 && s.getBoundingClientRect().bottom > 0
    );
    applyAnchor(orbRoot, (current?.dataset.orbAnchor as keyof typeof ANCHORS) ?? "center");
  });
}
