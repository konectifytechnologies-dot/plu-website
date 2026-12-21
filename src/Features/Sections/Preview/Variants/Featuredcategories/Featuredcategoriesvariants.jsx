import links from "@/lib/links";
import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { queryParamsStore } from "@/stores/queryParamsStore";
import ClickSubsection from "../../Components/ClickSubsection";
import { updateTextElement } from "@/lib/utilFns";
import HoverBtn from "@/components/ui/hoverbtn";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import AddCategoryForm from "@/Features/Apps/Shop/Categories/AddCategoryForm";
import RemoveFromSection from "@/Features/Sections/Editor/Components/RemoveFromSection";



const DynamicCategoryList = ({section, items})=> {
    const template = section.section_subsections[0];
    const variants = {
        FeaturedCategoriesOne,
        FeaturedCategoriesTwo, 
    }
    if(section.section_variant === null){
        return <FeaturedCategoriesOne section={section} template={template} items={items} /> 
    }
    const RenderComponent = variants[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
         return <FeaturedCategoriesOne section={section} template={template} items={items} /> 
    } 
    
    return <RenderComponent section={section} template={template} items={items} />
}

const FeaturedCategoriesOne = ({section, template, items})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const title = template.section_elements.find(element => element.data.type === 'title');
    const subtitle = template.section_elements.find(element => element.data.type === 'paragraph');
    const media = template.section_elements.find(element => element.type === 'media');
    const button = template.section_elements.find(element => element.type === 'button');
    const isMobile = mediaquery === 'mobile';

    
    return(
        <> 
           {items.map((item, index)=> {
                const setHeight = editortab === 'section';
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')
                const cardStyles = {
                    display:'flex', 
                    backgroundColor:template.styles.bg_color,
                    flexDirection:isMobile || !isDesktop ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
                    gap:isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    paddingBlock:isMobile || !isDesktop ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1' )+ 'px' , 
                    paddingInline:isMobile || !isDesktop ? (template.mobileStyles. paddingInline ?? '1') + 'px' : (template.styles. paddingInline ?? '1') + 'px',
                    alignItems : isMobile  || !isDesktop? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center',
                    justifyContent:isMobile || !isDesktop ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    backgroundColor:template.styles.bg_color,
                    marginTop: (isMobile || !isDesktop ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
                    borderRadius:  isMobile  || !isDesktop? (template.mobileStyles.borderRadius ?? '0') + 'px'  : (template.styles.borderRadius ?? '0' )+ 'px' ,
                    height:setHeight ? 'fit-content' : 'auto', 
                    maxHeight:height,
                    minHeight:height,
                    [border] : `${borderWidth}  solid`,
                    borderColor,                           
                }
                const image = {
                    id:media.id,
                    content:null,
                    section_id:template.id,
                    mobileStyles:media.mobileStyles,
                    styles:media.styles,
                    type:'media',
                    data: {url:item.picture, alt:item.name + 'Picture', link:item.default_url + item.slug, filetype:media.data.filetype}
                }
                const btn = button ?  {
                    ...button,
                    data: {
                        ...button.data,
                        text: `${button.data.text}  ${item.name}`
                    }
                } : null;

                return(
                    <>
                    <div key={item.id}>
                        <ClickSubsection  id={section.id} subsectionid={template.id}>
                            <div style={cardStyles}>
                                {media && item.picture && <MediaComponent element={image} mainsection={section.id} />}
                                <div>
                                    <TextElement element={updateTextElement(title, item.name)} mainsection={section.id} />
                                    {subtitle && <TextElement element={updateTextElement(subtitle, item.meta_data.description)} mainsection={section.id} /> }
                                    {btn && <HoverBtn  {...btn} mainsection={template.section_id} />}
                                </div>
                            </div>
                        </ClickSubsection>
                        <div className='flex items-center gap-2'>
                            <AddCategoryForm initialData={item} />
                            <RemoveFromSection section={section} id={item.id} query={['SECTION_CATEGORIES', { id: section.id }]} />
                        </div>
                    </div>
                    </>
                )
           })} 
        </>
    )
}
 const FeaturedCategoriesTwo = ({section, items})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab} = params?.state
    const isMobile = mediaquery === 'mobile';
    const template = section.section_subsections[0];
    const title = template.section_elements.find(element => element.type === 'text');
    const media = template.section_elements.find(element => element.type === 'media');
    const button = template.section_elements.find(element => element.type === 'button');
    
    return(
        <>
            {items.map((item, index)=> {
                const {bg_color, opacity, imgurl, alignItems, borderRadius} = template.styles
                const cardHeight = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '45vh';
                const paddingBlock = isMobile ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1') + 'px'
                const paddingInline = isMobile ? (template.mobileStyles.paddingInline ?? '1') + 'px' : (template.styles.paddingInline ?? '1') + 'px'
                return(
                    <div key={item.id}>
                        <ClickSubsection   id={section.id} subsectionid={template.id}>
                        <div
                            style={{
                                display:'block',
                                position:'relative',
                                borderRadius,
                                height:cardHeight,
                            }}
                        >
                           <img src={item.picture} style={{position:'absolute', width:'100%', height:'100%', objectFit:'cover', objectPosition:'center'}}  />
                           <div style={{position:'absolute', right:0, left:0, bottom:0, backgroundColor:bg_color, opacity, paddingInline, paddingBlock}}>
                                <div>
                                    <TextElement element={updateTextElement(title, item.name)} mainsection={section.id} />
                                </div>
                            </div>    
                        </div>
                    </ClickSubsection>
                    <div className='flex items-center gap-2'>
                        <AddCategoryForm initialData={item} />
                        <RemoveFromSection section={section} id={item.id} query={['SECTION_CATEGORIES', { id: section.id }]} />
                    </div>
                    </div>
                )
            })}
        </>
    )

}

const FeaturedCategoriesThree = ({section, items})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab} = params?.state
    const isMobile = mediaquery === 'mobile';
    const template = section.section_subsections[0];
    const title = template.section_elements.find(element => element.type === 'text');
    const media = template.section_elements.find(element => element.type === 'media');
    const button = template.section_elements.find(element => element.type === 'button');
    
    return(
        <>
            {items.map((item, index)=> {
                const {bg_color, opacity, imgurl, alignItems, borderRadius} = template.styles
                const cardHeight = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '45vh';
                const paddingBlock = isMobile ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1') + 'px'
                const paddingInline = isMobile ? (template.mobileStyles.paddingInline ?? '1') + 'px' : (template.styles.paddingInline ?? '1') + 'px'
                return(
                    <ClickSubsection key={index}  id={section.id} subsectionid={template.id}>
                        <div
                            style={{
                                display:'block',
                                position:'relative',
                                borderRadius,
                                height:cardHeight,
                            }}
                        >
                           <img src={item.picture} style={{position:'absolute', width:'100%', height:'100%', objectFit:'cover', objectPosition:'center'}}  />
                           <div style={{position:'absolute', right:0, left:0, bottom:0, backgroundColor:bg_color, opacity, paddingInline, paddingBlock}}>
                                <div>
                                    <TextElement element={updateTextElement(title, item.name)} mainsection={section.id} />
                                </div>
                            </div>    
                        </div>
                    </ClickSubsection>
                )
            })}
        </>
    )

}

export default DynamicCategoryList

