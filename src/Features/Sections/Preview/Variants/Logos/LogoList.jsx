import ClickSubsection from "../../Components/ClickSubsection";
import Marquee from "./marquee";
import { toggleStore } from "@/stores/toggleStore";
import { useSnapshot } from "valtio";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { queryParamsStore } from "@/stores/queryParamsStore";


export default function LogoList({sectionid, logos, gridStyles, gap}){
    const {mediaquery, editor} = queryParamsStore.state
    const snap = useSnapshot(toggleStore);
    const toggleState = snap.toggleSlider
    const isActive = sectionid === toggleState.id;
    const isMobile = mediaquery === 'mobile';


    return(
        <>
        
        { <div> 
            {toggleState.on && isActive ? 
            <div> 
                 <Marquee pauseOnHover className="[--duration:50s]" >
                            {logos.map((logo, index)=> {
                                const button = logo.section_elements.find(element => element.type === 'button');
                                const image = logo.section_elements.find(el => el.type === 'media');
                               
                                const border = logo.styles.border ?? null
                                const borderWidth = logo.styles.borderWidth ?? '1' + 'px';
                                const borderColor  =  (logo.styles.borderColor ?? '#121212')
                                const cardHeight = isMobile ? (logo.mobileStyles.height ?? '35' )+ 'vh'  : (logo.styles.height ?? '45') + 'vh';
                                return(
                                    <div 
                                        key={index}
                                        style={{
                                            display:'grid',
                                            placeItems:'center',
                                            height:cardHeight,
                                            width:'100%',
                                            backgroundColor:logo.styles.bg_color,
                                            borderRadius:  isMobile ? (logo.mobileStyles.borderRadius ?? '0') + 'px'  : (logo.styles.borderRadius ?? '0' )+ 'px' ,
                                            paddingBlock:isMobile ? (logo.mobileStyles.paddingBlock ?? '1') + 'px' : (logo.styles.paddingBlock ?? '1' )+ 'px' , 
                                            paddingInline:isMobile ? (logo.mobileStyles. paddingInline ?? '1') + 'px' : (logo.styles. paddingInline ?? '1') + 'px',
                                            [border]: `${borderWidth} solid`,
                                            borderColor ,
                                        }}
                                    >
                                        <MediaComponent element={image} mainsection={sectionid} /> 
                                    </div>
                                )
                            })}
                        </Marquee> 
            </div>
            
            :
            <ul style={gridStyles}>
                                {logos.map((logo, index)=> {
                                    const button = logo.section_elements.find(element => element.type === 'button');
                                    const image = logo.section_elements.find(el => el.type === 'media');
                                    
                                    const cardHeight = isMobile ? (logo.mobileStyles.height ?? '35' )+ 'vh'  : (logo.styles.height ?? '45') + 'vh';
                                    const width = isMobile ? (logo.mobileStyles.width ?? '100') + 'px' : (logo.styles.width ?? '100' )+ 'px';
                                    const border = logo.styles.border ?? false
                                    const borderWidth = logo.styles.borderWidth ?? '1' + 'px';
                                    const borderColor  =  (logo.styles.borderColor ?? '#121212')
                                    
                                    return(
                                        <ClickSubsection key={index}  id={sectionid} subsectionid={logo.id} >
                                            <div 
                                                style={{
                                                    display:'grid',
                                                    placeItems:'center',
                                                    height:cardHeight,
                                                    width:'100%',
                                                    backgroundColor:logo.styles.bg_color,
                                                    borderRadius:  isMobile ? (logo.mobileStyles.borderRadius ?? '0') + 'px'  : (logo.styles.borderRadius ?? '0' )+ 'px' ,
                                                    paddingBlock:isMobile ? (logo.mobileStyles.paddingBlock ?? '1') + 'px' : (logo.styles.paddingBlock ?? '1' )+ 'px' , 
                                                    paddingInline:isMobile ? (logo.mobileStyles. paddingInline ?? '1') + 'px' : (logo.styles. paddingInline ?? '1') + 'px',
                                                    [border]: `${borderWidth} solid`,
                                                    borderColor ,
                                                }} 
                                            >
                                                {<MediaComponent element={image} mainsection={sectionid} />}
                                                
                                            </div>
                                        </ClickSubsection>
                                    )
                                })}
            </ul>
            }
        </div>}
        </>
    )
}