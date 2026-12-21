import HoverBtn from "@/components/ui/hoverbtn";
import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { ensureRgba } from "@/lib/utilFns";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import ClickSubsection from "../../Components/ClickSubsection";


const DynamicBanner = ({ section }) => {

    const variantComponents = {
        BannerOne: DefaultBanner,
        BannerTwo,
        BannerThree,
        BannerFour,
        BannerFive,
    };
    if (section.section_variant === null) {
        return <BannerTwo section={section} />
    }
    const RenderComponent = variantComponents[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
        return <BannerTwo section={section} />
    }

    return <RenderComponent section={section} />
}

const DefaultBanner = ({ section }) => {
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


    const bannerHeight = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh');
    const alignItems = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.alignItems ? `${mobileStyles.alignItems}` : 'left')
        : (styles?.alignItems ? `${styles.alignItems}` : 'left');
    const sectionStyle = {
        position: 'relative',
        marginInline: 'auto',
        maxWidth: !isDesktop ? (mobileStyles.width ?? '100') + 'rem' : (styles.width ?? '100') + 'rem',
        minHeight: bannerHeight,
        backgroundColor: bg_color,
        backgroundImage: type === 'image' ? `${gradient}, url("${imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile || !isDesktop ? section.mobileStyles.position || 'center' : section.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        paddingInline: isMobile || !isDesktop ? section.mobileStyles.paddingInline + 'px' ?? '0px' : section.styles.paddingInline + 'px' ?? '0px',
        borderRadius: isMobile ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px'
    }

    return (
        <>
            <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        maxWidth,
                        marginInline: 'auto',
                        justifyContent: 'center',
                        alignItems,
                        height: bannerHeight,
                        maxWidth,
                        marginInline: 'auto',
                        borderRadius: isMobile ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px'
                    }}
                >
                    {textelements.map((element) => (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div>
                        {buttons.map((btn) => (
                            <HoverBtn key={btn.id} {...btn} />
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}

export const BannerOne = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const { bg_color, type, opacity, alignItems, paddingBlock, imgurl } = section.styles
    const isMobile = mediaquery === 'mobile'


    const bannerStyles = {
        height: isMobile ? section.mobileStyles.height + 'px' || '45vh' : section.styles.height + 'vh' || '65vh',
        paddingBlock: section.styles.paddingBlock,
        alignItems: section.styles.alignItems,
        background: section.styles.bg_color,
        position: isMobile ? section.mobileStyles.position || 'center' : section.styles.position,

    }

    return (
        <>
            <div style={{ height: bannerStyles.height }} className="relative w-full overflow-hidden">
                {type === 'image' &&
                    <img
                        src={imgurl ?? 'https://assets.disqav.com/disqav/placeholder.jpg'}
                        alt="Background"
                        className="absolute w-full h-full"
                        style={{ objectFit: "cover", }}
                    />
                }
                <div style={{ background: bg_color, position: 'absolute', top: 0, right: 0, left: 0, bottom: 0, opacity, zIndex: 1 }} />
                <div className="absolute inset-0 z-10">
                    <div className="flex flex-col gap-2 justify-center" style={{ height: bannerStyles.height }}>
                        {textelements.map((element, index) => (
                            <TextElement key={index} element={element} />
                        ))}
                        <div className="flex flex-row gap-4">
                            {buttons.map((btn) => (
                                <HoverBtn key={btn.id} {...btn} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

const BannerTwo = ({ section }) => {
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


    const bannerHeight = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh');
    const alignItems = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.alignItems ? `${mobileStyles.alignItems}` : 'left')
        : (styles?.alignItems ? `${styles.alignItems}` : 'left');
    const sectionStyle = {
        position: 'relative',
        width: '100%',
        minHeight: bannerHeight,
        backgroundColor: bg_color,
        backgroundImage: type === 'image' ? `${gradient}, url("${imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile || !isDesktop ? section.mobileStyles.position || 'center' : section.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        paddingInline: isMobile || !isDesktop ? section.mobileStyles.paddingInline + 'px' ?? '0px' : section.styles.paddingInline + 'px' ?? '0px'
    }

    return (
        <>
            <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        //maxWidth:!isMobile ? '40%' : "", 
                        marginInline: 'auto',
                        justifyContent: 'center',
                        alignItems,
                        height: bannerHeight,
                        maxWidth,
                        marginInline: 'auto'
                    }}
                >
                    {textelements.map((element) => (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div>
                        {buttons.map((btn) => (
                            <HoverBtn key={btn.id} {...btn} />
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}


export const BannerThree = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const subsection = section.section_subsections[0];
    const icon = subsection && subsection.section_elements.find(element => element.type === 'media');
    const subtexts = subsection && subsection.section_elements.filter(element => element.type === 'text');
    const border = subsection && (subsection.styles.border ?? false)
    const borderWidth = subsection && (subsection.styles.borderWidth ?? '1' + 'px');
    const borderColor  =  subsection && (subsection.styles.borderColor ?? '#121212')
    const singleMedia = media[0];
    const { styles, mobileStyles } = section;
    const isMobile = mediaquery === 'mobile';
    const width = parseInt(section.styles.width ?? '45')
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;
    const height = mediaquery === 'mobile' || !isDesktop
        ? (mobileStyles?.height ? `${mobileStyles.height}vh` : '45vh')
        : (styles?.height ? `${styles.height}vh` : '65vh')
    const justifyContent = isMobile ? mobileStyles.justifyContent  ?? 'normal' : styles.justifyContent ?? 'normal'
    const alignItems = isMobile ? mobileStyles.alignItems  ?? 'start' : styles.alignItems ?? 'start'
    const paddingBlock = isMobile ? mobileStyles.paddingBlock + 'px'  ?? '10px' : styles.paddingBlock + 'px' ?? '10px'
    const paddingInline = isMobile ? mobileStyles.paddingInline + 'px'  ?? '10px' : styles.paddingInline + 'px' ?? '10px'
    const maxWidth = isMobile ? mobileStyles.maxWidth + 'rem'  ?? '70rem' : styles.maxWidth + 'rem' ?? '70rem'
    const objectFit = isMobile ? mobileStyles.objectFit   ?? 'cover' : styles.objectFit  ?? 'cover'
    const sectionStyle = {
        width: '100%',
        minHeight:height,
        display: 'flex',
        flexDirection: isMobile ? mobileStyles.flexDirection   ?? 'colum' : styles.flexDirection  ?? 'row',
        marginBlock: isMobile || !isDesktop ? mobileStyles.marginBlock + 'rem' ?? '0rem' : styles.marginBlock + 'rem' ?? '0rem',
        //marginInline: isMobile || !isDesktop ? mobileStyles.marginInline + 'rem' ?? '0rem' : styles.marginInline+ 'rem' ?? '0rem'

    };

    const subsectionStyles = subsection ? {
        paddingBlock : isMobile ? subsection.mobileStyles.paddingBlock + 'px'  ?? '10px' : subsection.styles.paddingBlock + 'px' ?? '10px',
        paddingInline : isMobile ? subsection.mobileStyles.paddingInline + 'px'  ?? '10px' : subsection.styles.paddingInline + 'px' ?? '10px',
        [border] : `${borderWidth}  solid`, 
        borderColor,
        background:subsection.styles.bg_color,
        borderRadius : isMobile ? subsection.mobileStyles.borderRadius + 'px'  ?? '0px' : subsection.styles.borderRadius + 'px' ?? '0px',
    } : null


    return ( 
        <>
            <section style={sectionStyle}>
                <div style={{display:'flex', flex:'1',  justifyContent, alignItems,  background:styles.bg_color }}>
                    <div style={{width: '100%', paddingInline, paddingBlock }}>
                        <div>
                            {textelements.map((item) => (
                                <TextElement key={item.id} element={item} />
                            ))}
                            <div className="flex items-center gap-2">
                                {buttons.map((btn, index) => (
                                    <div key={index}><HoverBtn {...btn} /></div>
                                ))}
                            </div>
                            {subsection && (
                                <ClickSubsection  id={section.id} subsectionid={subsection.id}>
                                    <div className="flex items-center gap-2" style={subsectionStyles}>
                                        <div>
                                            <MediaComponent  element={icon} mainsection={section.id} /> 
                                        </div>
                                        <div>
                                            {subtexts.map((element)=> (
                                                <TextElement  element={element} mainsection={section.id} />
                                            ))}
                                        </div>
                                    </div>
                                </ClickSubsection>
                            )}
                        </div>
                    </div>
                </div>
                <div style={{flex:'1'}}>
                    <img
                        src={section.styles.imgurl}
                        alt=""
                        style={{
                            width:'100%',
                            height,
                            objectFit
                        }}
                        //style={styles.image}
                    />
                </div>
            </section>

        </>
    )
}

export function BannerFour({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)')
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile'
    const subsection = section.section_subsections[0];
    const icon = subsection && subsection.section_elements.find(element => element.type === 'media');
    const subtexts = subsection && subsection.section_elements.filter(element => element.type === 'text');
    const border = subsection && (subsection.styles.border ?? false)
    const borderWidth = subsection && (subsection.styles.borderWidth ?? '1' + 'px');
    const borderColor  =  subsection && (subsection.styles.borderColor ?? '#121212')
    const slideHeight = isMobile || !isDesktop ? section.mobileStyles.height + 'vh' || '45vh' : section.styles.height + 'vh' || '65vh'
    const borderRadius = isMobile  ? section.mobileStyles.borderRadius + 'px' || '0px' : section.styles.borderRadius + 'px' || '0px'
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const gradient = `linear-gradient(
    90deg,
    ${colorWithAlpha} 0%,
    ${colorWithAlpha} 100%,
    ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
    rgba(0,0,0,0) 100%
  )`;
    const sectionStyle = {
        //width: '100%',
        minHeight: slideHeight,
        display: 'flex',
        justifyContent: 'center',
        background: styles.bg_color,
        maxWidth: isMobile || !isDesktop ? '100%' : (styles.width || '100') + 'rem',
        marginInline: 'auto',
        borderRadius
    };

    const subsectionStyles = subsection ? {
        paddingBlock : isMobile ? subsection.mobileStyles.paddingBlock + 'px'  ?? '10px' : subsection.styles.paddingBlock + 'px' ?? '10px',
        paddingInline : isMobile ? subsection.mobileStyles.paddingInline + 'px'  ?? '10px' : subsection.styles.paddingInline + 'px' ?? '10px',
        [border] : `${borderWidth}  solid`, 
        borderColor,
        background:subsection.styles.bg_color,
        borderRadius : isMobile ? subsection.mobileStyles.borderRadius + 'px'  ?? '0px' : subsection.styles.borderRadius + 'px' ?? '0px',
    } : null

    return (
        <>
            {<section aria-label="Split hero" style={sectionStyle}>
                <div
                    style=
                    {{
                        width: '100%',
                        minHeight: slideHeight,
                        display: 'flex',
                        flexDirection: isMobile || !isDesktop ? mobileStyles.flexDirection ?? 'column' : styles.flexDirection ?? 'row',
                        marginBlock: isMobile || !isDesktop ? mobileStyles.marginBlock + 'px' ?? '0px' : styles.marginBlock + 'px' ?? '0px',
                        marginInline: isMobile || !isDesktop ? mobileStyles.marginInline + 'px' ?? '0px' : styles.marginInline + 'px' ?? '0px',
                        borderRadius
                    }}
                >
                    <div
                        style={{
                            width: isMobile || !isDesktop ? '100%' : `45%`,
                            minHeight: isMobile || !isDesktop ? 'fit-content' : slideHeight,
                            background: styles.bg_color,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            position: 'relative',
                            paddingInline: isMobile || !isDesktop ? mobileStyles.paddingInline + 'px' ?? '0px' : styles.paddingInline + 'px' ?? '0px',
                            paddingBlock: isMobile || !isDesktop ? mobileStyles.paddingBlock + 'px' ?? '0px' : styles.paddingBlock + 'px' ?? '0px',
                            borderRadius
                        }}
                    >
                        <div> 
                            {textelements.map((item) => (
                                <TextElement key={item.id} mainsection={section.section_id} element={item} />
                            ))}
                            <div className="flex items-center gap-2">
                                {buttons.map((btn, index) => (
                                    <div key={index} className="flex-1"><HoverBtn {...btn} mainsection={section.section_id} /></div>
                                ))}
                            </div>
                            {subsection && (
                                <ClickSubsection  id={section.id} subsectionid={subsection.id}>
                                    <div className="flex items-center gap-2" style={subsectionStyles}>
                                        <div>
                                            <MediaComponent  element={icon} mainsection={section.id} /> 
                                        </div>
                                        <div>
                                            {subtexts.map((element)=> (
                                                <TextElement  element={element} mainsection={section.id} />
                                            ))}
                                        </div>
                                    </div>
                                </ClickSubsection>
                            )}
                        </div>
                    </div>
                    <div
                        style={{
                            width: isMobile || !isDesktop ? '100%' : `${100 - 45}%`,
                            minHeight: slideHeight,
                            backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
                            backgroundSize: 'cover',
                            backgroundPosition: isMobile || !isDesktop ? mobileStyles.position || 'center' : styles.position || 'center',
                            backgroundRepeat: 'no-repeat',
                            borderRadius: isMobile || !isDesktop ? mobileStyles.borderRadius + 'px' ?? '0px' : styles.borderRadius + 'px' ?? '0px'
                        }}
                    />
                </div>
            </section>}
        </>
    )
}

const BannerFive = ({ section }) => {
    const { styles, mobileStyles } = section;
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = section.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const { bg_color, type, opacity, alignItems, paddingBlock, imgurl } = section.styles
    const images = section.section_elements.filter(element => element.type === 'media');
    const hasMedia = images.length >= 1;
    const isMobile = mediaquery === 'mobile'
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = isMobile ? mobileStyles.height + 'vh' || '45vh' : styles.height + 'vh' || '65vh';
    const paddingInline = isMobile ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px';


    const bannerStyles = {
        //position: 'relative',
        //zIndex: 10,
        display: 'flex', 
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'row'),
        gap: isMobile  ? (section.mobileStyles.gap ?? '0') + 'rem' : (styles.gap ?? '0') + 'rem',
        paddingBlock: isMobile  ? (section.mobileStyles.paddingBlock ?? '0') + 'px' : (section.styles.paddingBlock ?? '0') + 'px',
        
        height,
        //position: isMobile ? mobileStyles.position || 'center' : styles.position,
        justifyContent:'flex-end', //isMobile ? (mobileStyles.justifyContent ?? 'normal') : (styles.justifyContent ?? 'normal'),
        alignItems: isMobile ? (mobileStyles.alignItems ?? 'start') : (styles.alignItems ?? 'start'),

    }

   


    return (
        <>
    <section 
        style={{
            position: 'relative',
            width: '100%',
            minHeight: height,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingInline: isMobile ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        }}
    >
      <div className="absolute inset-0 z-10 size-full">
        <div className="grid w-full grid-cols-12 divide-x divide-white/20">
          <div className="col-span-1 h-screen" />
          <div className="col-span-3 h-screen" />
          <div className="col-span-4 h-screen" />
          <div className="col-span-3 h-screen" />
          <div className="col-span-1 h-screen" />
        </div>
      </div>
      <div
        className="absolute inset-0 bg-center bg-cover"
        style={{ backgroundImage:`url(${styles.imgurl})`,}}
      >
        <div 
            style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: styles.bg_color || '#000000',
                opacity: styles.opacity || 0.5,
                zIndex: 2,
            }}
         />
      </div>

      <div className="relative max-w-5xl z-20">
        <div styles={bannerStyles}>
            {textelements.map((element) => (
                <TextElement element={element} key={element.id} />
            ))}
            <div>{buttons.map((btn, index) => (<HoverBtn key={index} {...btn} />))}</div>
        </div>

       
      </div>
    </section>
        </>
    )
}


export default DynamicBanner
