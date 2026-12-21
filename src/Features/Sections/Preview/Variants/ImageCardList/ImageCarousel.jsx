
import { Carousel,
  CarouselContent,
  CarouselItem  } from "@/components/ui/cardslide";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { useState, useEffect } from "react";
import TextElement from "../../Components/text-element";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ClickSubsection from "../../Components/ClickSubsection";
import { useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";


export default function ImageCarousel({cards, justifyContent}){
    const {mediaquery} = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const [api, setApi] = useState()
    const [current, setCurrent] = useState(0) 
    const [count, setCount] = useState(0)

    useEffect(() => {
    if (!api) {
      return
    }
 
    //setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api]);
    return(
        <>
        {<div style={{display:'flex', alignItems:'center', gap:'1rem', justifyContent}}>
            <button
              variant="outline"
              onClick={() => {
                api?.scrollPrev();
              }}
              //disabled={!canScrollPrev}
              className="grid w-14 h-14 place-items-center p-2 rounded-full border border-input"
            >
              <ArrowLeft className="size-5" />
            </button>
            <button
              variant="outline"
              onClick={() => {
                api?.scrollNext(); 
              }}
              //disabled={!canScrollNext}
              className="grid w-14 h-14 place-items-center p-2 rounded-full border border-input"
            >
              <ArrowRight className="size-5" />
            </button>
        </div>}
        <Carousel
            setApi={setApi}
            opts={{
                //align:'start',
                //loop:true,
                breakpoints: {
                "(max-width: 768px)": {
                    dragFree: true, 
                },
                },
            }}
        >
            <CarouselContent
                
            >
                {cards.map((card, index)=> {
                    const image = card.section_elements.find(el => el.type === 'media');
                    const texts = card.section_elements.filter(el => el.type === 'text');
                    const width = !isDesktop || isMobile ? (card.mobileStyles.width ?? '20') : (card.styles.width ?? '42')
                    const cardStyles = {
                        flex: `0 0 ${width + '%'}`, // show roughly 3 slides per view
                        boxSizing: 'border-box',
                        overflow: 'hidden',
                        backgroundColor: card.styles.bg_color,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    }
                    return(
                        <CarouselItem
                            key={index}
                            style={cardStyles}
                            //className="md:basis-1/2 lg:basis-1/3"
                        >
                            <ClickSubsection key={index} id={card.section_id} subsectionid={card.id}>
                                <div>
                                    {image && <MediaComponent element={image} id={card.id} mainsection={card.section_id} />}
                                    <div>
                                        {texts.map((text)=> (<TextElement key={text.id} element={text} id={text.id} mainsection={card.section_id} /> ))}
                                    </div>
                                </div>
                            </ClickSubsection>
                            
                        </CarouselItem>
                    )
                })}
            </CarouselContent>

        </Carousel>
        </>
    )
}