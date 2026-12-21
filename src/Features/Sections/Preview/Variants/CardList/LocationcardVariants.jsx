import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import { ensureRgba } from "@/lib/utilFns";
import { useMediaQuery } from "@mantine/hooks";
import { hexToHslString, updateTextElement } from "@/lib/utilFns";
import UpdateLocation from "@/Features/Apps/Properties/Components/UpdateLocation";
import RemoveFromSection from "@/Features/Sections/Editor/Components/RemoveFromSection";
import Addnew from "@/components/reusable/addnew";
import AddLocation from "@/Features/Apps/Properties/Components/AddLocation";


const DynamicLocationCardList = ({section, items})=> {
    const template = section.section_subsections[0];
    const variants = {
        LocationCardOne,
        LocationCardTwo,
        LocationCardThree
    }
    if(section.section_variant === null){
        return <LocationCardOne section={section} template={template} items={items}  />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section} template={template} items={items} />
}

const LocationCardOne = ({section, template, items})=> {
    const {mediaquery, editortab } = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const query = ['section-locations', {id:template.section_id}]


    return(
        <>
          {items.map((item, index)=> {
                const image = {
                    id:media.id,
                    content:null,
                    section_id:template.id,
                    mobileStyles:media.mobileStyles,
                    styles:media.styles,
                    type:'media',
                    data: {url:item.image, alt:media.data.alt, link: `/properties/${item.slug}/all`, filetype:media.data.filetype}
                }
                const setHeight = editortab === 'section';
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')
                const cardStyles = {
                    display:'flex', 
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

             return(
                <div key={index}>
                    <ClickSubsection  id={template.section_id} subsectionid={template.id}>
                        <div style={cardStyles}>
                                {media && 
                                    <div>
                                        <MediaComponent element={image} mainsection={template.section_id} />
                                    </div>
                                }
                            <div>
                            {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, `${item.products_count} ${subtitle.data.text}`)} />}
                            {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, item.name)} />}
                            {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                            </div>                      
                        </div>
                    </ClickSubsection>  
                    {<div className="flex items-center gap-2">
                        <Addnew title="Edit Location" text="Edit Location">
                            <AddLocation initialData={item} />
                        </Addnew>
                        <RemoveFromSection section={section} id={item.id} query={query} />
                    </div>}
                </div>   
             )
          })}
        </>
    )
}

const LocationCardTwo = ({section, template, items}) => {
    const {mediaquery, editortab } = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const query = ['section-locations', {id:template.section_id}]
    return(
        <>
            {items.map((card, index)=> {
                const {styles, mobileStyles} = template
                const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
                const gradient = `linear-gradient(
                90deg,
                ${colorWithAlpha} 0%,
                ${colorWithAlpha} 100%,
                ${colorWithAlpha.replace(/[\d.]+\)$/,'0)')} 100%,
                rgba(0,0,0,0) 100%
                )`;
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const cardStyles = {
                    position: 'relative',
                    backgroundColor:styles.bg_color,
                    backgroundImage: card.image ? `${gradient}, url("${card.image}")` : gradient,
                    backgroundSize: 'cover',
                    backgroundPosition: isMobile || !isDesktop ? mobileStyles.position || 'center' : styles.position || 'center',
                    backgroundRepeat: 'no-repeat',
                    position:'relative',
                    height,
                    borderRadius:  isMobile  || !isDesktop? (mobileStyles.borderRadius ?? '0') + 'px'  : (styles.borderRadius ?? '0' )+ 'px' ,
                } 
                
                return(
                    <div key={index}>
                        <ClickSubsection  id={template.section_id} subsectionid={template.id}>
                            <div style={cardStyles}>
                                <div
                                    style={{
                                        display:'flex', 
                                        flexDirection:'column', 
                                            //alignItems:isMobile || !isDesktop ? (mobileStyles.alignItems ?? 'center') : (styles.alignItems ?? 'center'),
                                        height,
                                        justifyContent:isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center'),
                                        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1') + 'px',
                                        paddingInline: isMobile  || !isDesktop? (mobileStyles.paddingInline ?? '1') + 'px' : (styles.paddingInline ?? '1') + 'px',
                                    }}
                                >
                                    {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, card.name)} />}
                                    {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, `${card.products_count} ${subtitle.data.text}`)} />}
                                    {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                                </div>
                            </div>
                        </ClickSubsection>
                        {<div className="flex items-center gap-2">
                            <UpdateLocation {...card} query={query} />
                            <RemoveFromSection section={section} id={card.id} query={query} />
                    </div>}
                    </div>
                )
            })}
        </>
    )
}

const LocationCardThree = ({section, template, items})=> {
    const {mediaquery, editortab } = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const query = ['section-locations', {id:template.section_id}]
    const {styles, mobileStyles} = template;
    const themeColor = styles.bg_color === 'transparent' ? '150 50% 25%' : hexToHslString(styles.bg_color)
    const width = isMobile  || !isDesktop? (mobileStyles.width ?? '30') + '%'  : (styles.width  ?? '30' )+ '%'
    return(
        <>
            {items.map((card)=> {
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const cardStyles = {
                    position: 'relative',
                    height,
                    borderRadius:  isMobile  || !isDesktop? (mobileStyles.borderRadius ?? '0') + 'px'  : (styles.borderRadius ?? '0' )+ 'px' ,
                    paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
                    paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
                }
                const contentWrapper = {
                    position:'relative',
                    display:'flex',
                    flexDirection:'column',
                    justifyContent:isMobile || !isDesktop ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    
                    height
                }
                return(
                    <div key={card.id} style={{'--theme-color': themeColor}}>
                         <ClickSubsection  id={template.section_id} subsectionid={template.id}>
                            <div
                                className="group block overflow-hidden transition-all duration-500 ease-in-out 
                                            group-hover:scale-105 group-hover:shadow-[0_0_60px_-15px_hsl(var(--theme-color)/0.6)]"
                                style={cardStyles}
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center 
                                                transition-transform duration-500 ease-in-out group-hover:scale-110"
                                    style={{ backgroundImage: `url(${card.image})` }}
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background: `linear-gradient(to top, hsl(var(--theme-color) / 0.9), hsl(var(--theme-color) / ${styles.opacity || '0.6'}) ${width}, transparent 40%)`,
                                    }}
                                />
                                {<div style={contentWrapper}>
                                    {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, card.name)} />}
                                    {subtitle && <TextElement mainsection={template.section_id} element={updateTextElement(subtitle, `${card.products_count} ${subtitle.data.text}`)} />}
                                    {button && <HoverBtn  {...button} mainsection={template.section_id} />}
                                </div>}
                            </div>
                         </ClickSubsection> 
                         
                    </div>
                )
            })}
        </>
    )
}

export default DynamicLocationCardList