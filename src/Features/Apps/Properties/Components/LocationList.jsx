import { useQuery, useQueryClient } from "@tanstack/react-query"
import SearchBar from "@/components/Form/SearchBar"
import { Skeleton } from "@/components/ui/skeleton"
import { Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import DeleteItems from "@/components/Form/DeleteItems"
import Addnew from "@/components/reusable/addnew"
import AddLocation from "./AddLocation"
import ListPagination from "@/components/reusable/listpagination"
import { readSessionStorageValue } from "@mantine/hooks"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import {  Empty ,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia, 
  EmptyTitle, } from "@/components/ui/empty";
import { IconListDetails } from "@tabler/icons-react"
import { useState } from "react"

export default function LocationList(){
    const {params} = useQueryParams();
    const value = readSessionStorageValue({ key: `app-data-${params?.siteid}` });
    //const {sectionid, count, search_query} = queryParamsStore.state;
    const queryClient = useQueryClient();
    const appid = params?.app_id ? params?.app_id : value?.app_id;
    const query = ['APP_LOCATIONS', {
            id:params?.siteid, 
            page:params?.count ? params?.count : 1,
            term:params?.search_query ? params?.search_query : null, 
            app_id:appid
        }]
    const {data:locations, isPending, isLoading, isError, error} = useQuery({
        queryKey:['APP_LOCATIONS', {
            id:params?.siteid, 
            page:params?.count ? params?.count : 1,
            term:params?.search_query ? params?.search_query : null, 
            app_id:appid
        }], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/locations/${params?.siteid}?page=${params?.count || 1}&query=${params?.search_query || null}&app_id=${appid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['APP_LOCATIONS,', {
                id:params?.siteid, 
                page:params?.count ? params?.count : 1,
                term:params?.search_query ? params?.search_query : null, 
                app_id:appid
            }]); 
        },
    });
    const url = `/api/v2/website/map/locations`
    const isEmpty = locations?.data.length < 1;
    
    
    return(
        <>
            <SearchBar placeholderTitle="Destinations/locations"/>
            <br />
            {isLoading && (
                <>
                   <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent">
                                <TableHead><Checkbox  /></TableHead>
                                <TableHead>Name</TableHead>
                                
                                <TableHead>Edit</TableHead>
                                <TableHead>Delete</TableHead>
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
            )}
            {isEmpty && (
                <div>
                    <Empty className="border border-dashed">
                        <EmptyHeader>
                            <EmptyMedia variant="icon"><IconListDetails  /></EmptyMedia>
                            <EmptyTitle className="font-figtree text-base font-medium">No Locations/Destinations Yet</EmptyTitle>
                            <EmptyDescription className="font-figtree text-base font-medium">
                            You haven&apos;t created any products yet. Get started by creating
                            your first product.
                            </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent> 
                            <div className="flex gap-2">
                                <AddLocation />
                            </div>
                        </EmptyContent>
                    </Empty>
                </div>
            )}
            {locations && !isEmpty && (
                <div>
                
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent">
                            <TableHead><Checkbox  /></TableHead>
                            <TableHead>Name</TableHead>
                            
                            <TableHead>Edit</TableHead>
                            <TableHead>Delete</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {locations.data.map((loc, index)=> (
                            <TableRow
                                className="has-data-[state=checked]:bg-muted/50"
                                key={loc.id}
                            >
                                <TableCell> 
                                    <Checkbox id={`table-checkbox-${loc.id}`} />
                                </TableCell>
                                <TableCell className="font-medium">
                                    <div className="flex flex-col md:flex-row md:items-center gap-2">
                                        <img src={loc.image} alt={loc.name + 'Picture'}  width={150} height={150} className="w-14 h-14 rounded-full object-cover" />
                                        <p>{loc.name}</p>
                                    </div>
                                </TableCell>
                                
                                <TableCell>
                                     <AddLocation initialData={loc} />
                                </TableCell>
                                <TableCell>
                                    <DeleteItems 
                                        btn={true} 
                                        title="Locations" 
                                        text="Are you sure you want to delete this Location" 
                                        ids={[loc.id]} 
                                        url={url} 
                                        query={query}
                                    />
                                </TableCell>
                               
                            </TableRow>  
                        ))}
                    </TableBody>
                </Table>
                </div>
            )}
            {locations?.meta.last_page > 1 && <div className="py-4"><ListPagination totalPages={locations.meta.last_page} /></div>}
        </>
    )
}