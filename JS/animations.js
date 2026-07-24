export class HomepageAnimations {
  constructor(lenis) {
    this.lenis = lenis.getLenisInstance();

    this.mm = gsap.matchMedia();
    this.orientation = null;

    this.init();
  }

  init() {
    this.setOrientation();
    this.deliveredVideoScroll();
    this.scrollToNextSection();
    this.heroSectionAnimation();
    this.goalsSectionAnimation();
    this.bowlSectionAnimation();
    this.actionSectionAnimation();
    this.markersAnimation();
    this.joinSectionAnimation();
  }

  setOrientation() {
    this.mm.add(
      {
        isLandscape: "(orientation: landscape)",
        isPortrait: "(orientation: portrait)",
      },
      (context) => {
        this.orientation = context.conditions.isLandscape ? "landscape" : "portrait";
      },
    );
  }

  flipVideoAnimation() {
    document.querySelectorAll("[data-flip-video]").forEach((element) => {
      const key = element.dataset.flipVideo;

      let wrapperElements = document.querySelectorAll(`[data-flip-wrapper='${key}']`);
      let targetEl = document.querySelector(`[data-flip-target='${key}']`);

      let tl;

      const flipTimeline = () => {
        if (this.orientation === "portrait") {
          return;
        }

        if (tl) {
          tl.kill();
          gsap.set(targetEl, { clearProps: "all" });
        }

        tl = gsap
          .timeline({
            onComplete: () => {
              window.adjustVideoSizing();
            },
            scrollTrigger: {
              trigger: wrapperElements[0],
              start: this.orientation === "portrait" ? "top 60%" : "top 50%",
              endTrigger: wrapperElements[1],
              end: this.orientation === "portrait" ? "top top" : "top 10%",
              scrub: 1,
              refreshPriority: 6,
              invalidateOnRefresh: true,

              // markers: true,
            },
          })

          .add(
            Flip.fit(
              targetEl,
              wrapperElements[1],

              {
                ease: "none",
                duration: 1,
              },
              0,
            ),
          );
      };

      flipTimeline();

      let resizeTimer;
      window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          flipTimeline();
          ScrollTrigger.refresh();
        }, 200);
      });
    });
  }

  markersAnimation() {
    this.mm.add(
      {
        isLandscape: "(orientation: landscape)",
        isPortrait: "(orientation: portrait)",
      },
      (context) => {
        const { isLandscape } = context.conditions;

        if (!isLandscape) {
          return;
        }

        const markers = Array.from(document.querySelector(".markers-inner").children);
        const sections = document.querySelectorAll("[data-marker]");
        const endSection = document.querySelector("[data-marker-end]");

        const basePath = "M0.5 1H31.5";
        const baseColor = "#FFFFFF80";
        const targetPath = "M0.5 4.22581C4.61596 8.8857 11.884 8.8857 16 4.22581L16.3519 3.91083C20.6997 0.0192925 27.3178 0.156903 31.5 4.22581";
        const targetColor = "#f4783e";

        sections.forEach((section, index) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top 40%",
            end: "bottom 40%",
            onEnter: () => {
              markers.forEach((marker) => {
                if (marker.classList.contains("is--active")) {
                  const [text, line] = marker.children;
                  gsap.to(text, { color: baseColor, opacity: 0.5 });
                  gsap.to(line.querySelector("path"), { stroke: baseColor, strokeOpacity: 0.5, morphSVG: basePath });
                  marker.classList.remove("is--active");
                }
              });

              const currentMarker = markers[index];
              const [currentText, currentLine] = currentMarker.children;

              gsap.to(currentText, { color: targetColor, opacity: 1 });
              gsap.to(currentLine.querySelector("path"), { stroke: targetColor, strokeOpacity: 1, morphSVG: targetPath });
              currentMarker.classList.add("is--active");
            },
            onLeaveBack: () => {
              markers.forEach((marker) => {
                if (marker.classList.contains("is--active")) {
                  const [text, line] = marker.children;
                  gsap.to(text, { color: baseColor, opacity: 0.5 });
                  gsap.to(line.querySelector("path"), { stroke: baseColor, strokeOpacity: 0.5, morphSVG: basePath });
                  marker.classList.remove("is--active");
                }
              });

              const currentMarker = markers[index - 1];
              const [currentText, currentLine] = currentMarker.children;

              gsap.to(currentText, { color: targetColor, opacity: 1 });
              gsap.to(currentLine.querySelector("path"), { stroke: targetColor, strokeOpacity: 1, morphSVG: targetPath });
              currentMarker.classList.add("is--active");
            },
          });
        });

        ScrollTrigger.create({
          trigger: endSection,
          start: "top 40%",
          end: "bottom 40%",
          toggleActions: "play none none reverse",
          animation: gsap.to(markers, { autoAlpha: 0, duration: 0.5 }),
        });
      },
    );
  }

  heroSectionAnimation() {
    this.mm.add(
      {
        isLandscape: "(orientation: landscape)",
        isPortrait: "(orientation: portrait)",
      },
      (context) => {
        const { isLandscape } = context.conditions;

        if (!isLandscape) {
          return;
        }

        const hero = document.querySelector(".hero");
        const heroChildren = Array.from(hero.children);

        ScrollTrigger.create({
          trigger: hero,
          start: "clamp(top top)",
          end: "bottom 40%",
          pin: true,
          pinSpacing: false,
          scrub: true,
          refreshPriority: 10,
          animation: gsap.to(heroChildren, { autoAlpha: 0, y: 30 }),
        });
      },
    );
  }

  joinSectionAnimation() {
    const section = document.querySelector(".join");
    const header = document.querySelector(".join-header");
    const headerChildren = Array.from(header.children);

    const slider = document.querySelector(".join-slider");
    const sliderItems = slider.querySelectorAll(".join-slider__element");

    const veggies = document.querySelectorAll(".join-floating__img");

    ScrollTrigger.create({
      trigger: header,
      start: "top 90%",
      end: "bottom 40%",
      toggleActions: "play none none reverse",
      refreshPriority: 4,
      animation: gsap.from(headerChildren, { autoAlpha: 0, y: 30, stagger: 0.05, duration: 1.2, ease: "EA-ease" }),
    });

    ScrollTrigger.create({
      trigger: slider,
      start: "top 100%",
      end: "bottom 40%",
      toggleActions: "play none none reverse",
      refreshPriority: 4,
      animation: gsap.fromTo(sliderItems, { autoAlpha: 0, x: 300 }, { autoAlpha: 1, x: 0, stagger: 0.1, ease: "power4.out", duration: 1.5, clearProps: "all" }),
    });

    ScrollTrigger.create({
      trigger: section,
      start: "top 60%",
      end: "top 10%",
      toggleActions: "play none none reverse",
      animation: gsap.from(veggies, { autoAlpha: 0, translateZ: 300, stagger: { from: "random", each: 0.05 }, ease: "EA-ease", duration: 1.2 }),
    });
  }

  goalsSectionAnimation() {
    const goals = document.querySelector(".goals");
    const header = goals.querySelector(".goals-header");
    const goalsAccordionItems = goals.querySelectorAll(".accordion-css__main-wrappper");

    ScrollTrigger.create({
      trigger: goals,
      start: "top 100%",
      end: "bottom 40%",
      toggleActions: "play none none reverse",
      refreshPriority: 8,
      animation: gsap.from(goalsAccordionItems, { y: 150, stagger: 0.08, duration: 1.2, ease: "EA-ease" }),
    });

    ScrollTrigger.create({
      trigger: header,
      start: "top 100%",
      end: "bottom 100%",
      toggleActions: "play none none reverse",
      refreshPriority: 8,
      animation: gsap.from(header, { autoAlpha: 0, x: -50, duration: 1.2, ease: "EA-ease" }),
    });
  }

  bowlSectionAnimation() {
    const bowl = document.querySelector(".bowl");

    ScrollTrigger.create({
      trigger: bowl,
      start: "bottom 60%",
      end: "bottom 10%",
      scrub: true,
      refreshPriority: 7,
      animation: gsap.to(bowl, { autoAlpha: 0 }),
    });
  }

  actionSectionAnimation() {
    this.mm.add(
      {
        isLandscape: "(orientation: landscape)",
        isPortrait: "(orientation: portrait)",
      },
      (context) => {
        const { isLandscape } = context.conditions;

        const section = document.querySelector(".action");
        const svg = isLandscape ? section.querySelector("svg.is--landscape") : section.querySelector("svg.is--portrait");
        const content = section.querySelector(".action-content");
        const contentChildren = Array.from(content.children);

        if (isLandscape) {
          this.flipVideoAnimation();

          // ScrollTrigger.create({
          //   trigger: section,
          //   start: "top 0%",
          //   end: "bottom 0%",
          //   pin: true,
          //   refreshPriority: 5,
          // });
        }

        ScrollTrigger.create({
          trigger: content,
          start: "top 80%",
          end: "bottom 100%",
          toggleActions: "play none none reverse",
          refreshPriority: 6,
          animation: gsap.from(contentChildren, { autoAlpha: 0, y: 30, stagger: 0.08, duration: 1.2, ease: "EA-ease" }),
        });
      },
    );
  }

  scrollToNextSection() {
    this.mm.add(
      {
        isLandscape: "(orientation: landscape)",
        isPortrait: "(orientation: portrait)",
      },
      (context) => {
        const { isLandscape } = context.conditions;

        if (!isLandscape) return;

        const sections = document.querySelectorAll("[data-scroll-next]");

        sections.forEach((section) => {
          const targetSection = document.querySelector(section.dataset.scrollNext);

          ScrollTrigger.create({
            trigger: section,
            start: "clamp(8% 0%)",
            refreshPriority: 11,
            onEnter: () => {
              this.lenis.scrollTo(targetSection, { duration: 1.2 });
            },
          });
        });
      },
    );
  }

  deliveredVideoScroll() {
    const video = document.querySelector(".delivered-video__single");
    if (!video) return;

    try {
      video.pause();
    } catch (_) {}

    const playFromStart = () => {
      video.currentTime = 0;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    };

    const reset = () => {
      try {
        video.pause();
      } catch (_) {}
      video.currentTime = 0;
    };

    ScrollTrigger.create({
      trigger: video,
      start: "top 100%",
      end: "bottom 0%",
      invalidateOnRefresh: true,
      onEnter: playFromStart,
      onEnterBack: playFromStart,
      onLeave: reset,
      onLeaveBack: reset,
      refreshPriority: 9,
    });
  }
}
