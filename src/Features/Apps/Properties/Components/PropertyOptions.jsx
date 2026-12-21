import { FieldArray } from "formik";
import { nanoid } from "nanoid";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
  import { Button } from "@/components/ui/button";
  import { IconPlus, IconPencil, IconTrash } from "@tabler/icons-react";
  import { Label } from "@/components/ui/label";
  import { Input } from "@/components/ui/input";
  import { useDisclosure } from "@mantine/hooks";
 import options from "@/lib/propertyOptions";
  import CustomModal from "@/components/reusable/custom-modal";
import { Separator } from "@/components/ui/separator";

const PropertyOptions = ({values, setFieldValue, handleChange, handleBlur})=> {
    const [open, handlers] = useDisclosure(false);
    
  const [editingIndex, setEditingIndex] = useState(null);
  const [item, setItem] = useState({
    id: nanoid(),
    value:'',
    title: '',
    description: '',
  });
  const handleOpenAdd = () => {
    setEditingIndex(null);
    setItem({
      id: nanoid(),
      value:'',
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
      id: nanoid(),
      value:'',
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
                                <h3 className="text-lg font-semibold">Property Options</h3>
                                <p className="text-sm text-muted-foreground">Add Property Options e.g No of Bathrooms</p>
                            </div>
                            <div>
                              <Button
                                type="button"
                                variant="outline"
                                onClick={handleOpenAdd}
                              >
                                <IconPlus size={16} />
                                Add Feature
                              </Button>
                            </div>
                            <CustomModal isOpen={open} title={editingIndex !== null? 'Edit Itinerary': 'Add Itinerary'} text={editingIndex !== null? 'Update itinerary item': 'Add itinerary to this package'} onClose={()=>handlers.close()}>
                                <div>
                                  <div className="no-scrollbar max-h-[60vh] overflow-y-auto px-2">
                                    <div className="space-y-6 py-4">
                                      {item.value && <img src={item.value} className="w-12 h-12" />}
                                      <AddOption item={item} setItem={setItem} />
                                      <div className="space-y-2">
                                        <Label>Title</Label>
                                        <Input
                                          type="text"
                                          value={item.title}
                                          onChange={(e) =>
                                            setItem({...item, title:e.target.value,})
                                          }
                                          
                                        />

                                      </div>
                                      <div className="space-y-2">
                                        <Label>Value</Label>
                                        <Input 
                                            type="text"
                                            value={item.description}
                                            placeholder=""
                                            onChange={(e) =>
                                                setItem({ 
                                                ...item,
                                                description:e.target.value,
                                                })
                                          }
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
                                  {editingIndex !== null ? 'Update Feature' : 'Add Feature'}
                                </Button>
                                </div>
                            </CustomModal>
                                     
            </div>
                {values.features.length === 0 && (
                    <div className="rounded-2xl border border-dashed p-8 text-center">
                    <p className="text-sm text-muted-foreground">
                        No Features added yet
                    </p>
                    </div>
                )}
                <div className="space-y-4 grid grid-cols-4 gap-2">
                    {values.features.map((item, index)=> (
                    <div key={item.id} className="border bg-gray-50 border-input rounded-md p-2">
                        <div className="flex items-center gap-2">
                            <img src={item.value} className="w-8 h-8" />
                            <div className="flex items-center gap-2">
                                <p>{item.description}</p>
                                <h6>{item.title}</h6>
                            </div>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex items-center gap-2">
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="outline"
                                            onClick={() =>handleOpenEdit(item,index)}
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
                </div>
    </div>
                )}
            </FieldArray>
        </>
    )
}

export default PropertyOptions

const AddOption = ({item, setItem})=> {
    const [open, handlers] = useDisclosure(false);
    return(
        <>
            <Popover open={open} onOpenChange={()=>handlers.toggle()}>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full font-figtree" >Select Feature</Button>
                </PopoverTrigger>
                <PopoverContent  className="p-0">
                    <Command>
                        <CommandList>
                            <CommandGroup heading="Fonts">
                                {options.map((option)=> (
                                    <CommandItem
                                        key={option.title}
                                        onSelect={() => {
                                            setItem({...item, value:option.picture, title:option.title})
                                            handlers.toggle()
                                        }}
                                        className="flex flex-col items-start"
                                    >
                                        <div className="flex items-center gap-2">
                                            <img src={option.picture} className="w-8 h-8" />
                                            <p className="font-figtree text-base text-primary">{option.title}</p>
                                        </div>     
                                    </CommandItem>
                                ))}
                            </CommandGroup >
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </>
    )
}