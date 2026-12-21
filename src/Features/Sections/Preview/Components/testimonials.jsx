import AddTestimonials from "../Variants/Testimonials/WebsiteReviews"; 
import DynamicTestimonials from "../Variants/Testimonials/testimonialsVariants";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import TextElement from "./text-element";
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import EmptyState from "@/components/placeholders/EmptyList";
import ReviewsDialog from "../Variants/Testimonials/AddGoogleReviews";


export default function Testimonials({section}){
       const params = useSnapshot(queryParamsStore)
       const { mediaquery, siteid, page, sectionid } = params?.state
       const isDesktop = useMediaQuery('(min-width: 56.25em)');
       const [open, handlers] = useDisclosure(false);
       const icons = [IconMapPinOff, IconZoomExclamation, IconLocationBroken]
       const { styles, mobileStyles } = section
       const isMobile = mediaquery === 'mobile'; 
       const textelements = section.section_elements.filter(element => element.type === 'text');
       const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
       const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
       const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'
        const sectionStyles = {
            display: 'flex',
            flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
            alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
            gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        }

        

        const { data:reviews, isPending, isLoading, isError, error } = useQuery({
            queryKey: ['SECTION_REVIEWS', { id: section.id }],
            queryFn: async () => {
                const { data } = await axios.get(`/api/v2/section/testimonials/${section.id}`)
                return data;
            },
        });
        const isEmpty = reviews?.length < 1;

    return(
        <> 
            {<div className="flex items-center justify-center py-4 gap-4">
                <ReviewsDialog  section={section} />
            </div>}
            <div style={{ backgroundColor: styles.bg_color }}>
                <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                    <div style={sectionStyles}>
                        <div>
                            {textelements.map((element) => (
                                <TextElement key={element.id} element={element} />
                            ))}
                        </div>
                        <div>
                            {reviews && <div>
                                {isEmpty ? 
                                    <>
                                       <div className="mx-auto flex flex-col gap-2 items-center">
                                            <EmptyState title="No testimonials to show" description="Add testimonials to be displayed" icons={icons} />
                                            <ReviewsDialog  section={section} />
                                        </div>
                                    </>
                                    :
                                    <div>
                                       <DynamicTestimonials section={section} items={reviews} />
                                    </div>
                                }   
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
            {<div className="flex items-center justify-center py-4 gap-4">
                <ReviewsDialog  section={section} />
            </div>}
            
        </>  
    )
}