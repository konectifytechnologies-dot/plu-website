import { useState } from "react";
import { Plus, Trash2, Edit2, Loader2, Calendar as CalendarIcon, DollarSign, ImagePlus, Ticket } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import useQueryParams from "@/hooks/useSearchParams";
import { useEffect } from "react";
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
import { useDisclosure } from "@mantine/hooks";
import CurrencyDropdown from "@/components/reusable/currencydropdown";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { format, parseISO } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import axios from "@/lib/axios";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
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

export default function TicketManager ({ tickets }) {
  const {params, updateParams} = useQueryParams()

  useEffect(()=> {
    if(!params.event_id){
      updateParams({currentStep:1})
    }
  },[params])


  return (
    <Card >
      <CardHeader>
        <CardTitle className="text-xl font-figtree text-primary">Ticket Tiers</CardTitle>
        <CardDescription className="font-figtree">Configure the ticket types available for your event.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
       

        {/* Added Tickets List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-sm font-figtree">Available Tickets ({tickets.length})</h4>
            <AddTicket />
          </div>
          <Separator className="my-3" />
          {tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/25 bg-muted/10 p-8 text-center animate-in fade-in-50">
              {/* Icon Badge */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Ticket className="h-6 w-6" />
              </div>

              {/* Title & Description */}
              <h3 className="text-base font-semibold text-primary font-figtree">No tickets added yet</h3>
              <p className="mt-1 text-sm font-figtree text-muted-foreground max-w-xs">
                Create ticket tiers (e.g., General Admission, Early Bird, or VIP) to start selling tickets for your event.
              </p>
              <br />
              <AddTicket />
            </div>
          ) : (
            <div className="space-y-2">
              {tickets.map((ticket) => (
                  <Card
                    key={ticket.id}
                    className={cn(`bg-white border-slate-200/90 shadow-2xs hover:border-slate-300 transition-all overflow-hidden relative`)}
                  >
                      <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center w-full justify-between gap-4 min-w-0">
                              <div className="space-y-1 min-w-0">
                                  <div className="flex items-center gap-2 flex-wrap">
                                      <h4 className="text-sm font-bold text-slate-900 truncate">{ticket.name}</h4>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] block text-primary font-figtree uppercase">
                                      Price
                                    </span>
                                    <span className="text-sm font-figtree font-bold">
                                      {ticket.currency_symbol}
                                      {Number(ticket.price).toLocaleString()}
                                    </span>
                                  </div>
                                  {ticket.description && <p className="text-xs text-slate-500 line-clamp-1 leading-relaxed">{ticket.description}</p>}
                                  {(ticket.sales_start_date || ticket.sales_end_date) && (
                                        <div className="flex items-center gap-2 text-sm text-primary pt-1">
                                          <CalendarIcon className="w-3 h-3 text-slate-400 shrink-0" />
                                          <span>
                                            {ticket.sales_start_date
                                              ? format(parseISO(ticket.sales_start_date), "PPP")
                                              : "Now"}{" "}
                                            -{" "}
                                            {ticket.sales_end_date
                                              ? format(parseISO(ticket.sales_end_date), "PPP")
                                              : "Until Sold Out"}
                                          </span>
                                        </div>
                                      )}
                              </div>
                              <div className="flex items-center gap-2">
                                <AddTicket ticket={ticket} />
                                <DeleteTicket id={ticket.id} />
                              </div>
                          </div>
                      </CardContent>
                  </Card>
              ))}
            </div>
          )}
        </div>

        <div className="py-2 flex items-center justify-between">
          <button 
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-primary bg-gray-50  shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            onClick={()=>updateParams({currentStep:'event'})}
          >
            <CalendarIcon/> Back To Event
          </button>
          <button
            onClick={()=>updateParams({currentStep:'agenda'})}
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <Ticket/> Add Event Schedule
          </button>
        </div>
      </CardContent>
    </Card>
  );
};


