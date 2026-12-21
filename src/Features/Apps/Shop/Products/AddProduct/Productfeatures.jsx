import { useContext } from "react"
import { useListState, useSetState, useDisclosure, randomId } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useRouter } from "next/router"


export default function ProductFeatures(){
    const router = useRouter();
    const {isOnsale} = router.query;
    const [opened, {open, close}] = useDisclosure(false);
    const {productFeatures, featuresHandlers} = useContext(ProductFormContext)
    const [feature, setFeature] = useSetState({id:'', title:'', value:''})


    const addFeature = ()=> {
        try{
            featuresHandlers.append({id:randomId(), title:feature.title, value:feature.value});
            setFeature({id:'', title:'', value:''})
        }catch(error){
            console.log(error)
        }
    }

    return(
        <>
            <Button variant="outline" type="button" className="flex items-center gap-2 text-blue-900" onClick={open}>
                <Plus />
                <span>Add Feature</span>
            </Button>
            {/*<Modal opened={opened} onClose={close} title="Add Product Price Variant">
                <form action="#">
                    <div>
                        <label>Feature Title</label>
                        <Input  value={feature.title} onChange={(e)=>setFeature({title:e.currentTarget.value})} />
                    </div>
                    <div className="py-4">
                        <label>Feature Text: </label>
                        <Input  value={feature.value} onChange={(e)=>setFeature({value:e.currentTarget.value})} />
                    </div>              
                    <Submitbtn text="Add Variant" icon={<Plus />} type="button" btnfn={addFeature} />
                </form>
            </Modal>*/}
        </>
    )
}