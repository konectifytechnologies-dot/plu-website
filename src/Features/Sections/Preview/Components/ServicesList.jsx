import DynamicServiceList from "../Variants/Servicelist/Servicevariants";
import TextElement from "./text-element";
import LargeEmptyBanner from "@/components/placeholders/largeemptybanner";
import { queryParamsStore } from "@/stores/queryParamsStore";
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections";
import { useSnapshot } from "valtio";
import AddService from "../Variants/Servicelist/AddService";


export default function Servicelist({section}){
    const params = useSnapshot(queryParamsStore) 
    const {mediaquery, editor} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const hasServices = section.section_subsections.length >= 1; 
    const maxWidth=isMobile ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
   

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    
 
   

    return( 
        <>
             
            {<div className="py-4 flex items-center justify-center mx-auto gap-4">
                <AddService section={section}/> 
               {<RearrangeSubsections cards={section.section_subsections} title="Re-arrange Services" />}
            </div>}
            <section style={{backgroundColor:styles.bg_color, paddingBlock, paddingInline}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    <div>
                        {!hasServices ? 
                        <div className="flex flex-col items-center justify-center">
                            <LargeEmptyBanner title="No Services" text="Show visitors what you do by adding your services or programs" />
                            <br />
                            
                        </div> 
                        : 
                        <>{<DynamicServiceList section={section} />}</>
                        }
                    </div>
                </div>
            </section>  
            {<div className="py-4 flex items-center justify-center mx-auto gap-4">
                <AddService section={section}/> 
               {<RearrangeSubsections cards={section.section_subsections} title="Re-arrange Services" />}
            </div>}
        </>
    )
}