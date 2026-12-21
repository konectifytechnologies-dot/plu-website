import TextElement from "../../Components/text-element";
import MediaComponent from "@/Features/Sections/Components/MediaComponent";
import HoverBtn from "@/components/ui/hoverbtn";
import UpdateProfile from "./UpdateProfile";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";

const DynamicPDfProfile = ({section})=> {
        const variants = {
            PDFProfileOne,
            
        }
        if(section.section_variant === null){
            return <PDFProfileOne section={section} />
        }
        const RenderComponent = variants[section.section_variant];
        
        return <RenderComponent section={section}/>
}


export const PDFProfileOne = ({section, items})=> {
    const params = useSnapshot(queryParamsStore)
    const {mediaQuery} = params?.state
    const template = section.section_subsections[0];
    const buttons = template.section_elements.filter(element => element.type === 'button');
    const picture = template.section_elements.find(element => element.type === 'media');
    const {bg_color, paddingBlock} = template.styles
    const title = template.section_elements.find(element => element.data.type === 'title');;
    const subtitle = template.section_elements.find(element => element.data.type === 'subtitle');;
    const text = template.section_elements.find(element => element.data.type === 'paragraph');
    
    
    
    return( 
        <>
            {<UpdateProfile {...buttons[0]} mainsection={section.id} />}
            <div style={{background:bg_color, paddingBlock:`${paddingBlock}px`}}>
                <div>
                    <div className="grid grid-cols-4 gap-2 cursor-pointer md:gap-6 md:items-center md:justify-between border-b border-slate-200 py-4">
                        <div>
                            {subtitle && <TextElement mainsection={section.id} element={subtitle} />}
                        </div>
                        <div className="col-span-2">
                            <TextElement mainsection={section.id} element={title} />
                            <TextElement mainsection={section.id} element={text} />
                            {buttons.map((btn)=>(
                                <HoverBtn key={btn.id} {...btn} mainsection={section.id} />
                            ))}
                        </div>
                        <div>
                            <MediaComponent element={picture}  mainsection={section.id}  className="object-cover object-right-top" />
                            
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DynamicPDfProfile