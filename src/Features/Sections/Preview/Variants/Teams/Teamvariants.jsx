import TextElement from "../../Components/text-element"
import MediaComponent from "@/Features/Sections/Components/MediaComponent"
import HoverBtn from "@/components/ui/hoverbtn"
import ClickSubsection from "../../Components/ClickSubsection"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useMediaQuery } from "@mantine/hooks"



const DynamicTeams = ({ section }) => {
    const variants = {
        TeamsOne,
        TeamsTwo: TeamsFive,
        TeamsThree,
        TeamsFour,
        TeamsFive,
    }
    if (section.section_variant === null) {
        return <TeamsOne section={section} />
    }
    const RenderComponent = variants[section.section_variant];

    return <RenderComponent section={section} />

}

const TeamsOne = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const items = section.section_subsections
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile'
    const maxWidth = isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        gap: isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent: 'center'

    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }


    const teamStyles = {
        padding: isMobile && mobileStyles ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        columns: isMobile && mobileStyles ? mobileStyles.gridCols || '1' : styles.gridCols || '3'
    }

    return (
        <>
            <section style={{ backgroundColor: styles.bg_color }}>
                <div style={{ maxWidth, marginInline: 'auto' }}>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{ flex: '1' }}>
                                {images.map((img, index) => (<MediaComponent key={index} element={img} />))}
                            </div>
                        )}
                        <div style={{ flex: 1 }}>
                            {textelements.map((element) => (
                                <TextElement key={element.id} element={element} />
                            ))}
                            <div style={gridStyles}>
                                {items.map((card, index) => {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const content = card.section_elements.find(element => element.type === 'content')
                                    const alignItems = isMobile ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                    const cardHeight = isMobile ? (card.mobileStyles.height ?? '35') + 'vh' : (card.styles.height ?? '45') + 'vh';
                                    const cardStyles = {
                                        display: 'flex',
                                        backgroundColor: card.styles.bg_color,
                                        flexDirection: isMobile ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile ? (card.mobileStyles.paddingBlock ?? '1') + 'rem' : (card.styles.paddingBlock ?? '1') + 'px',
                                        //paddingInline:isMobile ? (card.mobileStyles. paddingInline ?? '1') + 'rem' : (card.styles. paddingInline ?? '1') + 'rem',
                                        alignItems: isMobile ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                        justifyContent: isMobile ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor: card.styles.bg_color,
                                        borderRadius: isMobile ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
                                    }
                                    console.log(content);
                                    return (
                                        <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                            <div style={cardStyles}>
                                                {media.length >= 1 &&
                                                    <div>
                                                        {media.map((img, index) => (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                    </div>
                                                }
                                                <div>
                                                    {textelements.map((element) => (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
                                                    {content && <TextElement element={content} mainsection={section.id} className="leading-relaxed hover:border border-secondary text line-clamp-3 overflow-hidden" />}
                                                    <div style={{ display: 'flex', justifyContent: alignItems, alignItems }}>
                                                        {buttons.map((btn, index) => (
                                                            <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                        ))}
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
const TeamsFive = ({ section }) => {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const items = section.section_subsections
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile'
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'

    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        paddingBlock: isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px',
        paddingInline: isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems: isMobile || !isDesktop ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent: 'center'

    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }


    const teamStyles = {
        padding: isMobile && mobileStyles ? mobileStyles.paddingBlock + 'px' || '2px' : styles.paddingBlock + 'px' || '4px',
        columns: isMobile && mobileStyles ? mobileStyles.gridCols || '1' : styles.gridCols || '3'
    }

    return (
        <>
            <section style={{ backgroundColor: styles.bg_color }}>
                <div style={{ maxWidth, marginInline: 'auto' }}>
                    <div style={sectionStyles}>
                        {images.length >= 1 && (
                            <div style={{ flex: '1' }}>
                                {images.map((img, index) => (<MediaComponent key={index} element={img} />))}
                            </div>
                        )}
                        <div style={{ flex: 1 }}>
                            {textelements.map((element) => (
                                <TextElement key={element.id} element={element} />
                            ))}
                            <div style={gridStyles}>
                                {items.map((card, index) => {
                                    const textelements = card.section_elements.filter(element => element.type === 'text');
                                    const buttons = card.section_elements.filter(element => element.type === 'button');
                                    const media = card.section_elements.filter(element => element.type === 'media');
                                    const content = card.section_elements.find(element => element.type === 'content')
                                    const alignItems = isMobile || !isDesktop ? card.mobileStyles.alignItems ?? 'start' : card.styles.alignItems ?? 'start'
                                    const cardHeight = isMobile || !isDesktop ? (card.mobileStyles.height ?? '35') + 'vh' : (card.styles.height ?? '45') + 'vh';
                                    const cardStyles = {
                                        display: 'flex',
                                        backgroundColor: card.styles.bg_color,
                                        flexDirection: isMobile || !isDesktop ? card.mobileStyles.flexDirection ?? 'row' : card.styles.flexDirection ?? 'row',
                                        gap: isMobile ? (card.mobileStyles.gap ?? '1') + 'rem' : (card.styles.gap ?? '1') + 'rem',
                                        paddingBlock: isMobile || !isDesktop ? (card.mobileStyles.paddingBlock ?? '1') + 'rem' : (card.styles.paddingBlock ?? '1') + 'px',
                                        paddingInline: isMobile || !isDesktop ? (card.mobileStyles.paddingInline ?? '1') + 'rem' : (card.styles.paddingInline ?? '1') + 'rem',
                                        alignItems: isMobile || !isDesktop ? card.mobileStyles.alignItems ?? 'center' : card.styles.alignItems ?? 'center',
                                        justifyContent: isMobile || !isDesktop ? card.mobileStyles.justifyContent ?? 'normal' : card.styles.justifyContent ?? 'normal',
                                        backgroundColor: card.styles.bg_color,
                                        borderRadius: isMobile || !isDesktop ? (card.mobileStyles.borderRadius ?? '0') + 'px' : (card.styles.borderRadius ?? '0') + 'px',
                                    }
                                    return (
                                        <ClickSubsection key={index} id={section.id} subsectionid={card.id}>
                                            <div style={cardStyles}>
                                                {media.length >= 1 &&
                                                    <div>
                                                        {media.map((img, index) => (<MediaComponent key={index} element={img} mainsection={section.id} />))}
                                                    </div>
                                                }
                                                <div>
                                                    {textelements.map((element) => (
                                                        <TextElement key={element.id} mainsection={section.id} element={element} />
                                                    ))}
                                                    {content && <TextElement element={content} mainsection={section.id} className="leading-relaxed hover:border border-secondary text line-clamp-3 overflow-hidden" />}
                                                    <div style={{ display: 'flex', justifyContent: alignItems, alignItems }}>
                                                        {buttons.map((btn, index) => (
                                                            <HoverBtn key={index} {...btn} mainsection={section.id} />
                                                        ))}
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

export const TeamsTwo = ({ section, items }) => {
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color;
    const url = '/api/delete/person';
    return (
        <>
            {/*<section style={{background:bgcolor}}>
                    <div className="container px-6 py-10 mx-auto">
                        <h1 className="text-2xl font-semibold text-center  capitalize lg:text-3xl">{section.title}</h1>
                        <p className="max-w-2xl mx-auto my-6 text-center ">
                            {section.text}
                        </p>
                        <div className="grid grid-cols-1 gap-4 mt-8 xl:mt-16 md:grid-cols-2 xl:grid-cols-3">
                            {items.map((item)=>(
                                <div key={item.id} className="flex flex-col items-center p-8 transition-colors duration-300 transform border cursor-pointer rounded-xl hover:border-transparent group hover:bg-gray-100">
                                    <Image width={400} height={400} className="object-cover w-32 h-32 rounded-full ring-4 ring-gray-300" src={links.IMG_URL + item.picture} alt={item.name}/>
                                    <h1 style={{color:txtcolor}} className="mt-4 text-lg font-semibold  capitalize group-hover:text-white">{item.name}</h1>
                                    <p style={{color:txtcolor}} className="mt-2 text-gray-500 capitalize dark:text-gray-300 group-hover:text-gray-300">{item.position}</p>
                                    <div className="flex mt-3 -mx-2">
                                        {item.social_media.map((item)=>(
                                            <div key={item.id}>
                                                <a href={item.link} target="_blank">
                                                    <Image src={links.IMG_URL + item.icon} height={20} width={20} alt={item.name} />
                                                </a>       
                                            </div>
                                        ))}
                                    </div>
                                    {/*<div className="flex items-center gap-2 py-4">
                                        <EditMember {...item} />
                                        <DeleteItems btn={true} title="Content" text="Are you sure you want to delete" ids={[item.id]} url={url} />
                                    </div>*
                                </div>
                            ))}
                        </div>
                    </div>
            </section>*/}
        </>
    )
}

export const TeamsThree = ({ section, items }) => {


    return (
        <>
            {/*<section style={{background:bgcolor}} class="relative py-20 overflow-hidden">
                <span className="absolute top-0 right-0 flex flex-col items-end mt-0 -mr-16 opacity-60">
                    <span style={{background:section.brand_color}} className="container hidden w-screen h-32 max-w-xs mt-20 transform rounded-full rounded-r-none md:block md:max-w-xs lg:max-w-lg 2xl:max-w-3xl"></span>
                </span>
                <span className="absolute bottom-0 left-0"> </span>
                <div className="relative px-16 mx-auto max-w-7xl">
                    <p style={{color:txtcolor}} className="font-medium tracking-wide uppercase">{section.title}</p>
                    <h2 style={{color:txtcolor}} className="relative max-w-lg mt-5 mb-10 text-4xl font-semibold leading-tight lg:text-5xl">{section.text}</h2>
                    <div className="grid w-full grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-4">
                        {items.map((item)=> (
                            <div key={item.id} class="flex flex-col items-center justify-center col-span-1">
                                <div className="relative p-5">
                                    <div style={{background:section.brand_color}} className="absolute z-10 w-full h-full -mt-5 -ml-5 rounded-full rounded-tr-none"></div>
                                    <img className="relative z-20 w-full rounded-full object-cover object-top" src={links.IMG_URL + item.picture} />
                                </div>
                                <div className="mt-3 space-y-2 text-center">
                                    <div className="space-y-1 text-lg font-medium leading-6">
                                        <h3>{item.name}</h3>
                                        <p className="text-blue-600">{item.position}</p>
                                    </div>
                                    <div className="relative flex items-center justify-center space-x-3">
                                        {item.social_media.map((item)=>(
                                            <div key={item.id}>
                                                <a href={item.link} target="_blank">
                                                    <Image src={links.IMG_URL + item.icon} height={20} width={20} alt={item.name} />
                                                </a>       
                                            </div>
                                        ))}
                                    </div>
                                    {/*<div className="flex items-center gap-2 py-4">
                                        <EditMember {...item} />
                                        <DeleteItems btn={true} title="Content" text="Are you sure you want to delete" ids={[item.id]} url={url} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>*/}
        </>
    )
}

export const TeamsFour = ({ section, items }) => {
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color;
    const url = '/api/delete/person';
    return (
        <>
            {/*<section className="bg-white" >
                <div style={{background:bgcolor}} class="h-[32rem]">
                    <div class="container px-6 py-10 mx-auto">
                        <h1 style={{color:txtcolor}} class="text-2xl font-semibold text-center text-gray-800 capitalize lg:text-3xl">{section.title}</h1>
                        <div className="flex justify-center mx-auto mt-6">
                            <span  style={{background:txtcolor}} className="inline-block w-40 h-1  rounded-full"></span>
                            <span style={{background:txtcolor}} className="inline-block w-3 h-1 mx-1  rounded-full"></span>
                            <span style={{background:txtcolor}} className="inline-block w-1 h-1  rounded-full"></span>
                        </div>
                        <p style={{color:txtcolor}} class="max-w-2xl mx-auto mt-6 text-center">
                            {section.text}
                        </p>
                    </div>
                </div>

                <div class="container px-6 py-16 mx-auto -mt-72 sm:-mt-80 md:-mt-96">
                    <div class="grid grid-cols-1 gap-8 mt-8 xl:mt-16 md:grid-cols-2 xl:grid-cols-3">
                        {items.map((item)=> (
                            <div key={item.id} className="flex flex-col items-center p-4 border sm:p-6 rounded-xl">
                                <Image width={400} height={400} className="object-cover w-full rounded-xl aspect-square" src={links.IMG_URL + item.picture} alt={item.name} />
                                <h1 style={{color:txtcolor}} className="mt-4 text-2xl font-semibold text-gray-700 capitalize dark:text-white">{item.name}</h1>
                                <p style={{color:txtcolor}} className="mt-2 text-gray-500 capitalize">{item.position}</p>

                                <div class="flex mt-3 -mx-2">
                                    {item.social_media.map((item)=>(
                                        <div key={item.id}>
                                            <a href={item.link} target="_blank">
                                                <Image src={links.IMG_URL + item.icon} height={20} width={20} alt={item.name} />
                                            </a>       
                                        </div>
                                    ))}
                                </div>
                                {/*<div className="flex items-center gap-2 py-4">
                                    <EditMember {...item} />
                                    <DeleteItems btn={true} title="Content" text="Are you sure you want to delete" ids={[item.id]} url={url} />
                                </div>*
                            </div>
                        ))}
                    </div>
                </div>
            </section>*/}
        </>
    )
}



export default DynamicTeams