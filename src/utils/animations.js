
import { gsap } from "gsap";

export const heroAnimation = (root) => {

  if (!root) return () => {};

  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
      defaults: {
        ease: "power4.out",
      },
    });

    // Top information
    tl.fromTo(
      ".hero-top",
      { y: -25, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8 }
    );

    // Intro label
    tl.fromTo(
      ".hero-intro",
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.7 },
      "-=0.35"
    );

    // Headline line-by-line
    tl.fromTo(
      ".hero-line-inner",
      { yPercent: 110, autoAlpha: 0 },
      {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.1,
        stagger: 0.18,
      },
      "-=0.2"
    );

    // Neon outline reveal
    tl.fromTo(
      ".hero-outline",
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 1.1,
        ease: "power3.inOut",
      },
      "-=0.7"
    );

    // Description
    tl.fromTo(
      ".hero-description",
      { y: 35, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.9 },
      "-=0.5"
    );

    // CTA
    tl.fromTo(
      ".hero-cta",
      { x: 45, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.9 },
      "-=0.65"
    );

    // Footer
    tl.fromTo(
      ".hero-footer",
      { y: 15, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.7 },
      "-=0.4"
    );

  }, root);

  return () => ctx.revert();
};
