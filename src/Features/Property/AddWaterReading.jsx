
import { useState } from "react";
import { Formik, Form } from "formik";
import { Droplets, Plus, Loader2, Pencil } from "lucide-react";
import * as Yup from "yup";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDisclosure } from "@mantine/hooks";
import UnitListDropdown from "../Landlords/UnitListDropdown";
import { useParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/axios";
import { toast } from "sonner";
import Notiflix from "notiflix";

const validationSchema = Yup.object({
  unit_id: Yup.string()
    .typeError("Please select a unit")
    .required("Please select a unit"),
  current_reading: Yup.number()
    .typeError("Enter a valid current reading")
    .min(0, "Reading cannot be negative")
    .required("Current reading is required"),
  add_previous_reading: Yup.boolean(),
  previous_reading: Yup.number().when("add_previous_reading", {
    is: true,
    then: (schema) =>
      schema
        .typeError("Enter a valid previous reading")
        .min(0, "Reading cannot be negative")
        .required("Previous reading is required"),
    otherwise: (schema) => schema.nullable(),
  }),
});

const AddWaterReading = ({ unitsLoading = false, initialValue }) => {
  const {id} = useParams()
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();
  const isEditing = Boolean(initialValue?.id);

  const initialValues = {
    unit_id: initialValue?.unit_id ?? "",
    unit: initialValue?.house ?? initialValue?.unit_name ?? initialValue?.unit?.name ?? "",
    current_reading: initialValue?.current_reading ?? initialValue?.reading ?? "",
    add_previous_reading: initialValue?.previous_reading !== undefined && initialValue?.previous_reading !== null,
    previous_reading: initialValue?.previous_reading ?? "",
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      setLoading(true);
      const payload = {
        property_id: id,
        unit_id: values.unit_id,
        current_reading: Number(values.current_reading),
        ...(values.add_previous_reading && {
          previous_reading: Number(values.previous_reading),
        }),
      };

      const { data } = isEditing
        ? await axios.patch(`/api/utility/${initialValue.id}`, payload)
        : await axios.post("/api/utility", payload);
      if (data?.code === 3) {
        toast.error(data?.error || `Water reading failed to ${isEditing ? "update" : "save"}.`);
        return;
      }
      resetForm();
      setOpen(false);
      await queryClient.invalidateQueries({
        queryKey: ["PROPERTY_READINGS", { id }],
      });
      Notiflix.Notify.success(
        data?.message || `Water reading ${isEditing ? "updated" : "added"} successfully.`,
        { position: "center-top" }
      );
    } catch (error) {
      console.error(`Failed to ${isEditing ? "update" : "add"} water reading:`, error);
      toast.error(
        error.response?.data?.message ||
          `Failed to ${isEditing ? "update" : "add"} water reading. Please try again.`
      );
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
            Add Water Reading
          </button>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <Droplets size={25} />
          </div>

          <DialogTitle className="text-xl font-bold text-[#071D2B]">
            {isEditing ? "Edit Water Reading" : "Add Water Reading"}
          </DialogTitle>

          <DialogDescription>
            {isEditing
              ? "Update the water meter reading for this unit."
              : "Record the water meter reading for a unit. You can optionally enter the previous reading to calculate consumption."}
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
            setFieldValue,
            setFieldTouched,
            isSubmitting,
          }) => (
            <Form className="mt-4 space-y-5">
              {/* Unit */}
              <div className="space-y-2">
                <Label htmlFor="unit_id">
                  Unit <span className="text-red-500">*</span>
                </Label>
                <UnitListDropdown 
                  handleSelect={(item)=> {
                    console.log(item.id);
                    setFieldValue("unit_id", item.id)
                    setFieldValue("unit", item.name)
                  }}
                  property_id={id}
                  unit={values.unit}
                />
                {touched.unit_id && errors.unit_id && (
                  <p className="text-sm text-red-500">{errors.unit_id}</p>
                )}
              </div>

              {/* Current Reading */}
              <div className="space-y-2">
                <Label htmlFor="current_reading">
                  Current Reading <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="current_reading"
                  name="current_reading"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="e.g. 125.5"
                  value={values.current_reading}
                  onChange={(event) =>
                    setFieldValue("current_reading", event.target.value)
                  }
                  onBlur={() => setFieldTouched("current_reading", true)}
                  className="focus-visible:ring-[#168FC5]"
                />

                {touched.current_reading && errors.current_reading && (
                  <p className="text-sm text-red-500">
                    {errors.current_reading}
                  </p>
                )}
              </div>

              {/* Previous Reading Toggle */}
              <label htmlFor="add_previous_reading" className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="space-y-1" >
                  <h6 className="cursor-pointer font-medium text-[#071D2B]">
                    Add Previous Reading
                  </h6>

                  <p className="text-sm text-slate-500">
                    Enter the last meter reading if available.
                  </p>
                </div>

                <Switch
                  id="add_previous_reading"
                  checked={values.add_previous_reading}
                  onCheckedChange={(checked) => {
                    setFieldValue("add_previous_reading", checked);

                    if (!checked) {
                      setFieldValue("previous_reading", "");
                      setFieldTouched("previous_reading", false);
                    }
                  }}
                />
              </label>

              {/* Conditional Previous Reading */}
              {values.add_previous_reading && (
                <div className="space-y-2">
                  <Label htmlFor="previous_reading">
                    Previous Reading <span className="text-red-500">*</span>
                  </Label>

                  <Input
                    id="previous_reading"
                    name="previous_reading"
                    type="number"
                    min="0"
                    step="any"
                    placeholder="e.g. 110"
                    value={values.previous_reading}
                    onChange={(event) =>
                      setFieldValue("previous_reading", event.target.value)
                    }
                    onBlur={() =>
                      setFieldTouched("previous_reading", true)
                    }
                    className="focus-visible:ring-[#168FC5]"
                  />

                  {touched.previous_reading && errors.previous_reading && (
                    <p className="text-sm text-red-500">
                      {errors.previous_reading}
                    </p>
                  )}

                  {values.current_reading !== "" &&
                    values.previous_reading !== "" &&
                    Number(values.current_reading) >=
                      Number(values.previous_reading) && (
                      <p className="text-sm text-slate-500">
                        Consumption:{" "}
                        <span className="font-semibold text-[#168FC5]">
                          {(
                            Number(values.current_reading) -
                            Number(values.previous_reading)
                          ).toLocaleString()}{" "}
                          units
                        </span>
                      </p>
                    )}

                  {values.current_reading !== "" &&
                    values.previous_reading !== "" &&
                    Number(values.current_reading) <
                      Number(values.previous_reading) && (
                      <p className="text-sm text-red-500">
                        Current reading cannot be less than the previous
                        reading.
                      </p>
                    )}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  disabled={loading}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={loading || unitsLoading}
                  className="bg-[#168FC5] text-white hover:bg-[#1178A5]"
                >
                  {loading && (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  )}
                  {loading ? "Saving..." : isEditing ? "Save Changes" : "Save Reading"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default AddWaterReading;
