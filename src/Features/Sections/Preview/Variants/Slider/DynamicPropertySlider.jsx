import HoverBtn from "@/components/ui/hoverbtn";
import TextElement from "../../Components/text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { ensureRgba } from "@/lib/utilFns";
import { updateTextElement, updateTextList } from "@/lib/utilFns";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";

const DynamicPropertySlider = ({ section, slide }) => {
    const template = section.section_subsections[0]
    const variantComponents = {
        VariantOne,
    }
    if (section.section_variant === null) {
        return <VariantOne section={section} slide={slide} template={template} />

    }
    const RenderComponent = variantComponents[section.section_variant];

    return <RenderComponent section={section} slide={slide} template={template} />
}

export function VariantOne({ section, slide, template }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, siteid } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)')
    const title = template.section_elements.find(element => element.data.type === 'title');
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const options = template.section_elements.find(element => element.data.type === 'options');
    const price = template.section_elements.find(element => element.data.type === 'price');
    const button = template.section_elements.find(element => element.type === 'button');
    const { styles, mobileStyles } = template


    const isMobile = mediaquery === 'mobile'
    const slideHeight = isMobile || !isDesktop ? template.mobileStyles.height + 'vh' || '45vh' : template.styles.height + 'vh' || '65vh'
    const width = parseInt(template.styles.width ?? '45')
    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
    const query = ['section-properties', { id: section.id }]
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
        backgroundColor: styles.bg_color,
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
                    }}
                >
                    <div
                        style={{
                            width: isMobile || !isDesktop ? '100%' : `${width}%`,
                            minHeight: isMobile || !isDesktop ? 'fit-content' : slideHeight,
                            background: styles.bg_color,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            position: 'relative',
                            paddingInline: isMobile || !isDesktop ? mobileStyles.paddingInline + 'px' ?? '0px' : styles.paddingInline + 'px' ?? '0px',
                            paddingBlock: isMobile || !isDesktop ? mobileStyles.paddingBlock + 'px' ?? '0px' : styles.paddingBlock + 'px' ?? '0px',

                        }}
                    >
                        <div>
                            {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, slide.name)} />}
                            {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, slide.product_location)} />}
                            {price && <TextElement mainsection={template.section_id} element={updateTextElement(price, slide.formatted_price)} />}
                            {options && <TextElement mainsection={template.section_id} element={updateTextList(options, slide.options)} />}
                            <HoverBtn  {...button} mainsection={template.section_id} />

                            {/*<div className="flex items-center gap-2 py-4">
                            <Button size="lg" asChild>
                                <Link href={`/property/add-property?siteid=${siteid}&property_id=${slide.id}`} target="_blank"><IconPencil />Edit</Link>
                            </Button>
                            <RemoveFromSection section={section} id={slide.id} query={query} />
                        </div>*/}
                        </div>
                    </div>
                    <div
                        style={{
                            width: isMobile || !isDesktop ? '100%' : `${100 - width}%`,
                            minHeight: slideHeight,
                            backgroundImage: styles.type === 'image' ? `${gradient}, url("${slide.picture}")` : gradient,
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

export default DynamicPropertySlider