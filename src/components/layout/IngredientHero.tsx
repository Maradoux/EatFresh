import { motion } from "framer-motion";

type Direction =
  | "left"
  | "right"
  | "top"
  | "bottom"
  | "left-top"
  | "left-bottom"
  | "right-top"
  | "right-bottom";

interface Ingredient {
  id: number;
  src: string;
  alt: string;
  pos: React.CSSProperties;
  from: Direction;
  offset?: number;
  size?: number;
  rotate?: number;
}

const Ingredient: Ingredient[] = [
  {
    id: 1,
    src: "./src/assets/images/veg-1.png", // leaf
    alt: "Tomato",
    pos: { top: "22%", left: "5%" },
    from: "left-top",
    rotate: -15,
  },
  {
    id: 2,
    src: "./src/assets/images/veg-2.png", // tomato
    alt: "",
    pos: { top: "7%", left: "15%" },
    from: "left",
    size: 100,
  },
  {
    id: 3,
    src: "./src/assets/images/veg-3.png", // large leaf / basil
    alt: "Basil leaf",
    pos: { top: "27%", left: "15%" },
    from: "left-bottom",
    rotate: 10,
    size: 120,
  },
  {
    id: 4,
    src: "./src/assets/images/veg-4.png", // small herb leaf cluster
    alt: "",
    pos: { top: "25%", left: "25%" },
    from: "bottom",
    rotate: -5,
    size: 30,
  },
  {
    id: 5,
    src: "./src/assets/images/veg-5.png", // chili / herb top-center
    alt: "Herb",
    pos: { top: "10%", left: "35%" },
    from: "top",
    rotate: 20,
    size: 40,
  },
  {
    id: 6,
    src: "./src/assets/images/veg-6.png", // small dark berry / orb
    alt: "",
    pos: { top: "1%", left: "44%" },
    from: "top",
    size: 70,
  },
  {
    id: 7,
    src: "./src/assets/images/veg-7.png", // tiny green herb
    alt: "",
    pos: { top: "5%", left: "53%" },
    from: "top",
    size: 60,
    rotate: -10,
  },
  {
    id: 8,
    src: "./src/assets/images/veg-8.png", // dark orb right
    alt: "",
    pos: { top: "10%", right: "30%" },
    from: "right",
    size: 40,
  },
  {
    id: 9,
    src: "./src/assets/images/veg-9.png", // white radish / turnip
    alt: "Radish",
    pos: { top: "8%", right: "10%" },
    from: "right-top",
    size: 120,
    rotate: 5,
  },
  {
    id: 10,
    src: "./src/assets/images/veg-10.png", // tall green plant / vine
    alt: "Plant",
    pos: { top: "25%", right: "15%" },
    from: "right-top",
    size: 100,
    rotate: -8,
  },
  {
    id: 11,
    src: "./src/assets/images/veg-11.png", // broccoli / herb bottom-right
    alt: "Broccoli",
    pos: { top: "20%", right: "9%" },
    from: "right-bottom",
    size: 30,
    rotate: 12,
  },
];

function getInitialOffset(
  from: Direction,
  offset: number,
): { x: number; y: number } {
  const O = offset;
  const map: Record<Direction, { x: number; y: number }> = {
    left: { x: -6, y: 0 },
    right: { x: O, y: 0 },
    top: { x: 0, y: -O },
    bottom: { x: 0, y: O },
    "left-top": { x: -O, y: -O },
    "left-bottom": { x: -O, y: O },
    "right-top": { x: O, y: -O },
    "right-bottom": { x: O, y: O },
  };
  return map[from];
}

function IngredientItem({ item, index }: { item: Ingredient; index: number }) {
  const size = item.size ?? 100;
  const offset = item.offset ?? 120;
  const rotate = item.rotate ?? 0;

  const { x, y } = getInitialOffset(item.from, offset);

  const entranceDelay = 0.1 + index * 0.08;
  y;
  const floatY = 6 + (index % 3) * 3;
  const floatDur = 2.8 + (index % 4) * 0.4;
  const floatDelay = (index * 0.25) % floatDur;

  return (
    <motion.div
      style={{
        position: "absolute",
        ...item.pos,
        width: size,
        height: size,
        // zIndex: 1,
        pointerEvents: "none",
      }}
      initial={{
        opacity: 0,
        x,
        y,
        rotate: rotate + (x > 0 ? 15 : x < 0 ? -15 : 0),
        scale: 0.75,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: [0, -floatY, 0, floatY, 0],
        rotate,
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.55, delay: entranceDelay, ease: "easeOut" },
        x: { duration: 0.75, delay: entranceDelay, ease: [0.16, 1, 0.3, 1] },
        rotate: {
          duration: 0.75,
          delay: entranceDelay,
          ease: [0.16, 1, 0.3, 1],
        },
        scale: {
          duration: 0.75,
          delay: entranceDelay,
          ease: [0.16, 1, 0.3, 1],
        },
      }}
    >
      <img
        src={item.src}
        alt={item.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.55))",
        }}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
    </motion.div>
  );
}

export function HeroIngredients() {
  const blurredIds = [1, 4, 5, 6, 8, 11];

  const backgroundItems = Ingredient.filter((item) =>
    blurredIds.includes(item.id),
  );
  const foregroundItems = Ingredient.filter(
    (item) => !blurredIds.includes(item.id),
  );

  return (
    <>
      <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
        {backgroundItems.map((item, i) => (
          <IngredientItem key={item.id} item={item} index={i} />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "absolute", inset: 0, zIndex: 3 }}>
        {foregroundItems.map((item, i) => (
          <IngredientItem key={item.id} item={item} index={i} />
        ))}
      </div>
    </>
  );
}

export default HeroIngredients;
