import links from "@/lib/links";
import HoverBtn from "@/components/ui/hoverbtn";
import TextElement from "../../Components/text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { ensureRgba, rgbToRgba, hexToRgb } from "@/lib/utilFns";
import { IconArrowNarrowRight, IconArrowNarrowLeft, IconPoint, IconPointFilled, IconChevronRight, IconChevronLeft, IconFileFilled } from '@tabler/icons-react';
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";


const DynamicSliderComponent = ({ variant, slide }) => {

    const variantComponents = {
        VariantOne,
        VariantTwo,
        VariantThree:VariantOne,
        VariantFour,
        VariantFive:VariantOne,
        HopsmithSlider:VariantOne,
    }
    if (variant === null) {
        return <VariantOne slide={slide} />

    }
    const RenderComponent = variantComponents[variant];

    return <RenderComponent slide={slide} />
}


export function VariantOne({ slide }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity, alignItems, height, position, type } = slide.styles;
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
        minHeight: slideHeight,
        backgroundColor: bg_color,
        backgroundImage: type === 'image' ? `${gradient}, url("${imgurl}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile || !isDesktop ? slide.mobileStyles.position || 'center' : slide.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        paddingBlock: isMobile || !isDesktop ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0rem' : slide.styles.paddingInline + 'px' ?? '0rem',
        marginInline: isMobile || !isDesktop ? slide.mobileStyles.marginInline + 'px' ?? '0px' : slide.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile || !isDesktop ? slide.mobileStyles.marginBlock + 'px' ?? '0px' : slide.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile || !isDesktop ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
        //maxWidth: isMobile || !isDesktop ? '100%' : slide.styles.width + '%' ?? '100%' ,

    };



    return (
        <>
            <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'stretch' : slide.styles.alignItems ?? 'stretch',
                        height: slideHeight,
                        maxWidth: isMobile || !isDesktop ? '100%' : slide.styles.width + '%' ?? '100%',
                        marginInline: 'auto'
                    }}
                >
                    <div>
                        {textelements.map((item) => (
                            <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                        ))}
                        <div>
                            {buttons.map((btn, index) => (
                                <div key={index}><HoverBtn {...btn} mainsection={slide.section_id} /></div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}


export function VariantTwo({ slide }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
    const { bg_color, imgurl, } = slide.styles;
    const isMobile = mediaquery === 'mobile'
    const width = isMobile ? slide.mobileStyles.width + 'rem' ?? '100%' : slide.styles.width + 'rem' ?? '70rem'
    const slideHeight = isMobile ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const rgb = hexToRgb(bg_color)
    const opacity = parseFloat(slide.styles.opacity);
    const overlayBackground = `
            linear-gradient(
                90deg,
                ${rgbToRgba(rgb, 0.90)} 0%,
                ${rgbToRgba(rgb, 0.82)} 20%,
                ${rgbToRgba(rgb, 0.65)} 40%,
                ${rgbToRgba(rgb, 0.35)} 70%,
                ${rgbToRgba(rgb, 0.15)} 100%
            ),
            linear-gradient(
                180deg,
                ${rgbToRgba(rgb, 0.25)} 0%,
                ${rgbToRgba(rgb, 0.35)} 100%
            )
    `;
    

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
        marginInline: isMobile ? slide.mobileStyles.marginInline + 'px' ?? '0px' : slide.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile ? slide.mobileStyles.marginBlock + 'px' ?? '0px' : slide.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px',
    };

    const overLayStyles = {
        position:'absolute',
        inset:0,
        background: overlayBackground,
        zIndex:1
    }

    const contentStyles = {
        position:'relative',
        zIndex:2,
        width:'100%',
        maxWidth:width,
        height:slideHeight,
        display:'flex',
        flexDirection:'column',
        marginInline:'auto',
        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems??  'start',
        justifyContent:isMobile ? slide.mobileStyles.justifyContent ?? 'normal' : slide.styles.justifyContent??  'normal',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0px' : slide.styles.paddingInline + 'px' ?? '0px',
        paddingBlock: isMobile ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',

    }



    return (
        <>
        <section style={sectionStyle}>
            <div style={overLayStyles} />
            <div style={contentStyles}>
                    {textelements.map((item) => (
                        <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                    ))}
                    <div className="flex items-center gap-2">
                        {buttons.map((btn, index) => (
                            <div key={index}><HoverBtn {...btn} mainsection={slide.section_id} /></div>
                        ))}
                    </div>
            </div>
        </section>
        </>
    )
}

export function VariantThree({ slide }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity, alignItems, height, position, type } = slide.styles;
    const isMobile = mediaquery === 'mobile'
    const slideHeight = isMobile ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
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
        maxWidth: '100%',
        minHeight: slideHeight,
        backgroundColor: bg_color,
        backgroundImage: slide.media_link ? `${gradient}, url("${slide.media_link}")` : gradient,
        backgroundSize: 'cover',
        backgroundPosition: isMobile ? slide.mobileStyles.position || 'center' : slide.styles.position || 'center',
        backgroundRepeat: 'no-repeat',
        paddingBlock: isMobile ? slide.mobileStyles.paddingBlock + 'px' ?? '0px' : slide.styles.paddingBlock + 'px' ?? '0px',
        paddingInline: isMobile ? slide.mobileStyles.paddingInline + 'px' ?? '0px' : slide.styles.paddingInline + 'px' ?? '0px',
        marginInline: isMobile ? slide.mobileStyles.marginInline + 'px' ?? '0px' : slide.styles.marginInline + 'px' ?? '0px',
        marginBlock: isMobile ? slide.mobileStyles.marginBlock + 'px' ?? '0px' : slide.styles.marginBlock + 'px' ?? '0px',
        borderRadius: isMobile ? slide.mobileStyles.borderRadius + 'px' ?? '0px' : slide.styles.borderRadius + 'px' ?? '0px'
    };
    return (
        <>
            <section style={sectionStyle}>
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: isMobile ? slide.mobileStyles.alignItems ?? 'start' : slide.styles.alignItems ?? 'start',
                        height: slideHeight,

                    }}
                >
                    <div>
                        {textelements.map((item) => (
                            <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                        ))}
                    </div>
                    <div className="flex flex-row gap-4 py-4">
                        {buttons.map((btn, index) => (
                            <div key={index}><HoverBtn {...btn} mainsection={slide.section_id} /></div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}

export function VariantFour({ slide }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)')
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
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
                                <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                            ))}
                            <div>
                                {buttons.map((btn, index) => (
                                    <div key={index}><HoverBtn {...btn} mainsection={slide.section_id} /></div>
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

const VariantFive = ({ slide }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { styles, mobileStyles } = slide;
    const { bg_color, imgurl, opacity, alignItems, height, position, type } = slide.styles;
    const slideHeight = mediaquery === 'mobile' ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'
    const objectPosition = mediaquery === 'mobile' ? mobileStyles.position || 'center' : styles.position || 'center'
    return (
        <>
            <section className="relative w-full overflow-hidden max-w-6xl container mx-auto rounded-xl" style={{ height: slideHeight }}>
                <div className='absolute inset-0 transition-all duration-1000 ease-in-out'>
                    <Image
                        src={imgurl}
                        alt="Slider image"
                        layout="fill"
                        priority
                        style={{ objectFit: 'cover', objectPosition }}
                    />
                    <div style={{ background: bg_color, opacity }} className="absolute inset-0" />
                    <div className="absolute" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: slideHeight, alignItems: alignItems ? alignItems : 'left' }} >
                        <div className="px-4">
                            <div>
                                {textelements.map((item) => (
                                    <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                                ))}
                            </div>
                            <div className="flex flex-row gap-4 py-4">
                                {buttons.map((btn) => (
                                    <HoverBtn key={btn.id} {...btn} mainsection={slide.section_id} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 my-6">
                    <div className="flex gap-2 items-center container mx-auto max-w-xl">
                        <button className=" rounded-full grid place-items-center h-8 w-8 bg-white z-30">
                            <IconArrowNarrowLeft stroke={1} />
                        </button>
                        <button className=" bg-white w-8 h-8 grid place-items-center rounded-full hover:bg-white z-30">
                            <IconArrowNarrowRight stroke={1} />
                        </button>
                    </div>
                </div>
            </section>
        </>
    )
}

const HopsmithSlider = ({ slide }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const textelements = slide.section_elements.filter(element => element.type === 'text');
    const buttons = slide.section_elements.filter(element => element.type === 'button');
    const media = slide.section_elements.filter(element => element.type === 'media');
    const { bg_color, imgurl, opacity, position, type } = slide.styles;
    const slideHeight = mediaquery === 'mobile' ? slide.mobileStyles.height + 'vh' || '45vh' : slide.styles.height + 'vh' || '65vh'

    return (
        <>
            <div className={`overflow-hidden max-w-6xl mx-auto  w-full relative flex`} style={{ height: slideHeight }}>
                <div className="flex justify-center flex-col z-50 rounded-3xl h-full container max-w-5xl py-16">
                    {textelements.map((item) => (
                        <TextElement key={item.id} mainsection={slide.section_id} element={item} />
                    ))}
                    <div className="flex flex-row gap-4 py-4">
                        {buttons.map((btn) => (
                            <HoverBtn key={btn.id} {...btn} mainsection={slide.section_id} />
                        ))}
                    </div>
                </div>
                <div style={{ background: bg_color, opacity: opacity }} className="absolute inset-0 rounded-3xl z-40" />
                {<Image
                    src={imgurl}
                    alt="Slider Picture"
                    blurDataURL={links.PLACEHOLDER}
                    placeholder="blur"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    fill
                    style={{ objectFit: 'cover', objectPosition: position ? position : 'top' }}
                    className='rounded-3xl'
                />}
            </div>
        </>
    )
}

export default DynamicSliderComponent



