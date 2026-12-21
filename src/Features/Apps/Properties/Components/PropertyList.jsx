import { useQuery, useQueryClient } from "@tanstack/react-query"
import SearchBar from "@/components/Form/SearchBar";
import { Link } from "react-router";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import DeleteItems from "@/components/Form/DeleteItems";
import { Skeleton } from "@/components/ui/skeleton";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconBuildingArch, IconBuildingPlus, IconPlus, IconBuildingCommunity } from '@tabler/icons-react';
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";

export default function PropertyList() {
    const queryClient = useQueryClient();
    const { params } = useQueryParams()
    //const {siteid, count, sectionid, search_query} = queryParamsStore.state
    const url = `/api/shop/delete/products`
    const addUrl = `/property/add-property?siteid=${params?.siteid}`
    const { data: properties, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['PROPERTIES',
            {
                id: params?.siteid,
                term: params?.search_query ? params?.search_query : null,
                count: params?.count ? params?.count : 1,
                app_id: params?.app_id,
            }
        ],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/properties/${params?.siteid}?term=${params?.search_query || null}&page=${params?.count || 1}&app_id=${params?.app_id || null}`)
            return data;
        },
        initialData: () => {
            return queryClient.getQueryData(['PROPERTIES,',
                {
                    id: params?.siteid,
                    term: params?.search_query ? params?.search_query : null,
                    count: params?.count ? params?.count : 1,
                    app_id: params?.app_id,
                }
            ]);
        },
    });
    console.log(properties);
    const icons = [IconBuildingArch, IconBuildingPlus, IconBuildingCommunity]
    const isEmpty = properties?.data.length < 1;
    return (
        <>
            <div>
                <SearchBar text="Properties" placeholderTitle="Properties" />
            </div>
            <div className="py-4">
                {isLoading && (
                    <div className="grid grid-cols-1 gap-2">
                        {Array(3)
                            .fill(0)
                            .map((_, index) => (
                                <div key={index} className="flex items-center space-x-4">
                                    <Skeleton className="h-20 w-20 rounded-full" />
                                    <div className="space-y-2">
                                        <Skeleton className="h-4 w-[250px]" />
                                        <Skeleton className="h-4 w-[200px]" />
                                    </div>
                                </div>
                            ))}
                    </div>
                )}
                {properties &&
                    <>
                        {isEmpty ?
                            <>
                                <div className="flex flex-col h-96 items-center justify-center">
                                    <EmptyState title="No Properties to display" description="You havent added any properties, add your first property" icons={icons} />
                                    <br />
                                    <Link href={addUrl} className="flex w-fit justify-center items-center gap-2 hover:gap-4 bg-primary font-text text-white rounded-md px-6 py-2 transition-all ease-in-out duration-200">
                                        <IconPlus /> Add Property
                                    </Link>
                                </div>
                            </>
                            :
                            <ul>
                                {properties.data.map((prop, index) => (
                                    <li key={index} className="py-2 flex flex-col gap-4 items-start md:flex-row md:items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <img src={prop.picture} width={150} height={150} className="w-20 h-20 rounded-full object-cover " />
                                            <div>
                                                <h6 className="font-text font-medium text-lg">{prop.name}</h6>
                                                <p className="font-text text-sm text-muted-foreground">{prop.location}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Link to={`/property/add-property?siteid=${params?.siteid}&app_id=${params?.app_id}&property_id=${prop.id}`} className="flex items-center gap-2 bg-primary text-white rounded-md px-6 py-1 hover:gap-4 transition-all duration-200" >
                                                <IconPencil /> Edit Property
                                            </Link>
                                            <DeleteItems btn={true} title="Properties" text="Are you sure you want to delete this property" ids={[prop.id]} url={url} />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        }
                    </>
                }
            </div>
        </>
    )
} 