import {  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { IconPlus } from "@tabler/icons-react"
import { useDisclosure } from "@mantine/hooks"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { extractGoogleId } from "@/lib/utilFns"
import { Separator } from "@/components/ui/separator"
import Notiflix from "notiflix"
import { queryParamsStore } from "@/stores/queryParamsStore"
import Submitbtn from "@/components/reusable/submitbtn"
import { useSnapshot } from "valtio"
import axios from "@/lib/axios"

export default function Googleanalytics(){
    const params = useSnapshot(queryParamsStore);
    const {siteid} = params?.state
    const [opened, handlers] = useDisclosure(false)
    const [script, setScript] = useState('')
    const [loading, setLoading] = useState(false)

    const addGoogleId = async()=> {
        setLoading(true)
        const code = extractGoogleId(script);
        const params = {
            name:'Google-Analytics',
            url:  '',
            code
        }
        const postUrl = `/api/v2/google-analytics/${siteid}`;
        const {data} = await axios.post(postUrl, params)
        console.log(data)
        if(data.code === 3){
            setLoading(false);
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
        }else{
            Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            handlers.toggle();
        }
    }

    return(
        <>
        <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
                <Button><IconPlus />Connect Google Analytics</Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Copy Paste the Script from Google analytics
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <form action="#">
                            <Label>Google Analytics Script</Label>
                            <div className="py-2">
                                <Textarea value={script} onChange={(e)=> setScript(e.target.value)} placeholder="Copy script here" />
                            </div>
                            <Separator className="my-3" />
                            <Submitbtn text="Add Script" type="button" btnfn={addGoogleId} loading={loading} />
                        </form>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>

        </>
    )
}