import TextElement from "../../Components/text-element";
import EditContentElement from "@/Features/Sections/Editor/Components/EditContentElement";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import HoverBtn from "@/components/ui/hoverbtn";

const DynamicAbout = ({section})=> {
    const variants = {
        AboutOne,
        AboutTwo,
    }

    if(section.section_variant === null){
        return <AboutOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];

    return <RenderComponent section={section} />

}

const AboutOne = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const content = section.section_elements.find(element => element.type === 'content');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const maxWidth=isMobile || !isDesktop  ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop  ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile  || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile  || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile || !isDesktop  ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px',
        gap:isMobile || !isDesktop  ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        //alignItems:isMobile  || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent:isMobile ? (section.mobileStyles.justifyContent ?? 'normal') : (section.styles.justifyContent ?? 'normal')
       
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
                        <div style={{flex:'1'}}>
                            {textelements.map((element)=> (
                                <TextElement key={element.id} element={element} />
                            ))}
                            <TextElement element={content} /> 
                            {buttons && buttons.length >= 1 && <div >
                                {buttons.map((btn)=>(
                                    <div key={btn.id}><HoverBtn {...btn} /></div>
                                ))} 
                            </div>}
                        </div>
                    </div>
                </div>
            
            </section>
        </>
    )
} 

const AboutTwo = ({section})=> {
    const {bg_color, opacity, type, imgurl, alignItems, gridCols, paddingBlock} = section.styles
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const content = section.section_elements.find(element => element.type === 'content');
    const media = section.section_elements.find(element => element.type === 'media')
    const hasBgImg = type === 'image';
    return(
        <>
            <section  style={{background: !hasBgImg && bg_color}}>
                <div>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {media && (
                          <div className="relative h-[60vh]">
                                {type === 'image' && 
                                    <img
                                        src={imgurl || 'https://assets.disqav.com/disqav/placeholder.jpg'}
                                        alt="Background"
                                        className="absolute w-full h-full"
                                        style={{objectFit: "cover",}}
                                    />
                                }
                                <div  style={{background:bg_color, position:'absolute', top:0, right:0, left:0, bottom:0, opacity}} />
                              <div className="absolute inset-0 z-20">
                                <MediaComponent element={media} />
                              </div>
                          </div>
                        )}
                        <div>
                            <EditContentElement {...content} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default DynamicAbout