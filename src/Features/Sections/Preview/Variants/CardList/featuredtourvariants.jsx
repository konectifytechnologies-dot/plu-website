import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import TextElement from "../../Components/text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import { hexToHslString, updateTextElement } from "@/lib/utilFns";
import ClickSubsection from "../../Components/ClickSubsection";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import RemoveFromSection from "@/Features/Sections/Editor/Components/RemoveFromSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

const DynamicFeaturedToursCardList = ({section, items})=> {
    const template = section.section_subsections[0];
    const variants = {
        FeaturedToursOne,
        
    }
    if(section.section_variant === null){
        return <FeaturedToursOne section={section} template={template} items={items}  />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section} template={template} items={items} />
}

const FeaturedToursOne = ({section, template, items})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, siteid, editortab } = params?.state
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');
    const subtitle = template.section_elements.find(element => element.data.type === 'days');
    const price = template.section_elements.find(element => element.data.type === 'price');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const query = ['SECTION_TOURS', {id:template.section_id}]
    return(
        <>
            {items.map((item)=> {
                const image = {
                    id:media.id,
                    content:null,
                    section_id:template.id,
                    mobileStyles:media.mobileStyles,
                    styles:media.styles,
                    type:'media',
                    data: {url:item.picture, alt:media.data.alt, link: `#`, filetype:media.data.filetype}
                }
                const setHeight = editortab === 'section';
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')
                const cardStyles = {
                    display:'flex', 
                    backgroundColor:template.styles.bg_color,
                    flexDirection:isMobile  ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
                    gap:isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    paddingBlock:isMobile  ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1' )+ 'px' , 
                    paddingInline:isMobile  ? (template.mobileStyles. paddingInline ?? '1') + 'px' : (template.styles. paddingInline ?? '1') + 'px',
                    alignItems : isMobile  ? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center',
                    justifyContent:isMobile  ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    backgroundColor:template.styles.bg_color,
                    marginTop: (isMobile  ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
                    borderRadius:  isMobile  ? (template.mobileStyles.borderRadius ?? '0') + 'px'  : (template.styles.borderRadius ?? '0' )+ 'px' ,
                    height:setHeight ? 'fit-content' : 'auto', 
                    maxHeight:height,
                    minHeight:height,
                    [border] : `${borderWidth}  solid`,
                    borderColor,                           
                }

                return(
                    <>
                        <div key={item.id}>
                            <ClickSubsection  id={section.id} subsectionid={template.id}>
                                <div style={cardStyles}>
                                        {media && 
                                            <div>
                                                <MediaComponent element={image} mainsection={template.section_id} />
                                            </div>
                                        }
                                    <div>
                                    {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, item.additional_data.duration)} />}
                                    {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, item.name)} />}
                                    {price && <TextElement mainsection={template.section_id} element={updateTextElement(title, `${item.currency} ${item.formatted_price}`)} />}
                                    {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                                    </div>                      
                                </div>
                            </ClickSubsection>
                            <div className="flex items-center gap-2">
                                <Button asChild>
                                    <Link to={`/tours/add-packages?siteid=${siteid}&app_id=uG_f39SUAv_JiL6Cfdpdi&package_id=${item.id}`} target="_blank" className="font-figtree">Edit Package</Link>
                                </Button>
                                <RemoveFromSection section={section} id={item.id} query={query} />
                            </div>
                        </div>
                    </>
                )
            })}
        </>
    )
}

export default DynamicFeaturedToursCardList