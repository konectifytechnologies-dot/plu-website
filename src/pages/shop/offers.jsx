import ShopLayout from "@/Components/Layouts/ShopLayout";
import Pagebreadcrumbs from "@/Components/Reusable/PageBreadcrumbs"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import OffersList from "@/Features/Apps/Shop/Offers/OffersList";
import SearchBar from "@/Components/Form/SearchBar"
import { useRouter } from "next/router"
import { getoffers } from "@/utils/utilFns"
import LargeEmptyBanner from "@/Components/Placeholders/LargeEmptyBanner"
import Addnew from "@/Components/Reusable/AddNew"
import Paginated from "@/Components/Reusable/Paginated"
import Listloader from "@/Components/Loaders/Listloader"
import Addoffer from "@/Features/Apps/Shop/Offers/AddOffer";
import { useSession } from "next-auth/react"

export default function Offers(){
    const router = useRouter();
    const queryClient = useQueryClient()
    const {count, selected, search} = router.query


    const {data:offers, isPending, isLoading, isError, error} = useQuery({
        queryKey:['offers', {count, selected, search}], 
        queryFn:getoffers,
        initialData:()=>{
            return queryClient.getQueryData(['offers,', {count, selected, search}]);
        },
    });

    const isPresent = offers?.data.length >=1;
    const totalPages = offers?.last_page;
    const isPaginated = totalPages > 1;

    return(
        <ShopLayout>
            <Pagebreadcrumbs page="Product Offers" />
            <div className="md:flex flex-row items-center justify-between">
                <SearchBar text="Offers" />
                <div className="flex items-center gap-2">
                    <Addnew text="Offers"><Addoffer /></Addnew>
                </div>
            </div>
            {isLoading && <Listloader />}
            {offers && 
                <>
                    {!isPresent ?  
                        <>
                            <div>
                                <LargeEmptyBanner title="No Offers" text="You have not uploaded any product offers" />
                                <div className="flex justify-center py-4"><Addnew text="Offers"><Addoffer /></Addnew></div>
                            </div>
                        </>
                        :
                        <OffersList offers={offers} />
                    }
                </>
            }
            {isPaginated && <Paginated totalPages={totalPages} />}
        </ShopLayout>
    )
}