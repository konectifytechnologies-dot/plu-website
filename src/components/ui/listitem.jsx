import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Label } from "./label";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";
import { IconGripVertical } from '@tabler/icons-react';

export default function Listitem({name, picture, id}){
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id})
    const style = {
        transition,
        transform:CSS.Transform.toString(transform)
    }
    return(
        <>
            <li ref={setNodeRef} {...attributes} {...listeners} style={style} className="border border-slate-200 bg-gray-100 cursor-grab py-2 px-2 my-2 rounded-md flex items-center gap-2">
                <IconGripVertical stroke={1.2} />
                <div>
                    {picture && 
                        <Avatar>
                            <AvatarImage src={'https://assets.disqav.com/disqav/' + picture} alt={name} />
                            <AvatarFallback>L</AvatarFallback>
                        </Avatar>
                    }
                    <Label>{name}</Label>
                </div>
            </li>
        </>
    )
}