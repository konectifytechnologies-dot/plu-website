import TextElement from "./text-element"
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import ImageCarousel from "../Variants/ImageCardList/ImageCarousel";

export default function ImageCardList({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = section.section_elements.filter(element => element.data.style === 'h1');
    const subtitle = section.section_elements.filter(element => element.data.style === 'h6');
    const paragraph = section.section_elements.filter(element => element.data.style === 'p');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const cards = section.section_subsections;
    const {styles, mobileStyles} = section;
    const maxWidth=!isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = !isDesktop ? 'fit-content' : styles.height + 'vh' ?? 'vh';
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const justifyContent = isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center')

     const sectionStyles = {
        //display:'flex',
        //flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        //alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        
        //gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'center'
       
    }
    return(
        <> 
            <section style={{backgroundColor:styles.bg_color, paddingInline, paddingBlock}}>
                <div style={{maxWidth, display:'flex', flexDirection:'column', height, justifyContent:'center', marginInline:'auto'}}>
                        <div>
                            {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} /> 
                            ))} 
                        </div>
                    <ImageCarousel cards={cards} justifyContent={justifyContent} />
                </div>
            </section>
        </> 
    )
} 