import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import AddSubsection from "../../Editor/Components/AddSubsection";
import RearrangeSubsections from "../../Editor/Components/RearrangeSubsections";
import { useSnapshot } from "valtio";
import TextElement from "./text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import ClickSubsection from "./ClickSubsection";
import { ensureRgba } from "@/lib/utilFns";
import MediaComponent from "../../Components/MediaComponent";
import DynamicStatComponent from "../Variants/Stats/StatVariants";

export default function Stats({section}){ 
    const params = useSnapshot(queryParamsStore)
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const {mediaquery, editortab, sectionid, editor, subsection} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const stats = section.section_subsections
    const {styles, mobileStyles} = section
    const hasMedia = images.length >= 1;
    const isMobile = mediaquery === 'mobile';
    const items = section.section_subsections
    const maxWidth=isMobile || !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    const bannerHeight = isMobile? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh') : (styles?.height ? `${styles.height}vh` : '65vh');


    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
        rgba(0,0,0,0) 100%
    )`;

    const wrapperStyles = {
        position: 'relative',
        //marginInline: 'auto',
        minHeight: bannerHeight,
        backgroundColor: styles.bg_color,
        backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile  ? section.mobileStyles.position || 'center' : section.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
    }

    const sectionStyles = { 
        display: 'flex',
        flexDirection: isMobile  ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
        height: isMobile ? 'fit-content' : section.styles.height + 'vh' || '65vh',
        gap: isMobile  ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        paddingBlock: isMobile  ? (section.mobileStyles.paddingBlock ?? '0') + 'px' : (section.styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile  ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal') : (section.styles.justifyContent ?? 'normal'),
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start'),
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile  ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile  ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
     
    } 

    return(
        <>
            {editor && <div className="flex items-center justify-center py-4 gap-4">
                {<AddSubsection template={stats[0]} id={section.id} title="Card" orderNumber={stats.length + 1} />}
                <RearrangeSubsections cards={stats} title="Re-arrange Cards" />
            </div>}
            <DynamicStatComponent section={section} />
            {/*<section style={wrapperStyles}>
               <div style={{ maxWidth, marginInline: 'auto' }}>
                    <div style={sectionStyles}>
                        <div style={{ flex: '1' }}>
                            {textelements.map((element) => (
                                <TextElement key={element.id} element={element} />
                            ))}
                            <div className="flex items-center gap-2">
                                {buttons.map((btn) => (
                                    <HoverBtn {...btn} key={btn.id} />
                                ))}
                            </div>
                            <div style={gridStyles}>
                                {items.map((card, index) => {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const height = isMobile ? card.mobileStyles.height + 'vh' || '35vh' : card.styles.height + 'vh' || '35vh';
                                    const alignItems = isMobile || !isDesktop ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center'
                                    const border = isMobile || !isDesktop ? card.mobileStyles.border ?? false : card.styles.border ?? false
                                    const borderWidth = card.styles.borderWidth ?? '1' + 'px';
                                    const borderColor = (card.styles.borderColor ?? '#121212')
                                    
                                    const colorWithAlpha = ensureRgba(card.styles.bg_color, card.styles.opacity);
                                    const gradient = `linear-gradient(
                                        90deg,
                                        ${colorWithAlpha} 0%,
                                        ${colorWithAlpha} 100%,
                                        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
                                        rgba(0,0,0,0) 100%
                                    )`;
                            
                                    const cardStyles = {
                                        display: 'flex',
                                        position:'relative',
                                        backgroundColor: card.styles.bg_color,
                                        backgroundImage: card.styles.type === 'image' ? `${gradient}, url("${card.styles.imgurl}")` : gradient,
                                        backgroundSize: 'cover',
                                        backgroundPosition: isMobile  ? card.mobileStyles.position || 'center' : card.styles.position || 'center',
                                        backgroundRepeat: 'no-repeat',
                                        flexDirection: isMobile  ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile  ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile  ? (card.mobileStyles.paddingBlock ?? '1') + 'em' : (card.styles.paddingBlock ?? '1') + 'em',
                                        paddingInline: isMobile  ? (card.mobileStyles.paddingInline ?? '1') + 'px' : (card.styles.paddingInline ?? '1') + 'px',
                                        marginBlock: isMobile  ? (card.mobileStyles.marginBlock ?? '1') + 'rem' : (card.styles.marginBlock ?? '1') + 'rem',
                                        alignItems,
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        borderRadius: isMobile  ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
                                        height: 'auto',
                                        maxHeight: height,
                                        minHeight: height,
                                        [border]: `${borderWidth}  solid`,
                                        borderColor,
                                    }
                                        return (
                                            <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                                {<div style={cardStyles}>
                                                    {media.length >= 1 &&
                                                        <div>
                                                            {media.map((img, index) => (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                        </div>
                                                    }
                                                    <div>
                                                        {textelements.map((element) => (
                                                            <TextElement key={element.id} mainsection={section.id} element={element} />
                                                        ))}
                                                
                                                    </div>
                                                </div>}
                                            </ClickSubsection>
                                            )
                                    })}
                            </div>
                        </div>
                        {hasMedia && (
                            <div style={{ flex: '1' }}>
                                {images.map((img, index) => (
                                    <MediaComponent key={index} element={img} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>*/}
            {/*<DynamicStatComponent section={section} />*/}
        </>
    )
}