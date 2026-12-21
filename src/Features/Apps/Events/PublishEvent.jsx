import useQueryParams from "@/hooks/useSearchParams"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import axios from "@/lib/axios";
import { Calendar,CheckCircle2, PlusCircle,ArrowRight, Sparkles, Plus, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { useDisclosure } from "@mantine/hooks";
import Notiflix from "notiflix";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


export default function PublishEvent({event}){
    const {params, updateParams} = useQueryParams()
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false)

    const handlePublish = async () => {
        setLoading(true);
        try {
       
          const {data} = await axios.patch(`/api/v2/publish/event/${event.id}`);
    
          // Invalidate event cache if eventId is provided
          if (data.code === 3) {
            setLoading(false)
            Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
          }else{
            setLoading(false);
            Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            handlers.toggle()
          }
        } catch (error) {
          console.error("Failed to delete ticket tier:", error);
        } finally {
          setLoading(false);
        }
      };
    return(
        <>
        <Card>
            <CardHeader>
                <CardTitle>Review & Publish</CardTitle>
                <CardDescription>Verify event details before publishing live.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg space-y-2">
                <div className="relative h-[40vh] w-full">
                    <img src={event.poster_image} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                </div>
                <div className="flex justify-between">
                    <h3 className="font-boldfont-figtree  text-lg">{event.name || "Untitled Event"}</h3>
                    <Badge variant={event.status === 'draft' ? 'outline' : 'default'}>{event.status}</Badge>
                </div>
                <p className="text-sm font-figtree text-muted-foreground">{event.summary || "No summary provided."}</p>
                <p className="text-sm flex items-center font-figtree text-muted-foreground">
                    <span className="flex items-center gap-2"><Calendar />{event.date}</span> 
                    {event.end_date && <span>-{event.end_date}</span>}
                </p>
                </div>
                <div className="py-2 flex items-center justify-between">
                    <button 
                        className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-primary bg-gray-50  shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
                        onClick={()=>updateParams({currentStep:'speaker'})}
                    >
                        <Users/> Back To Event Speakers
                    </button>
                    <button
                        onClick={handlePublish}
                        className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        {loading ? <><Spinner />Loading...</> : <><PlusCircle/> Publish Event</>}
                    </button>
                </div>
            </CardContent>
        </Card>
    <AlertDialog open={open} onOpenChange={()=>handlers.toggle()}>
      <AlertDialogContent className="sm:max-w-[460px] bg-white rounded-2xl p-6 overflow-hidden border border-slate-200 shadow-xl">
        {/* Top Decorative Graphic */}
        <div className="flex flex-col items-center text-center pt-2 pb-1">
          <div className="relative mb-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shadow-2xs">
              <CheckCircle2 className="w-9 h-9 animate-in zoom-in-75 duration-300" />
            </div>
            <div className="absolute -top-1 -right-1 p-1 bg-amber-100 text-amber-600 rounded-full border border-amber-200">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
          </div>

          <AlertDialogHeader className="space-y-1.5 text-center">
            <AlertDialogTitle className="text-lg font-bold text-slate-900 leading-tight">
              Event Published Successfully!
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              <span className="font-semibold text-slate-800">"{event.name}"</span> is now live on your website. Attendees can now view the agenda and buy tickets.
            </AlertDialogDescription>
          </AlertDialogHeader>
        </div>

       
        {/*eventSlug && (
          <div className="my-2 p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-600 min-w-0">
              <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
              <span className="font-mono truncate text-[11px]">{`/events/${eventSlug}`}</span>
            </div>
            <a
              href={`/events/${eventSlug}`}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:text-blue-700 font-semibold text-[11px] flex items-center gap-1 shrink-0 hover:underline"
            >
              View Live <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )*/}

        {/* Footer Actions */}
        <AlertDialogFooter className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-2 sm:justify-between w-full">
          <Button
            type="button"
            variant="outline"
            asChild
            className="w-full sm:w-auto text-xs font-semibold h-10 px-4 rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Link to={`/events/add-event?siteid=${params?.siteid}&app_id=${params?.app_id}`}>
                <Plus className="w-4 h-4 text-slate-500" /> Create Another Event
            </Link>
          </Button>

          <Button
            type="button"
            className="w-full sm:w-auto bg-blue-600 hover:bg-slate-800 text-white font-semibold text-xs h-10 px-5 rounded-xl cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Link to={`/events?siteid=${params?.siteid}&app_id=${params?.app_id}`} className="flex items-center gap-2">
                Go Back to Events <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
        </>
    )
}