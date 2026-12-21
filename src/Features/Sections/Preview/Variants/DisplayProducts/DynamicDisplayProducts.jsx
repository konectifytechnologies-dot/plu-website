import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import TextElement from "../../Components/text-element";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";

const DynamicDisplayProducts = ({section})=> {
    const variants = {
        DisplayProductsOne,
        HopsmithBrews:DisplayProductsOne,
    }
    if(section.section_variant === null){
        return <DisplayProductsOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section}/>
}



const DisplayProductsOne =({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const products = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section;
    const {bg_color, opacity, type, imgurl, alignItems, gridCols, paddingBlock} = section.styles
    const length = products.length.toString();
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
        //flex:'1',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'normal',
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
                                    {products.map((card, index)=> {
                                        const textelements =     card.section_elements.filter(element => element.type === 'text');
                                        const media = card.section_elements.filter(element => element.type === 'media');
                                        const image = media[0];
                                        const alignItems = isMobile ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                        const cardHeight = isMobile ? (card.mobileStyles.height ?? '35') + 'vh'  : (card.styles.height ?? '45') + 'vh';
                                        const objFit = isMobile ? image.mobileStyles.objectFit : image.styles.objectFit
                                        const cardStyles = {
                                            display:'flex', 
                                            backgroundColor:card.styles.bg_color,
                                            flexDirection:isMobile ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                            gap:isMobile ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                            paddingBlock:isMobile ? (card.mobileStyles.paddingBlock ?? '1') + 'rem' : (card.styles.paddingBlock ?? '1' )+ 'px' , 
                                            paddingInline:isMobile ? (card.mobileStyles. paddingInline ?? '1') + 'rem' : (card.styles. paddingInline ?? '1') + 'rem',
                                            alignItems:isMobile ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                            justifyContent:isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                            backgroundColor:card.styles.bg_color,
                                            borderRadius:  isMobile ? (card.mobileStyles.borderRadius ?? '0') + 'px'  : (card.styles.borderRadius ?? '0' )+ 'px' ,
                                            height:isMobile || objFit === 'contain' ? 'fit-content': 'auto',
                                            maxHeight:isMobile || objFit === 'contain' ? 'fit-content' : cardHeight,
                                            minHeight:isMobile || objFit === 'contain' ? 'fit-content' : cardHeight
                                        }

                                        return(
                                            <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                                <div style={cardStyles} className="py-14">
                                                    {media.length >= 1 && (
                                                        <div style={{flex:1}}>
                                                            <MediaComponent element={image} mainsection={section.id}  />
                                                        </div>
                                                    )}  
                                                    <div style={{flex:1}}>
                                                        {textelements.map((element)=> (
                                                            <TextElement key={element.id} element={element} mainsection={section.id} />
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

export default DynamicDisplayProducts