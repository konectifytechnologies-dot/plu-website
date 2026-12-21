import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { Button } from "@/components/ui/button";
import { IconPhoto, IconVideo, IconX } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/db/db";
import {  updateElements } from "@/db/dbPost";
import { ImagePickerModal } from "./ImagePickerModal";
import YouTubeEmbedDialog from "./YouTubeEmbedDialog";




export default function ChangeMediaElement({ fullwidth = true }) {
  const params = useSnapshot(queryParamsStore);
  const { selectedelement, listItem } = params?.state || {};

  const element = useLiveQuery(
    async () => {
      if (!selectedelement) return null;
      return await db.elements.get(selectedelement);
    },
    [selectedelement]
  );

  // 1. Safely compute filetype with optional chaining
  const isVideo = element?.data?.filetype === "video";

  // 2. Safely resolve list items with optional chaining and array fallbacks
  function updatePictureById(newPicture) {
    const currentList = element?.data?.list;
    if (!listItem || !Array.isArray(currentList)) return currentList || [];

    const pic = newPicture?.file_path ? newPicture.file_path : newPicture;

    return currentList.map((item) =>
      item.id === listItem
        ? {
            ...item,
            picture: pic,
          }
        : item
    );
  }

  // 3. Early guard inside action handler
  const editElement = async (value) => {
    if (!element?.id) return;

    const pic = value?.file_path ? value.file_path : value;
    const newList = listItem ? updatePictureById(value) : null;
    const update = listItem ? { list: newList } : { url: pic };

    const data = await updateElements(element.id, "data", update);
    console.log(data);
  };

  // 4. Fallback guard: Render nothing or a skeleton button while loading/null
  if (!element || !element.data) {
    return (
      <Button disabled className={cn("font-figtree opacity-50", fullwidth && "w-full")}>
        <IconPhoto /> Loading...
      </Button>
    );
  }

  return (
    <>
      {isVideo ? (
        <div className="flex items-center gap-2">
          <YouTubeEmbedDialog />
          <ImagePickerModal handleSelect={(value) => editElement(value)}>
            <Button className={cn("font-figtree text-xs", fullwidth && "w-full")}>
              <IconPhoto /> Change Thumbnail
            </Button>
          </ImagePickerModal>
        </div>
      ) : (
        <ImagePickerModal handleSelect={(value) => editElement(value)}>
          <Button className={cn("font-figtree", fullwidth && "w-full")}>
            <IconPhoto /> Change Picture
          </Button>
        </ImagePickerModal>
      )}
    </>
  );
}