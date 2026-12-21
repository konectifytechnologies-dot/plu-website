import { useState } from "react"
import {Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { IconPlus,IconStarFilled,IconFolderCode, IconSearch } from "@tabler/icons-react"
import axios from "@/lib/axios"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import Notiflix from "notiflix"
import { useDisclosure } from "@mantine/hooks"
import Submitbtn from "@/components/reusable/submitbtn"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { ArrowRight } from "lucide-react"


export default function ConnectGoogleReviews(){
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore)
    const { siteid } = params?.state
    const [business_name, setBusinessname] = useState('')
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false);

    const connectGoogle = async()=> {
        try{
            setLoading(true)
            const {data} = await axios.patch(`/api/v2/website/places_id/${siteid}`, {business_name})
            console.log(data);
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                queryClient.invalidateQueries(['GOOGLE_REVIEWS', { id: siteid }])
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' });
                handlers.toggle()
            }

        }catch(error){
            console.log(error);
            setLoading(false);
        }
    }
    return(
        <>
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
        <DialogTrigger asChild>
            <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center gap-2 group">
                <svg className="w-4 h-4 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
                <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
                </svg>
                <span>Connect Google Reviews</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-figtree font-medium text-base">Enter Business Name</DialogTitle>
            <DialogDescription className="font-figtree font-medium text-sm">
              Enter Your Business Name as It Appears on Your Google My Business Profile
            </DialogDescription>
          </DialogHeader>
          <div>
            <div className="w-full">
                <div className="flex my-1 h-12 items-center rounded-md border border-slate-600 bg-gray-50 px-4 transition-colors focus-within:border-blue-500">
                    <IconSearch size={20} className="mr-3 shrink-0 text-slate-300"/>
                        <input
                            type="text"
                            value={business_name}
                            onChange={(e)=> setBusinessname(e.target.value)}
                            onKeyDown={(e)=> {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    setBusinessname(e.target.value)
                                }
                            }}
                            placeholder="Enter Business name"
                            className="w-full bg-transparent text-primary font-figtree text-base placeholder:text-slate-400 focus:outline-none"
                        />
                    </div>
                  
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Submitbtn text="Connect Google Reviews" type="button" btnfn={connectGoogle} loading={loading} />
          </DialogFooter>
        </DialogContent>
    </Dialog>
        </>
    )
}
