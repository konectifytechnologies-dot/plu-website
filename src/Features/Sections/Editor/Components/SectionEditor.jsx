import SectionBackground from "./SectionBackground"
import ElementEditor from "./ElementEditor"
import { queryParamsStore } from "@/stores/queryParamsStore"
import SectionMediaEditor from "./SectionMediaEditor"
import ButtonEditor from "../Forms/ButtonEditor"
import AddProduct from "../../Preview/Variants/DisplayProducts/AddProduct"
import { useSnapshot } from "valtio"

export default function SectionEditor(){
    const params = useSnapshot(queryParamsStore);
    const {editortab} = params?.state;

    const editorComponents = {
        section:SectionBackground,
        element:ElementEditor,
        media:SectionMediaEditor,
        button:ButtonEditor,
        //logolist:LogoListEditor,
        addproduct:AddProduct
    } 
    
    if(editortab === null || editortab === undefined){
        return <></>
    }
    const RenderComponent = editorComponents[editortab];
    
    return <RenderComponent  />   
}