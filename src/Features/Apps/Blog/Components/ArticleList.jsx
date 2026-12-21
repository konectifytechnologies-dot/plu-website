import { Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, } from "@/components/ui/table"
import { IconPencil, IconListDetails  } from "@tabler/icons-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import useQueryParams from "@/hooks/useSearchParams"
import DeleteItems from "@/components/Form/DeleteItems"
import { useQuery } from "@tanstack/react-query"
import axios from "@/lib/axios"
import { Skeleton } from "@/components/ui/skeleton" 
import {  Empty ,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia, 
  EmptyTitle, } from "@/components/ui/empty";
import SearchBar from "@/components/Form/SearchBar"
import CategoryFilter from "../../Shop/Products/Categoryfilter"



export default function ArticleList(){
    const {params} = useQueryParams()
    const getUrl = `/api/v2/articles/${params?.siteid}?page=${params?.count ?? 1}&query=${params?.search_query ?? null}&category=${params?.category ?? null}`
    console.log(getUrl);
     const {data:articles, isPending, isLoading, isError, error} = useQuery({
        queryKey:['BLOG_ARTICLES', {
            id:params?.siteid, 
            page:params?.count ? params?.count : 1,
            query:params?.search_query ? params?.search_query : null,
            category:params?.category ?? null
        }], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/articles/${params?.siteid}?page=${params?.count ?? 1}&query=${params?.search_query ?? null}&category=${params?.category ?? null}`)
            return data;
        }
    });
 
    const query = ['BLOG_ARTICLES', {id:params?.siteid}]
    const url = '/api/v2/delete/articles'
    const isEmpty = articles?.data.length < 1;
    const postUrl = `/blog/add-post?siteid=${params?.siteid}&app_id=${params?.app_id}`
    if(isLoading){
        return(
            <>
            <Table>
                <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead>Article</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Created Date</TableHead>
                        <TableHead>Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {Array(6)
                        .fill(0)
                        .map((_, index) => (
                            <TableRow key={index}>
                                <TableCell> <Skeleton className="h-4 w-[150px]" /></TableCell>
                                <TableCell> <Skeleton className="h-4 w-[150px]" /></TableCell>
                                <TableCell> <Skeleton className="h-4 w-[150px]" /></TableCell>
                                <TableCell> <Skeleton className="h-4 w-[150px]" /></TableCell>
                            </TableRow> 
                    ))}
                </TableBody>
            </Table> 
            </>
        )
    }
    return(
        <>
        <div className="flex items-center gap-4">
            <SearchBar text="Articles" placeholderTitle="Articles" />
            <CategoryFilter />
        </div>
        {isEmpty && (
                <div>
                    <Empty className="border border-dashed">
                        <EmptyHeader>
                            <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                            <EmptyTitle className="font-figtree text-base font-medium">No Articles Yet</EmptyTitle>
                            <EmptyDescription className="font-figtree text-base font-medium">
                            You haven&apos;t written any articles yet. Get started by writing
                            your first article.
                            </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent> 
                            <div className="flex gap-2">
                                <Button asChild>
                                    <Link to={postUrl}>Write Your First Article</Link>
                                </Button>
                            </div>
                        </EmptyContent>
                    </Empty>
                </div>
            )}
            
             {articles && !isEmpty && 
                <div>
                    
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead>Article</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Created Date</TableHead>
                                <TableHead>Action</TableHead>
                            
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {articles.data.map((item)=> (
                                <TableRow key={item.id}>
                                    <TableCell>{item.title}</TableCell>
                                    <TableCell>{item.category || 'Uncategorized'}</TableCell>
                                    <TableCell>{item.created_at}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Button asChild>
                                                <Link to={`/blog/add-post?siteid=${params?.siteid}&app_id=${params?.app_id}&article=${item.id}`}><IconPencil />Edit</Link>
                                            </Button>
                                            <DeleteItems 
                                                btn={true} 
                                                title="Articles" 
                                                text="Are you sure you want to delete this article" 
                                                ids={[item.id]} 
                                                url={url} 
                                                query={query}
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            }

        </>
    )
}