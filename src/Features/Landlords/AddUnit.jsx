
import { Formik, Form, Field } from "formik";
import {
  Plus,
  DoorOpen,
  Building2,
  BedDouble,
  Banknote,
  LoaderCircle,
  CheckCircle2,
  X,
  Pencil,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import axios from "@/lib/axios";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Notiflix from "notiflix";
import { useDisclosure } from "@mantine/hooks";
import { useParams } from "react-router";
import PropertiesDropdown from "@/components/reusable/PropertiesDropdown";
import { useQueryClient } from "@tanstack/react-query";



const inputClass =
  "h-11 rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none placeholder:text-slate-400 focus-visible:border-[#168FC5] focus-visible:ring-4 focus-visible:ring-[#168FC5]/10";

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Unit name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Unit name must contain at least 2 characters.";
  }

  if (values.bedrooms === "" || values.bedrooms === null) {
    errors.bedrooms = "Number of bedrooms is required.";
  } else if (
    !Number.isInteger(Number(values.bedrooms)) ||
    Number(values.bedrooms) < 0 ||
    Number(values.bedrooms) > 100
  ) {
    errors.bedrooms = "Enter a whole number between 0 and 100.";
  }

  if (values.rent === "" || values.rent === null) {
    errors.rent = "Monthly rent is required.";
  } else if (
    !Number.isFinite(Number(values.rent)) ||
    Number(values.rent) <= 0
  ) {
    errors.rent = "Rent must be greater than zero.";
  }

  if (!values.property_id) {
    errors.property_id = "Please select a property.";
  }

  return errors;
}

function FieldError({ children }) {
  if (!children) return null;

  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}

export default function AddUnit({ initialValue }) {
  const { id: routePropertyId } = useParams();
  const isEdit = Boolean(initialValue?.id);
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const initialValues = {
    name: initialValue?.name ?? "",
    bedrooms: initialValue?.bedrooms ?? "",
    rent: initialValue?.rent ?? "",
    property: initialValue?.property ?? initialValue?.property_name ?? "",
    property_id: initialValue?.property_id ?? routePropertyId ?? "",
  };


  const handleSubmit = async (values, helpers) => {
    try {
      const params  = {
        name: values.name.trim(),
        bedrooms: Number(values.bedrooms),
        rent: Number(values.rent),
        property_id: values.property_id,
      };
      const url = isEdit ? `/api/unit/${initialValue.id}` : `/api/unit`;
      const method = isEdit ? 'patch' : 'post';
      const {data} = await axios({method, url, data:params});
      if(data?.code === 3){
              Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
      }else{
              await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["PROPERTY_UNITS"] }),
                queryClient.invalidateQueries({ queryKey: ["USER_PROPERTY"] }),
                queryClient.invalidateQueries({ queryKey: ["USER_STATS_DATA"] }),
              ]);
              handlers.close();
              Notiflix.Notify.success(
                data?.message || `Unit ${isEdit ? "updated" : "added"} successfully.`,
                {position: 'center-top'}
              );
              helpers.resetForm();
      }
    } catch (error) {
      helpers.setStatus({
        error:
          error?.response?.data?.message ||
          error?.message ||
          `Unable to ${isEdit ? "update" : "add"} unit. Please try again.`,
      });
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        {isEdit ? (
          <button type="button" className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            <Pencil size={15} /> Edit
          </button>
        ) : (
          <button
            type="button"
            className="w-full justify-center cursor-pointer flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-primary px-3.5 py-2 text-base font-figtree font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/15"
          >
            <Plus size={15} />
            Add unit
          </button>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto border-slate-200 bg-white p-0 sm:max-w-[520px] sm:rounded-[24px]">
        
            <DialogHeader className="border-b border-slate-100 px-6 pb-5 pt-6 text-left sm:px-8 sm:pt-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
                <DoorOpen size={24} />
              </div>

              <DialogTitle className="text-xl font-sans font-bold tracking-tight text-[#071D2B] sm:text-2xl">
                {isEdit ? "Edit property unit" : "Add a property unit"}
              </DialogTitle>

              <DialogDescription className="mt-2 font-figtree text-sm leading-6 text-slate-500">
                {isEdit
                  ? "Update the unit details and its property."
                  : "Enter the unit details and select the property it belongs to."}
              </DialogDescription>
            </DialogHeader>

            <Formik
              initialValues={initialValues}
              enableReinitialize
              validate={validate}
              onSubmit={handleSubmit}
            >
              {({
                values,
                errors,
                touched,
                isSubmitting,
                setFieldValue,
                setFieldTouched,
                status,
              }) => (
                <Form className="px-4 py-2 space-y-4 ">
                  <div className="max-h-[50vh] overflow-y-auto">
                  <div>
                    <Label
                      htmlFor="unit-name"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Unit name
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <DoorOpen
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="name">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="unit-name"
                            placeholder="e.g. Apartment A1"
                            className={`${inputClass} pl-10`}
                            aria-invalid={Boolean(
                              touched.name && errors.name
                            )}
                          />
                        )}
                      </Field>
                    </div>

                    <FieldError>
                      {touched.name && errors.name}
                    </FieldError>
                  </div>
                  <div className="py-2">
                    <Label
                      htmlFor="property_id"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Property
                      <span className="ml-1 text-red-500">*</span>
                    </Label>
                      <PropertiesDropdown handleSelect={(item)=> {
                          setFieldValue('property_id', item.id)
                          setFieldValue('property', item.name)
                      }}
                      property={values.property}
                      />
                  </div>
                  <div>
                    <Label
                      htmlFor="unit-bedrooms"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Number of bedrooms
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <BedDouble
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="bedrooms">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="unit-bedrooms"
                            type="number"
                            min="0"
                            max="100"
                            step="1"
                            placeholder="e.g. 2"
                            className={`${inputClass} pl-10`}
                            aria-invalid={Boolean(
                              touched.bedrooms && errors.bedrooms
                            )}
                          />
                        )}
                      </Field>
                    </div>

                    <FieldError>
                      {touched.bedrooms && errors.bedrooms}
                    </FieldError>

                    <p className="mt-1.5 text-xs text-slate-400">
                      Enter 0 for a studio unit.
                    </p>
                  </div>
                  <div>
                    <Label
                      htmlFor="unit-rent"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Monthly rent (KES)
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <Banknote
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="rent">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="unit-rent"
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="e.g. 25000"
                            className={`${inputClass} pl-10`}
                            aria-invalid={Boolean(
                              touched.rent && errors.rent
                            )}
                          />
                        )}
                      </Field>
                    </div>

                    <FieldError>
                      {touched.rent && errors.rent}
                    </FieldError>
                  </div>      


                  </div>

                  

                  {/* Property selection */}
                  

                  {/* Bedrooms */}
                  

                  {/* Rent */}
                  

                  {/* Submission error */}
                  {status?.error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {status.error}
                    </div>
                  )}

                  {/* Actions */}
                  <DialogFooter>
                  <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handlers.close}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                    >
                      <X size={16} />
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168FC5] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1179A8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          {isEdit ? "Saving changes..." : "Adding unit..."}
                        </>
                      ) : (
                        <>
                          {isEdit ? <Pencil size={17} /> : <Plus size={17} />}
                          {isEdit ? "Save changes" : "Add unit"}
                        </>
                      )}
                    </button>
                  </div>
                  </DialogFooter>
                </Form>
              )}
            </Formik>
      </DialogContent>
    </Dialog>
  );
}
