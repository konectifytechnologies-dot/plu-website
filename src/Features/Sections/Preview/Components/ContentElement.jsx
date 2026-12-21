import EditContentElement from "../../Editor/Components/EditContentElement"
import { useSectionContext } from "../../Contexts/Sectioncontext";
export default function ContentElement({section, element}){
    const {mediaQuery} = useSectionContext();
    const {id, section_id, data, styles, mobileStyles, type:element_type} = element;
    const isMobile = mediaQuery === 'mobile';
    const lineHeight = isMobile ? mobileStyles.lineHeight || 'normal' : styles.lineHeight;

    const desktopStyles = {
        fontFamily:styles.fontFamily,
        color:styles.color,
        fontSize:isMobile ? mobileStyles.fontSize + 'px' : styles.fontSize + 'px',
        background:styles.background,
        paddingBlock: styles.paddingBlock + 'px',
        textAlign:styles.textAlign,
        letterSpacing:styles.letterSpacing + 'px' || 'normal',
        lineHeight:parseInt(lineHeight) || 'normal'
    } 
    
    return(
        <>
            <EditContentElement section={section} element={element} title="Edit Content">
                <div style={desktopStyles} className="leading-relaxed hover:border border-secondary text" id="text" dangerouslySetInnerHTML={{ __html: element.content }} />
            </EditContentElement>
        </> 
    )
}