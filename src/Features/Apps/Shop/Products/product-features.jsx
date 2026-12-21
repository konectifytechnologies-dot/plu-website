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
  import QuillTextEditor from "@/components/reusable/quilltexteditor";
  import { useDisclosure } from "@mantine/hooks";
  import {  Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger, } from "@/components/ui/accordion";
  import CustomModal from "@/components/reusable/custom-modal";

const AddProductFeatures = ({values, setFieldValue, handleChange, handleBlur})=> {
    const [open, handlers] = useDisclosure(false);
    
  const [editingIndex, setEditingIndex] = useState(null);
  const [item, setItem] = useState({
    id: '',
    title: '',
    description: '',
  });
  const handleOpenAdd = () => {
    setEditingIndex(null);
    setItem({
      id: nanoid(),
      title: '',
      description: '',
    });
    handlers.toggle()
  };

  const handleOpenEdit = (itinerary,index) => {
    setEditingIndex(index);
    setItem(itinerary);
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
      description: '',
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
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-lg font-semibold">Itinerary</h3>
                                <p className="text-sm text-muted-foreground">Add itinerary items for this package</p>
                            </div>
                            <div>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleOpenAdd}
                              >
                                <IconPlus size={16} />
                                Add Itinerary
                              </Button>
                            </div>
                            <CustomModal isOpen={open} title={editingIndex !== null? 'Edit Itinerary': 'Add Itinerary'} text={editingIndex !== null? 'Update itinerary item': 'Add itinerary to this package'} onClose={()=>handlers.close()}>
                                <div>
                                  <div className="no-scrollbar max-h-[60vh] overflow-y-auto px-2">
                                    <div className="space-y-6 py-4">
                                      <div className="space-y-2">
                                        <Label>Itinerary Title</Label>
                                        <Input
                                          type="text"
                                          value={item.title}
                                          onChange={(e) =>
                                            setItem({...item, title:e.target.value,})
                                          }
                                          placeholder="e.g Arrival & Hotel Check-in"
                                        />

                                      </div>
                                      <div className="space-y-2">
                                        <Label>Itinerary Description</Label>
                                        <QuillTextEditor
                                          value={
                                            item.description
                                          }
                                          onChange={(value) =>
                                            setItem({ 
                                              ...item,
                                              description:value,
                                            })
                                          }
                                          placeholder="Describe this itinerary"
                                        />
                                      </div>
                                    </div>
                                </div>
                                <Button
                                  type="button"
                                  onClick={()=> {
                                      handleSave()
                                      editingIndex !== null && handlers.toggle()
                                  }}
                                  //className="w-full"
                                >
                                  {editingIndex !== null ? 'Update Itinerary' : 'Add Itinerary'}
                                </Button>
                                </div>
                            </CustomModal>
                                     
            </div>
                {values.features.length === 0 && (
                    <div className="rounded-2xl border border-dashed p-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        No itinerary items added yet
                    </p>
                    </div>
                )}
                <div className="space-y-4">
                    <Accordion
                        type="single"
                        collapsible
                    >
                        {values.features.map((feature, index)=> (
                            <div className="grid border border-input rounded-md py-2 px-2 grid-cols-4 justify-between gap-4">
                                <AccordionItem key={feature.title} value={feature.title} className="col-span-3">
                                    <AccordionTrigger>{feature.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <div  dangerouslySetInnerHTML={{ __html: feature.description }}  />
                                    </AccordionContent>
                                </AccordionItem>
                                <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="outline"
                                            onClick={() =>handleOpenEdit(feature,index)}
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
                        ))}
                    
                    </Accordion>
                </div>
    </div>
                )}
            </FieldArray>
        </>
    )
}

export default AddProductFeatures