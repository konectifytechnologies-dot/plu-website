
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Plus, Receipt, Loader2, Banknote, Pencil } from "lucide-react";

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
import { useDisclosure } from "@mantine/hooks";
import { useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/axios";
import { toast } from "sonner";
import Notiflix from "notiflix";

const validationSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Cost title is required")
    .max(100, "Title cannot exceed 100 characters"),

  cost: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value
    )
    .typeError("Enter a valid cost")
    .min(0, "Cost cannot be negative")
    .required("Cost is required"),
});

const AddPropertyCost = ({ initialValue }) => {
  const { id } = useParams();
  const [open, handlers] = useDisclosure(false);
  const queryClient = useQueryClient();
  const isEditing = Boolean(initialValue?.id);
  const initialValues = {
    title: initialValue?.title ?? "",
    cost: initialValue?.cost ?? initialValue?.amount ?? "",
  };

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const payload = {
        title: values.title.trim(),
        cost: Number(values.cost),
      };

      const { data } = isEditing
        ? await axios.patch(`/api/property/cost/${initialValue.id}`, payload)
        : await axios.post(`/api/property/cost/${id}`, payload);
      if (data?.code === 3) {
        toast.error(data?.error || `Property cost failed to ${isEditing ? "update" : "add"}.`);
      }else{
        resetForm();
        handlers.close();
        await queryClient.invalidateQueries({ queryKey: ["PROPERTY_COSTS", { id }] });
        Notiflix.Notify.success(
          data?.message || `Property cost ${isEditing ? "updated" : "added"} successfully.`,
          { position: "center-top" }
        );
      }
      
    } catch (error) {
      console.error(`Failed to ${isEditing ? "update" : "add"} property cost:`, error);
      toast.error(
        error.response?.data?.message ||
          `Failed to ${isEditing ? "update" : "add"} property cost. Please try again.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button type="button" variant="outline" size="sm" className="gap-2">
            <Pencil size={15} /> Edit
          </Button>
        ) : (
          <button
            type="button"
            className="w-full cursor-pointer font-figtree flex justify-center min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-primary px-3.5 py-2 text-base font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/15"
          >
            <Plus size={15} />
            Add Cost
          </button>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <Receipt size={25} />
          </div>

          <DialogTitle className="text-xl font-sans font-bold text-[#071D2B]">
            {isEditing ? "Edit Property Cost" : "Add Property Cost"}
          </DialogTitle>

          <DialogDescription className="font-figtree text-base">
            {isEditing
              ? "Update this additional property expense."
              : "Add an additional property expense, such as garbage collection, security, or cleaning."}
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            isSubmitting,
          }) => (
            <Form className="mt-4 space-y-5">
              {/* Cost Title */}
              <div className="space-y-2">
                <Label htmlFor="title">
                  Cost Title <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="e.g. Garbage Collection"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={100}
                  className="focus-visible:ring-[#168FC5]"
                />

                {touched.title && errors.title && (
                  <p className="text-sm text-red-500">{errors.title}</p>
                )}
              </div>

              {/* Cost Amount */}
              <div className="space-y-2">
                <Label htmlFor="cost">
                  Cost Amount (KES) <span className="text-red-500">*</span>
                </Label>

                <div className="relative">
                  <Banknote
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <Input
                    id="cost"
                    name="cost"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="e.g. 500"
                    value={values.cost}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="pl-10 focus-visible:ring-[#168FC5]"
                  />
                </div>

                {touched.cost && errors.cost && (
                  <p className="text-sm text-red-500">{errors.cost}</p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlers.close}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#168FC5] text-white hover:bg-[#1178A5]"
                >
                  {isSubmitting && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Save Cost"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default AddPropertyCost;
