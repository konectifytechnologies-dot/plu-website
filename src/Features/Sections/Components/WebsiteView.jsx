import { useQuery, useQueryClient } from "@tanstack/react-query";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { Button } from "@/components/ui/button";
import { IconLink } from '@tabler/icons-react';
import axios from "@/lib/axios";
import { useSnapshot } from "valtio";

export default function WebsiteView() {
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const { siteid } = params?.state;
    const { data: website, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['SINGLE_WEBSITE', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/single/website/${siteid}`)
            return data;
        },
        initialData: () => {
            return queryClient.getQueryData(['SINGLE_WEBSITE', { id: siteid }]);
        },
    });


    return (
        <>
            {website && <Button type="button" className="font-figtree text-sm" size="lg" asChild>
                <a href={website.url ?? '#'} target="_blank"> <IconLink /> Go To Site</a>
            </Button>}
        </>
    )
}