import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useEffect, useState } from "react";
import {  IconGripVertical } from '@tabler/icons-react';
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import { rearangeSections } from "@/db/dbPost";
import Notiflix from "notiflix";
import { useDisclosure } from "@mantine/hooks";
import Submitbtn from "@/components/reusable/submitbtn";

export default function RearrangeSubsections({cards, title}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, page, subsection, siteid} = params?.state
    const [items, setItems] = useState([])
    const [open, handlers] = useDisclosure(false)
    const [loading, setLoading] = useState(false)
    

    useEffect(()=> {
        if(cards.length >= 1 ){
            setItems(cards.map((card)=> card.id));
        }
    },[cards])

    const sensors = useSensors(useSensor(PointerSensor));
     const handleDragEnd = async (event) => {
            const { active, over } = event;
            if (!over || active.id === over.id) return;
            const oldIndex = items.indexOf(active.id);
            const newIndex = items.indexOf(over.id);
            const newItems = arrayMove(items, oldIndex, newIndex);
            setItems(newItems);
            /*const data = await rearangeSections(ids)
            const url = `/api/v2/sections/re-order/${page}`;
            debounceSync(`page-${page}`, async() => {
                await axios.patch(url, {order:newItems})
                //page._dirty = false;
            });*/ 
            
        };

     const handleSave = async()=> {
        try{
            const url = `/api/v2/sections/re-order/${page}`;
            const {data} = await axios.patch(url, {order:items});
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                setLoading(false)
            }else{
                await rearangeSections(items)
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                setLoading(false)
                handlers.toggle()
            }

        }catch(error){
            console.log(error)
        }
     }
    return(
        <> 
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button size="lg" className="font-figtree">Re-arrange</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    {title}
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                          <SortableContext items={items} strategy={verticalListSortingStrategy}>
                               <ul>
                                    {items.map((id) => {
                                        const card = cards.find((s) => s.id === id);
                                        if (!card) return null;
                                        return <SortableItem key={id} id={id} card={card} />;
                                    })}
                               </ul>
                           </SortableContext>
                        </DndContext> 
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                        <Submitbtn text="Save Changes" type="button" btnfn={handleSave} loading={loading} />
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}

const SortableItem = ({ id, card }) => {
  const image = card.section_elements.find(element => element.type === 'media'); 
  const textelements = card.section_elements.filter(element => element.type === 'text');
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="cursor-move border p-3 rounded mb-2  shadow flex items-center gap-2 bg-slate-300"
    >
        <IconGripVertical stroke={1.2} />
        <div className="flex items-center gap-2">
          {image && <img src={image.data.url}  alt="subsection picture" width={150} height={150} className="w-14 h-14 rounded-full object-cover " />}
          {textelements.length >= 1 && (
            <div className="flex flex-col gap-2 px-2">
                {textelements.slice(0, 1).map((text)=> {
                    return(
                      <p key={text.id} className="text-primary font-figtree font-medium text-base">{text.data.text}</p>
                    )
                })}
            </div>
          )}
        </div>
    </li>
  );
};