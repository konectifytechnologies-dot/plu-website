import TextElement from "../../Components/text-element";
import { useState, useEffect } from 'react';
import { IconChevronCompactLeft, IconChevronCompactRight,IconPointFilled, IconPoint } from '@tabler/icons-react';
import { cn } from "@/lib/utils";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { hexToHslString, updateTextElement } from "@/lib/utilFns";
import ClickSubsection from "../../Components/ClickSubsection";
import RemoveFromSection from "@/Features/Sections/Editor/Components/RemoveFromSection";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import HoverBtn from "@/components/ui/hoverbtn";
import AddCaseStudy from "./AddcaseStudy";

const DynamicProjects = ({section, items})=> {
    const template = section.section_subsections[0]
    const variants = {
        ProjectsVariantOne,
        ProjectsVariantTwo,
        ProjectsVariantThree
    }

     if(section.section_variant === null){
        return <ProjectsVariantOne section={section} template={template} projects={items} />
     }
    const RenderComponent = variants[section.section_variant];
        
    return <RenderComponent section={section} template={template} projects={items} />
}

const ProjectsVariantOne = ({section, template, projects}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery, siteid, editortab } = params?.state
    const isMobile = mediaquery === 'mobile';
    const title = template.section_elements.find(element => element.data.type === 'title');
    const paragraph = template.section_elements.find(element => element.data.type === 'paragraph');
    const button = template.section_elements.find(element => element.type === 'button');
    const media = template.section_elements.find(element => element.type === 'media' )
    const url = '/api/delete/project';
    const query = ['FEATURED_PROJECTs', {id:section.id}]
    return(
        <>
            {projects.map((item)=> {
                const image = {
                    id:media.id,
                    content:null,
                    section_id:template.id,
                    mobileStyles:media.mobileStyles,
                    styles:media.styles,
                    type:'media',
                    data: {url:item.picture, alt:media.data.alt, link: `#`, filetype:media.data.filetype}
                }
                const setHeight = editortab === 'section';
                const height = isMobile ? template.mobileStyles.height + 'vh' || '35vh' : template.styles.height + 'vh' || '35vh';
                const border = template.styles.border ?? false
                const borderWidth = template.styles.borderWidth ?? '1' + 'px';
                const borderColor  =  (template.styles.borderColor ?? '#121212')
                const cardStyles = {
                    display:'flex', 
                    backgroundColor:template.styles.bg_color,
                    flexDirection:isMobile  ? template.mobileStyles.flexDirection ?? 'row' : template.styles.flexDirection ?? 'row',
                    gap:isMobile ? (template.mobileStyles.gap ?? '1') + 'rem' : (template.styles.gap ?? '1') + 'rem',
                    paddingBlock:isMobile  ? (template.mobileStyles.paddingBlock ?? '1') + 'px' : (template.styles.paddingBlock ?? '1' )+ 'px' , 
                    paddingInline:isMobile  ? (template.mobileStyles. paddingInline ?? '1') + 'px' : (template.styles. paddingInline ?? '1') + 'px',
                    alignItems : isMobile  ? template.mobileStyles.alignItems ?? 'center' : template.styles.alignItems ?? 'center',
                    justifyContent:isMobile  ? template.mobileStyles.justifyContent ?? 'normal' : template.styles.justifyContent ?? 'normal',
                    backgroundColor:template.styles.bg_color,
                    marginTop: (isMobile  ? template.mobileStyles.marginTop ?? '0' : template.styles.marginTop ?? '0') + 'px',
                    borderRadius:  isMobile  ? (template.mobileStyles.borderRadius ?? '0') + 'px'  : (template.styles.borderRadius ?? '0' )+ 'px' ,
                    height:setHeight ? 'fit-content' : 'auto', 
                    maxHeight:height,
                    minHeight:height,
                    [border] : `${borderWidth}  solid`,
                    borderColor,                           
                }

                return(
                    <>
                        <div key={item.id}>
                            <ClickSubsection  id={section.id} subsectionid={template.id}>
                                <div style={cardStyles}>
                                        {media && 
                                            <div>
                                                <MediaComponent element={image} mainsection={template.section_id} />
                                            </div>
                                        }
                                    <div>
                                    {title && <TextElement mainsection={template.section_id} element={updateTextElement(title, item.title)} />}
                                    {paragraph && <TextElement mainsection={template.section_id} element={updateTextElement(paragraph, item.snippet)} />}
                                    <HoverBtn  {...button} mainsection={template.section_id} />
                                    </div>                      
                                </div>
                            </ClickSubsection>
                            <div className="flex items-center gap-2">
                                <AddCaseStudy initialData={item} />
                                <RemoveFromSection section={section} id={item.id} query={query} />
                            </div>
                        </div>
                    </>
                )
            })}
        </> 
        
    )
}

