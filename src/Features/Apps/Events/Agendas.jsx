import { useState } from "react";
import { format, parseISO } from "date-fns";
import {
  Plus,
  Trash2,
  Calendar as CalendarIcon,
  Clock,
  Edit2,
  MapPin,
  Loader2,
  Pencil,
  Ticket,
  FileQuestion,
  CircleQuestionMark,
} from "lucide-react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import QuillTextEditor from "@/components/reusable/quilltexteditor";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useDisclosure } from "@mantine/hooks";
import Submitbtn from "@/components/reusable/submitbtn";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";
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
import { convertdate } from "@/lib/utilFns";



export function AgendaStep({ agendas }) {
  const {params, updateParams} = useQueryParams()
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">
            <div className="flex items-center gap-2 justify-between">
              <h6>Event Agendas/Itinerary ({agendas.length})</h6>
              <AddAgendaItem />
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {agendas.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed rounded-lg">
              <Clock className="mx-auto h-8 w-8 text-muted-foreground/50 mb-2" />
              <p className="text-sm font-medium text-muted-foreground">No Schedules/Itinerary added yet</p>
              <p className="text-xs text-muted-foreground">Add your first Schedule/itinerary item.</p>
              <AddAgendaItem />
            </div>
          ) : (
            <div className="space-y-3">
              {agendas.map((item) => {
                const startDate = parseISO(item.start_time);
                const endDate = parseISO(item.end_time);

                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg bg-card gap-4 shadow-sm"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-base">{item.title}</span>
                        </div>
                        <p className="text-xs text-primary font-medium font-figtree flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {item.start_time} – {item.end_time}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 self-end sm:self-center">
                        <AddAgendaItem item={item} />
                        <DeleteAgenda id={item.id} />
                      </div>
                      </div>
                      {item.description && (
                        <article
                            id="text"
                            className="prose prose-neutral max-w-none"
                            dangerouslySetInnerHTML={{ __html: item.description}}
                        />
                      )}
                    </div>

                    {/* Action Buttons: Edit & Delete */}
                    
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
       <div className="py-2 flex items-center justify-between">
          <button 
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-primary bg-gray-50  shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            onClick={()=>updateParams({currentStep:'event'})}
          >
            <Ticket/> Back To Tickets
          </button>
          <button
            onClick={()=>updateParams({currentStep:'faq'})}
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <CircleQuestionMark/> Proceed to FAQs
          </button>
        </div>
    </div>
  );
}

export const AddAgendaItem = ({item}) => {
  const {params} = useQueryParams()
  const queryClient = useQueryClient()
  const isEditing = Boolean(item);
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const initialValues = {
    title: item?.title || "",
    description: item?.description || "",
    date: item?.date || "",
    start_time: item?.start_time || "09:00",
    end_time: item?.end_time || "10:00",
    location: item?.location || "",
  };

  const handleSubmit = async (values,{resetForm, setSubmitting, setFieldError }) => {
    setLoading(true);
    try {
      const endpoint = isEditing
        ? `/api/v2/event/agenda/${item?.id}`
        : `/api/v2/event/agenda/${params?.event_id}`;

      const method = isEditing ? "patch" : "post";
      const sendParams = {
        ...values,
        date:convertdate(values.date)
      }

      const {data} = await axios({method, url:endpoint, data:sendParams});
      console.log(data);
      if(data.code === 3){
          setLoading(false)
          Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
      }else{
          setLoading(false);
          Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
          isEditing && handlers.toggle()
          queryClient.invalidateQueries(["WEBSITE_EVENT", { id: params?.event_id }])
          resetForm()
      }
      
    } catch (error) {
      if (error.response?.data?.error) {
        setFieldError("title", error.response.data.error);
      }
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };
   

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700 font-figtree font-medium text-xs gap-1.5 cursor-pointer">
          {isEditing ? (
            <>
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" /> Add Agenda
            </>
          )}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[620px] p-0 overflow-hidden gap-0 bg-white">
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary">
          <DialogTitle className="font-figtree text-lg text-primary">
            {isEditing ? "Edit Agenda Item" : "Add Agenda / Schedule Item"}
          </DialogTitle>
          <DialogDescription className="font-figtree text-xs text-primary mt-1">
            {isEditing
              ? "Update timeline and details for this session."
              : "Add sessions, speakers, or itinerary details for your attendees."}
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex flex-col">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {/* Session Title */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="title"
                    className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    Session / Activity Title *
                  </Label>
                  <Field
                    as={Input}
                    id="title"
                    name="title"
                    placeholder="e.g. Opening Keynote & Welcome Remarks"
                    className="h-10 text-xs border-slate-200 focus-visible:ring-blue-500"
                  />
                  <ErrorMessage
                    name="title"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="description"
                    className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    Description & Overview *
                  </Label>
                  <QuillTextEditor  value={values.description} onChange={(value) => setFieldValue('description', value)} placeholder="Property description" />
                </div>

                {/* Date Picker (shadcn Popover/Calendar) */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Session Date
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-10 justify-start text-left font-normal text-xs border-slate-200",
                          !values.date && "text-slate-400"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {values.date ? (
                          format(parseISO(values.date), "PPP")
                        ) : (
                          <span>Pick session date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={values.date ? parseISO(values.date) : undefined}
                        onSelect={(selectedDate) =>
                          setFieldValue(
                            "date",
                            selectedDate ? selectedDate.toISOString() : ""
                          )
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <ErrorMessage
                    name="date"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Start & End Time Fields */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="start_time"
                      className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1"
                    >
                      <Clock className="w-3 h-3 text-slate-400" /> Start Time *
                    </Label>
                    <Field
                      as={Input}
                      id="start_time"
                      name="start_time"
                      type="time"
                      className="h-10 text-xs border-slate-200"
                    />
                    <ErrorMessage
                      name="start_time"
                      component="p"
                      className="text-[11px] text-red-600 mt-1"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="end_time"
                      className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1"
                    >
                      <Clock className="w-3 h-3 text-slate-400" /> End Time *
                    </Label>
                    <Field
                      as={Input}
                      id="end_time"
                      name="end_time"
                      type="time"
                      className="h-10 text-xs border-slate-200"
                    />
                    <ErrorMessage
                      name="end_time"
                      component="p"
                      className="text-[11px] text-red-600 mt-1"
                    />
                  </div>
                </div>

                {/* Location / Venue Room */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="location"
                    className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1"
                  >
                    <MapPin className="w-3 h-3 text-slate-400" /> Venue Room / Stream Link
                  </Label>
                  <Field
                    as={Input}
                    id="location"
                    name="location"
                    placeholder="e.g. Main Auditorium, Hall B, or Zoom Room 1"
                    className="h-10 text-xs border-slate-200"
                  />
                </div>
              </div>

              {/* Dialog Footer Actions */}
              <DialogFooter className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between">
                <DialogClose asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </Button>
                </DialogClose>

                  <Submitbtn
                    text={isEditing ? "Update Agenda Item" : "Save Agenda Item"}
                    type="submit"
                    loading={loading || isSubmitting}
                  />
                
              </DialogFooter>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

const DeleteAgenda = ({id})=> {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
   
      const {data} = await axios.delete(`/api/v2/event/agenda/${id}`);

      // Invalidate event cache if eventId is provided
      if (data.code === 3) {
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
      }else{
        setLoading(false);
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        handlers.toggle()
        queryClient.invalidateQueries({
          queryKey: ["WEBSITE_EVENT", { id: params?.event_id }],
        });
      }
    } catch (error) {
      console.error("Failed to delete ticket tier:", error);
    } finally {
      setLoading(false);
    }
  };

  return(
    <>
    <AlertDialog open={open} onOpenChange={()=>handlers.toggle()}>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="sm"
          className="h-8 px-2.5 text-xs font-semibold gap-1.5 cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="sm:max-w-[425px] bg-white rounded-2xl p-6">
        <AlertDialogHeader className="space-y-2">
          <AlertDialogTitle className="text-base font-bold text-slate-900 leading-tight">
            Delete Event Agenda?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed">
            Are You Sure You Want to delete this Event Agenda. This will permanently remove this agenda item from your event.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="pt-4 flex items-center justify-end gap-2 sm:justify-end">
          <AlertDialogCancel
            disabled={loading}
            className="text-xs font-semibold h-9 rounded-xl border-slate-200 text-slate-600 hover:text-slate-800 cursor-pointer"
          >
            Cancel
          </AlertDialogCancel>

          <Button
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs h-9 px-4 rounded-xl cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> Deleting...
              </>
            ) : (
              "Confirm Delete"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  )
}