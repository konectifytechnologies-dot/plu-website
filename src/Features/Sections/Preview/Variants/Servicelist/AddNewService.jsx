import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { useQueryClient } from "@tanstack/react-query";
import { useSnapshot } from "valtio";
import Notiflix from "notiflix";
import { IconPhoto, IconPlus, IconX, IconCheck } from "@tabler/icons-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ErrorAlert from "@/components/ui/error_alert";
import Submitbtn from "@/components/reusable/submitbtn";
import QuillTextEditor from "@/components/reusable/quilltexteditor";
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage";
import { queryParamsStore } from "@/stores/queryParamsStore";
import axios from "@/lib/axios";
import { ImagePickerModal } from "@/Features/Sections/Editor/Components/ImagePickerModal";
import TextInput from "@/components/ui/textinput";


export default function AddNewService() {
  const params = useSnapshot(queryParamsStore);
  const siteid = params?.state?.siteid;
  const queryClient = useQueryClient();

  const [open, handlers] = useDisclosure(false);
  const [content, setContent] = useState("");
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [snippet, setSnippet] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const resetForm = () => {
    setContent("");
    setFile(null);
    setSnippet("");
    setName("");
    setError(null);
  };

  const addService = async () => {
    setError(null);

    // Form Validations
    if (!name.trim()) {
      Notiflix.Notify.failure("Service name is required", { position: "center-top" });
      setError("Please provide a name for this service.");
      return;
    }

    const isEmptyContent = !content || content === "<p></p>" || content.trim() === "";
    if (isEmptyContent) {
      Notiflix.Notify.failure("Service description cannot be empty", { position: "center-top" });
      setError("Please write a short description or detailed overview of this service.");
      return;
    }

    setLoading(true);

    try {
      const sendParams = {
        content,
        picture: file || "https://assets.disqav.com/disqav/placeholder.jpg",
        name,
        snippet,
      };

      const url = `/api/v2/service/create/${siteid}`;
      const { data } = await axios.post(url, sendParams);

      if (data?.code === 3 || data?.error) {
        setLoading(false);
        const errMsg = data.error || "Failed to create service.";
        setError(errMsg);
        Notiflix.Notify.failure(errMsg, { position: "center-top" });
      } else {
        queryClient.invalidateQueries({ queryKey: ["WEBSITE_SERVICES", { id: siteid }] });
        setLoading(false);
        Notiflix.Notify.success(data.message || "Service added successfully", { position: "center-top" });
        resetForm();
      }
    } catch (err) {
      setLoading(false);
      const message = err.response?.data?.error || err.message || "An unexpected error occurred.";
      setError(message);
      Notiflix.Notify.failure(message, { position: "center-top" });
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => handlers.toggle()}>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-md shadow-xs gap-1.5 cursor-pointer"
        >
          <IconPlus className="w-4 h-4" /> Add Service
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[640px] p-0 overflow-hidden gap-0 bg-white">
        {/* Header Bar */}
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary">
          <DialogTitle className="font-figtree text-lg text-primary">
            Add New Service
          </DialogTitle>
          <DialogDescription className="font-figtree text-xs text-primary mt-1">
            Add a new practice area, offering, or program to your storefront/website.
          </DialogDescription>
        </DialogHeader>

        {/* Scrollable Form Body */}
        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          {error && <ErrorAlert error={error} />}

          {/* Service Banner Image Picker */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Cover Image
            </Label>
            
            <div className="border border-dashed border-slate-200 rounded-2xl p-3 bg-slate-50/50 flex flex-col items-center justify-center space-y-3">
              {file ? (
                <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-200 group">
                  <img
                    src={file}
                    alt="Service Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="absolute top-2 right-2 p-1.5 bg-slate-900/80 hover:bg-red-600 text-white rounded-full transition-colors cursor-pointer"
                    title="Remove Image"
                  >
                    <IconX className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="text-center py-4 space-y-1">
                  <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2">
                    <IconPhoto className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-700">No cover image selected</p>
                  <p className="text-[11px] text-slate-400">Choose a thumbnail to showcase this service.</p>
                </div>
              )}

              <ImagePickerModal handleSelect={(img) => setFile(img.file_path)}>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-xs font-semibold h-8 rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 gap-1.5 cursor-pointer"
                >
                  <IconPhoto className="w-4 h-4 text-slate-500" />
                  {file ? "Change Picture" : "Select Picture"}
                </Button>
              </ImagePickerModal>
            </div>
          </div>

          {/* Service Name */}
          <div className="space-y-1.5">
            <Label htmlFor="service-name" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Service Name *
            </Label>
            <Input
              id="service-name"
              type="text"
              placeholder="e.g. Legal Consultation, Digital Strategy, etc."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-xs border-slate-200 focus-visible:ring-blue-500 rounded-xl"
            />
          </div>

          {/* Service Snippet */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="service-snippet" className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Short Snippet
              </Label>
            </div>
            <TextInput maxLength="155" value={snippet} setValue={setSnippet} />

          </div> 

          {/* Detailed Content Quill Editor */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Full Description *
            </Label>
            <div className="rounded-2xl border border-slate-200 overflow-hidden focus-within:ring-1 focus-within:ring-blue-500">
              <QuillTextEditor
                value={content}
                onChange={(value) => setContent(value)}
                placeholder="Detail key deliverables, requirements, and benefits..."
              />
            </div>
          </div>
        </div>

        {/* Modal Actions Footer */}
        <DialogFooter className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between shrink-0">
          <DialogClose asChild>
            <Button
              type="button"
              variant="ghost"
              className="text-xs font-semibold text-slate-600 hover:text-slate-800 rounded-xl"
            >
              Cancel
            </Button>
          </DialogClose>

          <Submitbtn
            text="Add Service"
            type="button"
            btnfn={addService}
            loading={loading}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}