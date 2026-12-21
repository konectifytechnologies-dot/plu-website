import {  useSetState, useDisclosure } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useProductEditor } from "../../hooks/useProductEditor"
import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, } from "@/components/ui/empty"
import { IconFolderExclamation, IconPlus, IconTrash } from '@tabler/icons-react';
import { nanoid } from "nanoid"
import { Field, FieldLabel } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"


export default function PriceVariants(){
    const [variant, setVariant] = useSetState({id:'', value:'', price:''})
    const {product, removeVariants} = useProductEditor()
    const isEmpty = product.pricing_variants.length < 1;

    return(
        <>
          {isEmpty ? 
            <div>
                <Empty className="border border-dashed">
                    <EmptyHeader>
                        <EmptyMedia variant="icon"><IconFolderExclamation  /></EmptyMedia>
                        <EmptyTitle>No Product Price variants Yet</EmptyTitle>
                        <EmptyDescription>
                            You haven&apos;t created any product price variants yet yet. Get started by creating
                             your first product.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent> 
                        <div className="flex gap-2">
                            <AddProductPriceVariant />
                        </div>
                    </EmptyContent>
                </Empty>
            </div>
            :
            <div className="grid grid-cols-4 gap-2">
                {product.pricing_variants.map((variant)=> (
                    <div key={variant.id} className="border border-blue-600 bg-blue-50 py-2 px-2 rounded-md">
                        <h6 className="font-medium text-lg font-text">{variant.value}</h6>
                        <p>Kes {variant.price}</p>
                        <Separator className="my-2" />
                        <div className="flex flex-col gap-2">
                            <AddProductPriceVariant initialData={variant} />
                            <Button type="button" className="w-full" variant="destructive" onClick={()=>removeVariants(variant.id, 'pricing_variants')}><IconTrash/>Delete</Button>
                        </div>
                    </div>
                ))}
            </div>
        }  
        </>
    )
}

export const AddProductPriceVariant = ({initialData})=> {
    const isEditmode = Boolean(initialData);
    const [open, handlers] = useDisclosure(false);
    const [variant, setVariant] = useSetState({
        id:isEditmode ? initialData.id :nanoid(), 
        value: isEditmode ? initialData.value :'', 
        price:isEditmode ? initialData.price : 0
    })
    const {product, addVariant, updateVariants} = useProductEditor()
    const btn_text = isEditmode ? 'Edit Product Variant' : 'Add Product Variant'
    

    const handleAddVariant = ()=> {
        console.log(variant);
        isEditmode ? updateVariants(initialData.id, 'pricing_variants', variant) : addVariant(variant, 'pricing_variants')
        !isEditmode && setVariant({id:nanoid(), value:'', price:''})
        isEditmode && handlers.toggle()
    } 
    
    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button><IconPlus />{btn_text}</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{btn_text}</DialogTitle>
                    <DialogDescription>
                        Add product variants e,g color, sizes etc
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4">
                    <Field>
                        <FieldLabel>Variant Value</FieldLabel>
                        <Input type="text" placeholder="e.g 16GB RAM, 1KG etc" value={variant.value} onChange={(e)=> setVariant({value:e.target.value})} />
                    </Field>
                    <Field>
                        <FieldLabel>Variant Options (enter values serparated by commas e.g red,green,blue etc)</FieldLabel>
                        <Input type="number" placeholder="e.g 15000" value={variant.price} onChange={(e)=> setVariant({price:e.target.value})} />
                    </Field>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleAddVariant}><IconPlus />{btn_text}</Button>
                </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}