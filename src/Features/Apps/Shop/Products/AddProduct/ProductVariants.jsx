import { useListState, useSetState, useDisclosure, randomId } from "@mantine/hooks"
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
import { IconFolderExclamation, IconPencil, IconPlus, IconTrash } from '@tabler/icons-react';
import { nanoid } from "nanoid"
import { Field, FieldLabel } from "@/components/ui/field"
import { TagInput } from "@/components/reusable/taginput"
import { Separator } from "@/components/ui/separator"
import { FieldArray } from "formik"
import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Layers, Plus, Edit2, Trash2 } from "lucide-react"


export default function Productvariants({values, setFieldValue, handleChange, handleBlur}){
    //const {product, removeVariants} = useProductEditor()
    const isEmpty = values.features < 1;
    const [editingIndex, setEditingIndex] = useState(null);
    const [open, handlers] = useDisclosure(false);

    const [item, setItem] = useState({
        id: '',
        title: '',
        value: [],
    });

     const handleOpenAdd = () => {
        setEditingIndex(null);
        setItem({
          id: nanoid(),
          title: '',
          value: [],
        });
        handlers.toggle()
      };
    
      const handleOpenEdit = (item,index) => {
        setEditingIndex(index);
        setItem(item);
        handlers.toggle()
      };
    
    const handleSave = () => {
        const updatedItinerary = [...values.features];
        if (editingIndex !== null) {
          updatedItinerary[editingIndex] = item;
        }
        else {updatedItinerary.push(item);}
        setFieldValue('features',updatedItinerary);
        setEditingIndex(null);
    
        setItem({
          id: '',
          title: '',
          value: [],
        });
    
      }

    const handleDelete = (index) => {
        const updated =
        values.features.filter(
            (_, i) => i !== index
        );


        setFieldValue('features',updated);
    };

    return(
        <>
            <FieldArray name="features">
                {({push, remove})=> (
                 <div className="w-full rounded-xl my-2 border border-border bg-card p-6 shadow-sm">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-border">
                        <div className="flex items-center gap-2">
                            <Layers className="h-5 w-5 text-primary" />
                            <h2 className="text-base font-semibold text-foreground">Product Variants / Features</h2>
                        </div>
                        <button
                            type="button"
                            onClick={handleOpenAdd}
                            className="inline-flex items-center cursor-pointer gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Add Option
                        </button>             
                    </div>
                {values.features.length === 0 && (
                    <div className="rounded-2xl border border-dashed p-8 text-center">
                        <p className="text-sm font-figtree text-gray-500 text-center py-6">
                            No variants added yet. (e.g., Size, Color, Material)
                        </p>
                    </div>
                )}
                <div className="space-y-3">
                    {values.features.map((variant, index)=> {
                        return(
                            <div
                                key={variant.id}
                                className="flex items-center justify-between p-3.5 bg-gray-50 rounded-lg border border-gray-200"
                            >
                                <div className="space-y-1">
                                    <span className="text-sm font-medium font-figtree py-2 text-gray-900">{variant.title}</span>
                                    <div className="flex flex-wrap gap-1.5">
                                    {variant.value.map((val, vIdx) => (
                                        <span
                                            key={vIdx}
                                            className="inline-flex items-center px-2 py-0.5 rounded bg-white border border-gray-200 text-xs text-gray-600 font-medium"
                                        >
                                        {val}
                                        </span>
                                    ))}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() =>handleOpenEdit(variant,index)}
                                        className="p-1.5 text-gray-500 hover:text-indigo-600 rounded-md hover:bg-white transition-colors"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(index)}
                                        className="p-1.5 text-red-600 hover:text-red-600 rounded-md hover:bg-white transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
                )}
            </FieldArray> 
            <VariantDialogModal 
                open={open}
                item={item}
                setItem={setItem}
                editingIndex={editingIndex}
                handleSave={handleSave}
                onClose={()=>handlers.toggle()} 
            />
        </>
    )
}

export const VariantDialogModal = ({open, item, setItem, editingIndex, handleSave, onClose})=> {

    return(
        <>
    <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="w-[85vw] max-w-none overflow-hidden px-4 md:w-175">
            <DialogHeader>
                <DialogTitle className="text-base font-semibold text-gray-900">{editingIndex !== null ? 'Edit Product Variant' : 'Add Product Variant'}</DialogTitle>
            </DialogHeader>
            <div className="no-scrollbar max-h-[60vh] overflow-y-auto px-2">
                <div className="space-y-6 py-4">
                    {/* Title */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Variant Title</label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) =>
                          setItem({...item, title:e.target.value,})
                        }
                        placeholder="e.g Colors, Sizes etc"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium font-figtree text-gray-700 mb-1">Variant Options (serparated by commas)</label>
                      {<TagInput 
                            tags={item.value} 
                            setTags={(newTags)=> {
                                setItem({...item,value:newTags,})
                            }} 
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="e.g red,green,blue etc"
                            label="Product Variants" 
                        />}
                    </div>
                  </div>
                </div>

                <DialogFooter className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                        Cancel
                </button>
                  <button
                    type="button"
                    onClick={()=> {
                        handleSave()
                        editingIndex !== null && onClose()
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >

                    {editingIndex !== null ? 'Update Product Variant' : 'Add Product Variant'}

                  </button>
                </DialogFooter>
              </DialogContent>
    </Dialog>
        </>
    )
}
