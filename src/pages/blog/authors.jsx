import { useQuery } from "@tanstack/react-query"
import AppsLayout from "@/components/Layouts/AppsLayout"
import { getAuthors } from "@/utils/utilFns"
import { useRouter } from "next/router"
import LargeEmptyBanner from "@/components/Placeholders/LargeEmptyBanner"
import AddAuthor from "@/Features/Apps/Blog/Components/AddAuthor"
import AuthorList from "@/Features/Apps/Blog/Components/AuthorList"

export default function Authors(){
    const router = useRouter();
    const {siteid} = router.query;
    const {data:authors, isPending, isLoading, isError, error} = useQuery({
            queryKey:['authors', {id:siteid}], queryFn:getAuthors
    });
    const isPresent = authors?.length >= 1;
   
    return(
        <AppsLayout>
            <div className="flex items-center justify-between">
                <h2>Authors</h2>
                <AddAuthor />
            </div>
           
            {authors && (
                <>
                    {!isPresent ? 
                    <>
                        <div className="flex items-center justify-center flex-col">
                            <LargeEmptyBanner title="No Authors added" text="Add your first author" />
                            <br />
                            <AddAuthor />
                        </div>
                    </>
                    :
                    <>
                        <AuthorList authors={authors} />
                    </>}
                </>
            )}
        </AppsLayout>
    )
}