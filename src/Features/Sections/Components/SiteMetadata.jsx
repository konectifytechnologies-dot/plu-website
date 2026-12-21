import { Button } from "@/components/ui/button"
import { randomId, useDisclosure, useSetState } from "@mantine/hooks"
import { IconPlus } from "@tabler/icons-react"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useEffect, useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio"
import { BrainCircuit } from 'lucide-react';
import { Spinner } from "@/components/ui/spinner"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"




export function GenerateWithAi ({setDescription, setTitle, page=null}) {
    const params = useSnapshot(queryParamsStore)
    const { name, siteid } = params?.state;
    const [open, handlers] = useDisclosure(false);
    const [content, setContent] = useState([])
    const [selected, setSelected] = useSetState({id:null, meta_title:'', meta_description:''})
    const [loading, setLoading] = useState(false)

    const { data:site, isLoading } = useQuery({
        queryKey: ['WEBSITE_METADATA', { id: siteid }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/website/metadata/${siteid}`)
            return data;
        },
        enabled: !!siteid && !!open,
    });

    const schema =  [ 
        {
            "meta_title":"",
            "met_description":""
        }
    ]

    const generate = async()=> {
        try{
            setLoading(true)
            const message = page ? 
             `Generate three page  meta titles and meta descriptions for the ${page} page of a
            ${site.websitecategory.name} website called ${site.name}
            Return your response using the following JSON schema ${schema}
            `
            :
             `Generate three  meta titles and meta descriptions for a 
            ${site.websitecategory.name} website called ${site.name}
            Return your response using the following JSON schema ${schema}
            `
            console.log(message);
            const url = '/api/v2/ai/chat';
            const {data} = await axios.post(url, {message})
            const resultArray = data.metaTitles.map((title, index)=> ({
                id:randomId(),
                meta_title:title,
                meta_description:data.metaDescriptions[index] ?? ''
            }))
            if(data){
                setContent(resultArray)
                setLoading(false);
                handlers.open()
            }

        }catch(error){
            console.log(error)
            setLoading(false);

        }
    }

    const addSave = ()=> {
        if(selected.id){
            setDescription(selected.meta_description)
            setTitle(selected.meta_title)
            handlers.toggle()
        }
    }
    return(
        <>
        {site && site.category && <Button type="button" onClick={generate}>
                {loading ? 
                    <span className="flex items-center gap-2">
                        <span className="text-muted-foreground font-text tracking-tight text-sm">Loading...</span>
                        <Spinner size="sm" className="bg-black dark:bg-white" />
                    </span>: 
                    <span className="flex items-center gap-2">
                        <BrainCircuit  />
                        <span>Generate With AI</span>
                    </span>
                }
            </Button>}

        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Select</DialogTitle>
                <DialogDescription>
                    Select a Meta Title and Meta Description 
                </DialogDescription>
                </DialogHeader>
                <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                    <div className="grid grid-cols-1 gap-3">
                        {content.map((item)=> {
                            const isSelected = item.id === selected.id
                            return(
                                <button 
                                    className={cn('border text-left border-input bg-gray-50 rounded-md p-2', isSelected && 'bg-green-200')} 
                                    onClick={()=> {
                                        setSelected({id:item.id, meta_title:item.meta_title, meta_description:item.meta_description})
                                    }}
                                >
                                    <h6 className="font-bebas flex flex-col text-left font-medium text-lg"><span className="text-sm">Meta Title:</span> <span>{item.meta_title}</span></h6>
                                    <p className="font-figtree py-2 flex flex-col gap-1 text-left text-sm font-medium text-primary">
                                        <span>Meta Description</span>
                                        <span>{item.meta_description}</span>
                                    </p>
                                </button>
                            )
                        })}
                    </div>
                </div>
                <DialogFooter>
                    <div className="flex items-center gap-2">
                        <DialogClose>
                            <Button variant="outline">Close</Button>
                        </DialogClose>
                        <Button type="button" onClick={addSave}><IconPlus/>Save</Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}