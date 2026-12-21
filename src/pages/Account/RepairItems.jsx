import { useState } from "react";
import { Formik, Form, Field } from "formik";
import { useQueryClient } from "@tanstack/react-query";
import { LoaderCircle, PackagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import axios from "@/lib/axios";
import { toast } from "sonner";
import Notiflix from "notiflix";

const initialValues = { title: "", description: "", quantity: "1", unit_cost: "" };

function validateItem(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = "Item name is required.";
  if (!Number.isInteger(Number(values.quantity)) || Number(values.quantity) < 1) errors.quantity = "Quantity must be at least 1.";
  if (values.unit_cost === "" || !Number.isFinite(Number(values.unit_cost)) || Number(values.unit_cost) < 0) errors.unit_cost = "Enter a valid unit cost.";
  return errors;
}

function FieldError({ children }) {
  return children ? <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{children}</p> : null;
}

export default function RepairItems({ items = [], repairId }) {
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const closeDialog = () => {
    setDialogOpen(false);
    setEditingItem(null);
  };

  const saveItem = async (values, helpers) => {
    try {
      const payload = {
        name: values.title.trim(),
        description: values.description.trim(),
        quantity: Number(values.quantity),
        cost: Number(values.unit_cost),
      };
      const { data } = editingItem
        ? await axios.patch(`/api/repair/item/${editingItem.id}`, payload)
        : await axios.post(`/api/repair/item/${repairId}`, payload);
      if (data?.code === 3) {
        helpers.setStatus({ error: data?.error || "Unable to save repair item." });
        return;
      }

      await queryClient.invalidateQueries({ queryKey: ["REPAIR", repairId] });
      Notiflix.Notify.success(data?.message || (editingItem ? "Repair item updated successfully." : "Repair item added successfully."));
      closeDialog();
    } catch (error) {
      helpers.setStatus({ error: error.response?.data?.message || "Unable to save repair item. Please try again." });
    } finally {
      helpers.setSubmitting(false);
    }
  };

  const openNewItem = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  return (
    <section className="mt-6 border-t border-slate-100 pt-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-[#071D2B]">Repair items</h3>
        <Button type="button" className="gap-2 bg-[#168FC5] text-white hover:bg-[#1179A8]" onClick={openNewItem}>
          <PackagePlus size={17} /> Add repair item
        </Button>
      </div>

      {items.length ? (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium text-[#071D2B]">{item.name || item.title}</p>
                <p className="mt-1 text-sm text-slate-500">{item.description || "No description"} · Qty {item.quantity ?? 1} · KES {Number(item.cost ?? item.unit_cost ?? 0).toLocaleString("en-KE")}</p>
              </div>
              <Button type="button" variant="outline" onClick={() => { setEditingItem(item); setDialogOpen(true); }}>Edit item</Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-5 text-center">
          <h4 className="font-semibold text-[#071D2B]">No repair items yet</h4>
          <p className="mt-1 text-sm text-slate-500">Add materials or services to track the work and cost.</p>
          <Button type="button" className="mt-4 gap-2 bg-[#168FC5] text-white hover:bg-[#1179A8]" onClick={openNewItem}><PackagePlus size={17} /> Add repair item</Button>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={(open) => open ? setDialogOpen(true) : closeDialog()}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingItem ? "Edit repair item" : "Add repair item"}</DialogTitle>
            <DialogDescription>{editingItem ? "Update this material or service." : `Add a material or service for repair #${repairId}.`}</DialogDescription>
          </DialogHeader>
          <Formik
            key={`${repairId}-${editingItem?.id ?? "new"}`}
            initialValues={editingItem ? {
              title: editingItem.name ?? editingItem.title ?? "",
              description: editingItem.description ?? "",
              quantity: String(editingItem.quantity ?? 1),
              unit_cost: String(editingItem.cost ?? editingItem.unit_cost ?? 0),
            } : initialValues}
            validate={validateItem}
            onSubmit={saveItem}
          >
            {({ errors, touched, status, isSubmitting }) => (
              <Form className="space-y-4">
                <div>
                  <Label htmlFor="item-title">Item or service <span className="text-red-500">*</span></Label>
                  <Field name="title">{({ field }) => <Input {...field} id="item-title" placeholder="e.g. Replacement tap" className="mt-2 h-11 rounded-xl" />}</Field>
                  <FieldError>{touched.title && errors.title}</FieldError>
                </div>
                <div>
                  <Label htmlFor="item-description">Description</Label>
                  <Field name="description">{({ field }) => <Textarea {...field} id="item-description" rows={3} placeholder="Optional details" className="mt-2 rounded-xl" />}</Field>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div><Label htmlFor="item-quantity">Quantity <span className="text-red-500">*</span></Label><Field name="quantity">{({ field }) => <Input {...field} id="item-quantity" type="number" min="1" step="1" className="mt-2 h-11 rounded-xl" />}</Field><FieldError>{touched.quantity && errors.quantity}</FieldError></div>
                  <div><Label htmlFor="item-unit-cost">Unit cost (KES) <span className="text-red-500">*</span></Label><Field name="unit_cost">{({ field }) => <Input {...field} id="item-unit-cost" type="number" min="0" step="0.01" placeholder="0.00" className="mt-2 h-11 rounded-xl" />}</Field><FieldError>{touched.unit_cost && errors.unit_cost}</FieldError></div>
                </div>
                {status?.error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{status.error}</p>}
                <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                  <Button type="button" variant="outline" onClick={closeDialog}>Cancel</Button>
                  <Button type="submit" disabled={isSubmitting} className="gap-2 bg-[#168FC5] text-white hover:bg-[#1179A8]">
                    {isSubmitting && <LoaderCircle size={17} className="animate-spin" />}
                    {isSubmitting ? (editingItem ? "Saving..." : "Adding...") : (editingItem ? "Save changes" : "Add item")}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>
    </section>
  );
}
