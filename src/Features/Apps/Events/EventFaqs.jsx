import { useState } from "react";
import { HelpCircle, Ticket, Edit2, Trash2, Loader2, CircleQuestionMark, MessageSquare, MessageSquareText, Plus, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Submitbtn from "@/components/reusable/submitbtn";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog"
import { useQueryClient } from "@tanstack/react-query";
import useQueryParams from "@/hooks/useSearchParams";
import { useDisclosure } from "@mantine/hooks";
import axios from "@/lib/axios";
import Notiflix from "notiflix";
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


export default function EventFaqs({faqs}) {
  const {params, updateParams} = useQueryParams()
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

 

  // Filter FAQs based on search input and selected category tab
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });



  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Component Header */}
      <div className="text-center flex items-center justify-between sm:text-left space-y-1">
        <h2 className="text-xl font-bold text-slate-900 flex items-center justify-center sm:justify-start gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" /> Event Faqs
        </h2>
        <AddFaq />
      </div>

  

      {/* FAQs Accordion Container */}
      {filteredFaqs.length === 0 ? (
        /* Empty State */
        <div className="bg-white p-10 text-center rounded-2xl border border-dashed border-slate-200 space-y-2">
          <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">No questions found</h3>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            {searchTerm
              ? "Try searching for a different keyword or clearing your filter."
              : "No frequently asked questions have been added for this event yet."}
          </p>
          <AddFaq />
        </div>
      ) : (
        <Accordion type="single" collapsible className="space-y-2.5">
          {filteredFaqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="bg-white border border-slate-200/90 rounded-2xl px-5 shadow-2xs hover:border-slate-300 transition-all overflow-hidden"
            >
              <AccordionTrigger className="hover:no-underline flex items-center py-4 text-xs sm:text-sm font-bold text-slate-900 text-left gap-3">
                <span className="flex-1 leading-snug">{faq.question}</span>
                <AddFaq faq={faq} />
                <DeleteFaq id={faq.id} />
              </AccordionTrigger>
              <AccordionContent className="pb-4 pt-1 text-xs text-slate-600 leading-relaxed font-sans border-t border-slate-100 mt-1">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
      <div className="py-2 flex items-center justify-between">
          <button 
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-primary bg-gray-50  shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            onClick={()=>updateParams({currentStep:'agenda'})}
          >
            <Ticket/> Back To Event Agendas
          </button>
          <button
            onClick={()=>updateParams({currentStep:'speaker'})}
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <User/> Proceed to Event Speakers
          </button>
        </div>
    </div>
  );
}

export const AddFaq = ({faq}) => {
  const {params} = useQueryParams()
  const queryClient = useQueryClient()
  const isEditing = Boolean(faq);
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const initialValues = {
    question:faq?.question || '',
    answer:faq?.answer || ''
  };

  const handleSubmit = async (values,{resetForm, setSubmitting, setFieldError }) => {
    setLoading(true);
    try {
      const endpoint = isEditing
        ? `/api/v2/event/faq/${faq?.id}`
        : `/api/v2/event/faq/${params?.event_id}`;
      const sendParams = {
        question:values.question,
        shop_id:params?.siteid,
        answer:values.answer
      }
      const method = isEditing ? "patch" : "post";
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
              <Plus className="w-4 h-4" /> Add Faq
            </>
          )}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[620px] p-0 overflow-hidden gap-0 bg-white">
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary">
          <DialogTitle className="font-figtree text-lg text-primary">
            {isEditing ? "Edit Faq" : "Add Faq"}
          </DialogTitle>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="flex flex-col">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto overflow-y-auto">
                {/* Session Title */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="question"
                    className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    FAQ Question*
                  </Label>
                  <Field
                    as={Input}
                    id="question"
                    name="question"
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
                    htmlFor="answer"
                    className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                  >
                    FAQ Answer
                  </Label>
                  <Field
                    as={Textarea}
                    id="answer"
                    name="answer"
                    rows={3}
                    className="text-xs border-slate-200 resize-none leading-relaxed focus-visible:ring-blue-500"
                  />
                  <ErrorMessage
                    name="answer"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>
                {(values.question.trim() || values.answer.trim()) && (
                    <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                        Card Preview
                    </label>
                    <div className="p-4 bg-gray-50/80 rounded-xl border border-gray-200 space-y-1.5">
                        <div className="flex items-start gap-2">
                        <MessageSquareText className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <h4 className="font-semibold text-sm text-gray-900">
                            {values.question || 'Question preview...'}
                        </h4>
                        </div>
                        <p className="text-xs text-gray-600 pl-6 leading-relaxed">
                        {values.answer || 'Answer preview will appear here...'}
                        </p>
                    </div>
                    </div>
                )}
                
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
                    text={isEditing ? "Update FAQ" : "Save FAQ"}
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

const DeleteFaq = ({id})=> {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
   
      const {data} = await axios.delete(`/api/v2/event/faq/${id}`);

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
            Delete FAQ?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed">
            Are You Sure You Want to delete this FAQ. This will permanently remove this FAQ from your event.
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

