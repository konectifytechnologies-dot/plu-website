import { Button } from "@/components/ui/button"
import { IconPlus } from "@tabler/icons-react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useState } from "react";
import Notiflix from "notiflix";
import { Spinner } from "@/components/ui/spinner";
import { clearDb, getDirtySectionsElements } from "@/db/dbPost";
import { useQueryClient } from "@tanstack/react-query";
import { db } from "@/db/db";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";


export default function PublishPage() {
    const params = useSnapshot(queryParamsStore)
    const { page, siteid } = params?.state;
    const queryClient = useQueryClient()
    const [loading, setLoading] = useState(false);
    const updateQueryParams = useUpdateQueryParams();

    const handlePublish = async () => {
        try {
            const { allSections, elements, deletedEls, deletedSecs } = await getDirtySectionsElements(page, siteid);
            /*const sections = allSections.map((sec)=> {
                return {id:sec.id, styles:sec.styles, mobileStyles: sec.mobileStyles, order_number:sec.order_number, variant_id:sec.variant_id}
            })
            const els = elements.map((el)=> {
                return {
                    id:el.id, 
                    data:el.data,
                    content:el.content,
                    styles:el.styles,
                    mobileStyles: el.mobileStyles
                }
            })*/
            const deletedElements = deletedEls.length >= 1 ? deletedEls.map((el) => { return el.id }) : [];
            const deletedSections = deletedSecs.length >= 1 ? deletedSecs.map((sec) => { return sec.id }) : [];
            const params = {
                sections: allSections,
                elements,
                deletedElements,
                deletedSections,
                shop_id:siteid
            }
            setLoading(true);
            const url = `/api/v2/publish/${page}`;
            const { data } = await axios.patch(url, params)
            console.log(data);

            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                db.delete({ disableAutoOpen: false });
                queryClient.invalidateQueries(['PAGE_SECTIONS', { id: page, website: siteid }]);
                updateQueryParams({ isOpen: false, sidebartab: null })
            }

        } catch (error) {
            console.log(error.message)
        }
    }
    {

    }


    return (
        <>
            <Button type="button" size="lg" className="font-figtree text-sm" onClick={handlePublish}>
                {loading ? <><Spinner size="sm" className="bg-black dark:bg-white" />Loading...</> : <>Publish Page <IconPlus /></>}
            </Button>
        </>
    )
}