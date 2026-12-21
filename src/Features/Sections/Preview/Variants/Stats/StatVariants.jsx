import TextElement from "../../Components/text-element";
import { useMediaQuery } from "@mantine/hooks";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import HoverBtn from "@/components/ui/hoverbtn";
import { useSnapshot } from "valtio";
import { ensureRgba } from "@/lib/utilFns";

export default function DynamicStatComponent({ section }) {
    const items = section.section_subsections

    const variantComponents = {
        //StatOne: StatOne,
        StatTwo: Stattwo,
        StatThree:StatThree,
        StatFive
    }
    if (section.section_variant === null) {
        return <Stattwo section={section} items={items} />
    }

    const RenderComponent = variantComponents[section.section_variant];
    if (RenderComponent === undefined || RenderComponent === null) {
        return <Stattwo section={section} items={items} />
    }

    return <RenderComponent section={section} items={items} />

}

export const StatOne = ({ section, items }) => {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, editortab, sectionid, editor, subsection } = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const stats = section.section_subsections
    const { styles, mobileStyles } = section

    const isMobile = mediaquery === 'mobile';
    const maxWidth = isMobile || !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem'
    const height = isMobile || !isDesktop ? 'fit-content' : styles.height + 'vh' ?? '45vh'

    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'
    const border = styles.border ?? false
    const borderWidth = styles.borderWidth ?? '1' + 'px';
    const borderColor = (styles.borderColor ?? '#121212')

    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        //alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    return (
        <>
            <section style={{ backgroundColor: styles.bg_color, paddingBlock, paddingInline }}>
                <div style={{ maxWidth, display: "flex", [border]: `${borderWidth}  solid`, borderColor, flexDirection: 'column', height, justifyContent: 'center', marginInline: 'auto' }}>
                    <div>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                        {buttons.length >= 1 && (
                            <div>
                                {buttons.map((btn, index) => (<HoverBtn key={index} {...btn} />))}
                            </div>
                        )}
                    </div>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{ flex: '1' }}>
                                {images.map((img, index) => (<MediaComponent key={index} element={img} />))}
                            </div>
                        )}
                        <div style={{ flex: '1' }}>
                            <div style={gridStyles}>
                                {items.map((card, index) => {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const height = isMobile ? card.mobileStyles.height + 'vh' || '35vh' : card.styles.height + 'vh' || '35vh';
                                    const setHeight = editortab === 'section';
                                    const alignItems = isMobile || !isDesktop ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center'
                                    const border = isMobile || !isDesktop ? card.mobileStyles.border ?? false : card.styles.border ?? false
                                    const borderWidth = card.styles.borderWidth ?? '1' + 'px';
                                    const borderColor = (card.styles.borderColor ?? '#121212')
                                    

                                    const cardStyles = {
                                        display: 'flex',
                                        flexDirection: isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'em' : (card.styles.paddingBlock ?? '1') + 'em',
                                        paddingInline: isMobile || !isDesktop ? (card.mobileStyles.paddingInline ?? '1') + 'px' : (card.styles.paddingInline ?? '1') + 'px',
                                        marginBlock: isMobile || !isDesktop ? (card.mobileStyles.marginBlock ?? '1') + 'rem' : (card.styles.marginBlock ?? '1') + 'rem',
                                        alignItems,
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor: card.styles.bg_color,
                                        position: isMobile || !isDesktop ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
                                        //zIndex: isMobile ? card.mobileStyles.zIndex ?? '0' : card.styles.zIndex ?? '0',
                                        //marginTop: (isMobile ? card.mobileStyles.marginTop ?? '0' : card.styles.marginTop ?? '0') + 'px',
                                        borderRadius: isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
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
                    </div>
                </div>
            </section>
        </>
    )
}

export const Stattwo = ({ section, items }) => {
    const { styles, mobileStyles } = section;
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, editortab, sectionid, editor, subsection } = params?.state
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const images = section.section_elements.filter(element => element.type === 'media');
    const hasMedia = images.length >= 1;
    const isMobile = mediaquery === 'mobile'
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
        height: isMobile ? 'fit-content' : section.styles.height + 'vh' || '65vh',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        paddingBlock: isMobile || !isDesktop ? (section.mobileStyles.paddingBlock ?? '0') + 'px' : (section.styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        background: section.styles.bg_color,
        justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal') : (section.styles.justifyContent ?? 'normal'),
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start'),

    }
    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',

    }
    return (
        <>
            <section style={{ background: styles.bg_color }}>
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
                                    

                                    const cardStyles = {
                                        display: 'flex',
                                        backgroundColor: card.styles.bg_color,
                                        flexDirection: isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'em' : (card.styles.paddingBlock ?? '1') + 'em',
                                        paddingInline: isMobile || !isDesktop ? (card.mobileStyles.paddingInline ?? '1') + 'px' : (card.styles.paddingInline ?? '1') + 'px',
                                        marginBlock: isMobile || !isDesktop ? (card.mobileStyles.marginBlock ?? '1') + 'rem' : (card.styles.marginBlock ?? '1') + 'rem',
                                        alignItems,
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        position: isMobile || !isDesktop ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
                                        borderRadius: isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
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
                        {hasMedia &&
                            <div style={{ flex: '1' }}>
                                {images.map((img, index) => (
                                    <MediaComponent key={index} element={img} />
                                ))}
                            </div>
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export const StatThree = ({section, items }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const { styles, mobileStyles } = section;
    const { bg_color, type, opacity, height, paddingBlock, paddingInline, imgurl } = styles
    const isMobile = mediaquery === 'mobile';
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width + 'rem' ?? '100%') : (section.styles.width + 'rem' ?? '100%');
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
        rgba(0,0,0,0) 100%
      )`;

      const bannerHeight = isMobile
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh');
    const alignItems = isMobile
        ? (mobileStyles?.alignItems ? `${mobileStyles.alignItems}` : 'left')
        : (styles?.alignItems ? `${styles.alignItems}` : 'left');
    const sectionStyle = {
        position: 'relative',
        marginInline: 'auto',
        
        minHeight: bannerHeight,
        backgroundColor: bg_color,
        backgroundImage: type === 'image' ? `${gradient}, url("${imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile  ? section.mobileStyles.position || 'center' : section.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        paddingInline: isMobile  ? section.mobileStyles.paddingInline + 'px' ?? '0px' : section.styles.paddingInline + 'px' ?? '0px',
        borderRadius: isMobile ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px'
    }
    console.log(sectionStyle)
    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile  ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile  ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
    }
    return (
        <>
            <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        maxWidth: !isMobile ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem', 
                        marginInline: 'auto',
                        justifyContent: 'center',
                        //alignItems,
                        height: bannerHeight,
                        maxWidth,
                        //marginInline: 'auto'
                    }}
                >
                    {textelements.map((element) => (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div>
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


                                    const cardStyles = {
                                        display: 'flex',
                                        backgroundColor: card.styles.bg_color,
                                        flexDirection: isMobile  ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile  ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile  ? (card.mobileStyles.paddingBlock ?? '1') + 'em' : (card.styles.paddingBlock ?? '1') + 'em',
                                        paddingInline: isMobile  ? (card.mobileStyles.paddingInline ?? '1') + 'px' : (card.styles.paddingInline ?? '1') + 'px',
                                        marginBlock: isMobile  ? (card.mobileStyles.marginBlock ?? '1') + 'rem' : (card.styles.marginBlock ?? '1') + 'rem',
                                        alignItems,
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor: card.styles.bg_color,
                                        position: isMobile  ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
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

                </div>
            </section>
        </>
    )
}

export const StatFive = ({section, items }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const { styles, mobileStyles } = section;
    const { bg_color, type, opacity, height, paddingBlock, paddingInline, imgurl } = styles
    const isMobile = mediaquery === 'mobile';
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width + 'rem' ?? '100%') : (section.styles.width + 'rem' ?? '100%');
   

      const bannerHeight = isMobile
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh'); 
    const alignItems = isMobile
        ? (mobileStyles?.alignItems ? `${mobileStyles.alignItems}` : 'left')
        : (styles?.alignItems ? `${styles.alignItems}` : 'left');
    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        //alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile  ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile  ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
    }
    return (
        <>
          <section style={{ backgroundColor: styles.bg_color, paddingBlock, paddingInline }}>
                <div style={{ maxWidth, display: "flex", flexDirection: 'column', height, justifyContent: 'center', marginInline: 'auto' }}>
                    <div>
                        {textelements.map((element) => (
                            <TextElement key={element.id} element={element} />
                        ))}
                        {buttons.length >= 1 && (
                            <div>
                                {buttons.map((btn, index) => (<HoverBtn key={index} {...btn} />))}
                            </div>
                        )}
                    </div>
                    <div style={sectionStyles}>
                        <div style={{ flex: '1' }}>
                            <div style={gridStyles}>
                                {items.map((card, index) => {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const height = isMobile ? card.mobileStyles.height + 'vh' || '35vh' : card.styles.height + 'vh' || '35vh';
                                    const setHeight = editortab === 'section';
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

                                    console.log(card.styles.imgurl)
                                    const cardStyles = {
                                        display: 'flex',
                                        position:'relative',
                                        backgroundColor: card.styles.bg_color,
                                        backgroundImage: card.styles.type === 'image' ? `${gradient}, url("${card.styles.imgurl}")` : gradient,
                                        backgroundSize: 'cover',
                                        backgroundPosition: isMobile || !isDesktop ? card.mobileStyles.position || 'center' : card.styles.position || 'center',
                                        backgroundRepeat: 'no-repeat',
                                        flexDirection: isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'px' : (card.styles.paddingBlock ?? '1') + 'px',
                                        paddingInline: isMobile || !isDesktop ? (card.mobileStyles.paddingInline ?? '1') + 'px' : (card.styles.paddingInline ?? '1') + 'px',
                                        marginBlock: isMobile || !isDesktop ? (card.mobileStyles.marginBlock ?? '1') + 'rem' : (card.styles.marginBlock ?? '1') + 'rem',
                                        alignItems,
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        position: isMobile || !isDesktop ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
                                        //zIndex: isMobile ? card.mobileStyles.zIndex ?? '0' : card.styles.zIndex ?? '0',
                                        //marginTop: (isMobile ? card.mobileStyles.marginTop ?? '0' : card.styles.marginTop ?? '0') + 'px',
                                        borderRadius: isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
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
                    </div>
                </div>
            </section>
        </>
    )
}

