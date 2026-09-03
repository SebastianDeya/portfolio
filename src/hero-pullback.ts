import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initHeroPullback() {
  const hero = document.querySelector<HTMLElement>(".hero");
  const heroInner = document.querySelector<HTMLElement>(".hero-inner");
  const heroBg = document.querySelector<HTMLElement>(".hero-bg");
  const about = document.querySelector<HTMLElement>(".about");
  const aboutMain = document.querySelector<HTMLElement>(".about-main");
  const aboutSide = document.querySelector<HTMLElement>(".about-side");
  if (!hero || !heroInner || !heroBg || !about || !aboutMain || !aboutSide) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    // pulls "about" up so it overlaps the pinned hero exactly during the reveal,
    // then settles back into normal flow once the pin releases (pinSpacing cancels this out)
    gsap.set(hero, { zIndex: 1 });
    gsap.set(about, {
      position: "relative",
      zIndex: 5,
      marginTop: "-100vh",
      background: "var(--bg) linear-gradient(to bottom, transparent, rgba(255, 107, 26, 0.03) 40%, transparent)",
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: () => "+=" + window.innerHeight,
        scrub: 0.6,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(heroInner, { opacity: 0, filter: "blur(18px)", scale: 1.04, ease: "none", duration: 0.55 }, 0)
      .to(heroBg, { opacity: 0, scale: 1.1, ease: "none", duration: 0.55 }, 0)
      .fromTo(
        aboutMain,
        { xPercent: -70, opacity: 0 },
        { xPercent: 0, opacity: 1, ease: "none", duration: 0.6 },
        0.4
      )
      .fromTo(
        aboutSide,
        { xPercent: 70, opacity: 0 },
        { xPercent: 0, opacity: 1, ease: "none", duration: 0.6 },
        0.4
      );

    return () => {
      gsap.set(hero, { clearProps: "zIndex" });
      gsap.set(about, { clearProps: "position,zIndex,marginTop,background" });
      gsap.set([heroInner, heroBg, aboutMain, aboutSide], { clearProps: "all" });
    };
  });

  mm.add("(max-width: 767px)", () => {
    gsap.fromTo(
      about,
      { opacity: 0.7, y: 24 },
      {
        opacity: 1,
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: about,
          start: "top 95%",
          end: "top 55%",
          scrub: 0.6,
        },
      }
    );
  });
}
