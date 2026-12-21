import { Separator } from "@/components/ui/separator";
import CreateCollectionDialog from "@/Features/Apps/Shop/Collections/AddCollection";




export default function Collections(){
    

    /*const {data:collections, isPending, isLoading, isError, error} = useQuery({
        queryKey:['collections', {id:siteid,count:count, value:search}], 
        queryFn:getcollections,
    });
    const isPresent = collections?.data.length >=1;
    const totalPages = collections?.last_page;
    const isPaginated = totalPages > 1;*/  
    
   
    return(
        <> 
            <section>
                <div className="flex items-center justify-between">
                    <h2 className="font-figtree font-medium text-primary text-xl" >Collections</h2>
                    <CreateCollectionDialog />
                </div>
                <Separator className="my-3" />
            </section>
            {/*collections &&  
                <>
                    {!isPresent ?  
                        <>
                            <div className="flex items-center flex-col gap-2 justify-center mx-auto">
                                <LargeEmptyBanner title="No Collections" text="You have not uploaded any product collections" />
                                <Addnew text="Collection" title="Add a New Collection"><AddCollection  /></Addnew>
                            </div>
                        </>
                        :
                        <Collectionlist collections={collections} />
                    }
                </>
            }
            {isPaginated && <Paginated totalPages={totalPages} />*/}
        </>
    )
}