import { queryParamsStore } from "@/stores/queryParamsStore";
import TextElement from "./text-element";
import HoverBtn from "@/components/ui/hoverbtn";
import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import ClickSubsection from "./ClickSubsection";
import MediaComponent from "../../Components/MediaComponent";

export default function ContactUs({section}) {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state;
    const isDesktop = useMediaQuery('(min-width: 56.25em)'); 
    const items = section.section_subsections; 
    const textelements = section.section_elements.filter(element => ['text'].includes(element.type))
    const list = section.section_elements.filter(element => ['list', 'socialmediaicons'].includes(element.type));
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const isMobile = mediaquery === 'mobile';
    const {styles, mobileStyles} = section;
    const maxWidth=isMobile  || !isDesktop? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile  || !isDesktop? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    

   
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile  || !isDesktop? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

   
    const gridStyles = {
        display:'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
    } 

    return(
        <>
        <section style={{backgroundColor:styles.bg_color}}>
            <div style={{maxWidth, marginInline:'auto', paddingBlock, paddingInline  }}>
                <div style={sectionStyles}>
                    <div style={{flex:1}}>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} />
                        ))} 
                        <div style={gridStyles}>
                            {items.map((item, index) => {
                                const textelements = item.section_elements.filter(element => element.type === 'text');
                                const media = item.section_elements.filter(element => element.type === 'media');
                                const buttons = item.section_elements.filter(element => element.type === 'button');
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
                                                    <div>
                                                        {buttons.map((btn)=> (<HoverBtn {...btn} />))}
                                                    </div>
                                                </div>
                                        </div>
                                    </ClickSubsection>
                                )
                            })}
                        </div>
                    </div>
                    <div style={{flex:1}}>
                         <div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Your Name</label>
                                    <input type="text" className="block bg-white-light w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                                </div>
                                <div>
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Email address</label>
                                    <input type="email" className="block bg-white-light  w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400  border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Subject</label>
                                <input type="email"  className="block bg-white-light  w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400  border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                            </div>
                        
                            <div className="w-full mt-4">
                                <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Message</label>
                                <textarea className="block w-full h-32 px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white-light border border-gray-200 rounded-lg md:h-56 dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" placeholder="Message"></textarea>
                            </div>
                            {buttons.map((btn)=>(
                                <div key={btn.id}><HoverBtn {...btn} /></div>
                            ))}
                       </div>
                    </div>
                </div>
            </div>
        </section>

        </>
    )
}