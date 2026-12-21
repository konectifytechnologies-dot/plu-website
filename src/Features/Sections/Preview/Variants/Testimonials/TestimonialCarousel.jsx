import { Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious  } from "@/components/ui/cardslide";
import { useState, useEffect } from "react";
import TextElement from "../../Components/text-element";
import ClickSubsection from "../../Components/ClickSubsection";
import { useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";



export default function TestimonialCarousel({cards,justifyContent,duration = 5000}) {
  const params = useSnapshot(queryParamsStore)
  const { mediaquery } = params?.state;
  const isDesktop = useMediaQuery("(min-width: 56.25em)");
  const isMobile = mediaquery === "mobile";

  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        justifyContent,
      }}
    >
      <Carousel
        setApi={setApi}
        opts={{
          align: "start", // ✅ IMPORTANT
          loop: false,
        }}
      >
        <CarouselContent>
          {cards.map((card, index) => {
            const texts = card.section_elements.filter((el) =>["text", "list", "rating"].includes(el.type));
            const height =
              !isDesktop || isMobile
                ? (card.mobileStyles.height ?? "20") + "vh"
                : (card.styles.height ?? "42") + "vh";

            // ✅ RESPONSIVE SLIDE WIDTH
            const slideWidth = !isDesktop || isMobile ? "100%" : "33.333%";

            const cardStyles = {
              flex: `0 0 ${slideWidth}`, // ✅ controls slides per view
              boxSizing: "border-box",
              overflow: "hidden",
              backgroundColor: card.styles.bg_color,
              minHeight: height,
              paddingBlock:
                isMobile || !isDesktop
                  ? (card.mobileStyles.paddingBlock ?? 0) + "px"
                  : (card.styles.paddingBlock ?? 0) + "px",
              paddingInline:
                isMobile || !isDesktop
                  ? (card.mobileStyles.paddingInline ?? 0) + "px"
                  : (card.styles.paddingInline ?? 0) + "px",
              marginInline:
                isMobile || !isDesktop
                  ? (card.mobileStyles.marginInline ?? 0) + "px"
                  : (card.styles.marginInline ?? 0) + "px",
              borderRadius:
                isMobile || !isDesktop
                  ? (card.mobileStyles.borderRadius ?? 0) + "px"
                  : (card.styles.borderRadius ?? 0) + "px",
              display: "flex",
              justifyContent: "center",
            };

            return (
              <CarouselItem key={index} style={cardStyles}>
                <ClickSubsection id={card.section_id} subsectionid={card.id}>
                  <div
                    style={{
                      display:'flex',
                      flexDirection:'column',
                      justifyContent:'center',
                      height,
                      marginInline:'rem'
                    }}
                  >
                    <div>
                      {texts.map((text)=> (<TextElement key={text.id} element={text} id={text.id} mainsection={card.section_id} /> ))}
                    </div>
                  </div>
                </ClickSubsection>

              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}


