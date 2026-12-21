import { useQuery } from "@tanstack/react-query"
import SingleFont from "./SingleFont";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconLetterCase, IconAbc,IconAlphabetLatin  } from '@tabler/icons-react';
import AddFont from "./AddFont";
import axios from "@/lib/axios";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useSnapshot } from "valtio";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function FontsSelector(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const {data:webfonts, isLoading:loading} = useQuery({
        queryKey:['WEBSITE_FONTS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/fonts/${siteid}`)
            return data;
        }
    });
   const isLong = webfonts?.length >= 1;
   const icons = [IconLetterCase, IconAbc , IconAlphabetLatin]
    return(
        <>
            <div>
                {loading && (
                    <div className="grid grid-cols-1 gap-2">
                        {Array(2)
                            .fill(0)
                            .map((_, index) => (
                               <Card key={index} className="w-full max-w-xs">
                                    <CardHeader>
                                        <Skeleton className="h-4 w-2/3" />
                                        <Skeleton className="h-4 w-1/2" />
                                    </CardHeader>
                                    <CardContent>
                                        <Skeleton className="h-8 w-full" />
                                    </CardContent>
                                </Card>
                        ))}
                    </div>
                )}
                {webfonts && 
                    <>
                        {!isLong ? 
                            <div className="flex items-center gap-2 flex-col justify-center h-96">
                                <EmptyState title="No Fonts" description="You currently dont have fonts for this website" icons={icons} />
                                <AddFont />
                            </div>
                            :
                            <>
                                <div>
                                    {webfonts.map((font) => (
                                        <SingleFont key={font.id} {...font} />
                                    ))}
                                </div>
                            </>
                        }
                    </>
                }
            </div>
        </>
    )
}