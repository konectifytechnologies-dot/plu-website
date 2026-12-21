import React, { useState, useEffect } from "react";
import { useSnapshot } from "valtio";
import {
  IconEdit,
  IconPencil,
  IconTrash,
  IconPlus,
  IconCheck,
  IconWorld,
  IconSocial,
} from "@tabler/icons-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

import iconMap from "@/lib/socialicons";
import { queryParamsStore } from "@/stores/queryParamsStore";
import IconPicker from "@/components/reusable/icon-picker";
import { updateElements } from "@/db/dbPost";

export default function SetSocialIcons({ element }) {
  const params = useSnapshot(queryParamsStore);
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(element?.data || { list: [] });
  const [selectedItem, setSelectedItem] = useState(element?.data?.list?.[0] || null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync component state whenever element prop updates
  useEffect(() => {
    if (element?.data) {
      setData(element.data);
      if (element.data.list && element.data.list.length > 0) {
        setSelectedItem(element.data.list[0]);
      } else {
        setSelectedItem(null);
      }
    }
  }, [element]);

  const handleChange = (field, value) => {
    setSelectedItem((prev) => (prev ? { ...prev, [field]: value } : null));
  };

  const handleEditIcon = (value) => {
    setSelectedItem((prev) => (prev ? { ...prev, icon: value } : null));
  };

  const handleAddNewItem = () => {
    const newItem = {
      id: `social-${Date.now()}`,
      title: "New Platform",
      icon: "globe",
      value: "https://",
    };

    const updatedList = [...(data?.list || []), newItem];
    setData({ ...data, list: updatedList });
    setSelectedItem(newItem);
  };

  const handleSave = async () => {
    if (!selectedItem) return;
    setIsSaving(true);
    try {
      const list = (data?.list || []).map((item) =>
        item.id === selectedItem.id ? selectedItem : item
      );
      await updateElements(element.id, "data", { list });
      setData({ ...data, list });
      setOpen(false);
    } catch (error) {
      console.error("Failed to update social icons:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setIsSaving(true);
    try {
      const list = (data?.list || []).filter((item) => item.id !== id);
      await updateElements(element.id, "data", { list });
      
      const updatedData = { ...data, list };
      setData(updatedData);

      if (selectedItem?.id === id) {
        setSelectedItem(updatedData.list[0] || null);
      }
    } catch (error) {
      console.error("Failed to delete social icon:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Helper renderer for items
  const renderItemIcon = (item, size = 20) => {
    if (!item?.icon) return <IconWorld size={size} className="text-slate-500" />;

    const isImage =
      item.icon.includes("disqav.s3.eu-west-1.amazonaws.com") ||
      item.icon.includes("assets.disqav.com");

    if (isImage) {
      return (
        <img
          src={item.icon}
          alt={item.title || "Social icon"}
          className="w-5 h-5 object-contain"
        />
      );
    }

    const IconComponent = iconMap[item.icon] || IconWorld;
    return <IconComponent stroke={1.5} size={size} />;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="gap-2 font-medium shadow-xs hover:bg-slate-50 cursor-pointer"
          onClick={(e) => e.stopPropagation()}
        >
          <IconEdit size={16} />
          <span>Edit Social Icons</span>
        </Button>
      </DialogTrigger>

      {/* Dialog Modal Container */}
      <DialogContent className="max-w-3xl sm:max-w-4xl p-0 overflow-hidden gap-0 bg-white rounded-2xl">
        {/* Header */}
        <DialogHeader className="p-6 pb-4 bg-gray-50 text-primary">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-sky-500/20 text-sky-400 rounded-xl border border-sky-500/30">
              <IconEdit className="w-5 h-5" />
            </div>
            <div>
              <DialogTitle className="text-lg font-bold font-figtree text-primary leading-tight">
                Manage Social & Contact Links
              </DialogTitle>
              <DialogDescription className="text-xs font-figtree text-primary mt-1">
                Customize social icons, URLs, and titles displayed on your component.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Workspace Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[70vh] overflow-y-auto">
          {/* Left Side: Items List */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Links List ({data?.list?.length || 0})
              </span>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleAddNewItem}
                className="h-7 text-xs text-sky-600 hover:text-sky-700 hover:bg-sky-50 font-semibold cursor-pointer"
              >
                <IconPlus size={14} className="mr-1" /> Add New
              </Button>
            </div>

            <div className="space-y-2 pr-1">
              {(!data?.list || data.list.length === 0) ? (
                <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                  <IconWorld className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-slate-700">No icons configured</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleAddNewItem}
                    className="mt-3 text-xs text-sky-600 border-sky-200 hover:bg-sky-50"
                  >
                    <IconPlus size={14} className="mr-1" /> Add Social Link
                  </Button>
                </div>
              ) : (
                data.list.map((item) => {
                  const isActive = selectedItem?.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={(e) => {
                        setSelectedItem(item), 
                        e.stopPropagation()
                      }}
                      className={cn(
                        "group p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3",
                        isActive
                          ? "border-sky-500 bg-sky-50/60 shadow-xs ring-1 ring-sky-500/20"
                          : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors",
                            isActive
                              ? "bg-sky-600 text-white border-sky-600 shadow-2xs"
                              : "bg-slate-100 text-slate-700 border-slate-200"
                          )}
                        >
                          {renderItemIcon(item, 18)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {item.title || "Untitled"}
                          </p>
                          <p className="text-[11px] font-mono text-slate-400 truncate">
                            {item.value || "No URL set"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 shrink-0">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(item);
                          }}
                          className="h-7 w-7 text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                        >
                          <IconPencil size={14} />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(item.id);
                          }}
                          className="h-7 w-7 text-slate-400 hover:text-red-600 hover:bg-red-50"
                        >
                          <IconTrash size={14} />
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Side: Edit Form View */}
          <div className="md:col-span-7 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80 space-y-4">
            {selectedItem ? (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Edit Link Item
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 bg-white px-2 py-0.5 rounded border border-slate-200">
                    ID: {selectedItem.id}
                  </span>
                </div>

                {/* Icon Selection Picker */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Icon Symbol
                  </Label>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="bg-white rounded-xl p-2 border border-slate-200 shadow-2xs"
                  >
                    <IconPicker
                      setIcon={(val) => handleEditIcon(val)}
                      icon={selectedItem.icon}
                    />
                  </div>
                </div>

                {/* Title Input */}
                <div className="space-y-1.5">
                  <Label htmlFor="item-title" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Title / Label
                  </Label>
                  <Input
                    id="item-title"
                    type="text"
                    value={selectedItem.title || ""}
                    placeholder="e.g. Phone Number, Email, Instagram"
                    onChange={(e) => handleChange("title", e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white h-10 text-xs border-slate-200 focus-visible:ring-sky-500"
                  />
                </div>

                {/* Value / Link Input */}
                <div className="space-y-1.5">
                  <Label htmlFor="item-value" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Link / Value (URL, Email or Phone)
                  </Label>
                  <Input
                    id="item-value"
                    type="text"
                    value={selectedItem.value || ""}
                    placeholder="e.g. https://instagram.com/mybrand or +2547..."
                    onChange={(e) => handleChange("value", e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white h-10 text-xs font-mono border-slate-200 focus-visible:ring-sky-500"
                  />
                </div>

                {/* Save Changes Button */}
                <div className="pt-2">
                  <Button
                    type="button"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs h-10 rounded-xl cursor-pointer shadow-md"
                  >
                    <IconCheck size={16} className="mr-1.5" />
                    {isSaving ? "Saving Changes..." : "Save Changes"}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-slate-400 space-y-2">
                <IconWorld className="w-10 h-10 mx-auto text-slate-300" />
                <p className="text-xs font-semibold text-slate-600">No item selected</p>
                <p className="text-[11px]">Select an icon from the left or click "Add New".</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}