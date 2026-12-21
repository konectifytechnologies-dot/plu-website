import { cn } from "@/lib/utils";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import TextElement from "../../Components/text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import { queryParamsStore } from "@/stores/queryParamsStore";
import ClickSubsection from "../../Components/ClickSubsection";
import { useState } from "react";
import { useMediaQuery } from "@mantine/hooks";
import { ensureRgba } from "@/lib/utilFns";
import { useSnapshot } from "valtio";



const DynamicServiceList = ({ section }) => {

    const variants = {
        ServiceListOne,
        ServiceListThree,
        ServiceListFour,
    }
    if (section.section_variant === null) {
        return <ServiceListOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    return <RenderComponent section={section} />
}



const ServiceListOne = ({ section }) => {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const params = useSnapshot(queryParamsStore);
    const { mediaquery, selectedelement } = params?.state
    const { mobileStyles, styles } = section;
    const services = section.section_subsections;
    const isMobile = mediaquery === 'mobile'
    const gridTemplateColumns = `repeat(${isMobile || !isDesktop ? (section.mobileStyles.gridTemplateColumns ?? '1') : (section.styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        flex: '1'
    }



    return (
        <>
            {<div style={gridStyles}>
                {services.map((service) => {
                    const textelements = service.section_elements.filter(element => element.type === 'text');
                    const buttons = service.section_elements.filter(element => element.type === 'button');
                    const media = service.section_elements.filter(element => element.type === 'media');
                    const picture = media[0];
                    const hasMedia = media.length >= 1;
                    const { styles, mobileStyles } = service;
                    const alignItems = isMobile || !isDesktop ? service.mobileStyles.alignItems ?? 'start' : service.styles.alignItems ?? 'start'
                    const cardHeight = isMobile || !isDesktop ? (service.mobileStyles.height ?? '35') + 'vh' : (service.styles.height ?? '45') + 'vh';
                    const border = service.styles.border ?? false
                    const borderWidth = service.styles.borderWidth ?? '1' + 'px';
                    const borderColor = (service.styles.borderColor ?? '#121212')

                    const cardStyles = {
                        display: 'flex',
                        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'column'),
                        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
                        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
                        //alignItems: isMobile || !isDesktop ? (mobileStyles.alignItems ?? 'center') : (styles.alignItems ?? 'center'),
                        justifyContent: isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'normal') : (styles.justifyContent ?? 'normal'),
                        background: styles.bg_color,
                        height: 'auto',
                        maxHeight: cardHeight,
                        minHeight: cardHeight,
                        [border]: `${borderWidth}  solid`,
                        borderColor,
                        borderRadius: isMobile ? (mobileStyles.borderRadius ?? '0') + 'px' : (styles.borderRadius ?? '0') + 'px'
                    }

                    return (
                        <ClickSubsection key={service.id} id={section.id} subsectionid={service.id} >
                            <div style={cardStyles}>
                                <div>
                                    {hasMedia && <MediaComponent element={picture} mainsection={section.id} className="w-full" />}
                                </div>
                                <div>
                                    <div>
                                        {textelements.map((element) => (
                                            <TextElement key={element.id} mainsection={section.id} element={element} />
                                        ))}
                                    </div>
                                    <div>
                                        {buttons.map((btn) => (
                                            <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ClickSubsection>
                    )
                })}
            </div>}
        </>
    )
}


const ServiceListThree = ({ section }) => {
    const params = useSnapshot(queryParamsStore);
    const { mediaquery, selectedelement } = params?.state
    const { mobileStyles, styles } = section;
    const services = section.section_subsections;
    const isMobile = mediaquery === 'mobile'


    const sectionStyles = {
        background: styles.bg_color,
        type: styles.type,
        opacity: styles.opacity,
        imgurl: styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        height: isMobile ? mobileStyles.height + 'vh' || '30vh' : styles.height + 'vh' || '40vh',
        gap: isMobile ? mobileStyles.gap + 'px' ?? '2px' : styles.gap + 'px' ?? 'px'
    }

    return (
        <>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${sectionStyles.columns}, minmax(0, 1fr))`, gap: sectionStyles.gap }}>
                {services.map((service) => {
                    const textelements = service.section_elements.filter(element => element.type === 'text');
                    const buttons = service.section_elements.filter(element => element.type === 'button');
                    const media = service.section_elements.filter(element => element.type === 'media');
                    const picture = media[0];
                    const hasMedia = media.length >= 1;
                    const { bg_color, opacity, imgurl, alignItems, borderRadius, paddingBlock } = service.styles
                    const height = mediaquery === 'mobile'
                        ? (service.mobileStyles?.height ? `${service.mobileStyles.height}vh` : '40vh')
                        : (service.styles?.height ? `${service.styles.height}vh` : '35vh');

                    return (
                        <ClickSubsection key={service.id} id={section.id} subsectionid={service.id} >
                            <div
                                style={{
                                    display: 'flex',
                                    height: 'auto',
                                    maxHeight: height,
                                    minHeight: height,
                                    paddingBlock: paddingBlock + 'px',
                                    background: bg_color,
                                    flexDirection: 'column',
                                    alignItems,
                                    borderRadius: borderRadius + 'px' || '0px'
                                }}
                            >
                                {hasMedia && <MediaComponent element={picture} mainsection={section.id} className="w-full" />}

                                <div className="flex-1 flex flex-col">
                                    <div>
                                        {textelements.map((element) => (
                                            <TextElement key={element.id} mainsection={section.id} element={element} />
                                        ))}
                                    </div>
                                    <div className="flex">
                                        {buttons.map((btn) => (
                                            <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ClickSubsection>
                    )
                })}
            </div>

        </>
    )
}

const ServiceListFour = ({ section }) => {
    const params = useSnapshot(queryParamsStore);
    const { mediaquery, selectedelement } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const [hovered, setHovered] = useState(null);
    const services = section.section_subsections;
    const isMobile = mediaquery === 'mobile';
    const { mobileStyles, styles } = section;

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    return (
        <>

            <div style={gridStyles}>
                {services.map((service, index) => {
                    const textelements = service.section_elements.filter(element => element.type === 'text');
                    const buttons = service.section_elements.filter(element => element.type === 'button');
                    const { styles, mobileStyles } = service;
                    const height = isMobile ? (mobileStyles.height ?? '45') + 'vh' : (styles.height ?? '65') + 'vh'
                    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
                    const gradient = `linear-gradient(
                            90deg,
                            ${colorWithAlpha} 0%,
                            ${colorWithAlpha} 100%,
                            ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
                            rgba(0,0,0,0) 100%
                        )`;

                    const cardStyles = {
                        position: 'relative',
                        //minHeight:height ,
                        backgroundColor: styles.bg_color,
                        backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
                        backgroundSize: 'cover',
                        backgroundPosition: isMobile || !isDesktop ? mobileStyles.position || 'center' : styles.position || 'center',
                        backgroundRepeat: 'no-repeat',
                        position: 'relative',
                        height,
                    }

                    return (
                        <ClickSubsection key={service.id} id={section.id} subsectionid={service.id} >
                            <div
                                //onMouseEnter={() => setHovered(index)}
                                //onMouseLeave={() => setHovered(null)}
                                className={cn(
                                    "cursor-pointer  bg-gray-100 overflow-hidden  w-full transition-all duration-300 ease-out",
                                    hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
                                )}
                                style={cardStyles}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        //alignItems:isMobile || !isDesktop ? (mobileStyles.alignItems ?? 'center') : (styles.alignItems ?? 'center'),
                                        height,
                                        justifyContent: isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center'),
                                        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1') + 'px',
                                        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '1') + 'px' : (styles.paddingInline ?? '1') + 'px',

                                    }}
                                >
                                    <div>
                                        {textelements.map((element) => (
                                            <TextElement key={element.id} mainsection={section.id} element={element} />
                                        ))}
                                        <div className="py-4">
                                            {buttons.map((btn) => (
                                                <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ClickSubsection>
                    )
                })}
            </div>
        </>
    )
}


export default DynamicServiceList