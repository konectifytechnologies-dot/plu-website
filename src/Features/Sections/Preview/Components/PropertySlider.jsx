import { useEffect, useState } from "react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { Button } from "@/components/ui/button";
import { IconArrowNarrowRight, IconTrash, IconArrowNarrowLeft, IconBuilding, IconZoomExclamation, IconHome2, IconPlus, IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { removeSection } from "@/db/dbPost";
import DynamicPropertySlider from "../Variants/Slider/DynamicPropertySlider";
import EmptyState from "@/components/placeholders/EmptyList";
import AddPropertiesToSections from "@/Features/Apps/Properties/Components/AddPropertiesToSection";
import { useQuery } from "@tanstack/react-query";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";





export default function PropertySlider({ section }) {
  const params = useSnapshot(queryParamsStore)
  const { subsection, editor, sectionid } = params?.state;
  const updateQueryParams = useUpdateQueryParams();
  const template = section?.section_subsections[0];
  const [propertyId, setPropertyId] = useState(null)
  const { data: properties, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SECTION_PROPERTIES', { id: section.id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/section/properties/${section.id}`)
      return data;
    },
  });

  const currentSlide = properties && !properties.error ? properties?.find((s) => s.id === propertyId) : null;
  const defaultSlide = null;
  const activeSlide = currentSlide?.id === propertyId ? currentSlide : defaultSlide;
  const currentIndex = properties && !properties.error ? properties?.findIndex((s) => s.id === propertyId) : 0;
  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === properties?.length - 1;
  const isClicked = section.id === sectionid
  const [renderSlider, setRenderSlide] = useState(null)
  //const isEmpty = slides?.length < 1;
  const icons = [IconBuilding, IconZoomExclamation, IconHome2]

  const handleSectionClick = () => {
    updateQueryParams({
      editortab: 'section',
      sectionid: section.id,
      subsection: template.id,
      selectedelement: null,
      editor: true,
      sectiontype: section.type
    });
    const prop = properties ? properties[0] : null
    setRenderSlide(prop)
  };


  const goToNext = () => {
    if (!isLastSlide) {
      const nextSlide = properties[currentIndex + 1];
      setRenderSlide(nextSlide)
      setPropertyId(nextSlide.id)
    }
  };

  const goToPrevious = () => {
    if (!isFirstSlide) {
      const prevSlide = properties[currentIndex - 1];
      setRenderSlide(prevSlide)
      setPropertyId(prevSlide.id)
    }
  };


  useEffect(() => {
    if (properties && !properties.error && properties?.length >= 1) {
      const prop = properties[0]
      setRenderSlide(prop)
      setPropertyId(prop.id)
    }
  }, [properties])

  const isEmpty = properties?.length < 1;

  return (
    <>

      <div className={cn("flex items-center justify-center", editor && 'py-4 gap-2')}>
        {isClicked && editor && (
          <>
            <AddPropertiesToSections item={section} />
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
          handleSectionClick()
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
              Slide {currentIndex + 1} of {properties?.length}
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

        </div>}
        {isEmpty ?
          <>
            <div className="flex items-center flex-col gap-4 py-4 mx-auto">
              <EmptyState title="No Properties to display" icons={icons} description="This slider has no properties, add your first property to the slider using the add property button below" />
              <AddPropertiesToSections item={section} />
            </div>
          </>
          :
          <>
            {renderSlider && (<DynamicPropertySlider section={section} slide={renderSlider} />)}
          </>
        }
      </div>
    </>
  )
}


const DeleteSlider = ({ section }) => {
  const removeSection = async () => {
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
          removeSection()
        }}
      >
        <IconTrash />Delete Slider
      </Button>
    </>
  )
}