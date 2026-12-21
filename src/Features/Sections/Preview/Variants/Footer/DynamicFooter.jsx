import TextElement from "../../Components/text-element";
import { Link } from "react-router";
import SocialMediaLinks from "./SocialMedialinks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import ClickSubsection from "../../Components/ClickSubsection";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import { updateTextElement } from "@/lib/utilFns";

const DynamicFooter = ({section})=> {
    const variants = {
        FooterOne,
        FooterTwo,
        FooterThree, 
    }

    if(section.section_variant === null){
        return <FooterThree section={section} />
    }
    const RenderComponent = variants[section.section_variant];
        
    return <RenderComponent section={section} />
}

const FooterOne = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {name, mediaquery} = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth= isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '78') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const border = section.styles.border ?? null
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:!isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    const text = `Copyright ©  ${name}  ${new Date().getFullYear()}`
    return(
    <>
        {section && 
        <footer style={{backgroundColor:styles.bg_color, paddingBlock, paddingInline, [border] : `${borderWidth}  solid`, borderColor}}>
            <div style={{maxWidth, marginInline:'auto'}}>
                <div style={gridStyles}>
                {items.map((item)=> {
                    const textelements = item.section_elements.filter(element => ['text', 'list', 'socialmediaicons'].includes(element.type));
                    const buttons = item.section_elements.filter(element => element.type === 'button');
                    const images = item.section_elements.filter(element => element.type === 'media' && element.data.filetype !== 'badge')
                    const badge = item.section_elements.find(element => element.data.filetype === 'badge')

                    const styles = {
                        display:'flex',
                        flexDirection:isMobile || !isDesktop ? item.mobileStyles.flexDirection ?? 'column' : item.styles.flexDirection ?? 'column',
                        //alignItems: isMobile ? item.mobileStyles.alignItems ?? 'start' : item.styles.alignItems ?? 'start',
                        gap:isMobile || !isDesktop ? (item.mobileStyles.gap ?? '1') + 'rem' : (item.styles.gap ?? '1') + 'rem',

                    } 
                    return( 
                        <ClickSubsection key={item.id} id={section.id} subsectionid={item.id}>
                            <div className="relative"> 
                               <div style={styles}>
                                    {textelements.map((element)=> (
                                       <div key={element.id}>
                                            <TextElement  element={element} mainsection={section.id} />
                                       </div>
                                    ))}
                                    {images.length >= 1 && 
                                        <div className="flex  items-center gap-2">
                                           {images.map((img, index)=> ( <MediaComponent key={index} element={img} mainsection={section.id} />))}
                                        </div>
                                    }
                               </div>
                               <div>
                                {badge && <MediaComponent element={badge} mainsection={section.id} />}
                               </div>
                            </div> 
                        </ClickSubsection>
                    )
                })} 
                
                
                </div>
                <div >
                {textelements.length >= 1 && <TextElement element={updateTextElement(textelements[0], text)}/>}
               
                </div> 
            </div>
        </footer>}
    </>
    )
}

const FooterTwo = ({section}) => {
    const params = useSnapshot(queryParamsStore)
    const {name} = params?.state
    const textelements = section?.section_elements.filter(element => element.type === 'text');
    const buttons = section?.section_elements.filter(element => element.type === 'button');
    const media = section?.section_elements.filter(element => element.type === 'media');
    const imgone = media[0];
    const imgtwo = media[1]
    const {bg_color, type, opacity, alignItems, paddingBlock, imgurl} = section.styles
    return(
        <>
            {section && <footer style={{background:bg_color, paddingBlock:`${paddingBlock}em`}}>
                <div>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                </div>
                <div className="border-t border-white my-4 py-2 px-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-white">
                          <p>Copyright © {new Date().getFullYear()} {name} </p>
                          { <span style={{height:'12px', width:'1px', background:'#ffffff'}}></span>}
                            <ul className="flex flex-row justify-between gap-3 items-center">
                                <li className='leading-6 tracking-widest flex items-center gap-4   font-normal text-sm'>
                                    <Link href="/privacy-terms" >Privacy Terms</Link>
                                </li>
                                <li>{ <span style={{height:'12px', width:'1px', background:'#ffffff'}}></span>}</li>
                                <li className='leading-6 tracking-widest flex items-center gap-4   font-normal text-sm'>
                                    <Link href="/terms-conditions">Terms & Conditions</Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <SocialMediaLinks />
                        </div>
                    </div>
                </div>

            </footer>}
        </>
    )
}

const FooterThree = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {name, mediaquery} = params.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const items = section.section_subsections;
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth= isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '78') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const border = section.styles.border ?? null
    const borderWidth = section.styles.borderWidth ?? '1' + 'px';
    const borderColor  =  (section.styles.borderColor ?? '#121212')
    
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:!isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }


    return(
    <>
        {section && 
        <footer style={{backgroundColor:styles.bg_color, paddingBlock, paddingInline, [border] : `${borderWidth}  solid`, borderColor}}>
            <div style={{maxWidth, marginInline:'auto'}}>
                <div style={gridStyles}>
                {items.map((item)=> {
                    const textelements = item.section_elements.filter(element => ['text', 'list', 'linkList', 'socialmediaicons'].includes(element.type));
                    const buttons = item.section_elements.filter(element => element.type === 'button');
                    const images = item.section_elements.filter(element => element.type === 'media' && element.data.filetype !== 'badge')
                    const badge = item.section_elements.find(element => element.data.filetype === 'badge')

                    const styles = {
                        display:'flex',
                        flexDirection:isMobile || !isDesktop ? item.mobileStyles.flexDirection ?? 'column' : item.styles.flexDirection ?? 'column',
                        //alignItems: isMobile ? item.mobileStyles.alignItems ?? 'start' : item.styles.alignItems ?? 'start',
                        gap:isMobile || !isDesktop ? (item.mobileStyles.gap ?? '1') + 'rem' : (item.styles.gap ?? '1') + 'rem',

                    } 
                    return( 
                        <ClickSubsection key={item.id} id={section.id} subsectionid={item.id}>
                            <div className="relative"> 
                               <div style={styles}>
                                    {textelements.map((element)=> (
                                       <div key={element.id}>
                                             <TextElement  element={element} mainsection={section.id} />
                                       </div>
                                    ))}
                                    {images.length >= 1 && 
                                        <div className="flex  items-center gap-2">
                                           {images.map((img, index)=> ( <MediaComponent key={index} element={img} mainsection={section.id} />))}
                                        </div>
                                    }
                               </div>
                               <div>
                                {badge && <MediaComponent element={badge} mainsection={section.id} />}
                               </div>
                            </div> 
                        </ClickSubsection>
                    )
                })} 
                
                
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
                <p className="text-sm text-muted-foreground">
                    Copyright ©  {name}  {new Date().getFullYear()}
                </p>
                </div>
            </div>
        </footer>}
    </>
    )
}

export default DynamicFooter