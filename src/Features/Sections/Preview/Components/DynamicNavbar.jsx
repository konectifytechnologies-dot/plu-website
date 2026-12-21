import { queryParamsStore } from "@/stores/queryParamsStore";
import DynamicNavbarVariants from "../Variants/NavbarVariants/DynamicNavbarVariants";
import { cn } from "@/lib/utils";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";
import { Spinner } from "@/components/ui/spinner";
import Notiflix from "notiflix";
import { useState } from "react";
import DeleteSection from "../../Editor/Forms/DeleteSection";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import { insertSubsection } from "@/db/dbPost";



export default function DynamicNavbar({navbar}){
    const params = useSnapshot(queryParamsStore)
    const {siteid, page, mediaquery, sectionid, selectedelement} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const [loading, setLoading] = useState(false)
    const isActive = navbar?.id === sectionid;
    const isMobile = mediaquery === 'mobile'
    const hasTopbar = navbar?.section_subsections?.length >= 1;

   


    const addTopBar = async()=> {
        try{
            setLoading(true);
            const url = `/api/v2/add/topbar/${navbar.id}`;
            const {data} = await axios.post(url, {shop_id:siteid})
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                const newSection = await insertSubsection(data.data);
                 updateQueryParams({
                    editortab: 'section',
                    selectedelement: null, 
                    subsection: data.data.id 
                });
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            }
        }catch(error){ 
            setLoading(false)
            Notiflix.Notify.failure(`${error.message}`, {position:'center-top'})
        }
        
        
    }
    
    const handleSectionClick = () => {
        updateQueryParams({
            editortab: 'section',
            sectionid: navbar.id,
            subsection:null,
            selectedelement:null,
        });
    };
    
    return(
        <>
            {isActive && !hasTopbar &&  (
                <div className="flex items-center justify-center mx-auto py-4">
                    <Button type="button" onClick={addTopBar} size="lg">
                        {loading ? <><Spinner size="sm" className="bg-black dark:bg-white" />Loading..</> : <><IconPlus /> Add Topbar</>}
                    </Button>
                    <DeleteSection />
                </div> 
            )} 
        
            {navbar && (
                <div 
                className={cn(
                    'hover:ring-1 w-full hover:ring-blue-500 border border-slate-200 h-fit px-1 py-1 cursor-pointer', 
                    isActive && 'ring-1 ring-blue-500',
                )} 
                onClick={handleSectionClick}>
                    <DynamicNavbarVariants navbar={navbar} />
                </div> 
            )}   
        </> 
    )
}