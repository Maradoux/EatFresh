import { useEffect, useState } from "react";
import HeroIngredients from "../layout/IngredientHero";
import { RiArrowRightLine } from "react-icons/ri";
import { Text } from "../ui/ui";
import { ReviewGrid, ReviewSlider } from '../layout/ReviewCard';


export const typographyStyles = {
  displayMd: {
    fontFamily: "var(--font-display)",
    fontSize: "var(--text-3xl)",
    fontWeight: "var(--weight-light)",
    lineHeight: "var(--leading-snug)",
    letterSpacing: "var(--tracking-tight)",
    color: "var(--color-peach)",
  },
  bodySm: {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    lineHeight: "var(--leading-normal)",
    color: "var(--color-text-secondary)",
  },
} as const;

function useWindowWidth() {
  const [width, setWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler, { passive: true });
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}


interface HeroProps {
  headline?: string;
  subheadline?: string;
}

export function Subscribe({
  headline = "Are you ready to EATfresh?",
  subheadline = "Organize Your Order, and Send Us a Message.",
}: HeroProps) {
  const width = useWindowWidth();
  const isDesktop = width >= 1024;
  const isTablet = width >= 768 && width < 1024;
  const isMobile = width < 768;

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: "var(--space-24) var(--space-8)",
      }}
    >
      <HeroIngredients />

      <div
        style={{
          position: "relative",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          marginTop: 0,
          alignItems: "center",
          textAlign: "center",
          // padding: `clamp(90px, 16vh, 150px) var(--space-8) var(--space-16)`,
          pointerEvents: "auto",
          width: "100%"
        }}
      >
        <div
          style={{
            position: "relative",
            zIndex: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            width: "100%",
            maxWidth: isMobile ? "400px" : "900px",
          }}
        >
          <Text
            variant="bodySm"
            style={{
              color: "#f0e0d0",
              letterSpacing: "1px",
              marginBottom: "1rem",
              pointerEvents: "auto",
            }}
          >
            Living fresh is luxury
          </Text>
          <h3
            style={{
              ...typographyStyles.displayMd,
              fontSize: isMobile
                ? "2.2rem"
                : isTablet
                  ? "3.2rem"
                  : "clamp(3rem, 5.5vw, 4.5rem)",
              lineHeight: 1.05,
              marginBottom: "1.4rem",
              color: "#ffffff",
              maxWidth: isMobile ? "340px" : "100%",
              pointerEvents: "auto",
            }}
          >
            <span style={{ color: "#ffffff" }}>{headline}</span>
          </h3>
          <div
            style={{
              display: "block",
              flexDirection: "column",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            <p
              style={{
                color: "#f0e0d0",
                fontSize: "1.05rem",
                maxWidth: "340px",
                marginBottom: "1.6rem",
                lineHeight: 1.6,
                pointerEvents: "auto",
                wordSpacing: "1px",
              }}
            >
              {subheadline}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-3)",
              padding: "6px 22px 6px 6px",
              borderRadius: "50px",
              background: "rgba(166,45,14,0.25)",
              border: "1px solid rgba(166,45,14,0.45)",
              backdropFilter: "blur(10px)",
              pointerEvents: "auto",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 34,
                height: 34,
                borderRadius: "50%",
                backgroundColor: "var(--color-primary)",
                flexShrink: 0,
              }}
            >
              <RiArrowRightLine color="#ffffff" size={18} />
            </span>
            <span
              style={{
                fontSize: "1rem",
                color: "#ffffff",
                fontFamily: "var(--font-display)",
                fontWeight: "var(--weight-semibold)",
              }}
            >
              Order now
            </span>
          </div>
        </div>

        {/* Reviews  */}

        <div
          style={{
            position: "relative",
            marginTop: "100px",
            zIndex: 3,
            width: "100%",
          }}
        >
          {isDesktop ? (
            <ReviewGrid />
          ) : (
            <ReviewSlider />
          )}
        </div>
      </div>
    </section>
  );
}
