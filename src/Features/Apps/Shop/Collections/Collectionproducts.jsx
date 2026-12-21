import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/router"
import { useInputState, useCounter } from "@mantine/hooks";
import { Input } from "@/components/shadcn-ui/shad-input";
import { Pagination, Checkbox } from "@mantine/core";
import Listloader from "@/components/Loaders/Listloader";
import { useState } from "react";
import Image from "next/image";
import links from "@/utils/globalinks";
import { cn } from "@/lib/utils";
import Submitbtn from "@/components/reusable/submitbtn";
import { Plus, Trash } from "lucide-react";
import Notiflix from "notiflix";
import { getCollectionproducts } from "@/utils/utilFns";
import { sendFormData } from "@/utils/utilFns";

export default function Collectionproducts({onClose}){
    const router = useRouter();
    const queryClient = useQueryClient();
    const {toggle, type, id} = router.query;
    const [query, setQuery] = useInputState(null)
    const [counter, handlers] = useCounter(1, { min: 1, max: 100});
    const [ids, setIds] = useState([])
    const [loading, setLoading] = useState(false)

    const {data:products, isPending, isLoading, isError, error} = useQuery({
        queryKey:['collectionproducts', {count:counter, id,  type, query}], 
        queryFn:getCollectionproducts,
        enabled: !!id && !!toggle
    });
    const isLong  = products?.total >= 8; 
    const isPresent = products?.data.length >= 1;
    const hasIds = ids.length >= 1;
    const text = toggle === 'add' ? {label:'Add Products', icon:<Plus /> }: {label:'Remove Products', icon: <Trash />}

    const addproductstocollection = async()=> {
        try{
            setLoading(true)
            const params = {ids}
            const url = `/api/shop/patch/collection-products?id=${id}&action=${toggle}`
            const data = await sendFormData(params, url, 'POST');
            if(data.code === 3){
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }else{
                setLoading(false);
                setIds([]);
                onClose()
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(['collectionproducts', {count:counter, id,  type, query}])
            }
        }catch(error){
            console.log(error.message);
        }
    }
    return(
        <>
            <div className="sticky top-0 px-2 py-4">
                <Input  value={query} onChange={setQuery} placeholder="Search Products" />
            </div>
            <div>
                {hasIds && <p className="text-sm font-semibold uppercase text-gray-900 px-2">{ids.length} Products Selected</p>}
                {isLoading && <Listloader />}
                {products && (
                    <>
                        <Checkbox.Group value={ids} onChange={setIds}>
                            {products.data.map((option) => (
                                <label 
                                    key={option.id} 
                                    className={cn(
                                        'flex items-center gap-4 items-center gap-2 border rounded-xs py-2 px-2 m-2',
                                        ids.includes(option.id) && 'bg-green-200'
                                    )}
                                >
                                    <div className="flex items-center gap-2">
                                        <Checkbox value={option.id}  checked={ids.includes(option.id)} />
                                        <Image src={links.IMG_URL + option.picture} width={50} height={50} alt={option.name} />
                                    </div>
                                    <span className="text-xs font-semibold uppercase text-gray-900">{option.name}</span>
                                </label>
                            ))}
                        </Checkbox.Group>
                        <div className="sticky bottom-0 right-0 left-0 m-4">
                            {<Submitbtn text={text.label} icon={text.icon} fullwidth={true} loading={loading} type="button" btnfn={addproductstocollection} />}
                        </div>
                    </>
                )}
            </div>
        </>
    )
}