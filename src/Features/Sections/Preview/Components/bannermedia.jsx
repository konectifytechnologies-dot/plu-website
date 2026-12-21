import { MoveRight } from "lucide-react";
export default function Bannermedia({section}){
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color
    const isImg = section.media_type === 'picture';

    return(
        <>
            <div style={{background:bgcolor}} className="relative overflow-hidden py-24 lg:py-32">
                <div className="container">
                    <div className="max-w-2xl text-center container mx-auto">
                        <p style={{color:txtcolor}}>{section.subtitle}</p> 
                        {/* Title */}
                        <div className="mt-5 max-w-2xl">
                            <h1 style={{color:txtcolor}} className="scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl">
                                {section.title}
                            </h1>
                        </div>
                        <div className="mt-5 max-w-3xl">
                            <p style={{color:txtcolor}} className="text-xl text-muted-foreground">
                                {section.text}
                            </p>
                        </div>
                        <div className="mt-8 gap-3 flex justify-center">
                            {section.section_buttons.map(btn=>(
                                <a href="#" key={btn.id} style={{background:btn.bg_color, color:btn.text_color}} className="px-6 py-4 w-fit flex items-center gap-2 rounded-md border border-black bg-white text-black text-sm hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] transition duration-200">
                                    <span className="font-text font-medium">{btn.label}</span>
                                    <MoveRight strokeWidth={1} size={18} />
                                </a>
                            ))}
                        </div>
                    </div> 
                    <div className="mt-10 relative max-w-5xl mx-auto">
                        {isImg && 
                            <img
                                src={section.media_url ?? 'https://placehold.co/1024x480'}
                                className="rounded-xl"
                                alt="Image Description"
                                width={1920}
                                height={1080}
                            />
                        }
                       {section.media_type === 'video' && 
                        <div className="size-full h-[60vh] border-2 border-white rounded-2xl overflow-hidden isolate z-[1] relative">
                            <iframe
                                src={section.media_url}
                                className="h-full size-full rounded-2xl"
                                allowFullScreen
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            ></iframe>
                        </div>}
                        
                    </div>
                </div>
            </div>
        </>
    )
}