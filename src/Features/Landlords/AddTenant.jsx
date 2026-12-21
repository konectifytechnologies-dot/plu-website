
import { Formik, Form, Field } from "formik";
import {
  Plus,
  UserRound,
  Phone,
  Mail,
  UserPlus,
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

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useParams } from "react-router";
import PropertiesDropdown from "@/components/reusable/PropertiesDropdown";
import { useDisclosure } from "@mantine/hooks";
import UnitListDropdown from "./UnitListDropdown";
import axios from "@/lib/axios";
import { toast } from "sonner";
import Notiflix from "notiflix";
import { useQueryClient } from "@tanstack/react-query";


const inputClass =
  "h-11 rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none placeholder:text-slate-400 focus-visible:border-[#168FC5] focus-visible:ring-4 focus-visible:ring-[#168FC5]/10";

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Tenant name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  }

  if (!values.number.trim()) {
    errors.number = "Phone number is required.";
  } else if (!/^\+?[0-9\s()-]{7,20}$/.test(values.number.trim())) {
    errors.number = "Enter a valid phone number.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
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

export default function AddTenant({
  properties = [],
  propertiesLoading = false,
  initialValue,
}) {
  const {id} = useParams();
  const [open, handlers] = useDisclosure(false);
  const queryClient = useQueryClient();
  const isEditing = Boolean(initialValue?.id);
  const initialValues = {
    name: initialValue?.name ?? "",
    number: initialValue?.number ?? initialValue?.phone ?? "",
    email: initialValue?.email ?? "",
    property_id: initialValue?.property_id ?? id ?? null,
    property: initialValue?.property ?? initialValue?.property_name ?? "",
    unit: initialValue?.unit?.name ?? initialValue?.unit_name ?? initialValue?.house_number ?? "",
    unit_id: initialValue?.unit_id ?? initialValue?.unit?.id ?? null,
  };



  const handleSubmit = async (values, helpers) => {
    try {
      const params = {
        name: values.name.trim(),
        number: values.number.trim(),
        email: values.email.trim(),
        property_id: values.property_id,
        unit_id: values.unit_id,
      };

      const { data } = isEditing
        ? await axios.patch(`/api/tenant/${initialValue?.user_id}`, params)
        : await axios.post("/api/tenant", params);
      if (data?.code === 3) {
        const message = data?.error || `Tenant could not be ${isEditing ? "updated" : "added"}.`;
        helpers.setStatus({ error: message });
        toast.error(message);
        return;
      }
      console.log(data);
      helpers.resetForm({ values: initialValues });
      handlers.close();
      await queryClient.invalidateQueries({
        queryKey: ["PROPERTY_TENANTS", { id }],
      });
      await queryClient.invalidateQueries({ queryKey: ["ALL_TENANTS"] });
      await queryClient.invalidateQueries({ queryKey: ["PROPERTY_UNITS"] });
      Notiflix.Notify.success(
        data?.message || `Tenant ${isEditing ? "updated" : "added"} successfully.`,
        { position: "center-top" }
      );
    } catch (error) {
      helpers.setStatus({
        error:
          error?.response?.data?.message ||
          error?.message ||
          `Unable to ${isEditing ? "update" : "add"} tenant. Please try again.`,
      });
      toast.error(
        error?.response?.data?.message ||
          `Unable to ${isEditing ? "update" : "add"} tenant. Please try again.`
      );
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        {isEditing ? (
          <button type="button" className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
            <Pencil size={15} /> Edit
          </button>
        ) : (
          <button
            type="button"
            className="w-full cursor-pointer font-figtree flex justify-center min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-primary px-3.5 py-2 text-base font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/15"
          >
            <Plus size={15} />
            Add tenant
          </button>
        )}
      </DialogTrigger>

      <DialogContent >
            <DialogHeader className="border-b border-slate-100 px-6 pb-5 pt-6 text-left sm:px-8 sm:pt-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
                <UserPlus size={24} />
              </div>

              <DialogTitle className="text-xl font-bold tracking-tight text-[#071D2B] sm:text-2xl">
                {isEditing ? "Edit tenant" : "Add a tenant"}
              </DialogTitle>

              <DialogDescription className="mt-2 text-sm leading-6 text-slate-500">
                {isEditing
                  ? "Update the tenant's contact information and assigned unit."
                  : "Enter the tenant's contact information and select their property."}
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
                <Form className="space-y-5 px-6 py-6 sm:px-8 sm:py-7">
                <div className="-mx-4 grid grid-cols-1 gap-3 max-h-[50vh] overflow-y-auto">
                  <div>
                    <Label
                      htmlFor="tenant-name"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Tenant name
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="name">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="tenant-name"
                            autoComplete="name"
                            placeholder="e.g. Jane Wanjiku"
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

                  {/* Phone number */}
                  <div>
                    <Label
                      htmlFor="tenant-phone"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Phone number
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="number">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="tenant-phone"
                            type="tel"
                            autoComplete="tel"
                            placeholder="+254 712 345 678"
                            className={`${inputClass} pl-10`}
                            aria-invalid={Boolean(
                              touched.number && errors.number
                            )}
                          />
                        )}
                      </Field>
                    </div>

                    <FieldError>
                      {touched.number && errors.number}
                    </FieldError>
                  </div>

                  {/* Email address */}
                  <div>
                    <Label
                      htmlFor="tenant-email"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Email address
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <Field name="email">
                        {({ field }) => (
                          <Input
                            {...field}
                            id="tenant-email"
                            type="email"
                            autoComplete="email"
                            placeholder="tenant@example.com"
                            className={`${inputClass} pl-10`}
                            aria-invalid={Boolean(
                              touched.email && errors.email
                            )}
                          />
                        )}
                      </Field>
                    </div>

                    <FieldError>
                      {touched.email && errors.email}
                    </FieldError>
                  </div>

                  {/* Property selection */}
                  {!id && <div>
                    <Label
                      htmlFor="property_id"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Property
                      <span className="ml-1 text-red-500">*</span>
                    </Label>
                     <PropertiesDropdown 
                     handleSelect={(item)=> {
                        setFieldValue('property_id', item.id)
                        setFieldValue('property', item.name)
                      }}
                      property={values.property}
                    />
                  </div>}

                  <div>
                      <Label
                        htmlFor="unit_id"
                        className="mb-2 block text-sm font-semibold text-[#071D2B]"
                      >
                        Property unit
                        <span className="ml-1 text-red-500">*</span>
                      </Label>

                      <UnitListDropdown
                        handleSelect={(item)=> {
                        setFieldValue('unit_id', item.id)
                        setFieldValue('unit', item.name)
                      }}
                      property_id={values.property_id}
                      unit={values.unit}
                      />
                  </div>

                  {/* API submission error */}
                  {status?.error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {status.error}
                    </div>
                  )}
                </div>
                  {/* Form actions */}
                  <DialogFooter>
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
                      disabled={isSubmitting || propertiesLoading}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168FC5] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1179A8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          Adding tenant...
                        </>
                      ) : (
                        <>
                          {isEditing ? <Pencil size={17} /> : <Plus size={17} />}
                          {isEditing ? "Save changes" : "Add tenant"}
                        </>
                      )}
                    </button>
                  </DialogFooter>
                </Form>
              )}
            </Formik>
      </DialogContent>
    </Dialog>
  );
}
