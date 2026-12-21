import { useEffect, useCallback, useMemo, useState } from "react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import DynamicSliderComponent from "../Variants/Slider/Slidervariants";
import { Button } from "@/components/ui/button";
import { IconArrowNarrowRight, IconTrash, IconArrowNarrowLeft } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { removeSection } from "@/db/dbPost";
import DeleteSection from "../../Editor/Forms/DeleteSection";
import { cloneSubsection } from "@/lib/utilFns";
import Submitbtn from "@/components/reusable/submitbtn";
import Notiflix from "notiflix";
import { insertSubsection } from "@/db/dbPost";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";



export default function Slider({ section }) {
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
        {renderSlider && (<DynamicSliderComponent variant={section.section_variant} slide={renderSlider} />)}
      </div> 
    </>
  )
}

export const AddSlider = ({ slide, number, goToslide }) => {
  const params = useSnapshot(queryParamsStore)
  const { sectionid, siteid, page } = params?.state
  const [loading, setLoading] = useState(false)

  const addSubsection = async () => {
    try {
      setLoading(true)
      const elements = slide.section_elements.map((el) => {
        return {
          content: el.content,
          type: el.type,
          position: el.position,
          data: { ...el.data },
          styles: { ...el.styles },
          mobileStyles: { ...el.mobileStyles },
          section_id: slide.id,
          shop_id: siteid
        }
      })
      const item = {
        mobileStyles: { ...slide.mobileStyles },
        styles: { ...slide.styles },
        name: 'Slide' + '-' + number,
        media_link: slide.media_link,
        page_id: page,
        section_id: slide.section_id,
        section_subsections: [],
        section_type_id: slide.section_type_id,
        section_elements: elements,
        variant: slide.variant,
      }
      const newsubsection = cloneSubsection(item, null, "Slider", slide.section_id, siteid, page, number)
      const params = {
        section_id: sectionid,
        page_id: page,
        type: 'custom',
        elements: newsubsection.section_elements,
      }
      const url = `/api/v2/create/subsection/${siteid}`
      const { data } = await axios.post(url, params);
      console.log(data);
      if (data.code === 3) {
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
      } else {
        const newSection = await insertSubsection(data.data);
        goToslide(data.data.id)
        Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
        setLoading(false)
      }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <>
      <Submitbtn text="Add New Slide" type="button" btnfn={addSubsection} loading={loading} />
    </>
  )
}

export const DeleteSlider = ({ section }) => {
  const deleteSelectedSlider = async () => {
    try {
      const data = await removeSection(section.id)
      console.log(data);
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        onClick={(e) => {
          e.stopPropagation();
          deleteSelectedSlider()
        }}
      >
        <IconTrash />Delete Slider
      </Button>
    </>
  )
}