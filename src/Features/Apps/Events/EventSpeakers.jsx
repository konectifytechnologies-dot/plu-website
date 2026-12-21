import {
  Users,
  Trash2,
  ImagePlus,
  Globe,
  Plus, Edit2, Check, Loader2, Ticket,
  PlusCircle,
} from "lucide-react";
import { IconClick } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from "@/lib/axios";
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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import useQueryParams from "@/hooks/useSearchParams";
import { IconBrandLinkedin, IconBrandTwitter } from "@tabler/icons-react";
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal";
import { useQueryClient } from "@tanstack/react-query";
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




export default function EventSpeaker({speakers = []}) {
    const {updateParams} = useQueryParams()
  const [searchTerm, setSearchTerm] = useState("");
  // Filter speakers by name, title, or bio
  const filteredSpeakers = speakers.filter((speaker) => {
    const term = searchTerm.toLowerCase();
    return (
      speaker.name.toLowerCase().includes(term) ||
      (speaker.title && speaker.title.toLowerCase().includes(term)) ||
      (speaker.bio && speaker.bio.toLowerCase().includes(term))
    );
  });

  // Helper to extract initials for avatar fallback
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

 

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Component Header & Search Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 font-figtree flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" /> Featured Speakers
          </h2>
          <p className="text-xs text-slate-500 font-figtree mt-0.5">
            Keynote speakers, panelists, and hosts featured in this event.
          </p>
        </div>
        <AddSpeaker />
      </div>

      {/* Main Speakers Display */}
      {filteredSpeakers.length === 0 ? (
        /* Empty State */
        <div className="bg-white p-10 mx-auto text-center rounded-2xl border border-dashed border-slate-200 space-y-2">
          <div>
            <Users className="w-8 h-8 text-slate-300 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">No speakers found</h3>
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
                {searchTerm
                ? "No speakers matched your search criteria."
                : "No speakers have been added to this event lineup yet."}
            </p>
          </div>
          <div className="mx-auto flex justify-center">
            <AddSpeaker />
          </div>
        </div>
      ) :  (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSpeakers.map((speaker) => (
            <Card
              key={speaker.id}
              className="bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs transition-all flex flex-col justify-between overflow-hidden group"
            >
              <CardContent className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  {/* Top Bar: Avatar & Action Buttons */}
                  <div className="flex items-start justify-between gap-3">
                    <Avatar className="w-14 h-14 border-2 border-slate-100 shadow-2xs">
                      <AvatarImage src={speaker.avatar_url} alt={speaker.name} />
                      <AvatarFallback className="bg-slate-900 text-white font-bold text-xs">
                        {getInitials(speaker.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  {/* Name & Title */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-figtree group-hover:text-blue-600 transition-colors">
                      {speaker.name}
                    </h3>
                    {speaker.title && (
                      <p className="text-xs font-figtree text-blue-600 font-medium mt-0.5">
                        {speaker.title}
                      </p>
                    )}
                  </div>

                  {/* Bio */}
                  {speaker.bio && (
                    <p className="text-xs font-figtree text-slate-500 line-clamp-3 leading-relaxed">
                      {speaker.bio}
                    </p>
                  )}
                </div>

                {/* Social Links Footer */}
                {speaker.social_links && (
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                    
                   
                  </div>
                )}
                <div className="flex items-center gap-1 bg-slate-50 border border-slate-200/80 rounded-xl p-1">
                    <AddSpeaker speaker={speaker} />
                    <DeleteSpeaker id={speaker.id} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <div className="py-2 flex items-center justify-between">
          <button 
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-primary bg-gray-50  shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" 
            onClick={()=>updateParams({currentStep:'faq'})}
          >
            <Ticket/> Back To FAQs
          </button>
          <button
            onClick={()=>updateParams({currentStep:'publish'})}
            className="px-4 py-2 flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-indigo-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <PlusCircle/> Proceed to Publish Event
          </button>
        </div>
    </div>
  );
}







export const AddSpeaker = ({speaker}) => {
  const isEditing = Boolean(speaker);
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const initialValues = {
    name: speaker?.name || "",
    title: speaker?.title || "",
    bio: speaker?.bio || "",
    avatar: speaker?.avatar_url || null,
    social_links: {
      twitter: speaker?.social_links?.twitter || "",
      linkedin: speaker?.social_links?.linkedin || "",
      website: speaker?.social_links?.website || "",
    },
  };

 

  const handleSubmit = async (values,{ setSubmitting, resetForm, setFieldError }) => {
    try {
      const endpoint = isEditing
        ? `/api/v2/event/speaker/${speaker?.id}`
        : `/api/v2/event/speaker/${params?.event_id}`;

      const method = isEditing ? "patch" : "post";

      const payload = {
        ...values,
        shop_id: params?.siteid,
      };

      const {data} =await axios[method](endpoint, payload);
      console.log(data)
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
    } catch (error) {
      if (error.response?.data?.error) {
        setFieldError("name", error.response.data.error);
      }
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button variant="ghost" size="sm" className="h-8 px-2 w-fit text-slate-600">
            <Edit2 className="w-3.5 h-3.5 mr-1" /> Edit
          </Button>
        ) : (
          <Button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold flex items-center gap-1.5 cursor-pointer">
            <Plus className="w-4 h-4" /> Add Event Speaker
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-[620px] p-0 overflow-hidden gap-0 bg-white">
        <DialogHeader className="p-6 pb-4 bg-gray-50">
          <DialogTitle className="font-figtree text-lg text-primary">
            {isEditing ? "Edit Event Speaker" : "Add Event Speaker"}
          </DialogTitle>
          <DialogDescription className="font-figtree text-xs text-primary mt-1">
            {isEditing
              ? "Update bio and details for this speaker."
              : "Add keynote speakers, hosts, or panelists to your event lineup."}
          </DialogDescription>
        </DialogHeader>
   

        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({values, setFieldValue, isSubmitting }) => (
            <Form id="speaker-form" className="flex flex-col">
              {/* Scrollable Form Body */}
              <div className="p-6 space-y-4 max-h-[55vh] overflow-y-auto">
               {values.avatar ? 
                        <div className="relative h-[30vh] w-48">
                          <div className="absolute top-6 z-10 right-0 mx-4">
                            <Button type="button" onClick={()=> setFieldValue('avatar', null)}>
                            <ImagePlus className="h-6 w-6 text-primary" />Change Image
                            </Button>
                        </div>
                          <img src={values.avatar} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                        </div>
                          :
                        <ImagePickerModal 
                        handleSelect={(file)=> {
                            const pic = file.file_path ? file.file_path : file
                            setFieldValue('avatar', pic)
                        }}
                        >
                          <div className="flex cursor-pointer flex-col gap-2 border border-dashed rounded-xl bg-white-light py-4 md:py-8 border-input">
                              <div className="flex flex-col items-center justify-center px-4 py-6 text-center">
                                  <ImagePlus className="h-6 w-6 text-primary" />
                                  <p className="mb-1.5 text-sm font-medium">Select A Picture</p>
                                  <p className="text-muted-foreground text-xs">SVG, PNG, JPEG, JPG or GIF (max. 4 MB)</p>
                                  <p className="flex items-center gap-2 border border-primary rounded-full py-2 px-8 font-text font-medium my-4 hover:bg-white transition-all duration-200">
                                    <IconClick /> <span>Select Speaker Photo</span>
                                  </p>
                              </div>
                          </div>
                        </ImagePickerModal>
                }
                <div className="space-y-1.5">
                  <Label htmlFor="name" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Speaker Full Name *
                  </Label>
                  <Field
                    as={Input}
                    id="name"
                    name="name"
                    placeholder="e.g. Dr. Jane Doe"
                    className="h-10 text-xs border-slate-200 focus-visible:ring-blue-500"
                  />
                  <ErrorMessage
                    name="name"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Professional Title */}
                <div className="space-y-1.5">
                  <Label htmlFor="title" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Professional Title / Role
                  </Label>
                  <Field
                    as={Input}
                    id="title"
                    name="title"
                    placeholder="e.g. VP of AI Research at TechCorp"
                    className="h-10 text-xs border-slate-200 focus-visible:ring-blue-500"
                  />
                  <ErrorMessage
                    name="title"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Speaker Bio */}
                <div className="space-y-1.5">
                  <Label htmlFor="bio" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Speaker Bio
                  </Label>
                  <Field
                    as={Textarea}
                    id="bio"
                    name="bio"
                    rows={3}
                    placeholder="Brief background about the speaker's expertise and accomplishments..."
                    className="text-xs border-slate-200 resize-none leading-relaxed focus-visible:ring-blue-500"
                  />
                  <ErrorMessage
                    name="bio"
                    component="p"
                    className="text-[11px] text-red-600 mt-1"
                  />
                </div>

                {/* Social Links Sub-Section */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Social Media Profiles
                  </span>

                  <div className="space-y-2">
                    {/* LinkedIn */}
                    <div className="relative">
                      <div className="absolute left-3 top-2.5 text-slate-400">
                        <IconBrandLinkedin className="w-4 h-4" />
                      </div>
                      <Field
                        as={Input}
                        name="social_links.linkedin"
                        placeholder="https://linkedin.com/in/username"
                        className="pl-9 h-9 text-xs font-mono border-slate-200"
                      />
                      <ErrorMessage
                        name="social_links.linkedin"
                        component="p"
                        className="text-[11px] text-red-600 mt-1"
                      />
                    </div>

                    {/* Twitter / X */}
                    <div className="relative">
                      <div className="absolute left-3 top-2.5 text-slate-400">
                        <IconBrandTwitter className="w-4 h-4" />
                      </div>
                      <Field
                        as={Input}
                        name="social_links.twitter"
                        placeholder="https://x.com/username"
                        className="pl-9 h-9 text-xs font-mono border-slate-200"
                      />
                      <ErrorMessage
                        name="social_links.twitter"
                        component="p"
                        className="text-[11px] text-red-600 mt-1"
                      />
                    </div>

                    {/* Website */}
                    <div className="relative">
                      <div className="absolute left-3 top-2.5 text-slate-400">
                        <Globe className="w-4 h-4" />
                      </div>
                      <Field
                        as={Input}
                        name="social_links.website"
                        placeholder="https://speakerwebsite.com"
                        className="pl-9 h-9 text-xs font-mono border-slate-200"
                      />
                      <ErrorMessage
                        name="social_links.website"
                        component="p"
                        className="text-[11px] text-red-600 mt-1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Footer */}
              <DialogFooter className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handlers.close()}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  //disabled={loading || isSubmitting}
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-all flex items-center gap-2 cursor-pointer"
                >
                  {loading || isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      {isEditing ? "Update Speaker" : "Add Speaker"}
                    </>
                  )}
                </Button>
              </DialogFooter>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

const DeleteSpeaker = ({id})=> {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
   
      const {data} = await axios.delete(`/api/v2/event/speaker/${id}`);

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
            Delete Event Speaker?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs text-slate-500 leading-relaxed">
            Are You Sure You Want to delete this Event Speaker. This will permanently remove this speaker from your event.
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