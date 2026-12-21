import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import { useMediaQuery } from "@mantine/hooks";
import { updateTextElement } from "@/lib/utilFns";
import { updateTextList } from "@/lib/utilFns";
import { IconPencil } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import RemoveFromSection from "@/Features/Sections/Editor/Components/RemoveFromSection";
import { Card, CardContent } from "@/components/ui/card";


const DynamicPropertiesCards = ({ section, items }) => {
    const template = section.section_subsections[0]
    const variants = {
        PropertyCardListOne,
        PropertyCardListTwo,
    }
    if (section.section_variant === null) {
        return <PropertyCardListOne section={section} template={template} items={items} />
    }
    const RenderComponent = variants[section.section_variant];

    if (RenderComponent === undefined || RenderComponent === null) {
        return <PropertyCardListOne section={section} template={template} items={items} />
    }

    return <RenderComponent section={section} template={template} items={items} />
}

const PropertyCardListOne = ({ section, template, items }) => {
    const { mediaquery, editortab, siteid } = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'location');
    const price = template.section_elements.find(element => element.data.type === 'price');
    const options = template.section_elements.find(element => element.data.type === 'options');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media')
    const query = ['section-properties', { id: section.id }]


    return (
        <>
            {items.map((item, index) => {
                const image = {
                    id: media.id,
                    content: null,
                    section_id: template.id,
                    mobileStyles: media.mobileStyles,
                    styles: media.styles,
                    type: 'media',
                    data: { url: item.picture, alt: media.data.alt, link: `/properties/${item.slug}/all`, filetype: media.data.filetype }
                }

                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor = (template.styles.borderColor ?? '#121212')
                const height = isMobile || !isDesktop ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const setHeight = editortab === 'section';
                const alignItems = isMobile || !isDesktop ? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center'


                const cardStyles = {
                    display: 'flex',
                    backgroundColor: template.styles.bg_color,
                    flexDirection: isMobile || !isDesktop ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
                    gap: isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    paddingBlock: isMobile || !isDesktop ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1') + 'px',
                    paddingInline: isMobile || !isDesktop ? (template.mobileStyles.paddingInline ?? '1') + 'px' : (template.styles.paddingInline ?? '1') + 'px',
                    alignItems,
                    justifyContent: isMobile || !isDesktop ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    marginTop: (isMobile || !isDesktop ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
                    borderRadius: isMobile || !isDesktop ? (template.mobileStyles.borderRadius ?? '0') + 'px' : (template.styles.borderRadius ?? '0') + 'px',
                    height: setHeight ? 'fit-content' : 'auto',
                    maxHeight: height,
                    minHeight: height,
                    [border]: `${borderWidth}  solid`,
                    borderColor,

                }
                return (
                    <div key={index}>
                        <ClickSubsection id={template.section_id} subsectionid={template.id}>
                            <div style={cardStyles}>
                                {media && <div><MediaComponent element={image} mainsection={template.section_id} /></div>}
                                <div>
                                    {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, item.name)} />}
                                    {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, item.product_location)} />}
                                    {price && <TextElement mainsection={template.section_id} element={updateTextElement(price, item.formatted_price)} />}
                                    {options && <TextElement mainsection={template.section_id} element={updateTextList(options, item.options)} />}
                                    {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                                </div>
                            </div>
                        </ClickSubsection>
                        <div className="flex items-center gap-2">
                            <Button size="lg" asChild>
                                <Link href={`/property/add-property?siteid=${siteid}&property_id=${item.id}`} target="_blank"><IconPencil />Edit</Link>
                            </Button>
                            <RemoveFromSection section={section} id={item.id} query={query} />
                        </div>
                    </div>
                )
            })}
        </>
    )
}

const PropertyCardListTwo = ({ section, template, items }) => {
    const { mediaquery, editortab, siteid } = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'location');
    const price = template.section_elements.find(element => element.data.type === 'price');
    const options = template.section_elements.find(element => element.data.type === 'options');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media')
    const query = ['section-properties', { id: section.id }]

    return (
        <>
            {items.map((item, index) => {
                const image = {
                    id: media.id,
                    content: null,
                    section_id: template.id,
                    mobileStyles: media.mobileStyles,
                    styles: media.styles,
                    type: 'media',
                    data: { url: item.picture, alt: media.data.alt, link: `/properties/${item.slug}/all`, filetype: media.data.filetype }
                }

                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor = (template.styles.borderColor ?? '#121212')
                const height = isMobile || !isDesktop ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const setHeight = editortab === 'section';
                const alignItems = isMobile || !isDesktop ? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center'


                const cardStyles = {
                    display: 'flex',
                    backgroundColor: template.styles.bg_color,
                    flexDirection: isMobile || !isDesktop ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
                    gap: isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    paddingBlock: isMobile || !isDesktop ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1') + 'px',
                    paddingInline: isMobile || !isDesktop ? (template.mobileStyles.paddingInline ?? '1') + 'px' : (template.styles.paddingInline ?? '1') + 'px',
                    alignItems,
                    justifyContent: isMobile || !isDesktop ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    marginTop: (isMobile || !isDesktop ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
                    borderRadius: isMobile || !isDesktop ? (template.mobileStyles.borderRadius ?? '0') + 'px' : (template.styles.borderRadius ?? '0') + 'px',
                    height: setHeight ? 'fit-content' : 'auto',
                    maxHeight: height,
                    minHeight: height,
                    [border]: `${borderWidth}  solid`,
                    borderColor,

                }
                return (
                    <div key={index}>
                        <ClickSubsection id={template.section_id} subsectionid={template.id}>
                            <Card >
                                {media && <div><MediaComponent element={image} mainsection={template.section_id} /></div>}
                                <CardContent>
                                    <div className="flex items-start flex-col">
                                        {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, item.name)} />}
                                        {price && <TextElement mainsection={template.section_id} element={updateTextElement(price, item.formatted_price)} />}
                                    </div>
                                    {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, item.product_location)} />}
                                    {options && <TextElement mainsection={template.section_id} element={updateTextList(options, item.options)} />}
                                </CardContent>
                            </Card>
                        </ClickSubsection>
                        <div className="flex items-center gap-2">
                            <Button size="lg" asChild>
                                <Link href={`/property/add-property?siteid=${siteid}&property_id=${item.id}`} target="_blank"><IconPencil />Edit</Link>
                            </Button>
                            <RemoveFromSection section={section} id={item.id} query={query} />
                        </div>
                    </div>
                )
            })}
        </>
    )
}



export default DynamicPropertiesCards