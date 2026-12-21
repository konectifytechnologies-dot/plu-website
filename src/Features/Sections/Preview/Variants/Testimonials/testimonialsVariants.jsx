import { useEffect, useRef,useState } from "react";
import { Marquee } from "@/components/ui/marquee";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "../../Components/text-element";
import FramerAutoplayCarousel from "./FramerCarousel";
import { useSnapshot } from "valtio";
import ToggleSlider from "../Logos/ToggleSlider"; 
import ClickSubsection from "../../Components/ClickSubsection";
import { updateTextElement, abbreviateString } from "@/lib/utilFns";
import { motion, useMotionValue, animate } from "framer-motion";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";


const DynamicTestimonials = ({section, items})=>{
    const template = section.section_subsections[0]
    const variants = {
        TestimonialsOne,
        TestimonialsTwo,
        TestimonialsThree
    }
    if(section.section_variant === null){
        return <TestimonialsOne section={section} template={template} items={items} />
    }
    const RenderComponent = variants[section.section_variant];
    return <RenderComponent section={section} template={template} items={items} />
}




export function TestimonialsOne({section, template, items}) {
    const params = useSnapshot(queryParamsStore);
    const updateQueryParams = useUpdateQueryParams();
    const { mediaquery, sectionid, subsection } = params?.state;
    const isMobile = mediaquery === "mobile";
    const param = isMobile ? "mobileStyles" : "styles";
  const [index, setIndex] = useState(0);
  const slidesToShow = Math.max(1,parseInt(section[param]?.gridTemplateColumns ?? "1", 10));
  //const [slidesToShow, setSlidesToShow] = useState(1);
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const title = template.section_elements.find(
        (element) => element.data.type === "name"
    );
    const subtitle = template.section_elements.find(
        (element) => element.data.type === "date"
    );
    const review = template.section_elements.find(
        (element) => element.data.type === "review"
    );
    const rating = template.section_elements.find(
        (element) => element.data.type === "rating"
    );
  
  useEffect(() => {
    if (containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || 1;
      const slideWidth = containerWidth / slidesToShow;
      const targetX = -index * slideWidth;
      animate(x, targetX, {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      });
    }
  }, [index, slidesToShow]);
  useEffect(() => {
    const maxIndex = Math.max(0, items.length - slidesToShow);
    if (index > maxIndex) {
      setIndex(maxIndex);
    }
  }, [slidesToShow, index]);
  const maxIndex = Math.max(0, items.length - slidesToShow);
  return (
    <div>
      <div>
        <div className="flex items-center gap-2 py-4">
          <motion.button
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className={` w-12 h-12 cursor-pointer rounded-md flex items-center justify-center shadow-lg transition-transform z-10
              ${
                index === 0
                  ? 'opacity-40 cursor-not-allowed bg-neutral-300'
                  : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
              }`}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.button>

          <motion.button
            disabled={index === maxIndex}
            onClick={() => setIndex((i) => Math.min(maxIndex, i + 1))}
            className={` w-12 h-12 cursor-pointer rounded-md flex items-center justify-center shadow-lg transition-transform z-10
              ${
                index === maxIndex
                  ? 'opacity-40 cursor-not-allowed bg-neutral-300'
                  : 'bg-white hover:scale-110 hover:opacity-100 opacity-70'
              }`}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </div>
        <div className="relative overflow-hidden rounded-lg" ref={containerRef}>
          <motion.div className="flex gap-4" style={{ x }}>
            {items.map((item) => {
              const isActive = subsection === template.id;
                const handleSectionClick = () => {
                    updateQueryParams({
                        editortab: 'section',
                        sectionid: section.id,
                        subsection:template.id,
                        selectedelement:null,
                        isOpen:false
                    });
                };
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')
                const cardStyles = {
                    position:'relative',
                    backgroundColor: template.styles.bg_color,
                    height:template[param].height ?? 'vh' ?? '35vh',
                        width: `calc((100% - ${(slidesToShow - 1) * 16}px) / ${slidesToShow})`,
                        display:'flex',
                        justifyContent: template[param].justifyContent ?? 'normal',
                        flexDirection:template[param].flexDirection ?? 'column',
                        paddingBlock:template[param].paddingBlock + 'px' ?? '0px',
                        paddingInline:template[param].paddingInline + 'px' ?? '0px',
                        borderRadius:template[param].borderRadius + 'px' ?? '0px',
                        [border] : `${borderWidth}  solid`,
                        borderColor,

                        
                }
                return(
                  
                    <div 
                        key={item.id}
                        className={cn("shrink-0 relative z-10 h-75 rounded-lg overflow-hidden hover:ring-blue-500 transition-all duration-200", isActive && 'ring-1 ring-blue-500')}
                        style={cardStyles}
                        onClick={(e)=> {
                          e.stopPropagation();
                          handleSectionClick()
                        }}
                    >
                        <div className="flex items-center gap-2">
                            {item.picture &&   <img src={item.picture} alt={item.name}className="w-14 h-14 rounded-full object-cover"/>}
                            <div>
                                {title && (<TextElement mainsection={template.section_id} element={updateTextElement(title,item.name)}/>)}
                                {subtitle && (<TextElement mainsection={template.section_id} element={updateTextElement(subtitle,item.created_at)}/>)}
                            </div>
                        </div>
                        <div className="w-full">
                             {review && (<TextElement  mainsection={template.section_id} element={updateTextElement(review,item.review)}/>)}
                             {rating && (<TextElement mainsection={template.section_id} element={updateTextElement(rating, item.rating)}/>)}
                        </div>
                    </div>
                )
            })}
          </motion.div>

          
        </div>
      </div>
    </div>
  );
}

