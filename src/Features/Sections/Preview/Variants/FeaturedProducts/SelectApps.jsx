import axios from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";


export default function SelectApps({selectedAppId, setSelectedAppId}){
    const stateParams = useSnapshot(queryParamsStore)
    const { sectionid, siteid} = stateParams?.state
    const { data: apps, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_APPS'],
        queryFn: async () => {
          const { data } = await axios.get(`/api/v2/website/apps/${siteid}`)
          return data;
        },
    });
    return(
        <>
            {apps && <Select value={selectedAppId} onValueChange={setSelectedAppId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Filter by App" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="null">All Apps</SelectItem>
                {apps.map((app) => (
                  <SelectItem key={app.id} value={app.id}>
                    {app.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>}
        </>
    )
}