import { Input } from "@/components/ui/input";
import { useWebsiteData } from "../../hooks/usePersistentWebsiteData";


export default function Websitename(){
    const {store, updateField} = useWebsiteData();

    return(
        <>

           <div>
            <div className="py-4">
                <h2 className="font-bebas text-primary text-2xl">Website Name</h2>
                <h6 className="font-figtree text-base font-medium">Give your website a name</h6>
            </div>
            <Input 
                type="text" 
                value={store.data.websitename} 
                autoFocus  
                onChange={(e)=> updateField('data.websitename', e.target.value)} 
            />
           </div>
        </>
    )
}