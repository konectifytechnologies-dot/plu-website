import { useWebsiteData } from "../../hooks/usePersistentWebsiteData"
import TextInput from "@/components/ui/textinput"

export default function AboutWebsite(){
    const {store, updateField} = useWebsiteData();
    const setDescription = (value) => {
        updateField('data.about', value)
    }

    return(
        <>
        <div>
            <div className="py-4">
                <h2 className="font-bebas text-primary text-2xl">About/Description</h2>
                <h6 className="font-figtree text-base font-medium">Write a Short Description About Your Business</h6>
            </div>
            <TextInput maxLength="155" value={store.data.about} setValue={(value)=>setDescription(value)} />
        </div>
        </>
    )
}

const GenerateWithAI = ()=> {
    const {store, updateField} = useWebsiteData();
    
    return(
        <>

        </>
    )
}