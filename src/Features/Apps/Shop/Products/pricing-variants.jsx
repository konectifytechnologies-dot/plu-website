import { FieldArray } from "formik";
import { nanoid } from "nanoid";
import { useState } from "react";
import {  Dialog, 
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog";
  import { Button } from "@/components/ui/button";
  import { IconPlus, IconPencil, IconTrash } from "@tabler/icons-react";
  import { Label } from "@/components/ui/label";
  import { Input } from "@/components/ui/input";
  import { Separator } from "@/components/ui/separator";
  import { useDisclosure } from "@mantine/hooks";
 

const AddPriceVariants = ({values, setFieldValue, handleChange, handleBlur})=> {
    const [open, handlers] = useDisclosure(false);

  const [editingIndex, setEditingIndex] = useState(null);
  const [item, setItem] = useState({
    id: '',
    title: '',
    price: '',
  });
  const handleOpenAdd = () => {
    setEditingIndex(null);
    setItem({
      id: nanoid(),
      title: '',
      price: '',
    });
    handlers.toggle()
  };

  const handleOpenEdit = (variant,index) => {
    setEditingIndex(index);
    setItem(variant);
    handlers.toggle()
  };

const handleSave = () => {
    const updatedVariants = [...values.price_variants];
    if (editingIndex !== null) {
      updatedVariants[editingIndex] = item;
    }
    else {updatedVariants.push(item);}
    setFieldValue('price_variants',updatedVariants);
    setEditingIndex(null);

    setItem({
      id: '',
      title: '',
      price: '',
    });

  }

  const handleDelete = (index) => {
    const updated =
      values.itinerary.filter(
        (_, i) => i !== index
      );

    setFieldValue('price_variants',updated);
  };

    return(
        <>
            <FieldArray name="price_variants">
                {({push, remove})=> (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold">Price Variants</h3>
                                <p className="text-sm text-muted-foreground">Add Price variants for this package</p>
                            </div>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>

              <DialogTrigger asChild>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleOpenAdd}
                >
                  <IconPlus size={16} />
                  Add Price Variant
                </Button>

              </DialogTrigger>

              <DialogContent className="w-[85vw] max-w-none overflow-hidden px-4 md:w-175">

                <DialogHeader>

                  <DialogTitle>

                    {editingIndex !== null ? 'Edit Itinerary' : 'Add Itinerary'}

                  </DialogTitle>

                  <DialogDescription>

                    {editingIndex !== null ? 'Update itinerary item' : 'Add itinerary to this package'}

                  </DialogDescription>

                </DialogHeader>

                <div className="no-scrollbar max-h-[60vh] overflow-y-auto px-2">

                  <div className="space-y-6 py-4">

                    {/* Title */}
                    <div className="space-y-2">

                      <Label>Title</Label>
                      <Input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          setItem({...item, title:e.target.value,})
                        }
                        placeholder="e.g Arrival & Hotel Check-in"
                      />

                    </div>

                    {/* Description */}
                    <div className="space-y-2">

                      <Label>Cost/Price</Label>

                      <Input
                        type="text"
                        value={item.price}
                        onChange={(e) =>
                          setItem({...item, price:e.target.value,})
                        }
                      />

                    </div>

                  </div>

                </div>

                <DialogFooter>

                  <Button
                    type="button"
                    onClick={()=> {
                        handleSave()
                        editingIndex !== null && handlers.toggle()
                    }}
                    className="w-full"
                  >

                    {editingIndex !== null ? 'Update Price Variant' : 'Add Price Variant'}

                  </Button>

                </DialogFooter>

              </DialogContent>

            </Dialog>                           
            </div>
                {values.price_variants.length === 0 && (
                    <div className="rounded-2xl border border-dashed p-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        No itinerary items added yet
                    </p>
                    </div>
                )}
                <div className="space-y-4">
                    
                        {values.price_variants.map((variant, index)=> (
                            <div >
                               <div key={variant.id} className="border border-blue-600 bg-white-light rounded-md p-3">
                                    <h6>{variant.title}</h6>
                                    <Label>{values.currency || 'Ksh'} {variant.price}</Label>
                                    <Separator className="my-3" />
                                    <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="outline"
                                            onClick={() =>handleOpenEdit(variant,index)}
                                        >
                                            <IconPencil size={16}/>
                                        </Button>
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="destructive"
                                            onClick={() =>handleDelete(index)}
                                        >
                                            <IconTrash size={16} />
                                        </Button>
                                    </div>
                                </div>
                                
                            </div>
                        ))}
                </div>
    </div>
                )}
            </FieldArray>
        </>
    )
}

export default AddPriceVariants