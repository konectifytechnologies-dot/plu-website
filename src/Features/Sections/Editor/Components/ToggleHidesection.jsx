import { Button } from "@/components/ui/button"
import { useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { db } from "@/db/db";
import { updateSectionData } from "@/db/dbPost";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

export default function ToggleHide({section}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid} = params?.state;
    const activeSection = useLiveQuery(
            async()=> {
                const sec =  await db.sections.get(sectionid)
                return sec
            }, [sectionid]
    )
    const isDisplay = activeSection?.is_display ?? true;
    const variant = !isDisplay ? 'default' : 'destructive';
    const text = !isDisplay ? 'Activate Section' : 'Hide Section'

    const handleToggle = async() => {
        const data = {is_display:!isDisplay}
        const res = await updateSectionData(sectionid, data)
        console.log(res);
    }

    return(
        <>
            <Button type="button" onClick={handleToggle} className="font-figtree cursor-pointer" variant={variant}>
                {!isDisplay ? <IconEye /> : <IconEyeOff /> }
                {text}
            </Button>
        </>
    )
}