export const TestimonialsTwo =({section, items})=> {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
          setCurrentIndex((prevIndex) =>
            prevIndex === items.length - 1 ? 0 : prevIndex + 1
          );
        }, 6000); // Change slide every 3 seconds
    
        return () => clearInterval(interval); // Cleanup on unmount
      }, []);
    return(
        <>
            <div class="container px-6 py-10 mx-auto">
                <h1 class="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl">
                    {section.title}
                </h1>
                <div class="flex justify-center mx-auto mt-6">
                    <span class="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                    <span class="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                    <span class="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
                </div>
                <div class="w-full max-w-6xl mx-auto relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {items.map((item, index)=> (
                                <div
                                    key={item.id}
                                    className="flex  justify-center items-center mx-auto flex-shrink-0 w-full p-4"
                                    style={{width:"100%"}}
                                  >
                                    <button onClick={()=>setCurrentIndex(currentIndex - 1)} title="left arrow" class="hidden p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 lg:block hover:bg-gray-100">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                        <div>
                                        <blockquote className="mt-2 text-sm">{item.review}</blockquote>

                                            <div class="flex flex-col items-center justify-center mt-8">
                                                <div class="mt-4 text-center">
                                                    <h1 class="font-semibold text-gray-800 dark:text-white">{item.name}</h1>
                                                    
                                                </div>
                                            </div>
                                        </div>
                                        <button onClick={()=>setCurrentIndex(currentIndex + 1)} title="right arrow" class="hidden p-2 text-gray-800 transition-colors duration-300 border rounded-full rtl:-scale-x-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 lg:block hover:bg-gray-100">
                                                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                                                </svg>
                                        </button>
                                  </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export const TestimonialsThree = ({section, template, items})=> {
    const params = useSnapshot(queryParamsStore);
    const updateQueryParams = useUpdateQueryParams();
    const { mediaquery, sectionid, subsection } = params?.state;
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const param = isMobile ? "mobileStyles" : "styles";
     const title = template.section_elements.find(
        (element) => element.data.type === "name"
    );
    const subtitle = template.section_elements.find(
        (element) => element.data.type === "date"
    );
    const review = template.section_elements.find(
        (element) => element.data.type === "review"
    );
    const rating = template.section_elements.find(
        (element) => element.data.type === "rating"
    );

    const ReviewCard = ({item}) => {
        const isActive = subsection === template.id;
        const handleSectionClick = () => {
            updateQueryParams({
                editortab: 'section',
                sectionid: section.id,
                subsection:template.id,
                selectedelement:null,
                isOpen:false
            });
        };
        const border = template.styles.border ?? false
        const borderWidth = template.styles.borderWidth ?? '1' + 'px';
        const borderColor  =  (template.styles.borderColor ?? '#121212')
        const cardStyles = {
                    position:'relative',
                    backgroundColor: template.styles.bg_color,
                        display:'flex',
                        justifyContent: template[param].justifyContent ?? 'normal',
                        flexDirection:template[param].flexDirection ?? 'column',
                        paddingBlock:template[param].paddingBlock + 'px' ?? '0px',
                        paddingInline:template[param].paddingInline + 'px' ?? '0px',
                        borderRadius:template[param].borderRadius + 'px' ?? '0px',
                        [border] : `${borderWidth}  solid`,
                        borderColor,

                        
                }
        return(
            <>
            <div 
                className={cn("shrink-0 w-64 h-full relative z-10 rounded-lg overflow-hidden hover:ring-blue-500 transition-all duration-200", isActive && 'ring-1 ring-blue-500')}
                style={cardStyles}
                onClick={(e)=> {
                    e.stopPropagation();
                    handleSectionClick()
                }}
            >
                <div className="flex items-center gap-2">
                    {item.picture &&   <img src={item.picture} alt={item.name}className="w-14 h-14 rounded-full object-cover"/>}
                    <div>
                        {title && (<TextElement mainsection={template.section_id} element={updateTextElement(title,item.name)}/>)}
                        {subtitle && (<TextElement mainsection={template.section_id} element={updateTextElement(subtitle,item.created_at)}/>)}
                    </div>
                </div>
                <div className="w-full">
                    {review && (<TextElement  mainsection={template.section_id} element={updateTextElement(review,item.review)}/>)}
                    {rating && (<TextElement mainsection={template.section_id} element={updateTextElement(rating, item.rating)}/>)}
                </div>
            </div>
            </>
        )
    }

    return(
        <>
            <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
                <Marquee pauseOnHover className="[--duration:20s]">
                    {items.map((review) => (
                    <ReviewCard key={review.id} item={review} />
                    ))}
                </Marquee>
            </div>
        </>
    )
}

export default DynamicTestimonials