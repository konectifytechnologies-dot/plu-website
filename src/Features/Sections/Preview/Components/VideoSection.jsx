import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "./text-element";
import MediaComponent from "../../Components/MediaComponent";
import HoverBtn from "@/components/ui/hoverbtn";

export default function VideoSection({section}){
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.find(element => element.type === 'media');
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const flexDirection = isMobile  ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row')
    const hasCentered = flexDirection.includes('row');
    console.log(buttons);

     const sectionStyles = {
        backgroundColor:section.styles.bg_color,
        paddingBlock: isMobile  ? (section.mobileStyles.paddingBlock ?? '0') + 'rem' : (section.styles.paddingBlock ?? '0') + 'rem',
        paddingInline: isMobile  ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        marginBlock: isMobile  ? (section.mobileStyles.marginBlock ?? '0') + 'px' : (section.styles.marginBlock ?? '0') + 'px',
        marginInline: isMobile  ? (section.mobileStyles.marginInline ?? '0') + 'px' : (section.styles.marginInline ?? '0') + 'px',
        borderRadius: isMobile  ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px',
    }
    return(
        <>
        <section  style={sectionStyles}>
            <div 
                style={{
                    display:'flex',
                    flexDirection:isMobile ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
                    alignItems: hasCentered  ? (isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start')) : 'initial',
                    marginInline:'auto',
                    maxWidth:isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem',
                    justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal')  : (section.styles.justifyContent ?? 'normal'),
                    gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem'
                }}
            >
                <div style={{flex:'1'}}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    <div >
                        {buttons.map((btn)=>(
                            <div key={btn.id}><HoverBtn {...btn} /></div>
                        ))} 
                    </div>
                </div >
                {media && 
                    <div style={{flex:'1'}}>
                        <MediaComponent element={media} />
                    </div>
                } 
            </div>
        </section>
        </>
    )
}