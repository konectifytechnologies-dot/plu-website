import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import { ensureRgba } from "@/lib/utilFns";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import { hexToHslString } from "@/lib/utilFns";
import { rgbToRgba, hexToRgb } from "@/lib/utilFns";



const DynamicCardList = ({section})=> {
    const variants = {
        CardListOne,
        CardListTwo,
        CardListThree,
        CardListFour,
        CardListFive,
        CardListSix,
        CardListSeven,
        CardListEight
    }
    if(section.section_variant === null){
        return <CardListOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section}/>
}

const CardListOne = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editortab } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const border = section.styles.border ?? false
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        
        
       
    }

   
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    

    
    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
               <div style={{maxWidth, marginInline:'auto', [border] : `${borderWidth}  solid`, borderColor, paddingBlock, paddingInline  }}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                    </div>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{flex:'1'}}>
                                {images.map((img,index)=> (<MediaComponent key={index} element={img} />))}
                            </div>
                        )}
                            <div style={{flex:'1'}}>
                                
                                <div style={gridStyles}>
                                    {cards.map((card, index)=> {
                                        const textelements = card.section_elements.filter(element => element.type === 'text');
                                        const media = card.section_elements.filter(element => element.type === 'media');
                                        const buttons = card.section_elements.filter(element => element.type === 'button');
                                        const height = isMobile ? card.mobileStyles.height + 'vh' || '35vh' : card.styles.height + 'vh' || '35vh';
                                        const setHeight = editortab === 'section';
                                        const alignItems = isMobile  || !isDesktop? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center'
                                        const border = card.styles.border ?? false
                                        const borderWidth = card.styles.borderWidth ?? '1' + 'px';
                                        const borderColor  =  (card.styles.borderColor ?? '#121212')
                                        const cardStyles = {
                                                display:'flex', 
                                                backgroundColor:card.styles.bg_color,
                                                flexDirection:isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                                gap:isMobile ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                                paddingBlock:isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'px' : (card.styles.paddingBlock ?? '1' )+ 'px' , 
                                                paddingInline:isMobile || !isDesktop ? (card.mobileStyles. paddingInline ?? '1') + 'px' : (card.styles. paddingInline ?? '1') + 'px',
                                                alignItems,
                                                justifyContent:isMobile || !isDesktop ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                                backgroundColor:card.styles.bg_color,
                                                position: isMobile || !isDesktop ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
                                                zIndex: isMobile || !isDesktop ? card.mobileStyles.zIndex ?? '0' : card.styles.zIndex ?? '0',
                                                marginTop: (isMobile || !isDesktop ? card.mobileStyles.marginTop ?? '0' : card.styles.marginTop ?? '0') + 'px',
                                                borderRadius:  isMobile  || !isDesktop? (card.mobileStyles.borderRadius ?? '0') + 'px'  : (card.styles.borderRadius ?? '0' )+ 'px' ,
                                                height:setHeight ? 'fit-content' : 'auto', 
                                                maxHeight:height,
                                                minHeight:height,
                                                [border] : `${borderWidth}  solid`,
                                                borderColor,
                                                
                                        }

                                        return(
                                            <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                                {<div style={cardStyles}>
                                                     {media.length >= 1 && 
                                                       <div>
                                                          {media.map((img, index)=> (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                       </div>
                                                     }
                                                    <div>
                                                        <div>
                                                            {textelements.map((element)=> (
                                                                <TextElement key={element.id} mainsection={section.id} element={element} />
                                                            ))}
                                                        </div>
                                                        {buttons.length >= 1 && (
                                                            <div>
                                                                {buttons.map((btn, index)=> (
                                                                    <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>}
                                            </ClickSubsection>
                                        )
                                    })}
                                </div>
                            </div>
                    </div>
                
                </div>
            </section> 
        </>
    )
}

export const CardListTwo = ({section})=> {
    const {mediaquery} = queryParamsStore.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section;
    const length = cards.length.toString();
    const hasMedia = media.length >= 1;
    const isMobile = mediaquery === 'mobile';

    const sectionStyles = {
        background:styles.bg_color,
        type:styles.type,
        opacity:styles.opacity,
        imgurl:styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        gap: isMobile ? mobileStyles.gap || '1' : styles.gap || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px'
    }
     
  
    return(
         <section  style={{display:'flex', flexDirection:'column', alignItems:sectionStyles.alignItems, paddingBlock:sectionStyles.paddingBlock, background:sectionStyles.background}}>
            <div>
                {textelements.map((element)=> (
                    <TextElement key={element.id} element={element} />
                ))} 
            </div> 
            {hasMedia && (
                <div className="py-6">
                    {media.map((img, index)=> (
                        <MediaComponent key={index} element={img} className="w-full" />
                    ))}
                </div>
            )}
            <div> 
                <ul className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap}`}>
                    {items.map((item, index)=> {
                        const textelements = item.section_elements.filter(element => element.type === 'text');
                        const media = item.section_elements.filter(element => element.type === 'media');
                        const image = media[0];
                        const {bg_color, opacity, imgurl, alignItems, borderRadius, paddingBlock, paddingInline} = item.styles
                        const cardHeight = isMobile ? item.mobileStyles.height + 'vh' || '35vh' : item.styles.height + 'vh' || '45vh';
                        return(
                            <>
                                <ClickSubsection key={index} id={section.id} subsectionid={item.id}>
                                    {<div 
                                        style={{
                                            display:'flex', 
                                            background:bg_color, 
                                            paddingBlock:paddingBlock ? paddingBlock + 'px' : '4px', 
                                            paddingInline: paddingInline ? paddingInline + 'px' : '4px',
                                            flexDirection:'column', 
                                            alignItems,
                                            height:'auto',
                                            maxHeight:cardHeight,
                                            minHeight:cardHeight,
                                            borderRadius:borderRadius ? borderRadius + 'px' : '0px'
                                        }}
                                    >
                                        {media.length >= 1 && 
                                            <MediaComponent element={image} mainsection={section.id} className="w-full h-auto max-h-[20vh] min-h-[20vh] object-cover object-top" />
                                        }
                                        <div>
                                            {textelements.map((element)=> (
                                                <TextElement key={element.id} mainsection={section.id} element={element} />
                                            ))}
                                        </div>
                                    </div>}
                                </ClickSubsection>
                            </>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}

export const CardListThree = ({section})=> {
    const {mediaquery, selectedelement} = queryParamsStore.state;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
    const cards = section.section_subsections;
    const gridTemplateColumns = `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`
    
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'center'
       
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        flex:'1'
    }

    return(
        <>

            <section style={{backgroundColor:styles.bg_color, paddingBlock, paddingInline}}>
                <div style={{marginInline:'auto', maxWidth}}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} /> 
                        ))} 
                    </div>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{flex:'1'}}>
                                {images.map((img,index)=> (<MediaComponent key={index} element={img} />))}
                            </div>
                        )} 
                        <div style={gridStyles}>
                            {cards.map((card, index)=> {
                                    const cardtextelements = card.section_elements.filter(element => element.type === 'text');
                                    const list = card.section_elements.find(element => element.type === 'listItems')
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const alignItems = isMobile ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                    const cardHeight = isMobile ? (card.mobileStyles.height ?? '35') + 'vh'  : (card.styles.height ?? '45') + 'vh';
                                    
                                    const cardStyles = {
                                        display:'flex', 
                                        flexDirection:isMobile ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap:isMobile ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock:isMobile ? (card.mobileStyles.paddingBlock ?? '1') + 'rem' : (card.styles.paddingBlock ?? '1' )+ 'rem' , 
                                        paddingInline:isMobile ? (card.mobileStyles. paddingInline ?? '1') + 'rem' : (card.styles. paddingInline ?? '1') + 'rem',
                                        alignItems:'center',//selectedelement ? '' : alignItems,
                                        justifyContent:'center',//isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor:card.styles.bg_color,
                                        height:cardHeight,
                                        
                                        borderRadius:  isMobile ? (card.mobileStyles.borderRadius ?? '0') + 'px'  : (card.styles.borderRadius ?? '0' )+ 'px' ,
                                    }
                                    
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                            <div style={cardStyles} >
                                                <div>
                                                    {media.length >= 1 && (
                                                        <>
                                                            {media.map((img, index)=> (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                        </>
                                                    )}
                                                 </div> 
                                                <div>
                                                    {cardtextelements.length >= 1 && (
                                                        <>
                                                            {cardtextelements.map((element)=> (
                                                                <TextElement key={element.id} element={element} mainsection={section.id} />
                                                            ))}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                    </ClickSubsection>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </> 
    )
}

const CardListFour =({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section;
    const {bg_color, paddingBlock} = section.styles
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems: 'flex-start',//isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'flex-start'
    }
   
    return(
        <>
            <section style={{backgroundColor:bg_color}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                    </div>
                    <div style={gridStyles}>
                        {items.map((item, index)=> {
                            const textelements = item.section_elements.filter(element => element.type === 'text');
                            const media = item.section_elements.filter(element => element.type === 'media');
                            const button = item.section_elements.find(element => element.type === 'button');
                            const image = media[0];
                            return(
                                <>
                                    <ClickSubsection key={index} id={section.id} subsectionid={item.id}>
                                        <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAE1D2] bg-[#FCFAF6] transition-shadow duration-300 hover:shadow-lg hover:shadow-[#0E1C3E]/5">
                                            {media.length >= 1 && (
                                                <>
                                                {media.map((img, index)=> (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                </>
                                            )}
                                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                                                {textelements.map((element)=> (
                                                    <TextElement key={element.id} element={element} mainsection={section.id} />
                                                ))}
                                                {button && <HoverBtn {...button} />}
                                            </div>
                                        </article>
                                    </ClickSubsection>

                                </>
                            )
                        })}
                    </div>
                </div>
            </section>
        </> 
    )
}

const CardListFive = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile'
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'center'
       
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems: 'flex-start',//isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'flex-start'
    }
    
    
    
    return(
        <>
        <section style={{backgroundColor:styles.bg_color}}>
            <div style={{maxWidth, marginInline:'auto'}}>
                <div style={sectionStyles}>
                    {images.length >= 1 && (
                        <div style={{flex:'1'}}>
                            {images.map((img,index)=> (<MediaComponent key={index} element={img} />))}
                        </div>
                    )} 
                    <div style={{flex:1}}>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} /> 
                        ))}
                        <div style={gridStyles}>
                            {items.map((item, index)=> {
                                    const title = item.section_elements.filter(element => element.data.style === 'h1');
                                    const textelements = item.section_elements.filter(element => element.type === 'text');
                                    const media = item.section_elements.find(element => element.type === 'media');
                                    const button = item.section_elements.find(element => element.type === 'button');
                                    const {imgurl, bg_color, height, opacity} = item.styles
                                    const cardHeight = isMobile ? item.mobileStyles.height + 'vh' || '35vh' : item.styles.height + 'vh' || '45vh' 
                                    const padding = isMobile ? item.mobileStyles.paddingBlock + 'px' || '2px' : item.styles.paddingBlock + 'px' || '3px'
                                    const rgb = hexToRgb(item.styles.bg_color)
                                    const colorWithAlpha = ensureRgba(bg_color, opacity);
                                    const alignItems =  isMobile ? item.mobileStyles.alignItems ?? 'center' : item.styles.alignItems ?? 'center'
                                    
                                    const cardStyles = {
                                        position:'relative',
                                        height:cardHeight,
                                        overflow:'hidden',
                                        width:isMobile ? (item.mobileStyles.width + '%' ) ?? '100%' : (item.styles.width + 'vh') ?? '100%', 
                                        flex:1,
                                        borderRadius:isMobile ? (item.mobileStyles.borderRadius + 'px') ?? '0px' : (item.styles.borderRadius + 'px' ) ?? '0px',
                                        
                                    }

                                    const cardImage = {
                                        position: "absolute",
                                        inset: 0,
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }

                                    const imgContainer = {
                                        position:'relative',
                                        height:cardHeight,
                                        overflow:'hidden'
                                    }

                                    const cardContent = {
                                        position: "relative",
                                        zIndex: 2,
                                        height: "100%",
                                        boxSizing: "border-box",
                                        paddingBlock:isMobile ? (item.mobileStyles.paddingBlock ?? '1') + 'px' : (item.styles.paddingBlock ?? '1' )+ 'px' , 
                                        paddingInline:isMobile ? (item.mobileStyles. paddingInline ?? '1') + 'px' : (item.styles. paddingInline ?? '1') + 'px',
                                        display: "flex",
                                        flexDirection: isMobile ? item.mobileStyles.flexDirection ?? 'column' : item.styles.flexDirection ?? 'column',
                                        alignItems,
                                        justifyContent: isMobile ? item.mobileStyles.justifyContent ?? 'normal' : item.styles.justifyContent ?? 'normal',
                                    }
                                    const bgOpacity = parseInt(opacity)
                                    const overlayStyles = {
                                        position:'absolute',
                                        inset:0,
                                        background:`linear-gradient(
                                            90deg,
                                            ${colorWithAlpha} 0%,
                                            ${colorWithAlpha} 100%,
                                            ${colorWithAlpha.replace(/[\d.]+\)$/, '0)')} 100%,
                                            rgba(0,0,0,0) 100%
                                        )`



                                    }
                                    return(
                                        <ClickSubsection key={index} id={section.id} subsectionid={item.id}>
                                            <div style={cardStyles}>
                                                <img
                                                    src={imgurl}
                                                    alt="Card Image"
                                                    style={cardImage}
                                                />
                                                <div style={overlayStyles} />
                                                <div style={cardContent}>
                                                    {textelements.map((element)=> (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
                                                    <div>
                                                        {button && <HoverBtn {...button} />}
                                                    </div>
                                                </div>
                                            </div>
                                        </ClickSubsection>
                                    )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}

const CardListSix = ({section})=> {
    const {mediaquery} = queryParamsStore.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const title = section.section_elements.filter(element => element.data.style === 'h1');
    const subtitle = section.section_elements.filter(element => element.data.style === 'h6');
    const paragraph = section.section_elements.filter(element => element.data.style === 'p');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const cards = section.section_subsections;
    const {bg_color, paddingBlock} = section.styles
    const isMobile = mediaquery === 'mobile'
    const {styles, mobileStyles} = section;

    const maxWidth=!isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = !isDesktop ? 'fit-content' : styles.height + 'vh' ?? 'vh';

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'center'
       
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${!isDesktop || isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        flex:'1',
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'normal',
    }
   
    return(
        <>

            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, display:'flex', flexDirection:'column', height, justifyContent:'center', marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        <div style={{flex:1}}>
                            {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} /> 
                            ))} 
                            
                                {buttons.length >= 1 && (
                                    <div>
                                        {buttons.map((btn, index)=> (<HoverBtn key={index} {...btn} />))}

                                    </div>
                                )}
                            
                        </div>
                         <div style={gridStyles}>
                            {cards.map((card, index)=> {
                                const textelements = card.section_elements.filter(element => element.type === 'text');
                                const list = card.section_elements.find(element => element.type === 'listItems')
                                const media = card.section_elements.filter(element => element.type === 'media');
                                const buttons = card.section_elements.filter(element => element.type === 'button');
                                const alignItems = !isDesktop ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                const height = !isDesktop ? (card.mobileStyles.height ?? '35') + 'vh'  : (card.styles.height ?? '45') + 'vh';
                                const border = card.styles.border ?? null
                                const borderWidth = card.styles.borderWidth ?? '1' + 'px';
                                const borderColor  =  (card.styles.borderColor ?? '#121212')
                                
                                const cardStyles = {
                                    display:'flex', 
                                    backgroundColor:card.styles.bg_color,
                                    flexDirection:isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                    gap:isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                    paddingBlock:isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'px' : (card.styles.paddingBlock ?? '1' )+ 'px' , 
                                    paddingInline:isMobile || !isDesktop ? (card.mobileStyles. paddingInline ?? '1') + 'px' : (card.styles. paddingInline ?? '1') + 'px',
                                    alignItems:isMobile ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                    justifyContent:isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                   
                                    //position: isMobile ? card.mobileStyles.position ?? 'static' : card.styles.position ?? 'static',
                                    //zIndex: isMobile ? card.mobileStyles.zIndex ?? '0' : card.styles.zIndex ?? '0',
                                    //marginTop: (isMobile ? card.mobileStyles.marginTop ?? '0' : card.styles.marginTop ?? '0') + 'px',
                                    borderRadius:  isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px'  : (card.styles.borderRadius ?? '0' )+ 'px' ,
                                    height,
                                    [border] : `${borderWidth}  solid`,
                                    borderColor,

                                }
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                        <div style={cardStyles}>
                                            {media.length >= 1 && 
                                                <div>
                                                    {media.map((img, index)=> (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                </div>
                                            }
                                          
                                            <div>
                                                {textelements.map((element)=> (
                                                    <TextElement key={element.id} mainsection={section.id} element={element} />
                                                ))}
                                              
                                            </div>
                                            {buttons.length >= 1 && 
                                                <div style={{display:'flex', justifyContent:alignItems, alignItems, marginBlock:'auto'}}>
                                                    {buttons.map((btn, index)=> (
                                                        <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                    ))} 
                                                </div>
                                            }
                                            
                                        </div>
                                    </ClickSubsection>
                                )
                            })}
                         </div>
                    </div>
                </div>
            </section>
        </>
    )
}

const CardListSeven = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const items = section.section_subsections;
    const {bg_color, paddingBlock} = section.styles
    const isDesktop = mediaquery === 'desktop'
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = isMobile ? 'fit-content' : styles.height + 'vh' ?? 'vh';
    

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',

    }


  
    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} /> 
                    ))} 
                    <div style={gridStyles} >
                       {items.map((card, index)=> {
                        const {styles, mobileStyles} = card
                        const textelements = card.section_elements.filter(element => element.type === 'text');
                        const buttons = card.section_elements.filter(element => element.type === 'button');
                        const height = isMobile ? card.mobileStyles.height + 'vh' || '35vh' : card.styles.height + 'vh' || '35vh';
                        const themeColor = card.styles.bg_color === 'transparent' ? '150 50% 25%' : hexToHslString(card.styles.bg_color)
                        const width = isMobile  ? (card.mobileStyles.width ?? '30') + '%'  : (card.styles.width  ?? '30' )+ '%'
                        const cardStyles = {
                            position: 'relative',
                            height,
                            borderRadius:  isMobile  ? (mobileStyles.borderRadius ?? '0') + 'px'  : (styles.borderRadius ?? '0' )+ 'px' ,
                            paddingBlock: isMobile  ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock ?? '0') + 'px',
                            paddingInline: isMobile  ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
                        }
                        const contentWrapper = {
                            position:'relative',
                            display:'flex',
                            flexDirection:'column',
                            justifyContent:isMobile  ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                            height
                        } 
                            return(
                                <>
                                   <div key={card.id} style={{'--theme-color': themeColor}}>
                                        <ClickSubsection  id={card.section_id} subsectionid={card.id}>
                                            <div
                                                className="group block overflow-hidden transition-all duration-500 ease-in-out group-hover:scale-105 group-hover:shadow-[0_0_60px_-15px_hsl(var(--theme-color)/0.6)]"
                                               style={cardStyles}
                                            >
                                                <div
                                                    className="absolute inset-0 bg-cover bg-centertransition-transform duration-500 ease-in-out group-hover:scale-110"
                                                    style={{ backgroundImage: `url(${card.styles.imgurl})` }}
                                                />
                                                    <div
                                                        className="absolute inset-0"
                                                        style={{
                                                            background: `linear-gradient(to top, hsl(var(--theme-color) / 0.9), hsl(var(--theme-color) / ${styles.opacity || '0.6'}) ${width}, transparent 40%)`,
                                                        }}
                                                    />
                                                        {<div style={contentWrapper}>
                                                            {textelements.map((element)=> (
                                                                <TextElement key={element.id} mainsection={section.id} element={element} />
                                                            ))}
                                                            {buttons.map((btn, index)=> (
                                                               <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                            ))} 
                                                       </div>}
                                                   </div>
                                        </ClickSubsection>             
                                </div>
                                </>
                            )
                       })}
                    </div>
                </div>
            </section>

            

        </>
    )
}

const CardListEight= ({section})=> {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const {mediaquery, selectedelement} = queryParamsStore.state
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section;
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const maxWidth=isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

   
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    
    
    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth,  marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{flex:'1'}}>
                                {images.map((img,index)=> (<MediaComponent key={index} element={img} />))}
                            </div>
                        )} 
                        <div>
                            {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} /> 
                            ))} 
                            <div style={gridStyles}>
                                {cards.map((card, index)=> {
                                    const {styles, mobileStyles} = card
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const list = card.section_elements.find(element => element.type === 'listItems')
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const alignItems = !isDesktop ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                    const cardHeight = !isDesktop ? (card.mobileStyles.height ?? '35') + 'vh'  : (card.styles.height ?? '45') + 'vh';
                                    const colorWithAlpha = ensureRgba(styles.bg_color, styles.opacity);
                                        const gradient = `linear-gradient(
                                        90deg,
                                        ${colorWithAlpha} 0%,
                                        ${colorWithAlpha} 100%,
                                        ${colorWithAlpha.replace(/[\d.]+\)$/,'0)')} 100%,
                                        rgba(0,0,0,0) 100%
                                    )`;

                                    const cardStyles = {
                                        position:'relative',
                                        display:'flex', 
                                        flexDirection:isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap:isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock:isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'px' : (card.styles.paddingBlock ?? '1' )+ 'px' , 
                                        paddingInline:isMobile || !isDesktop ? (card.mobileStyles. paddingInline ?? '1') + 'px' : (card.styles. paddingInline ?? '1') + 'px',
                                        //alignItems:isMobile ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                        justifyContent:isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor:card.styles.bg_color,
                                        minHeight:cardHeight,
                                        backgroundImage: styles.type === 'image' ? `${gradient}, url("${styles.imgurl}")` : gradient,
                                        backgroundSize: 'cover',
                                        backgroundPosition: isMobile || !isDesktop ? (mobileStyles.position ?? 'center') : (styles.position ?? 'center'),
                                        backgroundRepeat: 'no-repeat',
                                        
                                        
                                    }
                                    return(
                                       <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                            <div style={cardStyles}>
                                                <div 
                                                    style={{
                                                        display:'flex', 
                                                        flexDirection:'column', 
                                                        //maxWidth:!isMobile ? '40%' : "", 
                                                        //marginInline:'auto', 
                                                        justifyContent:isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center'), 
                                                        //alignItems, 
                                                        height:cardHeight,
                                                        maxWidth,
                                                        //marginInline:'auto'
                                                    }}
                                                >
                                                    {textelements.map((element)=> (
                                                        <TextElement key={element.id} element={element} mainsection={section.id} />
                                                    ))}
                                                    <div>
                                                        {buttons.map((btn)=>(
                                                            <HoverBtn key={btn.id} {...btn} mainsection={section.id}/>
                                                        ))} 
                                                    </div> 
                                                </div>
                                            </div>
                                       </ClickSubsection> 
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}


export default DynamicCardList