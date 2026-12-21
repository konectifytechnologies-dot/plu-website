import ChangeImage from "../Editor/Components/ChangeImage"
import { IconPhoto } from "@tabler/icons-react"
import { queryParamsStore } from "@/stores/queryParamsStore";
import { nanoid } from "nanoid";
import { Button } from "@/components/ui/button";
import {  updateElements } from "@/db/dbPost";
import { useSnapshot } from "valtio";

export default function AddPictureToList({element}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, subsection} = params?.state

    function addItemToList(value) {
        const currentList = element?.data?.list ?? [];
        if(currentList.length < 1) {return}
        const item = {id:nanoid(),  picture:value}
        return [
            ...currentList,
            item
        ];
    }

    const handleSelect = async(img)=> {
        const pic = img.file_path ? img.file_path : img
        const list = addItemToList(pic);
        const data = await updateElements(element?.id, 'data', {list})
    }

    return(
        <>
            <ChangeImage handleSelect={handleSelect}  >
                <Button type="button" className="font-figtree"><IconPhoto /> Add Picture</Button>
            </ChangeImage>
        </>
    )
} 