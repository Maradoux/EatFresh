import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ScrollOverlayProps {
  base: ReactNode;
  overlay: ReactNode;
  stageHeight?: string;
}

export function ScrollOverlay({
  base,
  overlay,
  stageHeight = "100vh",
}: ScrollOverlayProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const overlayY = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  return (
    <div ref={wrapperRef} style={{ position: "relative", height: "200vh" }}>
      <div style={{ position: "sticky", top: 0, height: stageHeight, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>{base}</div>
        <motion.div style={{ position: "absolute", inset: 0, zIndex: 2, y: overlayY }}>
          {overlay}
        </motion.div>
      </div>
    </div>
  );
}