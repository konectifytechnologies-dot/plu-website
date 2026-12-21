import MediaComponent from "@/Features/Sections/Components/MediaComponent"
import TextElement from "../../Components/text-element"
import { queryParamsStore } from "@/stores/queryParamsStore"
import ClickSubsection from "../../Components/ClickSubsection"
import HoverBtn from "@/components/ui/hoverbtn"

const DynamicContactUs = ({section})=> {
     const variants = {
        ContactUsOne,
        ContactUsTwo,
        ContactUsThree, 
    }
    if(section.section_variant === null){
        return <ContactUsOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];
    
    return <RenderComponent section={section}/>
}

 const ContactUsOne = ({section}) => {
    const {mediaquery} = queryParamsStore.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'rem' : (styles.paddingBlock + '0') + 'rem'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'rem' : (styles.paddingInline ?? '0') +'rem'
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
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
                 <div style={{maxWidth, marginInline:'auto', paddingInline, paddingBlock }}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} /> 
                        ))} 
                    </div>
                     <div style={gridStyles}>
                            {cards.map((card, index)=> {
                                const textelements = card.section_elements.filter(element => element.type === 'text');
                                const media = card.section_elements.filter(element => element.type === 'media');
                                const buttons = card.section_elements.filter(element => element.type === 'button');
                                const image = media[0];
                                const {bg_color, opacity, imgurl, alignItems, paddingBlock} = card.styles
                                const height = isMobile ? card.mobileStyles.height + 'vh' || '20vh' : card.styles.height + 'vh' || '20vh'
                                return(
                                    <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                        <div 
                                            className="px-2 border border-input rounded-md"  
                                            style={{display:'flex', height:'auto', maxHeight:height, minHeight:height, flexDirection:'column', paddingBlock:paddingBlock + 'px' || '4px', alignItems, background:bg_color}}
                                        >
                                            {media.length >= 1 && 
                                                <div className="w-fit">
                                                    <MediaComponent element={image} mainsection={section.id} />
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
                                            </div>
                                        </div>
                                    </ClickSubsection>
                                )
                            })} 
                     </div>   
                 </div>
               
                <div className={`grid grid-cols-${sectionStyles.columns} gap-${sectionStyles.gap} mt-10 `}>
                    
                </div>
             </section>

        </>
    )
}

 const ContactUsTwo = ({section}) => {
    const {mediaquery} = queryParamsStore.state
    const button = section.section_elements.find((el) => el.type === 'button')
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const {styles, mobileStyles} = section
    const isMobile = mediaquery === 'mobile';
    const maxWidth=isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') +'px'
    const sectionStyles = {
        display:'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap:isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'center'
       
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
                 <div style={{maxWidth, marginInline:'auto', paddingInline, paddingBlock }}>
                    <div>
                        {textelements.map((element)=> (
                            <TextElement key={element.id} element={element} /> 
                        ))} 
                    </div>
                    <div style={sectionStyles}>
                        {cards.length >= 1 && 
                        <div style={{flex:1}}>
                            <div style={gridStyles}>
                                {cards.map((card, index)=> {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const image = media[0];
                                    const {bg_color, opacity, imgurl, alignItems, paddingBlock} = card.styles
                                    const height = isMobile ? card.mobileStyles.height + 'vh' || '20vh' : card.styles.height + 'vh' || '20vh'
                                    return(
                                        <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                            <div 
                                                className="px-2 border border-input rounded-md"  
                                                style={{display:'flex', height:'auto', maxHeight:height, minHeight:height, flexDirection:'column', paddingBlock:paddingBlock + 'px' || '4px', alignItems, background:bg_color}}
                                            >
                                                {media.length >= 1 && 
                                                    <div className="w-fit">
                                                        <MediaComponent element={image} mainsection={section.id} />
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
                                                </div>
                                            </div>
                                        </ClickSubsection>
                                    )
                                })}
                            </div>
                        </div>}
                        <div style={{flex:1}}>
                            <form>
                                <div className="mt-4 md:mt-0">
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Your Name</label>
                                    <input type="text" className="block w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                                </div>
                                <div className="mt-4">
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Email address</label>
                                    <input type="email" className="block  w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                                </div>
                                <div className="mt-4">
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Subject</label>
                                    <input type="email"  className="block  w-full px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-lg dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" />
                                </div>

                                <div className="w-full mt-4">
                                    <label className="block mb-2 text-sm text-gray-600 dark:text-gray-200">Message</label>
                                    <textarea className="block w-full h-32 px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-lg md:h-56 dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" placeholder="Message"></textarea>
                                </div>
                                {button && <HoverBtn {...button} />}
                            </form>
                        </div>
                    </div>

                 </div>
            </section>
        </>
    )
}

 const ContactUsThree = ({section}) => {
    return(
        <>
        {/*<section style={{background:bgcolor}}>
            <div class="container px-6 py-12 mx-auto">
                <div>
                    <p class="font-medium text-blue-500 dark:text-blue-400">{section.subtitle}</p>
                    <h1 class="mt-2 text-2xl font-semibold text-gray-800 md:text-3xl dark:text-white">{section.title}</h1>
                    <p class="mt-3 text-gray-500 dark:text-gray-400">{section.text}</p>
                </div>

                <div class="grid grid-cols-1 gap-12 mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                            {items.map((item)=> (
                                <div key={item.id} class="p-4 rounded-lg bg-blue-50 md:p-6 dark:bg-gray-800">
                                        <span class="inline-block p-3 text-blue-500 rounded-lg bg-blue-100/80 dark:bg-gray-700">
                                        <Image src={links.IMG_URL + item.picture} alt={item.title} width={50} height={50} />
                                        </span>
                                        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
                                        <p class="mt-2 text-sm text-blue-500 dark:text-blue-400">{item.text}</p>
                                        {<div className="py-4 flex flex-col gap-2">
                                            <Edititem {...item} />
                                            <DeleteItems btn={true} size="sm" title="Section Item" text="Are you sure you want to delete this section item" ids={[item.id]} url={url} />
                                        </div>}
                                </div>
                            ))}
                </div>
            </div>
        </section>*/}
        </>
    )
}

 const ContactUsFour = ({section, items})=> {
    return(
        <>
            {/*<section style={{background:bgcolor}}>
                <div className="container px-6 py-12 mx-auto">
                    <div className="text-center ">
                        <p style={{color:txtcolor}} class="font-medium">{section.subtitle}</p>
                        <h1 style={{color:txtcolor}} class="mt-2 text-2xl font-semibold md:text-3xl">{section.title}</h1>
                        <p  style={{color:txtcolor}}class="mt-3 text-gray-500">{section.text}</p>
                    </div>

                    <UpdateSectionImg id={section.id} img={section.media_link} />
                    
                    <div className="grid grid-cols-1 gap-12 mt-10 lg:grid-cols-3 sm:grid-cols-2 ">
                        {items.map((item)=>(
                            <div key={item.id} class="p-4 rounded-lg bg-blue-50 md:p-6">
                                <span className="inline-block p-3 text-blue-500 rounded-lg">
                                    <Image src={links.IMG_URL + item.picture} alt={item.title} width={50} height={50} />
                                </span>
                                <h2 style={{color:txtcolor}} className="mt-4 text-base font-medium">{item.title}</h2>
                                <p style={{color:txtcolor}} className="mt-2 text-sm text-blue-500">{item.text}</p>
                                {<div className="py-4 flex flex-col gap-2">
                                    <Edititem {...item} />
                                    <DeleteItems btn={true} size="sm" title="Section Item" text="Are you sure you want to delete this section item" ids={[item.id]} url={url} />
                                </div>} 
                            </div>
                        ))}
                    </div>
                </div>
            </section>*/}
        </>
    )
}

export default DynamicContactUs