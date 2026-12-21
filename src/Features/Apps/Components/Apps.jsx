import { useSnapshot } from 'valtio';
import { useQuery } from '@tanstack/react-query';
import { queryParamsStore } from '@/stores/queryParamsStore';
import { useSessionStorage } from '@mantine/hooks';
import axios from '@/lib/axios';
import { useNavigate } from 'react-router';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader  } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';


export default function Apps({id=null}){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const navigate = useNavigate()
    const {data:apps, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_APPS', {id: id ? id :siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/apps/${siteid}`)
            return data;
        },
    });
    
    const [appData, setAppData] = useSessionStorage({
        key: `app-data-${siteid}`,
        defaultValue: null,
    })


    const handleAppSelect = (app)=> {
        const data = {siteid:app.pivot.shop_id, app_id:app.id}
        setAppData(data)
        navigate(`${app.app_link}?siteid=${siteid}&app_id=${app.id}`)
    }


    return(
        <>
            {isLoading && (
               <div className='grid grid-cols-1 gap-4'>
                {Array(3)
                    .fill(0)
                    .map((_, index) => (
                    <Card key={index} className="w-full">
                        <CardHeader>
                            <Skeleton className="aspect-video w-full" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-1/2" />
                        </CardContent>
                    </Card>
                ))}
               </div>
            )}
            {apps && <ul className='grid grid-cols-1 gap-2'>
                {apps.map((app, index)=> (
                    <li key={index} className='border border-input rounded-md py-2 px-3 hover:bg-green-200 transition-all duration-300'>
                        <button type="button" onClick={()=>handleAppSelect(app)}  className='flex cursor-pointer text-left flex-col gap-2'>
                            <img src={app.picture} className='w-24' />
                            <span className='text-base text-primary font-bebas font-bold text-left'>{app.name}</span>
                            <p className='font-text text-sm font-figtree text-muted-foreground'>{app.description}</p>
                        </button>
                    </li>
                ))}
            </ul>}

        </>
    )
}