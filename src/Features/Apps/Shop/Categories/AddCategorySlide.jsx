import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { getcategories } from "@/utils/utilFns"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useDisclosure, useSessionStorage } from "@mantine/hooks"
import { Drawer,Checkbox, Avatar } from "@mantine/core"
import Listloader from "@/components/Loaders/Listloader"
import Emptylist from "@/components/Placeholders/EmptyList"
import { useState } from "react"
import Submitbtn from "@/components/reusable/submitbtn"
import links from "@/utils/globalinks"
import Notiflix from "notiflix"

export default function Addcategoryslide(){
    const queryClient = useQueryClient()
    const [loading, setLoading] = useState(false);
    const [show, {close, open}] = useDisclosure(false);
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['categories', {count:1, value:'', filter:'all'}], 
        queryFn:getcategories,
        initialData:()=>{
            return queryClient.getQueryData(['categories,', {count:1, value:'', filter:'all'}]);
        },
        enabled:!!show 
    });
    const isPresent = data?.data?.length >=1;
    const [ids, setIds, removeValue] = useSessionStorage({
        key: 'category-ids',
        defaultValue: [],
    });

    const addtobanner = async() => {
        try{
            setLoading(true)
            const url = '/api/shop/patch/banner?action=true';
            const res = await fetch(url, {
                method: 'POST',
                headers: {'content-type': 'application/json'},
                body: JSON.stringify({ids})
            })
            const data = await res.json();
            console.log(data);
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
            }else{ 
                queryClient.invalidateQueries('banner', {action:true})
                removeValue()
                close()
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
            }

        }catch(error){
            setLoading(false);
            Notiflix.Notify.failure(`${error.message}`, {position: 'center-top', timeout:5000});
        }
    }


    return(
        <>
            <Button className="flex items-center gap-2" onClick={open}>
                <Plus />
                <span>Add New Slide</span>
            </Button>
            <Drawer opened={show} onClose={close} title="Add Slide" position="right" >
                {isLoading && <Listloader />}
                {data && 
                    <>  
                        {!isPresent ? 
                            <div className="flex items-center gap-2 flex-col justify-center">
                                <Emptylist title="No Categories" text="No categories to show add a new one" />
                            </div>
                            :
                            <div>
                                <div>
                                    <Checkbox.Group value={ids} onChange={setIds}>
                                    {data.data.map((category=>(
                                        <label key={category.id} className="py-2">
                                            <div className={`flex items-center gap-2 py-2 px-2 border border-slate-200 rounded-sm my-2 ${ids.includes(category.id) ? 'bg-green-200' : ''}`}>
                                                <Checkbox value={category.id} checked={ids.includes(category.id)} />
                                                <p className="flex items-center gap-2">
                                                    <Avatar src={links.IMG_URL + category.picture} alt={category.name} />
                                                    <span className="text-xs font-semibold uppercase text-gray-900">{category.name}</span>
                                                </p>
                                            </div>
                                        </label>
                                    )))}
                                    </Checkbox.Group>
                                    <Submitbtn text="Add Slide" icon={<Plus />} fullwidth={true} type="button" btnfn={addtobanner} loading={loading}/>
                                </div>
                            </div>
                        }
                    </>
                }
            </Drawer>
        </>
    )
}