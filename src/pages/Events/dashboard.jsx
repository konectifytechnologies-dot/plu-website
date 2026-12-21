import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { WelcomeHeader } from '@/components/editor/WelcomeHeader'
import useQueryParams from '@/hooks/useSearchParams';
import EventsDashboardDemo from '@/Features/Apps/Events/EventList';

export default function EventDashboard(){
    const {params,updateParams, removeParams,} = useQueryParams();
    const label = params?.label ? params?.label : 'events';
    return(
        <> 
        <div>
            <WelcomeHeader />
            <Tabs defaultValue={label} value={label} onValueChange={(value)=> updateParams({label:value})} className='space-y-4 py-3'>
                <div className='w-full overflow-x-auto pb-2'>
                    <TabsList className="py-3">
                        <TabsTrigger value='events' className="font-figtree text-base font-medium cursor-pointer py-3">Events</TabsTrigger>
                        <TabsTrigger value='categories' className="font-figtree text-base font-medium cursor-pointer py-3">Categories</TabsTrigger>
                        <TabsTrigger value='tickets' className="font-figtree text-base font-medium cursor-pointer py-3">Tickets</TabsTrigger>
                    </TabsList>
                    <TabsContent value='events' className='space-y-4'>
                        
                        <EventsDashboardDemo />
                      
                    </TabsContent>
                     <TabsContent value='categories' className='space-y-4'>
                        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'></div>
                    </TabsContent>
                     <TabsContent value='tickets' className='space-y-4'>
                        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'></div>
                    </TabsContent>
                </div>
            </Tabs>
        </div>
        
        </>
    )
}