const ProjectsVariantTwo = ({section, projects}) => {
    return(
        <>

        </>
    )
}

const ProjectsVariantThree = ({section, projects}) => {
    const params = useSnapshot(queryParamsStore)
    const {mediaquery} = params?.state
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const media = section.section_elements.filter(element => element.type === 'media');
    const {bg_color, type, opacity, alignItems, paddingBlock, imgurl} = section.styles
    const url = '/api/delete/project';
    const groupsCount = projects.length;
    const [currentGroup, setCurrentGroup] = useState(0);
    const isMobile = mediaquery === 'mobile';

    const nextSlide = () => {
        setCurrentGroup(prev => (prev + 1) % groupsCount);
    };
    const prevSlide = () => {
        setCurrentGroup(prev => (prev - 1 + groupsCount) % groupsCount);
    };

    useEffect(() => {
        const autoplayDelay = 6000;
        const autoplayTimer = setInterval(() => {
          nextSlide();
        }, autoplayDelay);
    
        // Clear the interval when the component is unmounted or groupsCount changes
        return () => clearInterval(autoplayTimer);
    }, [groupsCount]);
    const activeProject = projects[currentGroup];
    const itemWidthClass = 'w-full';
    const desktopStyles = {
        background:section.styles.bg_color,
        paddingBlock:section.styles.paddingBlock + 'em'
    }

    return(
        <>
             <section style={desktopStyles}>
                <div className="md:mx-auto md:max-w-6xl md:px-0">
                <div className={cn("flex items-center justify-between px-4 md:px-0", isMobile && 'flex-col items-start')}>
                    <TextElement element={textelements[0]} />
                    <div>
                    <TextElement element={textelements[1]} />
                    <TextElement element={textelements[2]} />
                    <TextElement element={textelements[3]} />
                    </div>
                </div>
                
                <div className="relative mt-8">
                    <div className="overflow-hidden px-4 md:px-14">
                    <div 
                        className="transition-opacity duration-500 ease-in-out"
                        // Optionally, add a key to help React re-render when activeProject changes
                        key={activeProject.id}
                    >
                        <div className={`flex-none ${itemWidthClass}`}>
                        <div className={cn('overflow-hidden flex items-center  h-full md:border-r border-input', isMobile && 'items-center flex-col')}>
                                <img
                                    src={activeProject.picture}
                                    alt={activeProject.title}
                                    className="border border-input w-[650px]"
                                />
                            <div className="p-4">
                                <h2
                                    style={{ fontFamily: `${textelements[0].styles.fontFamily}` }}
                                    className="text-lg font-bold mb-1"
                                >
                                    {activeProject.title}
                                </h2>
                                {activeProject.subtitle && (
                                    <h3 className="text-md font-semibold text-gray-700 mb-2">
                                    {activeProject.subtitle}
                                    </h3>
                                )}
                                <p
                                    style={{ fontFamily: `${textelements[2].styles.fontFamily}` }}
                                    className="text-gray-600 text-lg"
                                >
                                    {activeProject.snippet}
                                </p>
                            </div>
                        </div>
                        </div>
                    </div>
                        <div className="flex items-center gap-2 justify-center mx-auto">
                            {projects.map((dot,index)=> {
                                const isActive = dot.id === activeProject.id
                                return(
                                    <div key={index}>
                                        {isActive ? <IconPointFilled stroke={1.2} size={48} /> : <IconPoint stroke={1.2} size={48} />}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute cursor-pointer hidden md:flex left-0 md:-left-12 top-1/2 transform -translate-y-1/2 hover:bg-gray-100 focus:outline-none"
                    >
                    <IconChevronCompactLeft stroke={1.2} size={88} />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute hidden cursor-pointer md:flex right-0 md:-right-14 top-1/2 transform -translate-y-1/2 hover:bg-gray-100 focus:outline-none"
                    >
                    <IconChevronCompactRight stroke={1.2} size={88} />
                    </button>
                </div>
                </div>
            </section>
        </>
    )
}

export default DynamicProjects