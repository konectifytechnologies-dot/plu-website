import { Input } from "@/components/shadcn-ui/shad-input"
import { useRouter } from "next/router"
import { useQueryClient } from "@tanstack/react-query"
import { Field, FieldLabel } from "@/components/shadcn-ui/field"
import { TagInput } from "@/components/Reusable/TagInput"


export default function Variant({id, label, options}){
    const router = useRouter();
    const queryClient = useQueryClient()
    const [name, setName] = useState(label)
    const [list, setList] = useState(options)
    

    /*const editvariant = async()=> {
        if(productID){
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
            handlers.applyWhere(
                (item) => item.id === id, (item)=>({
                    id, 
                    label:variant.label, 
                    options:variant.options, 
                })
            )
        }
        
        

    }

    const deletevariant = async()=> {
        if(productID){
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
        }
    }*/

    return(
        <>
            <div>
                <Field>
                    <FieldLabel>{label}</FieldLabel>
                    <Input type="text" value={name} onChange={(e)=> setName(e.target.value)} />
                </Field>
                <div>
                    <Field>
                        <FieldLabel>Variant Options (enter values serparated by commas e.g red,green,blue etc)</FieldLabel>
                        <TagInput 
                            tags={variant.options} 
                            setTags={(newTags)=> {
                                setVariant({options:newTags})
                            }} 
                            className='w-full'
                            placeholder="e.g red,green,blue etc"
                            label="Product Variants" 
                        /> 
                    </Field>
                </div>
            </div>
            {/*<div className="grid grid-cols-3 gap-2 items-center border-b py-2">
                <div>
                    <label className="text-sm font-text text-muted-foreground">Name</label>
                    <Input placeholder="e.g size, colors, RAM etc" value={variant.label} onChange={(e)=>setVariant({label:e.currentTarget.value})} />
                </div>
                <div className="">
                    <label className="text-muted-foreground font-text text-sm">Enter the variations serparated by commas</label>
                    <TagsInput data={[]} value={variant.options} onChange={(value)=>setVariant({options:value})} />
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
            </div>*/}
        </>
    )
}