import { Button } from "@/components/ui/button"
import { Modal, Tabs } from "@mantine/core"
import { StarIcon } from "lucide-react"
import { useDisclosure } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"
import Listloader from "@/components/Loaders/Listloader"
import Review from "./Review"



async function getreviews({queryKey}){
    try{
        const [_key, {id, status}] = queryKey;
        const url = `/api/shop/get/product-reviews?id=${id}&status=${status}`;
        const res = await fetch(url);
        const data = await res.json();
        return data;

    }catch(error){
        return {error:error.message, code:3}
    }
}


export default function Productreviews({id}){
    const [opened, {close, open}] = useDisclosure(false)
    const [status, setStatus] = useQueryState('status', parseAsString.withDefault("false"))
    const {data:reviews, isPending, isLoading, isError, error} = useQuery({
        queryKey:['product-reviews', {id, status}], 
        queryFn:getreviews,
        enabled: !!opened
    });
    const options = [
        {label:'Unpublished Reviews', status:"false"},
        {label:'Published Reviews', status:"true"}
    ]
    const query = ['product-reviews', {id, status}]
   
    return(
        <> 
            <Button className="flex items-center gap-2" onClick={open}>
                <StarIcon />
                <span>Reviews</span>
            </Button>
            <Modal opened={opened} onClose={close} title="Product Reviews">
                <Tabs
                    value={status}
                    onChange={(value) => setStatus(value)}
                >
                    <Tabs.List>
                        {options.map((option, index)=>(
                            <Tabs.Tab key={index} value={option.status}>{option.label}</Tabs.Tab>
                        ))}
                    </Tabs.List>
                    
                         {options.map((option, index)=>(
                                <Tabs.Panel key={index} value={option.status}>
                                    <div>
                                        {isLoading && <Listloader />}
                                        {reviews && 
                                            <>
                                                {reviews.data.map((item)=>(
                                                    <Review key={item.id} {...item} onclose={null} query={query} />
                                                ))}
                                            </>
                                        }
                                    </div>
                                </Tabs.Panel> 
                            ))}
                </Tabs>
            </Modal>
        </>
    )
}