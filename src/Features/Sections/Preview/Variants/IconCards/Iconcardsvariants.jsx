import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import HoverBtn from "@/components/ui/hoverbtn";
import PackageList from "../PackageVariants/PackageList";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";

const DynamicIconCardList = ({section})=> {
    const variants = {
        IconCardsOne,
        IconCardsTwo,
        IconcardsThree, 
    }
    if(section.section_variant === null){
        return <IconCardsOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    if(RenderComponent === undefined || RenderComponent === null){
        return <IconCardsOne section={section} />
    }
    
    return <RenderComponent section={section}/>
}

 const IconCardsOne = ({section})=> {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, selectedelement} = params?.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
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
        //flex:'1',
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'normal',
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
                            {cards.map((card, index)=> {
                                const textelements = card.section_elements.filter(element => element.type === 'text');
                                const list = card.section_elements.find(element => element.type === 'listItems')
                                const media = card.section_elements.filter(element => element.type === 'media');
                                const buttons = card.section_elements.filter(element => element.type === 'button');
                                const alignItems = isMobile ||  !isDesktop ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                const cardHeight = isMobile || !isDesktop ? (card.mobileStyles.height ?? '35') + 'vh'  : (card.styles.height ?? '45') + 'vh';
                                
                                const cardStyles = {
                                    display:'flex', 
                                    backgroundColor:card.styles.bg_color,
                                    flexDirection:isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                    gap:isMobile || !isDesktop ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                    paddingBlock:isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'px' : (card.styles.paddingBlock ?? '1' )+ 'px' , 
                                    paddingInline:isMobile || !isDesktop ? (card.mobileStyles. paddingInline ?? '1') + 'px' : (card.styles. paddingInline ?? '1') + 'px',
                                    alignItems:isMobile ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                    justifyContent:isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                    backgroundColor:card.styles.bg_color,
                                    borderRadius:  isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px'  : (card.styles.borderRadius ?? '0' )+ 'px' ,
                                    height:'auto',
                                    maxHeight:cardHeight,
                                    minHeight:cardHeight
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
                                                {buttons.length >= 1 && 
                                                <div>
                                                    {buttons.map((btn, index)=> (
                                                        <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                    ))} 
                                                </div>
                                            }
                                                <div>
                                                    {list && <PackageList list={list} mainsection={section.id} />}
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

 const IconCardsTwo = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, selectedelement} = params?.state
    const title = section.section_elements.filter(element => element.data.style === 'h1');
    const subtitle = section.section_elements.filter(element => element.data.style === 'h6');
    const paragraph = section.section_elements.filter(element => element.data.style === 'p');
    const items = section.section_subsections;
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

   
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        //gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    return(
        <>
        <section style={{backgroundColor:styles.bg_color}}>
            <div style={{maxWidth, marginInline:'auto', paddingBlock, paddingInline  }}>
                <div style={sectionStyles}>
                    {title.length >= 1 && 
                    <div>
                        {title.map((element)=> (
                            <TextElement key={element.id}  element={element} />
                        ))}
                    </div>
                    }
                    <div>
                        {paragraph.map((element)=> (
                            <TextElement key={element.id}  element={element} />
                        ))}
                        {subtitle.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))}
                        <div style={gridStyles}>
                            {items.map((item, index) => {
                                const textelements = item.section_elements.filter(element => element.type === 'text');
                                const media = item.section_elements.filter(element => element.type === 'media');
                                const image = media[0]
                                const styles = {
                                    backgroundColor: item.styles.bg_color,
                                    display:'flex',
                                    flexDirection: isMobile ? (item.mobileStyles.flexDirection ?? 'column') : (item.styles.flexDirection ?? 'row'),
                                    gap:isMobile ? (item.mobileStyles.gap ?? '1') + 'rem' : (item.styles.gap ?? '1') + 'rem',
                                    paddingBlock:isMobile ? (item.mobileStyles.paddingBlock ?? '1') + 'px' : (item.styles.paddingBlock ?? '1' )+ 'px' , 
                                    paddingInline:isMobile ? (item.mobileStyles. paddingInline ?? '1') + 'px' : (item.styles. paddingInline ?? '1') + 'px',
                                    alignItems: isMobile ? item.mobileStyles.alignItems ?? 'center' : item.styles.alignItems ?? 'center',
                                    justifyContent:isMobile ? item.mobileStyles.justifyContent ?? 'normal' : item.styles.justifyContent ?? 'normal',
                                }
                                return(
                                    <ClickSubsection key={item.id} id={section.id} subsectionid={item.id} >
                                        <div style={styles}>
                                                {media.length >= 1 && 
                                                <div style={{flex: styles.flexDirection === 'column' ? '1' : ''}}>
                                                    <MediaComponent element={image} mainsection={section.id} />
                                                </div>
                                                }
                                                <div style={{flex: styles.flexDirection === 'column' ? '1' : ''}}>
                                                    {textelements.map((element)=> (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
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

 const IconcardsThree = ({section})=> {
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, selectedelement} = params?.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth=!isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const height = !isDesktop ? 'fit-content' : styles.height + 'vh' ?? 'vh';
    const buttons = section.section_elements.filter(element => element.type === 'button');

    const sectionStyles = { 
        display:'flex',
        flexDirection:isMobile || !isDesktop ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
        height: isMobile ? 'fit-content' : section.styles.height + 'vh' || '65vh',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        paddingBlock: isMobile || !isDesktop ? (section.mobileStyles.paddingBlock ?? '0') + 'px' : (section.styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        background:section.styles.bg_color,
        justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal')  : (section.styles.justifyContent ?? 'normal'),
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start'),
       
    }

    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${!isDesktop || isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //flex:'1',
        alignItems:isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'normal',
    }
    return(
        <>
           <section style={{background:styles.bg_color}}>
            <div style={{maxWidth, marginInline:'auto'}}>
                <div style={sectionStyles}>
                    <div style={{flex:'1'}}>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                        <div>
                            {buttons.map((button)=> (
                                <HoverBtn {...button} key={button.id} />
                            ))}
                        </div>
                    </div>
                    <div style={{flex:1}}>
                        <div style={gridStyles}>
                            {cards.map((item, index) => {
                                const textelements = item.section_elements.filter(element => element.type === 'text');
                                const media = item.section_elements.filter(element => element.type === 'media');
                                const image = media[0]
                                const border = item.styles.border ?? false
                                const borderWidth = item.styles.borderWidth ?? '1' + 'px';
                                const borderColor  =  (item.styles.borderColor ?? '#121212')
                                const styles = {
                                    backgroundColor: item.styles.bg_color,
                                    display:'flex',
                                    flexDirection: isMobile ? (item.mobileStyles.flexDirection ?? 'column') : (item.styles.flexDirection ?? 'row'),
                                    gap:isMobile ? (item.mobileStyles.gap ?? '1') + 'rem' : (item.styles.gap ?? '1') + 'rem',
                                    paddingBlock:isMobile ? (item.mobileStyles.paddingBlock ?? '1') + 'px' : (item.styles.paddingBlock ?? '1' )+ 'px' , 
                                    paddingInline:isMobile ? (item.mobileStyles. paddingInline ?? '1') + 'px' : (item.styles. paddingInline ?? '1') + 'px',
                                    alignItems: isMobile ? item.mobileStyles.alignItems ?? 'center' : item.styles.alignItems ?? 'center',
                                    justifyContent:isMobile ? item.mobileStyles.justifyContent ?? 'normal' : item.styles.justifyContent ?? 'normal',
                                    borderRadius:  isMobile  || !isDesktop? (item.mobileStyles.borderRadius ?? '0') + 'px'  : (item.styles.borderRadius ?? '0' )+ 'px' ,
                                    [border] : `${borderWidth}  solid`,
                                    borderColor,
                                }
                                return(
                                    <ClickSubsection key={item.id} id={section.id} subsectionid={item.id} >
                                        <div style={styles}>
                                                {media.length >= 1 && 
                                                <div style={{flex: styles.flexDirection === 'column' ? '1' : ''}}>
                                                    <MediaComponent element={image} mainsection={section.id} />
                                                </div>
                                                }
                                                <div style={{flex: styles.flexDirection === 'column' ? '1' : ''}}>
                                                    {textelements.map((element)=> (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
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

export default DynamicIconCardList