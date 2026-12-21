import { useEffect, useState, useRef } from "react";
import { motion,useMotionValue, animate  } from "framer-motion";
import TextElement from "../../Components/text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";


export default function FramerAutoplayCarousel({
  cards,
  duration = 3000,
}) {
  const { mediaquery } = queryParamsStore.state;
  const isDesktop = useMediaQuery("(min-width: 56.25em)");
  const isMobile = mediaquery === "mobile";

  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const containerRef = useRef(null);
  const x = useMotionValue(0);

  // Slide animation
  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.offsetWidth;
    animate(x, -index * width, {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  }, [index, x]);

  // Autoplay
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % cards.length);
    }, duration);

    return () => clearInterval(interval);
  }, [isHovered, duration, cards.length]);

  return (
    <div
      className="relative overflow-hidden rounded-lg"
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* SLIDER TRACK */}
      <motion.div
        className="flex"
        style={{ x }}
      >
        {cards.map((card) => {
          const texts = card.section_elements.filter((el) =>
            ["text", "list", "rating"].includes(el.type)
          );

          const height =
            !isDesktop || isMobile
              ? (card.mobileStyles.height ?? "20") + "vh"
              : (card.styles.height ?? "42") + "vh";

          return (
            <div
              key={card.id}
              className="flex-shrink-0 flex items-center justify-center"
              style={{
                width: "100%",
                minHeight: height,
                paddingBlock:
                  isMobile || !isDesktop
                    ? (card.mobileStyles.paddingBlock ?? 0) + "px"
                    : (card.styles.paddingBlock ?? 0) + "px",
                paddingInline:
                  isMobile || !isDesktop
                    ? (card.mobileStyles.paddingInline ?? 0) + "px"
                    : (card.styles.paddingInline ?? 0) + "px",
                
                borderRadius:
                  isMobile || !isDesktop
                    ? (card.mobileStyles.borderRadius ?? 0) + "px"
                    : (card.styles.borderRadius ?? 0) + "px",
              }}
            >
              <div >
                {texts.map((text) => (
                  <TextElement
                    key={text.id}
                    element={text}
                    id={text.id}
                    mainsection={card.section_id}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* PREVIOUS */}
      <button
        onClick={() => setIndex((i) => Math.max(0, i - 1))}
        disabled={index === 0}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/70 hover:scale-110 disabled:opacity-40"
      >
        ←
      </button>

      {/* NEXT */}
      <button
        onClick={() => setIndex((i) => Math.min(cards.length - 1, i + 1))}
        disabled={index === cards.length - 1}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/70 hover:scale-110 disabled:opacity-40"
      >
        →
      </button>

      {/* DOTS */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

