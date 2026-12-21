import { Input } from "@/components/ui/input"
import { Pencil, Trash } from "lucide-react"
import { useContext, useState } from "react"
import { ProductFormContext } from "../Contexts/ProductFomContext"
import { TagsInput, Loader } from "@mantine/core"
import { Button } from "@/components/ui/button"
import { useDisclosure, useSetState } from "@mantine/hooks"
import { useRouter } from "next/router"
import { useQueryClient } from "@tanstack/react-query"


export default function ProductFeature({id, title, value}){
    const router = useRouter();
    const queryClient = useQueryClient()
    const {productID} = router.query;
    const {productFeatures, featuresHandlers, updatevariant, removevariant} = useContext(ProductFormContext)
    const [variant, setVariant] = useSetState({id, title, value})
    const [opened, {close, open}] = useDisclosure(true)
    const [deleting, setDeleting] = useState(false);
    const [updating, setUpdating] = useState(false)
  

    const editvariant = async()=> {
        featuresHandlers.applyWhere(
            (item) => item.id === id, (item)=>({
                id,
                title:variant.title,  
                value:variant.value, 
            })
        )
        /*if(productID){
            setUpdating(true)
            //const params = {id, label:variant.label, options:variant.options.join(',')}
            const data = await updatevariant({id, productID, label:variant.label, options:variant.options.join(',')})

            if(data.code === 3){
                setUpdating(false)
                console.log(data)
            }else{
                queryClient.invalidateQueries(['single-product', {id:productID}])
                setUpdating(false)
            }
        }else{
           
        }*/
        
        

    }

    const deletevariant = async()=> {
        const index = productFeatures.findIndex(item => item.id === id)
        featuresHandlers.remove(index);
        /*if(productID){
            setDeleting(true)
            const data = await removevariant(variant)
            if(data.code === 3){
                setDeleting(false)
                console.log(data)
            }else{
                queryClient.invalidateQueries(['single-product', {id:productID}])
                setDeleting(false)
            }
        }else{
            const index = variants.findIndex(item => item.id === id)
            handlers.remove(index);
        }*/
    }

    return(
        <>
            <div className="grid grid-cols-3 gap-2 items-center border-b py-2">
                <div>
                    <label className="text-sm font-text text-muted-foreground">Variant Title</label>
                    <Input placeholder="e.g size, colors, RAM etc" value={variant.title} onChange={(e)=>setVariant({title:e.currentTarget.value})} />
                </div>
                <div>
                    <label className="text-sm font-text text-muted-foreground">Feature Text Price</label>
                    <Input placeholder="e.g size, colors, RAM etc" value={variant.value} onChange={(e)=>setVariant({value:e.currentTarget.value})} />
                </div>
                <div>
                    <div className="text-white">buttons</div>
                    <div className="flex items-center gap-2">
                        <Button className="flex items-center gap-2" type="button" onClick={editvariant} >
                            {!updating ? 
                                <>
                                    <Pencil size={18} />
                                    <span className="text-sm font-text">Save</span>
                                </>
                                :
                                <>
                                <span className="flex items-center gap-2">Loading <Loader size="sm" color="green"/></span>
                                </>
                            }
                        </Button>
                        <Button  className="flex items-center gap-2" variant="destructive" type="button" onClick={deletevariant}>
                            {!deleting ? 
                                <>
                                    <Trash size={18} />
                                    <span className="text-sm font-text">Delete</span>
                                </>
                                :
                                <>
                                <span className="flex items-center gap-2">Loading <Loader size="sm" color="green"/></span>
                                </>
                            }
                        </Button>
                    </div>
                </div>
            </div>
        </>
    )
}