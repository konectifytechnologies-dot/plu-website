import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import TextElement from "../../Components/text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import { ensureRgba, hexToRgba } from "@/lib/utilFns";

const DynamicImageSlider = ({ section, slide }) => {
    const variant = section.section_variant
    const variantComponents = {
        ImageSliderOne,
        ImageSliderTwo,
        ImageSliderThree
    }
    if (variant === null) {
        return <ImageSliderOne section={section} slide={slide} />

    }
    const RenderComponent = variantComponents[variant];

    return <RenderComponent section={section} slide={slide} /> 
}

export const ImageSliderOne = ({section, slide})=> {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity,  type } = slide.styles;
    const isMobile = mediaquery === 'mobile'
    const maxWidth = isMobile || !isDesktop ? (slide.mobileStyles.width + 'rem' ?? '100%') : (slide.styles.width + 'rem' ?? '100%');
    const slideHeight = isMobile || !isDesktop ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const colorStart = hexToRgba(bg_color, opacity);
    const colorEnd = hexToRgba(bg_color, 0.7)
    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
        rgba(0,0,0,0) 100%
      )`;

      const containerStyles = {
        position: 'relative',
        width: '100%',
        minHeight: slideHeight,
        display: 'flex',
        boxSizing: 'border-box',
        overflow: 'hidden', 
    }

      const sectionStyle = {
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${imgurl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        //filter: 'grayscale(100%) contrast(1.1)',
        zIndex: 1,
    };

    const overLayStyles = {
        position:'absolute',
        inset:0,
        background: `linear-gradient(90deg, ${colorStart} 0%, ${colorEnd} 100%)`,
        mixBlendMode: 'multiply',
        zIndex:2
    }

    const contentStyles = {
        position:'relative',
        zIndex:3,
        width:'100%',
        maxWidth,
        height:slideHeight,
        display:'flex',
        flexDirection:'column',
        marginInline:'auto',
        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems??  'start',
        justifyContent:isMobile ? slide.mobileStyles.justifyContent ?? 'normal' : slide.styles.justifyContent??  'normal',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0px' : slide.styles.paddingInline + 'px' ?? '0px',
        paddingBlock: isMobile ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',

    }
    return(
        <>
        <section style={containerStyles}>
            <div style={sectionStyle} />
            <div style={overLayStyles} />
            <div style={contentStyles}>
                    {textelements.map((item) => (
                        <TextElement key={item.id}  element={item} />
                    ))}
                    <div className="flex items-center gap-2">
                        {buttons.map((btn, index) => (
                            <div key={index}><HoverBtn {...btn} /></div>
                        ))}
                    </div>
            </div>
        </section>
        </>
    )
}

export function ImageSliderTwo({section, slide }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)')
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const { styles, mobileStyles } = slide
    const isMobile = mediaquery === 'mobile'
    const slideHeight = isMobile || !isDesktop ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const borderRadius = isMobile  ? slide.mobileStyles.borderRadius + 'px' || '0px' : slide.styles.borderRadius + 'px' || '0px'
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
                                <TextElement key={item.id}  element={item} />
                            ))}
                            <div className="flex items-center gap-2">
                                {buttons.map((btn, index) => (
                                    <div key={index}><HoverBtn {...btn} /></div>
                                ))}
                            </div>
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

export const ImageSliderThree = ({section, slide})=> {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity,  type } = slide.styles;
    const isMobile = mediaquery === 'mobile'
    const maxWidth = isMobile || !isDesktop ? (slide.mobileStyles.width + 'rem' ?? '100%') : (slide.styles.width + 'rem' ?? '100%');
    const slideHeight = isMobile || !isDesktop ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const colorWithAlpha = ensureRgba(bg_color, opacity);
    const gradient = `linear-gradient(
        90deg,
        ${colorWithAlpha} 0%,
        ${colorWithAlpha} 100%,
        ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
        rgba(0,0,0,0) 100%
      )`;

      const sectionStyle = {
        position: 'relative',
        width:'100%',
        height:slideHeight,
        minHeight: slideHeight,
        backgroundColor: bg_color,
        backgroundImage: `url("${imgurl}")`,
        backgroundSize: 'cover',
        backgroundPosition: isMobile ? slide.mobileStyles.position ?? 'center' : slide.styles.position??  'center',
        backgroundRepeat: 'no-repeat',
        display:'flex',
        maxWidth,
        marginInline: 'auto', //isMobile ? slide.mobileStyles.marginInline + 'px' ?? '0px' : slide.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile ? slide.mobileStyles.marginBlock + 'px' ?? '0px' : slide.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
    };

    const overLayStyles = {
        position:'absolute',
        inset:0,
        background: gradient,
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
        zIndex:1
    }

    const contentStyles = {
        position:'relative',
        zIndex:2,
        width:'100%',
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
        height:slideHeight,
        display:'flex',
        flexDirection:'column',
        marginInline:'auto',
        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems??  'start',
        justifyContent:isMobile ? slide.mobileStyles.justifyContent ?? 'normal' : slide.styles.justifyContent??  'normal',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0px' : slide.styles.paddingInline + 'px' ?? '0px',
        paddingBlock: isMobile ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',

    }
    return(
        <>
        <section style={sectionStyle}>
            <div style={overLayStyles} />
            <div style={contentStyles}>
                    {textelements.map((item) => (
                        <TextElement key={item.id}  element={item} />
                    ))}
                    <div className="flex items-center gap-2">
                        {buttons.map((btn, index) => (
                            <div key={index}><HoverBtn {...btn} /></div>
                        ))}
                    </div>
            </div>
        </section>
        </>
    )
}


export default DynamicImageSlider