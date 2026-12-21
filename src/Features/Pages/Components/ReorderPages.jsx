import { useDisclosure } from "@mantine/hooks";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Space, Paper, Text } from "@mantine/core";
import { IconPlus, IconSortAscending  } from '@tabler/icons-react';
import { useState } from "react";
import { getpages } from "@/utils/utilFns";
 
export default function Reorderpages(){
    const queryClient = useQueryClient()
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['pages', {type:'main_page'}], 
        queryFn:getpages,
        initialData:()=>{
            return queryClient.getQueryData(['pages,', {type:'main_page'}]);
        }
    });
    const [list, setList] = useState(data ? data : false);
    const [opened, {close, open}] = useDisclosure(false);
    return(
        <>
            <Paper withBorder p="md" mt="sm" >
                <div className="rounded-full w-12 h-12 grid place-items-center bg-green-200"><IconSortAscending /></div>
                    <Space h="sm" />
                <div>
                    <label className="text-xs font-semibold uppercase text-gray-900">Re-Arrange Pages</label>
                    <Text c="dimmed" size="sm">Re arrange the order in which the main pages appear on the navbar</Text>
               </div>
           </Paper>
           
        </>
    )
}