import { useDisclosure } from "@mantine/hooks";
import { IconSortAscending2, IconPencil } from '@tabler/icons-react';
import { useState } from "react";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Listitem from "../ui/listitem";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/button";
import Submitbtn from "../reusable/submitbtn";
import { cn } from "@/lib/utils";
import { Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger, } from "../ui/dialog";
import axios from "@/lib/axios";


export default function Rearaange({list, fullwidth, url, setList, component, text, icon, query, title}){
    const queryClient = useQueryClient()
    const [opened, handlers] = useDisclosure(false);
    const [loading, setLoading] = useState(false);
 

    const getListPosition = id => list.findIndex(item=> item.id === id)
    const handleDragEnd = event =>{
        try{
            const {active, over} = event
            if(active.id === over.id)return
            setList(list => {
                const originalPosition = getListPosition(active.id);
                const newPosition = getListPosition(over.id);
                return arrayMove(list, originalPosition, newPosition)
            })
        }catch(error){
            console.log(error);
        }
    }
    
    const reorder = async()=>{
        try{
            setLoading(true)
            const params = list.map(item=>{return item.id})
            const {data} = await axios.patch(url, {order:params})
            setLoading(false);
            console.log(data);
            Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
            queryClient.invalidateQueries(query);
            handlers.toggle();

        }catch(error){
            console.log(error.message);
        }
    }
    
    return(
        <>
            <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button className={cn("", fullwidth && 'w-full')}><IconSortAscending2  />{title}</Button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                    <DialogTitle className="border-b px-6 py-4 text-base">
                        {title}
                    </DialogTitle>
                    <div className="overflow-y-auto">
                        <DialogDescription asChild>
                        <div className="px-6 py-4"> 
                        {list && <div>
                            <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
                                <ul>
                                    <SortableContext items={list} strategy={verticalListSortingStrategy}>
                                        {list.map(item=>(
                                            <Listitem key={item.id} {...item}/>
                                        ))}
                                    </SortableContext>
                                </ul>
                            </DndContext>
                            
                        </div>}
                        </div>
                        </DialogDescription>
                        <DialogFooter className="px-6 pb-6 sm:justify-start">
                            <DialogClose asChild>
                                <Button type="button">Cancel</Button>
                            </DialogClose>
                            <Submitbtn text="Save Changes" btnfn={reorder} loading={loading} type="button" />               
                        </DialogFooter>
                    </div>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </>
    )
}