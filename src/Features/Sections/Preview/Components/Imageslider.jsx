import { useEffect, useCallback, useMemo, useState } from "react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import DynamicSliderComponent from "../Variants/Slider/Slidervariants";
import { Button } from "@/components/ui/button";
import { IconArrowNarrowRight, IconTrash, IconArrowNarrowLeft } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { removeSection } from "@/db/dbPost";
import DeleteSection from "../../Editor/Forms/DeleteSection";
import { useMediaQuery } from "@mantine/hooks";
import Notiflix from "notiflix";
import { insertSubsection } from "@/db/dbPost";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import TextElement from "./text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import { ensureRgba } from "@/lib/utilFns";
import { AddSlider, DeleteSlider } from "./Slider";
import DynamicImageSlider from "../Variants/Slider/ImageSliderVariants";



export default function ImageSlider({ section }) {
  const params = useSnapshot(queryParamsStore)
  const { subsection, editor, sectionid } = params?.state;
  const updateQueryParams = useUpdateQueryParams();
  const slides = section?.section_subsections || [];
  const currentSlide = slides.find((s) => s.id === subsection);
  const defaultSlide = slides[0] || null;
  const activeSlide = currentSlide?.section_id === section.id ? currentSlide : defaultSlide;
  const currentIndex = slides?.findIndex((s) => s.id === activeSlide?.id);
  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === slides.length - 1;
  const isClicked = section.id === sectionid
  const [renderSlider, setRenderSlide] = useState(activeSlide)

 


  const goToSlide = useCallback((id) => {
    updateQueryParams({
      editortab: 'section',
      sectionid: section.id,
      subsection: id,
      selectedelement: null,
      editor: true,
      sidebartab: null,
      sectiontype: section.type
    });
  }, [subsection]);

  const goToNext = () => {
    if (!isLastSlide) {
      const nextSlide = slides[currentIndex + 1];
      goToSlide(nextSlide.id);
    }
  };

  const goToPrevious = () => {
    if (!isFirstSlide) {
      const prevSlide = slides[currentIndex - 1];
      goToSlide(prevSlide.id);
    }
  };

  useEffect(() => {
    if (activeSlide) {
      setRenderSlide(activeSlide)
    }
  }, [activeSlide])

  return (
    <>

      <div className={cn("flex items-center justify-center", editor && 'py-4 gap-2')}>
        {isClicked && editor && (
          <>
            <AddSlider slide={activeSlide} number={slides.length + 1} goToslide={goToSlide} />
            <DeleteSlider section={section} />
          </>
        )}
      </div>
      <div
        className={cn(
          "",
          editor && "hover:ring-1 hover:ring-blue-500 hover:p-2 transition-all duration-200",
          isClicked && editor && 'ring-1 ring-blue-500 p-2'
        )}
        onClick={(e) => {
          e.stopPropagation();
          goToSlide(subsection ? subsection : defaultSlide?.id)
        }}
      >

        {editor && <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious()
              }}
              disabled={isFirstSlide}
              className={`px-4 py-2 text-primary flex items-center gap-2 hover:gap-4 transition-gap duration-200 rounded ${isFirstSlide ? 'bg-muted cursor-not-allowed' : 'bg-gray-200'}`}
            >
              <IconArrowNarrowLeft /> <span className="font-text text-sm">Previous Slide</span>
            </button>
            <span className="text-sm text-primary font-text">
              Slide {currentIndex + 1} of {slides.length}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext()
              }}
              disabled={isLastSlide}
              className={`px-4 py-2 text-primary flex items-center gap-2 hover:gap-4 transition-gap duration-200 rounded ${isLastSlide ? 'bg-gray-100  cursor-not-allowed text-slate-400' : 'bg-gray-200'}`}
            >
              <span>Next Slide</span> <IconArrowNarrowRight />
            </button>

          </div>
          <DeleteSection section={activeSlide} />
        </div>}
         {renderSlider && <DynamicImageSlider section={section} slide={renderSlider} />}
        {/*renderSlider && (<DynamicSliderComponent variant={section.section_variant} slide={renderSlider} />)*/}
      </div> 
    </>
  )
}

const DisplaySlide = ({section, slide})=> {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity,  type } = slide.styles;
    const isMobile = mediaquery === 'mobile'
    const maxWidth = isMobile || !isDesktop ? (slide.mobileStyles.width + 'rem' ?? '100%') : (slide.styles.width + 'rem' ?? '100%');
    const slideHeight = isMobile || !isDesktop ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
        rgba(0,0,0,0) 100%
      )`;

      const sectionStyle = {
        position: 'relative',
        width:'100%',
        height:slideHeight,
        minHeight: slideHeight,
        backgroundColor: bg_color,
        backgroundImage: `url("${imgurl}")`,
        backgroundSize: 'cover',
        backgroundPosition: isMobile ? slide.mobileStyles.position ?? 'center' : slide.styles.position??  'center',
        backgroundRepeat: 'no-repeat',
        display:'flex',
        marginInline: isMobile ? slide.mobileStyles.marginInline + 'px' ?? '0px' : slide.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile ? slide.mobileStyles.marginBlock + 'px' ?? '0px' : slide.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
    };

    const overLayStyles = {
        position:'absolute',
        inset:0,
        background: colorWithAlpha,
        zIndex:1
    }

    const contentStyles = {
        position:'relative',
        zIndex:2,
        width:'100%',
        maxWidth,
        height:slideHeight,
        display:'flex',
        flexDirection:'column',
        marginInline:'auto',
        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems??  'start',
        justifyContent:isMobile ? slide.mobileStyles.justifyContent ?? 'normal' : slide.styles.justifyContent??  'normal',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0px' : slide.styles.paddingInline + 'px' ?? '0px',
        paddingBlock: isMobile ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',

    }
    return(
        <>
        <section style={sectionStyle}>
            <div style={overLayStyles} />
            <div style={contentStyles}>
                    {textelements.map((item) => (
                        <TextElement key={item.id}  element={item} />
                    ))}
                    <div className="flex items-center gap-2">
                        {buttons.map((btn, index) => (
                            <div key={index}><HoverBtn {...btn} /></div>
                        ))}
                    </div>
            </div>
        </section>
        </>
    )
}

