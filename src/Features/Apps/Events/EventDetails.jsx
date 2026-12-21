import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal";
import { ImagePlus, Plus, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useMediaQuery } from "@mantine/hooks";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import QuillTextEditor from "@/components/reusable/quilltexteditor";
import TextInput from "@/components/ui/textinput";
import { IconClick } from "@tabler/icons-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, CalendarDays, Clock, ChevronDown } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Spinner } from "@/components/ui/spinner";
import Categoriesdropdown from "@/components/reusable/categorydropdown";
import { Form, Formik } from "formik";
import { useEffect, useState } from "react";
import TimePicker from "@/components/ui/time-picker";
import { Separator } from "@/components/ui/separator";
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";
import Notiflix from "notiflix";
import AddCategoryForm from "../Shop/Categories/AddCategoryForm";
import { convertdate } from "@/lib/utilFns";

const EventDetails = ({event}) => {
  const {params, updateParams} = useQueryParams()
  const isDesktop =  useMediaQuery('(min-width: 56.25em)');
  const [loading, setLoading] = useState(false);


  const [formData, setFormData] = useState({
    name:'',
    summary:'',
    picture: '',
    category_id:'',
    category:'',
    location:'',
    description:'',
    recur_event:false,
    start_date:'',
    end_date:'',
    start_time:'',
    end_time:''
  })
 
  useEffect(()=> {
    if(event){
      setFormData({
        name:event.name,
        summary:event.summary,
        picture:event.poster_image || '',
        category_id:event.category_id || '',
        category:event.category || '',
        location:event.location,
        description:event.description,
        start_date:event.date,
        end_date:event.end_date || '',
        start_time:event.start_time,
        end_time:event.end_time || ''
      })
    }
  },[event])

 

  const handleSubmit = async(values, {resetForm, setSubmitting, setFieldError}) => {
    try{
      setLoading(true);
      const sendParams = {
        picture:values.picture,
        name:values.name,
        summary:values.summary,
        category_id:values.category_id,
        location:values.location,
        description:values.description,
        recur_event:values.recur_event || false,
        start_date: convertdate(values.start_date),
        end_date:convertdate(values.end_date),
        start_time:values.start_time,
        end_time:values.end_time
      }
      const url = params?.event_id ?  `/api/v2/event/${event.id}` : `/api/v2/website/event/${params?.siteid}`
      const method = params?.event_id ? 'patch' : 'post';
      const {data} = await axios({method, url, data:sendParams});
      if(data.code === 3){
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
      }else{
        setLoading(false);
        Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
        !params?.event_id && updateParams({currentStep:'tickets', event_id:data.data.id})
      }
    } catch (error) {
      setLoading(false)
      if (error.response?.data?.error) {
        console.log(error.response?.data?.error)
        setFieldError("name", error.response.data.error);
      }
    } finally {
      setSubmitting(false); 
    }
  }
  return (
    <div className="space-y-6">
       <Formik
          initialValues={formData}
          onSubmit={handleSubmit}
          enableReinitialize          
        >
          {({submitForm,values,setFieldValue,touched,handleChange,handleBlur,isSubmitting})=> (
            <Form>
            <Card>
              <CardHeader>
                <CardTitle className="font-bebas font-medium text-primary text-xl">Event Overview</CardTitle>
                <CardDescription className="font-figtree text-muted-foreground text-sm">Be clear and descriptive so attendees know what to expect.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="my-2">
                      {values.picture ? 
                        <div className="relative h-[40vh] w-full">
                          <div className="absolute top-6 z-10 right-0 mx-4">
                            <Button type="button" onClick={()=> setFieldValue('picture',null)}>
                            <ImagePlus className="h-6 w-6 text-primary" />Change Image
                            </Button>
                        </div>
                          <img src={values.picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                        </div>
                          :
                        <ImagePickerModal 
                          handleSelect={(file)=> {
                            const pic = file.file_path ? file.file_path : file
                            setFieldValue('picture', pic)
                          }}
                        >
                          <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-4 md:py-8 border-input">
                              <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                                  <ImagePlus className="h-6 w-6 text-primary" />
                                  <p className="mb-1.5 text-sm font-medium">Select A Picture</p>
                                  <p className="text-muted-foreground text-xs">SVG, PNG, JPEG, JPG or GIF (max. 4 MB)</p>
                                  <p className="flex items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                                    <IconClick /> <span>Select Picture</span>
                                  </p>
                              </div>
                          </div>
                        </ImagePickerModal>
                      }
                    </div>
                <div>
                  <Label htmlFor="title" className="py-2">Event Title *</Label>
                  <input
                    id="title"
                    name="name"
                    placeholder="Give your event a clear, catchy name"
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="w-full bg-[#f4f6f5] border border-input text-sm rounded-lg pl-10 pr-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#082a1d] transition"
                  />
                </div>

                <div>
                  <Label htmlFor="summary" className="flex py-2 text-primary flex-col items-start gap-2 font-figtree">
                      <h6 className="font-medium">Event Summary *</h6>
                      <span className="text-sm text-muted-foreground">Grab people's attention with a short description about your event.</span>
                  </Label>
                  <TextInput maxLength="155" value={values.summary} setValue={(newValue)=> setFieldValue('summary', newValue)} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="py-2 font-figtree">Category</Label>
                    <Categoriesdropdown 
                      value={values.category} 
                      handleSelect={(item)=> {
                        setFieldValue('category_id', item.id)
                        setFieldValue('category', item.name)
                      }} 
                    />
                 
                    <div className="my-2">
                      <AddCategoryForm 
                        handleSelect={(item)=> {
                          setFieldValue('category_id', item.id)
                          setFieldValue('category', item.name)
                        }} 
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="location" className="py-2 font-figtree">Location</Label>
                    <input
                      id="location"
                      name="location"
                      //placeholder="Venue name or Online UL"
                      value={values.location}R
                      className="w-full bg-[#f4f6f5] border border-input text-sm rounded-lg pl-10 pr-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#082a1d] transition"
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>


                <div>
                  <Label htmlFor="description" className="py-2 font-figtree">Full Description</Label>
                  <QuillTextEditor  value={values.description} onChange={(value) => setFieldValue('description', value)} placeholder="Property description" />
                </div>
              </CardContent>
            </Card>
            {/*<Card>
              <CardContent>
                  <Label className="py-2 font-bebas text-xl">Type Of Event</Label>
                <label 
                  htmlFor="recur_event" 
                  className={cn("flex cursor-pointer items-center justify-between rounded-lg border border-border bg-card p-4 shadow-sm",
                    values.recur_event && 'border border-blue-600 bg-blue-50'
                  )}
                >
                      <div className="space-y-0.5">
                        <h6 className="text-sm font-semibold text-foreground cursor-pointer">
                          Recurring Event
                        </h6>
                        <p className="text-xs text-muted-foreground">
                          Is This A Recurring Event
                        </p>
                      </div>

                    <Switch
                      id="custom_message"
                      checked={values.recur_event}
                      onCheckedChange={(checked) => {
                        setFieldValue('recur_event', checked);
                      }}
                    />
                </label>
              </CardContent>
            </Card>*/}
              <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-bebas text-primary">Date and Time</CardTitle>
                    <CardDescription className="font-figtree text-muted-foreground text-sm">Set Event Date & Time.</CardDescription>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-foreground">Event Date</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="start-date" className="text-xs text-muted-foreground">Date</Label>
                                    <Popover>
                                            <PopoverTrigger asChild>
                                            <Button
                                                id="start-date"
                                                variant="outline"
                                                className={cn(
                                                "w-full justify-between text-left font-normal h-10 px-3 rounded-lg border-input bg-background",
                                                !values.start_date && "text-muted-foreground"
                                                )}
                                            >
                                                <span>
                                                {values.start_date ? format(values.start_date, "MMMM d, yyyy") : "Pick a date"}
                                                </span>
                                                <ChevronDown className="h-4 w-4 opacity-50" />
                                            </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={values.start_date}
                                                onSelect={(date) => setFieldValue('start_date', date )}
                                                initialFocus
                                            />
                                            </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="start-date" className="text-xs text-muted-foreground">End Date</Label>
                                    <Popover>
                                            <PopoverTrigger asChild>
                                            <Button
                                                id="start-date"
                                                variant="outline"
                                                className={cn(
                                                "w-full justify-between text-left font-normal h-10 px-3 rounded-lg border-input bg-background",
                                                !values.end_date && "text-muted-foreground"
                                                )}
                                            >
                                                <span>
                                                {values.end_date ? format(values.end_date, "MMMM d, yyyy") : "Pick a date"}
                                                </span>
                                                <ChevronDown className="h-4 w-4 opacity-50" />
                                            </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={values.end_date}
                                                onSelect={(date) => setFieldValue('end_date', date )}
                                                initialFocus
                                            />
                                            </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-foreground">Event Time</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label htmlFor="start-time" className="text-xs text-muted-foreground">Starts At</Label>
                                    <TimePicker 
                                      value={values.start_time}
                                      label="Start Time"
                                      onChange={(time)=> setFieldValue('start_time', time)}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="start-time" className="text-xs text-muted-foreground">Ends At</Label>
                                    <TimePicker 
                                      value={values.end_time}
                                      label="Start Time"
                                      onChange={(time)=> setFieldValue('end_time', time)}
                                    />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </CardHeader>
              </Card>
              <Separator className="my-3" />
              <button
                type="submit"
                className="px-4 py-2 w-full border border-transparent rounded-md text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {loading ? 
                <span className='flex items-center justify-center gap-2'><Spinner /> Loading...</span> 
                : 
                <>{params?.event_id ? 'Save Changes' : 'Create Event'}</>
                }
              </button>
          </Form>
          )}
        </Formik>
        <Separator className="my-3" />
        <div className="flex items-center justify-between py-2">
          <button
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
              <Plus/> Publish Event
          </button>
          <button
            onClick={()=>updateParams({currentStep:'tickets'})}
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
              <Ticket/> Proceed To Tickets
          </button>
        </div>

      {/* Event Overview Card */}
     
      
      

    </div>
  );
};

export default EventDetails