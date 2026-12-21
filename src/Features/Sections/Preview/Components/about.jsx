import TextElement from "./text-element"
import { cn } from "@/lib/utils";
import EditContentElement from "../../Editor/Components/EditContentElement";

export default function About({section}){
    const {bg_color, opacity, type, imgurl, alignItems, gridCols, paddingBlock} = section.styles
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const content = section.section_elements.find(element => element.type === 'content');
    const hasBgImg = type === 'image';
    

    return(
        <>
        <section className={cn('', hasBgImg && 'relative h-[65vh]')} style={{background: !hasBgImg && bg_color}}>
            {hasBgImg && <img src={imgurl} className="w-full h-full absolute object-cover object-top" />}
            {hasBgImg && <div style={{background:bg_color, opacity}} className="absolute inset-0" />}
            <div className={cn('', hasBgImg && 'absolute inset-0 z-10')}>
                <div className="mx-auto max-w-6xl container" style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems}}>
                    {textelements.map((element)=> (
                        <TextElement key={element.id} element={element} />
                    ))} 
                    
                </div>
            </div>
        </section>
        </>
    )
}

