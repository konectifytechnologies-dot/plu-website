import DeleteItems from "@/Components/Form/DeleteItems"
import Editcasestudy from "@/Features/Sections/Editor/Templates/Casestudies/Editcasestudy"
import Sectiontitletext from "@/Components/shadcn-ui/Sectiontitletext";
import Sectiontitle from "@/Components/Reusable/SectionTitle";
import links from "@/lib/globalinks";
import HoverBtn from "@/components/ui/hoverbtn";

export const FeaturedProjectOne = ({section, items})=> {
    const url = '/api/delete/project';
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color
    return(
        <>
            <section style={{background:bgcolor}}>
                <Sectiontitletext alignment="centered">
                    <Sectiontitle title={section.title} subtitle={section.subtitle} text={section.text} />
                </Sectiontitletext>
                <div className="relative items-center w-full py-12 mx-auto max-w-7xl">
                    {<div className="grid w-full grid-cols-1 gap-2 mx-auto lg:grid-cols-3">
                        {items.map((item)=> (
                            <div className="p-6" key={item.id}>
                                <img className="object-cover object-center w-full mb-8 lg:h-48 md:h-36 rounded-xl" src={links.IMG_URL + item.picture} alt={item.title} />
                                <h1 className="mx-auto mb-8 text-xl font-semibold font-title leading-none tracking-tighter text-neutral-600 lg:text-xl">{item.title}</h1>
                                <p className="mx-auto text-base leading-relaxed text-gray-500">{item.snippet}</p>
                                <div className="mt-4">
                                    <a href="#" className="inline-flex items-center mt-4 font-semibold text-blue-600 lg:mb-0 hover:text-neutral-600" title="read more"> Read More » </a>
                                </div> 
                                <div className="flex items-center gap-2 py-4">
                                    <Editcasestudy {...item} />
                                    <DeleteItems btn={true} title="Projects" text="Are you sure you want to delete this content" ids={[item.id]} url={url} />
                                </div>          
                            </div>
                    ))}
                    </div>}
                </div>
            </section>
        </>
    )
}

export const FeaturedProjectTwo = ({section, items})=> {
    const url = '/api/delete/project';
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color
    return(
        <>
        <section>
            {/*<Sectiontitletext alignment="centered">
                <Sectiontitle title={section.title} subtitle={section.subtitle} text={section.text} />
            </Sectiontitletext>*/}
            {items.map((item)=> (
                <div key={item.id} className="py-4">
                    <div className="relative h-[50vh] overflow-hidden  mb-4 border border-slate-200 rounded-lg">
                        <div aria-hidden="true" className="absolute w-full h-full">
                            <img  className="absolute w-full h-full object-cover" src={links.IMG_URL + item.picture}/>
                        </div>
                        <div  className="absolute bottom-0 right-0 w-[30vw] lg:py-8 py-4">
                            <div style={{background:bgcolor}} className="py-2 px-4 rounded-md">
                                <h1 style={{color:txtcolor}} className="scroll-m-20 text-lg  font-extrabold tracking-tight lg:text-xl">
                                    {item.title}
                                </h1>
                                <p style={{color:txtcolor}} className="text-base py-4">
                                    {item.snippet}
                                </p>
                                {section.section_buttons.map(btn=>( 
                                    <HoverBtn key={btn.id} bgcolor={btn.bg_color} txtcolor={btn.text_color} text={btn.label} link={`/${btn.url}`} />
                                ))}
                                <div className="flex items-center gap-2 py-4">
                                    <Editcasestudy {...item} />
                                    <DeleteItems btn={true} title="Projects" text="Are you sure you want to delete this content" ids={[item.id]} url={url} />
                                </div> 
                            </div>
                        </div>
                    </div>    
                </div>
            ))}
            
        </section>
        </>
    )
}