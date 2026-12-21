import TextElement from "./text-element";
import DynamicPackages from "../Variants/PackageVariants/DynamicPackages";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import { useSnapshot } from "valtio";

export default function Packages({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { siteid, mediaquery } = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const isMobile = mediaquery === 'mobile';
    const { styles, mobileStyles } = section
    const maxWidth = isMobile ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'

    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'


    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }
    return (
        <>

            <section style={{ backgroundColor: styles.bg_color, paddingBlock, paddingInline }}>
                <div style={{ maxWidth, marginInline: 'auto' }}>
                    <div>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                        {buttons.map((btn, index) => (<HoverBtn key={index} {...btn} />))}
                    </div>
                    <div>
                        <DynamicPackages section={section} />
                    </div>
                </div>
            </section>

        </>
    )
}