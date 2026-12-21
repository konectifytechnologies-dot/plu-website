import React, { useState } from "react";
import { IconPlus, IconCheck, IconShare } from "@tabler/icons-react";
import { nanoid } from "nanoid";

import {
  Dialog,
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

import IconPicker from "@/components/reusable/icon-picker";
import { updateElements } from "@/db/dbPost";

export default function AddSocialIcon({ element }) {
  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newSocial, setNewSocial] = useState({
    id: nanoid(),
    icon: "",
    title: "",
    value: "",
    background: "",
  });

  const resetForm = () => {
    setNewSocial({
      id: nanoid(),
      icon: "",
      title: "",
      value: "",
      background: "",
    });
  };

  const handleOpenChange = (newOpenState) => {
    setOpen(newOpenState);
    if (newOpenState) {
      resetForm();
    }
  };

  const handleChange = (field, value) => {
    setNewSocial((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
   
    setIsSaving(true);

    try {
      const currentList = element?.data?.list || [];
      const newList = [...currentList, newSocial];

      await updateElements(element.id, "data", { list: newList });
      setOpen(false);
      //resetForm();
    } catch (error) {
      console.error("Failed to save new social icon:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const valueLabel =
    element?.type === "socialmediaicons"
      ? "Target Social Page / Profile Link"
      : "Value (URL, Phone, or Address)";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <Button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 h-9 rounded-xl shadow-xs cursor-pointer"
        >
          <IconPlus size={16} />
          <span>Add New</span>
        </Button>
      </DialogTrigger>

      {/* Dialog Modal Container */}
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden gap-0 bg-white rounded-2xl">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
              <IconShare className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold text-primary font-figtree leading-tight">
                Add New Social Icon
              </DialogTitle>
              <DialogDescription className="text-xs text-primary font-figtree mt-1">
                Choose an icon symbol, name, and URL destination for this item.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Form Container with Scroll Area */}
        <form className="flex flex-col">
          {/* Scrollable Modal Body */}
          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Icon Picker Container */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Icon Symbol
              </Label>
              <div
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                className="bg-slate-50/80 p-3 rounded-xl border border-slate-200"
              >
                <IconPicker
                  setIcon={(iconValue) => handleChange("icon", iconValue)}
                  icon={newSocial.icon}
                />
              </div>
            </div>

            {/* Title Input */}
            <div className="space-y-1.5">
              <Label
                htmlFor="add-social-title"
                className="text-xs font-bold text-slate-700 uppercase tracking-wider block"
              >
                Platform Title *
              </Label>
              <Input
                id="add-social-title"
                type="text"
                required
                placeholder="e.g. Facebook, Instagram, Phone, Email"
                value={newSocial.title}
                onChange={(e) => handleChange("title", e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="h-10 text-xs border-slate-200 focus-visible:ring-sky-500"
              />
            </div>

            {/* Value Input */}
            <div className="space-y-1.5">
              <Label
                htmlFor="add-social-value"
                className="text-xs font-bold text-slate-700 uppercase tracking-wider block"
              >
                {valueLabel} *
              </Label>
              <Input
                id="add-social-value"
                type="text"
                required
                placeholder="e.g. https://facebook.com/yourshop or +2547..."
                value={newSocial.value}
                onChange={(e) => handleChange("value", e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="h-10 text-xs font-mono border-slate-200 focus-visible:ring-sky-500"
              />
            </div>
          </div>

          {/* Dialog Footer Actions (Fixed at bottom) */}
          <DialogFooter className="p-4 px-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between sm:justify-between shrink-0">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              className="text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={handleSave}
              //disabled={isSaving}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 h-10 rounded-xl cursor-pointer"
            >
              <IconCheck size={16} className="mr-1.5" />
              {isSaving ? "Saving..." : "Save New Icon"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}