import ShopLayout from "@/Components/Layouts/ShopLayout";
import Pagebreadcrumbs from "@/Components/Reusable/PageBreadcrumbs"
import { useQuery } from "@tanstack/react-query"
import { parseAsBoolean, parseAsInteger, parseAsString, useQueryState } from "nuqs"
import { Tabs } from "@mantine/core"
import Listloader from "@/Components/Loaders/Listloader"
import Review from "@/Features/Apps/Shop/Products/Review";
import { getproductreviews } from "@/utils/utilFns"
import Paginated from "@/Components/Reusable/Paginated"
import LargeEmptyBanner from "@/Components/Placeholders/LargeEmptyBanner"


export default function Productreviews(){
    const [status, setStatus] = useQueryState('status')
    const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1))
    const {data:reviews, isPending, isLoading, isError, error} = useQuery({
        queryKey:['reviews', {status, page}], 
        queryFn:getproductreviews,
    });
    const options = [
        {label:'Unpublished Reviews', status:"false"},
        {label:'Published Reviews', status:"true"}
    ]
    const totalPages = reviews?.last_page
    const isNotEmpty = reviews?.data?.length >= 1;
    const isPresent = totalPages > 1;
    const query = ['reviews', {status, page}]
   
    return(
        <ShopLayout>
            <Pagebreadcrumbs page="Product Reviews" />
            <Tabs
                    value={status}
                    onChange={(value) => setStatus(value)}
                >
                    <Tabs.List>
                        {options.map((option, index)=>(
                            <Tabs.Tab key={index} value={option.status}>{option.label}</Tabs.Tab>
                        ))}
                    </Tabs.List>

                        <> 
                            {options.map((option, index)=>(
                                <Tabs.Panel key={index} value={option.status}>
                                    <div>
                                        {isLoading && <Listloader />}
                                        {reviews && 
                                            <>
                                            {!isNotEmpty ? 
                                                <div>
                                                    <LargeEmptyBanner title="No Reviews" text="There are no reviews to display" />
                                                </div>
                                                :
                                                <>
                                                    {reviews.data.map((item)=>(
                                                        <Review key={item.id} {...item} onclose={null} query={query} />
                                                    ))}
                                                </>
                                            }
                                            </>
                                        }
                                    </div>
                                </Tabs.Panel> 
                            ))}
                            {isPresent && <Paginated totalPages={totalPages} />}
                        </>
                    
                </Tabs>
        </ShopLayout>
    )
}