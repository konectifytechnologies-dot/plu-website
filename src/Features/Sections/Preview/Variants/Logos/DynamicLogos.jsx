import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import HoverBtn from "@/components/ui/hoverbtn";
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import ClickSubsection from "../../Components/ClickSubsection";
import Marquee from "./marquee";
import ToggleSlider from "./ToggleSlider";
import LogoList from "./LogoList";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";

const DynamicLogos = ({section})=> {

    const variants = {
        LogoSliderOne,
        LogoSliderTwo,
        HopsmithLogos,
        HopsmithLogos2
    }

    if(section.section_variant === null){
        return <LogoSliderOne section={section} />
    }

    const RenderComponent = variants[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
        return <LogoSliderOne section={section} />
    }

    return <RenderComponent section={section}  />
}  

const LogoSliderOne = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const logos = section.section_subsections;
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = isMobile || !isDesktop ? 'fit-content' : styles.height +'vh' ?? '45vh'

     const sectionStyles = {
        display:'flex',
        flexDirection: isMobile  || !isDesktop? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile  || !isDesktop? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:'center'
       
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile  || !isDesktop? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    return(
        <>
            <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, display:'flex', flexDirection:'column', height, justifyContent:'center', marginInline:'auto'}}>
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
                                {logos.map((card, index)=> {
                                    const button = card.section_elements.find(element => element.type === 'button');
                                    const image = card.section_elements.find(el => el.type === 'media');
                                    const height = isMobile || !isDesktop ? card.mobileStyles.height + 'vh' ?? '35vh' : card.styles.height + 'vh' ?? '45vh';
                                    const alignItems = isMobile || !isDesktop ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center'
                                    const border = card.styles.border ?? null
                                    const {styles, mobileStyles} = card;
                                    const borderWidth = styles.borderWidth ?? '1' + 'px';
                                    const borderColor  =  (styles.borderColor ?? '#121212')
                                    return(
                                        <ClickSubsection key={index}  id={section.id} subsectionid={card.id} >
                                            <div 
                                                key={index}
                                                style={{
                                                    display:'grid',
                                                    placeItems:'center',
                                                    height,
                                                    width:'100%',
                                                    backgroundColor:styles.bg_color,
                                                    borderRadius:  isMobile ? (mobileStyles.borderRadius ?? '0') + 'px'  : (styles.borderRadius ?? '0' )+ 'px' ,
                                                    paddingBlock:isMobile ? (mobileStyles.paddingBlock ?? '1') + 'px' : (styles.paddingBlock ?? '1' )+ 'px' , 
                                                    paddingInline:isMobile ? (mobileStyles. paddingInline ?? '1') + 'px' : (styles. paddingInline ?? '1') + 'px',
                                                    [border]: `${borderWidth} solid`,
                                                    borderColor ,
                                                    alignItems,
                                                    justifyContent: isMobile || !isDesktop ? (mobileStyles.justifyContent ?? 'center') : (styles.justifyContent ?? 'center')
                                                }}
                                            >
                                                <MediaComponent element={image} mainsection={section.id} /> 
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

const LogoSliderTwo = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, editor} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const logos = section.section_subsections;
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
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
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
   
    return(
        <>
            {<div className="flex items-center justify-center py-4">
                <ToggleSlider sectionid={section.id} />
            </div>}
            <section style={{backgroundColor:styles.bg_color}}>
                    <div style={{maxWidth, marginInline:'auto'}}>
                        <div style={sectionStyles}>
                            {images.length >= 1 && (
                                <div style={{flex:'1'}}>
                                    {images.map((img,index)=> (<MediaComponent key={index} element={img} />))}
                                </div>
                            )} 
                            <div style={{flex:'1'}} className="overflow-hidden w-full">
                                {textelements.map((element)=> (
                                    <TextElement key={element.id} element={element} />
                                ))} 
                                {editor ?  
                                    <>
                                    <LogoList sectionid={section.id} logos={logos} gridStyles={gridStyles} gap={isMobile ? mobileStyles.gap : styles.gap} />
                                    </>
                                    :
                                    <>
                                        <div className="w-full overflow-hidden"> 
                                            <Marquee pauseOnHover className="[--duration:50s]">
                                                {logos.map((logo)=> {
                                                    const button = logo.section_elements.find(element => element.type === 'button');
                                                    const img = logo?.section_elements.find(element => element.type === 'media');
                                                    const {bg_color, opacity, imgurl, alignItems, borderRadius, paddingBlock, paddingInline} = logo.styles
                                                    const cardHeight = isMobile ? (logo.mobileStyles.height ?? '35' )+ 'vh'  : (logo.styles.height ?? '45') + 'vh';
                                                        
                                                    const border = logo.styles.border ?? false
                                                    const borderWidth = logo.styles.borderWidth ?? '1' + 'px';
                                                    const borderColor  =  (logo.styles.borderColor ?? '#121212')
                                                    const cardStyles = {
                                                            display:'grid',
                                                            placeItems:'center',
                                                            height:cardHeight,
                                                            width:'100%',
                                                            justifyContent:'center',
                                                            alignItems:'center',
                                                            backgroundColor:logo.styles.bg_color,
                                                            borderRadius:  isMobile ? (logo.mobileStyles.borderRadius ?? '0') + 'px'  : (logo.styles.borderRadius ?? '0' )+ 'px' ,
                                                            paddingBlock:isMobile ? (logo.mobileStyles.paddingBlock ?? '1') + 'px' : (logo.styles.paddingBlock ?? '1' )+ 'px' , 
                                                            paddingInline:isMobile ? (logo.mobileStyles. paddingInline ?? '1') + 'px' : (logo.styles. paddingInline ?? '1') + 'px',
                                                            [border]: `${borderWidth} solid`,
                                                            borderColor ,
                                                    }
                                                    return(
                                                        <div key={logo.id} style={cardStyles}    >
                                                                {img && <MediaComponent element={img} mainsection={section.id} /> }  
                                                        </div>
                                                    )

                                                })}
                                            </Marquee>
                                        </div>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
            </section>

        </>
    )
}

const HopsmithLogos = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const logos = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    //const logos = section.section_elements.filter(element => element.type === 'logoList')[0];
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';
    const {type, imgurl, bg_color, paddingBlock, opacity} = section.styles;

    const sectionStyles = {
        background:styles.bg_color, 
        type:styles.type,
        opacity:styles.opacity,
        imgurl:styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        gap: isMobile ? mobileStyles.gap  || '2' : styles.paddingBlock || '4',
    }
   
    return(
        <>
            <section style={{background:bg_color, paddingBlock:paddingBlock + 'px'}}>
                <div>
                    {<div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))}
                    </div>}
                    <div className="grid grid-cols-3 gap-2">
                        {media.length >= 1 && media[0] && <MediaComponent element={media[0]} className="w-[250px]" />}
                    </div>
                     <div className="col-span-2">
                        <div className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap}`} >
                            {logos.map((logo, index)=> {
                                const button = logo.section_elements.find(element => element.type === 'button');
                                const image = logo.section_elements.find(el => el.type === 'media');
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={logo.id}>
                                        <div className="flex flex-col items-center w-full">
                                            {<MediaComponent element={image} mainsection={section.id} />}
                                            <HoverBtn {...button} mainsection={section.id} />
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

const HopsmithLogos2 = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const logos = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {type, imgurl, bg_color, paddingBlock, opacity} = section.styles;
    const {styles, mobileStyles} = section;
    const isMobile = mediaquery === 'mobile';

    const sectionStyles = {
        background:styles.bg_color, 
        type:styles.type,
        opacity:styles.opacity,
        imgurl:styles.imgurl,
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        columns: isMobile ? mobileStyles.gridCols || '1' : styles.gridCols || '3',
        paddingBlock: isMobile ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        gap: isMobile ? mobileStyles.gap  || '2' : styles.paddingBlock || '4',
    }
    
    return(
        <>
        <section style={{background:bg_color, paddingBlock:paddingBlock + 'px'}}>
            <div className={cn("grid grid-cols-2 items-center gap-4", isMobile && 'grid-cols-1')}>
                <div>
                    {media.length >= 1 && (<MediaComponent element={media[0]} className="w-full" />)}
                </div>
                <div>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))}
                    </div>
                    <div className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap}`} >
                            {logos.map((logo, index)=> {
                                const button = logo.section_elements.find(element => element.type === 'button');
                                const image = logo.section_elements.find(el => el.type === 'media');
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={logo.id}>
                                        <div key={index} className="flex flex-col items-center w-full">
                                            {<MediaComponent element={image} mainsection={section.id} />}
                                            <HoverBtn {...button} mainsection={section.id} />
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

export default DynamicLogos