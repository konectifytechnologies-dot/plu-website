import { useDisclosure, useDidUpdate } from "@mantine/hooks";
import { IconPlus, IconAppWindow, IconAd2, IconAlertCircle } from '@tabler/icons-react';
import { useQuery } from "@tanstack/react-query";
import AddPage from "@/Features/Pages/Components/AddPage";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import Rearaange from "@/components/Form/Reaarange";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { cn } from "@/lib/utils";
import axios from "@/lib/axios";
import { useSnapshot } from "valtio";
import Listloader from "@/components/ui/listloader";



export default function Pagelist() {
    const params = useSnapshot(queryParamsStore)
    const { siteid, page } = params?.state;
    const [opened, { close, open }] = useDisclosure();
    const { data, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'null', id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/pages/${siteid}?type=main_page&for=null`)
            return data;
        },
        enabled: !!siteid
    });


    //const {data:splashscreen, isLoading:loading} = useQuery({queryKey:['splash-screen', {id:siteid}], queryFn:getsplashscreen});
    const isPresent = data?.length >= 1;
    const [list, setList] = useState([])
    const url = `/api/v2/pages/reorder/${siteid}`;


    useEffect(() => {
        if (data) {
            const list = data.map(item => {
                return { id: item.id, name: item.name }
            })
            setList(list);
        }
    }, [data]);

    console.log(list)
    return (
        <>
            <AddPage />
            <Separator className="my-3" />
            {list &&
                <Rearaange
                    list={list}
                    component="button"
                    fullwidth={true}
                    setList={setList}
                    url={url}
                    query={['WEBSITE_PAGES', { type: 'main_page', belongs_to: 'website', id: siteid }]}
                    title="Re-Arrange Pages"
                />}
            <div>
                {isLoading && <Listloader />}
                {data && <>
                    {!isPresent ?
                        <div className="flex items-center flex-col justify-center h-[70vh]">
                            <Emptylist title="No Pages" text="There are no pages to display,create your first website page" />
                            <Space h="sm" />
                            <Button leftSection={<IconPlus />} onClick={open} className="w-fit">Add Page</Button>
                        </div> :
                        <div className="overflow-hidden">
                            <ul>
                               
                            </ul>
                        </div>
                    }
                </>}
            </div>

        </>
    )
}

