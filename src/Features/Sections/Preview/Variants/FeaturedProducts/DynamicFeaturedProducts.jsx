
import TextElement from "../../Components/text-element"
import MediaComponent from "@/Features/Sections/Components/MediaComponent"
import { useMediaQuery } from "@mantine/hooks"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { updateTextElement } from "@/lib/utilFns"
import ClickSubsection from "../../Components/ClickSubsection"
import { useSnapshot } from "valtio"

const DynamicFeaturedProducts = ({section, items})=> {
   const template = section.section_subsections[0];
   const ComponentVariants = {
        VariantOne,
        VariantTwo
   }

   if(section.section_variant === null){
        return <VariantOne section={section} template={template} items={items}/>
   }
   const RenderComponent = ComponentVariants[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
         return <VariantOne section={section} template={template} items={items} /> 
    }
    return <RenderComponent section={section} template={template} items={items} />

}

function VariantOne({section, template, items}){ 
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const title = template.section_elements.find(element => element.data.type === 'title');
    const price = template.section_elements.find(element => element.data.type === 'price');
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

                return(
                    <>
                    <div key={item.id}>
                        <ClickSubsection  id={section.id} subsectionid={template.id}>
                            <div style={cardStyles}>
                                {media && item.picture && <MediaComponent element={image} mainsection={section.id} />}
                                <div>
                                    <TextElement element={updateTextElement(title, item.name)} mainsection={section.id} />
                                    {item.price > 1 && <TextElement element={updateTextElement(price, `Ksh ${item.price}`)} mainsection={section.id} />}
                                </div>
                            </div>
                        </ClickSubsection>
                    </div>
                    </>
                )
           })}  
        </>
    )
}

function VariantTwo({section, template, items}){ 
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const title = template.section_elements.find(element => element.data.type === 'title');
    const price = template.section_elements.find(element => element.data.type === 'price');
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

                return(
                    <>
                    <div key={item.id}>
                        <ClickSubsection  id={section.id} subsectionid={template.id}>
                            <div style={cardStyles}>
                                {media && item.picture && <MediaComponent element={image} mainsection={section.id} />}
                                <div>
                                    <TextElement element={updateTextElement(title, item.name)} mainsection={section.id} />
                                    {item.price > 1 && <TextElement element={updateTextElement(price, `Ksh ${item.price}`)} mainsection={section.id} />}
                                </div>
                            </div>
                        </ClickSubsection>
                    </div>
                    </>
                )
           })}  
        </>
    )
}

export default DynamicFeaturedProducts