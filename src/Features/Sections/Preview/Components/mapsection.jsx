import TextElement from "./text-element"
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import MapView from "../Variants/Map/MapView";

export default function MapSection({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    
    const sectionStyles = {
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem', 
    }

    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))}
                        <MapView section={section} />
                    </div>
                </div>
            </section>
        </>
    )
}