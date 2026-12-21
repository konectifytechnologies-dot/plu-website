import HoverBtn from "@/components/ui/hoverbtn";
import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import DeleteElement from "@/Features/Sections/Editor/Forms/DeleteElement";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";


const DynamicIntro = ({section})=> {
    
    const variants = {
        IntroOne,
        IntroTwo,
        HopsmithIntro,
    }
    if(section.section_variant === null){
        return <IntroOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];

    if(RenderComponent === undefined || RenderComponent === null){
        return <IntroOne section={section} />
    }
    
    return <RenderComponent section={section} />
}


export const IntroOne = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const contentelements = section.section_elements.filter(element => element.type === 'content');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const hasMedia = images.length >= 1;
    const isMobile = mediaquery === 'mobile'
    const flexDirection = isMobile || !isDesktop ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row')
    const hasCentered = flexDirection.includes('row');


    const sectionStyles = {
        backgroundColor:section.styles.bg_color,
        paddingBlock: isMobile || !isDesktop ? (section.mobileStyles.paddingBlock ?? '0') + 'rem' : (section.styles.paddingBlock ?? '0') + 'rem',
        paddingInline: isMobile || !isDesktop ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        marginBlock: isMobile  || !isDesktop? (section.mobileStyles.marginBlock ?? '0') + 'px' : (section.styles.marginBlock ?? '0') + 'px',
        marginInline: isMobile || !isDesktop ? (section.mobileStyles.marginInline ?? '0') + 'px' : (section.styles.marginInline ?? '0') + 'px',
        borderRadius: isMobile || !isDesktop ? (section.mobileStyles.borderRadius ?? '0') + 'px' : (section.styles.borderRadius ?? '0') + 'px',
    }

    
    return( 
        <>
        <section  style={sectionStyles}>
            <div 
                style={{
                    display:'flex',
                    flexDirection:isMobile || !isDesktop ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
                    alignItems: hasCentered  ? (isMobile ? (section.mobileStyles.alignItems ?? 'start') : (section.styles.alignItems ?? 'start')) : 'initial',
                    marginInline:'auto',
                    maxWidth:isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem',
                    justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal')  : (section.styles.justifyContent ?? 'normal'),
                    gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem'
                }}
            >
                <div style={{flex:'1'}}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    {contentelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    <div >
                        {buttons.map((btn)=>(
                            <div key={btn.id}><HoverBtn {...btn} /></div>
                        ))} 
                    </div>
                </div >
                {hasMedia && 
                    <div style={{flex:'1'}}>
                        {images.map((img, index)=> (
                            <MediaComponent key={index} element={img} />
                        ))}
                    </div>
                } 
            </div>
        </section>
        </>
    )
}

const IntroTwo = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const contentelements = section.section_elements.filter(element => element.type === 'content');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const image = section.section_elements.find(element => element.type === 'media');
    const isMobile = mediaquery === 'mobile'
    const {styles, mobileStyles} = section;
    
    const sectionStyles = {
        display:'flex',
        flexDirection:isMobile || !isDesktop ? (section.mobileStyles.flexDirection ?? 'column') : (section.styles.flexDirection ?? 'row'),
        width:'100%',
        minHeight: isMobile || !isDesktop ? (section.mobileStyles.height ?? '80') + 'vh' : (section.styles.height ?? '80') + 'vh',
        backgroundColor:styles.bg_color
    }
    const imageStyles = {
        position:'relative',
        flex: '0 0 65%',
        overflow:'hidden'
    }
    const contentStyles = {
        flex: "0 0 35%",
        paddingBlock: isMobile || !isDesktop ? (section.mobileStyles.paddingBlock ?? '0') + 'px' : (section.styles.paddingBlock ?? '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (section.mobileStyles.paddingInline ?? '0') + 'px' : (section.styles.paddingInline ?? '0') + 'px',
        display: "flex",
        flexDirection: "column",
        justifyContent: isMobile ? (section.mobileStyles.justifyContent ?? 'normal')  : (section.styles.justifyContent ?? 'normal'),
        backgroundColor: styles.bg_color
    }
    return( 
        <>
            <section style={sectionStyles}>
                <div style={imageStyles}>
                    {image && <MediaComponent element={image} />}
                </div>
                <div style={contentStyles}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    {contentelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))}
                    <div >
                        {buttons.map((btn)=>(
                            <div key={btn.id}><HoverBtn {...btn} /></div>
                        ))} 
                    </div>
                </div>
            </section>
        </>
    )
}


const HopsmithIntro = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const textelements = section.section_elements.filter(element => element.type === 'text' && element.data.style === 'h1');
    const paragraphs = section.section_elements.filter(element => element.type === 'text' && element.data.style === 'p');
    const buttons = section.section_elements.filter(element => element.type === 'click');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {bg_color,  paddingBlock, opacity} = section.styles
    const isMobile = mediaquery === 'mobile';
    
    

    return(
        <>
             <section style={styles.section}>

             </section>
        </>
    )
}

export default DynamicIntro

