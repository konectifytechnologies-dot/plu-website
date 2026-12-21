import { useDisclosure } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useState } from "react";
import {  IconX, IconPlus  } from '@tabler/icons-react';
import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from '@/components/ui/dialog';
import axios from "@/lib/axios";
import Notiflix from "notiflix";
import { Button } from "@/components/ui/button";
import Submitbtn from "@/components/reusable/submitbtn";
import { Separator } from "@/components/ui/separator";
import { useSnapshot } from "valtio";
import { AddWebsiteWidget } from "./AddWebsiteWidget";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquare } from "lucide-react";


export default function WebsiteWidgets(){
    const params = useSnapshot(queryParamsStore)
    const {siteid, sidebartab} = params?.state;
    const isWidgetTab = sidebartab === 'widgets';
    const { data: widgets = [], isLoading } = useQuery({
        queryKey: ['WEBSITE_WIDGETS', siteid],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/website/widgets/${siteid}`);
            return data?.data ?? data; // Handles both direct arrays and nested { data: [...] } API responses
        },
        enabled: Boolean(siteid) && Boolean(isWidgetTab)
    });
    
    return(
        <>
            <AddWebsiteWidget />
            <Separator className="my-3" />
            <h2 className="font-text text-base font-medium text-primary">Website Widgets</h2>

            {isLoading && 
            <div className="p-3 space-y-3 w-full">
                <div className="flex items-center justify-between pb-2">
                <Skeleton className="h-4 w-28 rounded" />
                <Skeleton className="h-6 w-6 rounded-full" />
                </div>
                {[1, 2, 3].map((i) => (
                <div key={i} className="p-3 rounded-xl border border-slate-100 space-y-2 bg-slate-50/50">
                    <div className="flex justify-between items-center">
                    <Skeleton className="h-4 w-24 rounded" />
                    <Skeleton className="h-4 w-8 rounded-full" />
                    </div>
                    <Skeleton className="h-3 w-36 rounded" />
                </div>
                ))}
            </div>
            }
            {widgets && (
                <>
                    {widgets.map((widget)=> {
                        return(
                        <div
                            key={widget.id}
                            className="group p-3 w-full rounded-xl border transition-all duration-200 space-y-2 my-2"
                        >
                            <div className="flex flex-col  items-start gap-2">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="p-1 rounded-md bg-slate-100 text-slate-600 shrink-0">
                                        <MessageSquare className="w-3.5 h-3.5" />
                                    </span>
                                    <span className="text-xs font-bold text-slate-900 truncate" title={widget.name}>
                                        {widget.name}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                                    {widget.embed_code && (
                                    <span className="font-figtree text-[10px] text-slate-400 truncate max-w-[120px]">
                                        ID: {widget.embed_code}
                                    </span>
                                    )}
                                </div>
                                <p className="font-figtree text-[10px] text-slate-500 bg-slate-50 p-1.5 rounded border border-slate-100 truncate">
                                    {widget.src_url}
                                </p>
                                <div className="flex flex-col items-start pt-1 border-t border-slate-100/80 text-[11px]">
                                    <p className="font-figtree flex items-center gap-2 text-slate-400">
                                        <span>Created On</span>
                                        <span>
                                            {new Date(widget.created_at).toLocaleDateString(undefined, {
                                                month: "short",
                                                day: "numeric",
                                            })}
                                        </span>
                                    </p>
                                    <br />
                                    <AddWebsiteWidget initialConfig={widget} />
                                </div>
                            </div>
                        </div>
                        )
                    })}
                </>
            )}
    </>
 
    )
}

const AddWidget = ()=> {
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const [script, setScript] = useState('');
    const [opened, handlers] = useDisclosure(false)
    const [loading, setLoading] = useState(false)
    function extractTawkSrc(scriptSnippet) {
        const match = scriptSnippet.match(/s1\.src\s*=\s*['"]([^'"]+)['"]/);
        return match ? match[1] : null;
    }

   

    const addWidget = async()=> {
        setLoading(true)
        const url = extractTawkSrc(script);
        const params = {
            name:'',
            url: url ? url : '',
            code: !url ? script : ''
        }
        const postUrl = `/api/v2/website/widget/${siteid}`;
        const {data} = await axios.post(postUrl, params)
        if(data.code === 3){
            setLoading(false);
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
        }else{
            setLoading(false);
            Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            setScript('')
            handlers.toggle()
        }
        
        
    }

    return(
        <>
        <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button type="button" className="w-full" size="lg"><IconPlus /> Add Widget</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    <div>
                        <h6 className='font-4xl text-title text-primary'>Add a Widget</h6>
                        <p>Add A widget to your website e.g a chatbot. Copy paste the script you get from your widget tool e.g Tawkto or Facebook Pixel, in the textarea below</p>
                    </div>
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <div className="w-full mt-4">
                            <textarea onChange={(e)=>setScript(e.target.value)} className="block w-full h-32 px-5 py-2.5 mt-2 text-gray-700 placeholder-gray-400 bg-white-light border border-gray-500 rounded-lg md:h-56 dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40" placeholder="Message"></textarea>
                        </div>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    <DialogClose asChild>
                        <Button type="button" variant="destructive" onClick={()=>handlers.toggle()}><IconX />Cancel</Button>
                    </DialogClose>
                    <Submitbtn text="Add widget" type="button" btnfn={addWidget} loading={loading} />
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}