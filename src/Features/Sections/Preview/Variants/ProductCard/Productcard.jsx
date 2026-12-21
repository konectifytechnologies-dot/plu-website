import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import ClickSubsection from "../../Components/ClickSubsection";
import { queryParamsStore } from "@/stores/queryParamsStore";
import RearrangeSubsections from "@/Features/Sections/Editor/Components/RearrangeSubsections";
import { useSnapshot } from "valtio";

const DynamicProductCard = ({section})=> {
    const variants = {
        ProductCardOne,
    }
    if(section.section_variant === null){
        return <ProductCardOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section}/>
}

const ProductCardOne = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const products = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const outlets = section.section_subsections;
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'column') : (styles.flexDirection ?? 'row'),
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
           <section style={{backgroundColor:styles.bg_color}}>
                <div style={{maxWidth, marginInline:'auto'}}>
                    <div style={sectionStyles}>
                        {media.length >= 1 && <div style={{flex:1}}><MediaComponent element={media[0]}  /></div>}
                        <div style={{flex:1}}>
                             {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} />
                            ))} 
                            <RearrangeSubsections cards={outlets} title="Re-arrange Outlets" />
                            {outlets.map((outlet)=> {
                                const cardtextelements = outlet.section_elements.filter(element => element.type === 'text');
                                const media = outlet.section_elements.filter(element => element.type === 'media');
                                const buttons = outlet.section_elements.filter(element => element.type === 'button');
                                const image = media[0];
                                const {bg_color, opacity, imgurl, paddingInline, alignItems, borderRadius, paddingBlock} = outlet.styles
                                const cardHeight = isMobile ? (outlet.mobileStyles.height ?? '35') + 'vh' : (outlet.styles.height ?? '65') + 'vh';
                                const border = outlet.styles.border ?? null
                                const borderWidth = outlet.styles.borderWidth ?? '1' + 'px';
                                const borderColor  =  (outlet.styles.borderColor ?? '#121212')
                                
                                return(
                                    <ClickSubsection  key={outlet.id} id={section.id} subsectionid={outlet.id} >
                                        <div className="py-4">
                                           <span 
                                            style={{
                                                    display:'flex',
                                                    alignItems: isMobile ? (outlet.mobileStyles.alignItems ?? 'center') : (outlet.styles.alignItems ?? 'center'),
                                                    justifyContent: isMobile ? (outlet.mobileStyles.justifyContent ?? 'center') : (outlet.styles.justifyContent ?? 'center'),
                                                    paddingBlock:paddingBlock + 'px', 
                                                    borderRadius:borderRadius + 'px' ?? '2px', 
                                                    backgroundColor:bg_color,
                                                    paddingInline: paddingInline + 'px' ?? '2px',
                                                    width:'100%',
                                                    [border] : `${borderWidth}  solid`,
                                                    borderColor,
                                                    height:cardHeight
                                                }} 
                                                
                                            >
                                               {<MediaComponent element={image} mainsection={section.id} />}
                                           </span>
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

export default DynamicProductCard