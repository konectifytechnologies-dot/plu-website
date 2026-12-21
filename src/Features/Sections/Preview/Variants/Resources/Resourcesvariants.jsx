import links from "@/lib/links";
import { cn } from "@/lib/utils";
import EditResource from "./EditResource";
import DeleteItems from "@/components/Form/DeleteItems";
import TextElement from "../../Components/text-element";
import { updateTextElement } from "@/lib/utilFns";
import HoverBtn from "@/components/ui/hoverbtn";
import { queryParamsStore } from "@/stores/queryParamsStore";
import TagList from "./TagList";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import { Separator } from "@/components/ui/separator";
import Addresource from "./AddResource";
import { useSnapshot } from "valtio";



const DynamicResources = ({ section, items }) => {
    const variants = {
        ResourceOne,
        Resourcetwo,
        ResourceThree,
    }
    if (section.section_variant === null) {
        return <ResourceOne section={section} items={items} />
    }
    const RenderComponent = variants[section.section_variant];

    return <RenderComponent section={section} items={items} />
}


export const ResourceOne = ({ section, items }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const template = section.section_subsections[0];
    const buttons = template.section_elements.filter(element => element.type === 'button') || null;
    const { styles, mobileStyles } = template
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');
    const tag = template.section_elements.find(element => element.data.type === 'tag');
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const text = template.section_elements.find(element => element.data.type === 'paragraph');
    const date = template.section_elements?.find(element => element.data.type === 'date');
    const tags = template.section_elements?.find(element => element.data.type === 'tags');
    const media = template.section_elements?.find(element => element.type === 'media');

    const sectionStyles = {
        background: styles.bg_color,
        type: styles.type,
        opacity: styles.opacity,
        imgurl: styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        gap: isMobile ? mobileStyles.gap || '1' : styles.gap || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px'
    }



    return (
        <>
            <section>
                <div className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap}`}>
                    {items.map((item) => {
                        const list = item.tag && item.tag.split(',')
                        const { bg_color, opacity, imgurl, alignItems, borderRadius, paddingBlock, paddingInline } = template.styles
                        const cardHeight = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '45vh';
                        const image = {
                            id: media.id,
                            content: null,
                            section_id: template.id,
                            mobileStyles: media.mobileStyles,
                            styles: media.styles,
                            type: 'media',
                            data: { url: item.picture, alt: media.data.alt, filetype: media.data.filetype }
                        }

                        return (
                            <ClickSubsection key={item.id} id={section.id} subsectionid={template.id}>
                                <div
                                    style={{
                                        display: 'flex',
                                        background: bg_color,
                                        paddingBlock: paddingBlock ? paddingBlock + 'px' : '4px',
                                        paddingInline: paddingInline ? paddingInline + 'px' : '4px',
                                        flexDirection: 'column',
                                        alignItems,
                                        height: 'auto',
                                        maxHeight: cardHeight,
                                        minHeight: cardHeight,
                                        borderRadius: borderRadius ? borderRadius + 'px' : '0px'
                                    }}
                                >
                                    <div >
                                        {media && item.picture && <MediaComponent element={image} mainsection={section.id} />}
                                        <div className="p-4">
                                            {item.resource_category && <TextElement mainsection={section.id} element={updateTextElement(tag, item.resource_category)} />}
                                            <TextElement mainsection={section.id} element={updateTextElement(title, item.title)} />
                                            {item.subtitle && <TextElement mainsection={section.id} element={updateTextElement(subtitle, item.subtitle)} />}
                                            {item.description && <TextElement mainsection={section.id} element={updateTextElement(text, item.description)} />}
                                            {item.tag && <TagList element={tags} mainsection={section.id} list={list} />}
                                            <TextElement mainsection={section.id} element={updateTextElement(date, item.created_at)} />
                                            {buttons && (
                                                <>
                                                    {buttons.map((btn) => (
                                                        <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                                    ))}
                                                </>
                                            )}
                                        </div>
                                        <Separator className="my-3" />
                                        <div>
                                            <Addresource initialData={item} label="Edit This Resource" title="Edit Resource" />
                                        </div>
                                    </div>
                                </div>
                            </ClickSubsection>
                        )
                    })}
                </div>
            </section>

        </>
    )
}

export const Resourcetwo = ({ section, items }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const template = section.section_subsections[0];
    const buttons = template.section_elements.filter(element => element.type === 'button');
    const { bg_color, paddingBlock } = template.styles
    const { styles, mobileStyles } = section;
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements?.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements?.find(element => element.data.type === 'subtitle');;
    const text = template.section_elements?.find(element => element.data.type === 'paragraph');
    const date = template.section_elements?.find(element => element.data.type === 'date');
    const tags = template.section_elements?.find(element => element.data.type === 'tags');
    const media = template.section_elements?.find(element => element.type === 'media');





    return (
        <>
            <div style={{ background: bg_color, paddingBlock: `${paddingBlock}px` }}>
                <div>
                    {items.map((item) => {
                        const list = item.tag && item.tag.split(',')
                        const image = {
                            id: media.id,
                            content: null,
                            section_id: template.id,
                            mobileStyles: media.mobileStyles,
                            styles: media.styles,
                            type: 'media',
                            data: { url: item.picture, alt: media.data.alt, filetype: media.data.filetype }
                        }
                        return (
                            <ClickSubsection key={item.id} id={section.id} subsectionid={template.id}>
                                <div className={cn("grid grid-cols-4 gap-2 cursor-pointer md:gap-6 md:items-center md:justify-between border-b border-slate-200 py-4", isMobile && 'grid-cols-1')}>
                                    {isMobile && item.picture && <div><MediaComponent element={image} mainsection={section.id} /></div>}
                                    <div className="flex justify-between w-full gap-6 items-center md:justify-start md:items-start md:flex-col md:gap-1">
                                        {item.subtitle && <TextElement mainsection={section.id} element={updateTextElement(subtitle, item.subtitle)} />}
                                        <TextElement mainsection={section.id} element={updateTextElement(date, item.created_at)} />

                                    </div>
                                    <div className={cn('', !isMobile && "col-span-2")}>
                                        <TextElement mainsection={section.id} element={updateTextElement(title, item.title)} />
                                        {item.description && <TextElement mainsection={section.id} element={updateTextElement(text, item.description)} />}
                                        {item.tag && <TagList element={tags} mainsection={section.id} list={list} />}
                                        {buttons.map((btn) => (
                                            <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                                        ))}

                                    </div>
                                    {!isMobile && item.picture && <div><MediaComponent element={image} mainsection={section.id} /></div>}
                                </div>
                            </ClickSubsection>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export const ResourceThree = ({ section, items }) => {
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color;
    const url = '/api/delete/resources';
    return (
        <>
            <div style={{ background: bgcolor }}>
                <div>
                    <h1 style={{ color: txtcolor }} className="text-xl font-bold leading-10 tracking-tight text-left  sm:text-4xl md:text-4xl">{section.title}</h1>
                    <p style={{ color: txtcolor }} className="text-gray-400 md:mt-8 md:max-w-lg md:text-xl">{section.text}</p>
                </div>
                <div className="grid grid-cols-1 md:gap-4 md:grid-cols-2  lg:grid-cols-3  py-10">
                    {items.map((item) => (
                        <div key={item.id}>
                            <div href="#">
                                <Image src={links.IMG_URL + item.picture} alt={item.name} width={300} height={300} className="object-cover object-top" />
                                <div className="bg-white py-4 px-2">
                                    {<div class="bg-purple-500  items-center px-3 py-1.5 leading-none rounded-full text-xs font-medium uppercase text-white inline-block">
                                        <span>{item.tag}</span>
                                    </div>}
                                    <h2 className="text-base font-bold leading-10 tracking-tight text-left">{item.title}</h2>
                                    <p className="text-sm py-2  tracking-relaxed">{item.description}</p>
                                    <span className="text-sm py-6">{item.created_at}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 py-2">
                                <EditResource {...item} />
                                <DeleteItems btn={true} size="sm" title="Resource" text="Are you sure you want to delete this resource" ids={[item.id]} url={url} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default DynamicResources