import { useState, useEffect, type CSSProperties } from "react";
import { motion, type PanInfo } from "framer-motion";
import { RiArrowRightLine } from "react-icons/ri";

interface CardImages {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  src: string;
}

const cardImages: CardImages[] = [
  {
    id: 1,
    title: "Professional",
    subtitle: "Fuel Your Hustle",
    buttonText: "View Meals",
    src: "src/assets/images/design-2.avif",
  },
  {
    id: 2,
    title: "Family",
    subtitle: "Meals everyone loves",
    buttonText: "Explore",
    src: "src/assets/images/design-1.avif",
  },
  {
    id: 3,
    title: "Fitness",
    subtitle: "Built for performance",
    buttonText: "See Menu",
    src: "src/assets/images/design-3.avif",
  },
];

function useWindowWidth(): number {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return width;
}

export function LifeStyle() {
  const [currentIndex, setCurrentIndex] = useState<number>(1);
  const width = useWindowWidth();

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : cardImages.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < cardImages.length - 1 ? prev + 1 : 0));
  };

  // Drag/Swipe handler to navigate between cards naturally
  const handleDragEnd = (_event: any, info: PanInfo) => {
    const threshold = 50; // drag distance required to trigger transition
    if (info.offset.x < -threshold) {
      handleNext();
    } else if (info.offset.x > threshold) {
      handlePrev();
    }
  };

  const isSm = width >= 640;
  const isLg = width >= 1024;

  const cardWidth = isLg ? "700px" : isSm ? "4000px" : "85vw";
  const containerPadding = isSm ? "0 64px" : "0 16px";

  const [hoveredDot, setHoveredDot] = useState<number | null>(null);

  return (
    <section
      style={{
        position: "relative",
        padding: "var(--space-4) var(--space-8) 0",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          position: "relative",
          display: isSm ? "none" : "flex",
          zIndex: 5,
          textAlign: "center",
          marginBottom: "var(--space-2)",
          minHeight: "clamp(70px,12vh,130px)",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -28 }}
          transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
          style={{
            margin: 0,
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.2rem, 4vw, 3.8rem)",
            fontWeight: 300,
            color: "#ffffff",
            lineHeight: 1.1,
            maxWidth: isSm ? "500px" : "680px",
          }}
        >
          Designed for Your Taste, Built for Your Day.
        </motion.h1>
      </div>

      <div style={{ position: "relative", userSelect: "none" }}>
        {/* CARD CONTAINER */}
        <div
          style={
            {
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              maxWidth: "900x",
              height: "500px",
            } as CSSProperties
          }
        >
          {cardImages.map((item, index) => {
            const total = cardImages.length;

            // Calculate relative offset dynamically wrapping around boundaries
            let offset = index - currentIndex;
            if (offset > 1) offset -= total;
            if (offset < -1) offset += total;

            const isCenter = offset === 0;

            return (
              <motion.div
                key={item.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                style={
                  {
                    position: "absolute",
                    width: cardWidth,
                    height: "330px",
                    zIndex: isCenter ? 20 : 10 - Math.abs(offset),
                    cursor: "grab",
                  } as CSSProperties
                }
                animate={{
                  x: offset * (isLg ? 400 : isSm ? 380 : width * 0.9),
                  scale: isCenter ? 1.05 : 0.85,
                  opacity: isCenter ? 1 : 0.45,
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
              >
                <div
                  style={
                    {
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "12px",
                      border: "10px solid rgba(196, 145, 154, 0.22)",
                      borderRadius: "20px",
                      padding: "30px",
                      transition: "all 0.4s ease-in-out",
                      position: "relative",
                      overflow: "hidden",
                      background: isCenter
                        ? "rgba(34, 14, 16, 0.85)"
                        : "rgba(255, 255, 255, 0.03)",
                      // Dynamic blur: Side cards are deeply blurred, middle card is crystal clear
                      filter: isCenter ? "none" : "blur(4px)",
                      backdropFilter: isCenter ? "none" : "blur(12px)",
                      WebkitBackdropFilter: isCenter ? "none" : "blur(12px)",
                      boxShadow: isCenter
                        ? "0 12px 24px -10px rgba(218, 185, 113, 0.15)"
                        : "none",
                    } as CSSProperties
                  }
                >
                  <img
                    src={item.src}
                    alt={item.subtitle}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      zIndex: 0,
                    }}
                  />

                  <div
                    style={{
                      position: "absolute",
                      left: 25,
                      bottom: 20,
                      zIndex: 2,
                    }}
                  >
                    <h2
                      style={{
                        fontSize: isSm ? "3rem" : "1.7rem",
                        color: "#fff",
                        marginBottom: "2px",
                      }}
                    >
                      {item.title}
                    </h2>

                    <p
                      style={{
                        fontSize: "0.8rem",
                        color: "#ddd",
                        marginBottom: "4px",
                      }}
                    >
                      {item.subtitle}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "var(--space-3)",
                        width: "150px",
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
                          width: 29,
                          height: 29,
                          borderRadius: "50%",
                          backgroundColor: "var(--color-primary)",
                          flexShrink: 0,
                        }}
                      >
                        <RiArrowRightLine color="#ffffff" size={17} />
                      </span>
                      <span
                        style={{
                          fontSize: "0.9rem",
                          color: "#ffffff",
                          fontFamily: "var(--font-display)",
                          fontWeight: "var(--weight-light)",
                        }}
                      >
                        View Menu
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* INDICATOR DOTS */}
        <div
          style={
            {
              display: "flex",
              justifyContent: "center",
              gap: "8px",
            } as CSSProperties
          }
        >
          {cardImages.map((_, index) => {
            const isActive = index === currentIndex;
            const isDotHovered = hoveredDot === index;

            return (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                onMouseEnter={() => setHoveredDot(index)}
                onMouseLeave={() => setHoveredDot(null)}
                style={
                  {
                    height: "8px",
                    width: isActive ? "52px" : "8px",
                    borderRadius: "9999px",
                    display: isSm ? "none" : "flex",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "all 0.3s ease-in-out",
                    backgroundColor: isActive
                      ? "var(--color-primary)"
                      : isDotHovered
                        ? "rgba(255, 255, 255, 0.6)"
                        : "rgba(255, 255, 255, 0.2)",
                  } as CSSProperties
                }
                aria-label={`Go to card ${index + 1}`}
              />
            );
          })}
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 5,
            textAlign: "center",
            padding: "var(--space-4) var(--space-8) 0",
            marginBottom: "var(--space-8)",
            minHeight: "clamp(80px,12vh,130px)",
            display: isSm ? "flex" : "none",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28 }}
            transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
            style={{
              margin: 0,
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 4vw, 3.8rem)",
              fontWeight: 300,
              color: "#ffffff",
              lineHeight: 1.1,
              maxWidth: "680px",
            }}
          >
            Designed for Your Taste, Built for Your Day.
          </motion.h1>
        </div>
      </div>
    </section>
  );
}