export const AddTicket  = ({ticket}) => {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const isEditing = Boolean(ticket);
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading]= useState(false)

  const initialValues = {
    shop_id: ticket?.shop_id || params?.siteid,
    name: ticket?.name || "",
    description: ticket?.description || "",
    currency: ticket?.currency || "Kenyan Shilling",
    currency_symbol: ticket?.currency_symbol || "KES",
    quantity: ticket?.quantity ?? 100,
    price: ticket?.price ?? 0,
    isOnSale:ticket?.isOnSale ?? false,
    sales_start_date: ticket?.sales_start_date || "",
    sales_end_date: ticket?.sales_end_date || "",
  };

  const handleSubmit = async (values,{resetForm, setSubmitting, setFieldError }) => {
    try {
      setLoading(true);
      const endpoint = isEditing
        ? `/api/v2/event/ticket/${ticket?.id}`
        : `/api/v2/event/ticket/${params?.event_id}`;

 

      const payload = {
        ...values,
        sales_start_date:values.isOnSale ? convertdate(values.sales_start_date) : "",
        sales_end_date:values.isOnSale ? convertdate(values.sales_end_date) : "",
        quantity: Number(values.quantity),
        price: Number(values.price),
      };

      const method = isEditing ? 'patch' : 'post';
      const {data} = await axios({method, url:endpoint, data:payload});
      console.log(data);
      if(data.code === 3){
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
      }else{
        setLoading(false);
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        queryClient.invalidateQueries(["WEBSITE_EVENT", { id: params?.event_id }])
        isEditing && handlers.toggle()
        resetForm()
      }
      
   

      //handlers.close();

    } catch (error) {
      setLoading(false)
      if (error.response?.data?.error) {
        console.log(error.response?.data?.error)
        setFieldError("name", error.response.data.error);
      }
    } finally {
      setSubmitting(false); 
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
      <DialogTrigger asChild>
          <Button className="bg-blue-600 hover:bg-blue-700 font-figtree font-medium text-xs gap-1.5 cursor-pointer">
            {isEditing ? <><Edit2 /> Edit</> : <><Plus className="w-4 h-4" /> Add Ticket</>}
          </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[720px] p-0 overflow-hidden gap-0 bg-white">
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary">
          <DialogTitle className="font-figtree text-lg text-primary">
            {isEditing ? "Edit Ticket Tier" : "Add A Ticket Tier"}
          </DialogTitle>
          <DialogDescription className="font-figtree text-xs text-primary mt-1">
            {isEditing
              ? "Edit details for this ticket tier."
              : "Create a new ticket tier (e.g. Early Bird, VIP, General Admission)."}
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({values, isSubmitting, setFieldValue,touched,handleChange,handleBlur}) => (
            <Form className="flex flex-col">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {/* Ticket Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Ticket Tier Name *
                  </Label>
                  <Field
                    as={Input}
                    id="name"
                    name="name"
                    placeholder="e.g. VIP Pass, Early Bird, General Admission"
                    className="h-10 text-xs border-slate-200"
                  />
                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <Label htmlFor="description" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Description 
                  </Label>
                  <Field
                    as={Textarea}
                    id="description"
                    name="description"
                    rows={3}
                    placeholder="Describe what perks or access this ticket includes..."
                    className="text-xs border-slate-200 resize-none leading-relaxed"
                  />
                  <ErrorMessage
                    name="description"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Price & Quantity Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Currency</label>
                    <CurrencyDropdown 
                      currency={values.currency_symbol} 
                      currency_name={values.currency}
                      onChange={(item)=> {
                        setFieldValue('currency_symbol', item.symbol)
                        setFieldValue('currency', item.currency_name)
                      }} 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="price" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Price *
                    </Label>
                    <Field
                      as={Input}
                      id="price"
                      name="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="h-10 text-xs font-mono border-slate-200"
                    />
                    <ErrorMessage
                      name="price"
                      component="p"
                      className="text-[11px] text-red-600 mt-1"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                    <Label htmlFor="quantity" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Total Tickets Available *
                    </Label>
                    <Field
                      as={Input}
                      id="quantity"
                      name="quantity"
                      type="number"
                      placeholder="100"
                      className="h-10 text-xs font-mono border-slate-200"
                    />
                    <ErrorMessage
                      name="quantity"
                      component="p"
                      className="text-[11px] text-red-600 mt-1"
                    />
                  </div>

                  <label 
                      htmlFor="is_on_sale" 
                      className={cn("flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-4 shadow-sm",
                        values.isOnSale && 'border border-blue-600 bg-blue-50'
                      )}
                    >
                      <div className="space-y-0.5">
                        <h6 className="text-sm font-semibold text-foreground cursor-pointer">is on Sale</h6>
                        <p className="text-xs text-muted-foreground">
                          Is this ticket on sale with a sales start and end date  e.g Early Bird tickets
                        </p>
                      </div>
                      <Switch
                        id="is_on_sale"
                        checked={values.isOnSale}
                        onCheckedChange={(checked) => {
                          setFieldValue('isOnSale', checked);
                        }}
                      />
                  </label>

                {/* Sales Start & End Date Grid */}
                {values.isOnSale && <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-figtree font-bold text-slate-700 uppercase tracking-wider block">
                      Sales Start Date
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-10 justify-start text-left font-normal text-xs border-slate-200",
                            !values.sales_start_date && "text-slate-400"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {values.sales_start_date ? (
                            format(parseISO(values.sales_start_date), "PPP")
                          ) : (
                            <span>Pick a start date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={
                            values.sales_start_date
                              ? parseISO(values.sales_start_date)
                              : undefined
                          }
                          onSelect={(date) =>
                            setFieldValue(
                              "sales_start_date",
                              date ? date.toISOString() : ""
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-figtree font-bold text-slate-700 uppercase tracking-wider block">
                      Sales End Date
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-10 justify-start text-left font-normal text-xs border-slate-200",
                            !values.sales_end_date && "text-slate-400"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {values.sales_end_date ? (
                            format(parseISO(values.sales_end_date), "PPP")
                          ) : (
                            <span>Pick an end date</span>
                          )}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={
                            values.sales_end_date
                              ? parseISO(values.sales_end_date)
                              : undefined
                          }
                          onSelect={(date) =>
                            setFieldValue(
                              "sales_end_date",
                              date ? date.toISOString() : ""
                            )
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>}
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
                <Submitbtn text={isEditing ? "Update Ticket" : "Save Ticket"} type="submit" loading={loading} />
              </DialogFooter>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

const DeleteTicket = ({id})=> {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
   
      const {data} = await axios.delete(`/api/v2/event/ticket/${id}`);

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
            Delete Ticket?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed">
            Are You Sure You Want to delete this ticket. This will permanently remove this ticket option from your event.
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