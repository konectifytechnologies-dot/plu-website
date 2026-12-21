
import { useState } from "react";
import { Formik, Form, Field } from "formik";
import {
  Plus,
  UserRound,
  Building2,
  X,
  LoaderCircle,
  CheckCircle2,
  UserPlus,
  Pencil,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {RadioGroup,RadioGroupItem} from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDisclosure } from "@mantine/hooks";
import { useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/axios";
import Notiflix from "notiflix";



function validate(values) {
  const errors = {};

  if (!values.landlord_type) {
    errors.landlord_type = "Please select a landlord type.";
  }

  if (!values.name.trim()) {
    errors.name = "Landlord name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[0-9\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

const inputClass =
  "h-11 rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none placeholder:text-slate-400 focus-visible:border-[#168FC5] focus-visible:ring-4 focus-visible:ring-[#168FC5]/10";

function FieldError({ children }) {
  if (!children) return null;

  return (
    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {children}
    </p>
  );
}

export default function AddLandlord({landlord}) {
  const isEdit = Boolean(landlord);
  const queryClient = useQueryClient();
  const [open, handlers] = useDisclosure(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const initialValues = {
    landlord_type:
      landlord?.landlord_type ?? landlord?.additional_data?.landlord_type ?? "individual",
    name: landlord?.name ?? "",
    phone: landlord?.phone ?? landlord?.number ?? "",
    email: landlord?.email ?? "",
  };



  const handleSubmit = async (values, helpers) => {
    try {
      setIsSubmitting(true)
    const params =  {
        ...values,
        name: values.name.trim(),
        number: values.phone.trim(),
        email: values.email.trim(),
        additional_data: {landlord_type:values.landlord_type}
      };
      console.log(params);
      const url = isEdit ? `/api/user/${landlord.id}` : `/api/landlord`;
      const method = isEdit ? 'patch' : 'post';
      const {data} = await axios({method, url, data:params});
      if(data.code === 3){
        setIsSubmitting(false)
        setSubmitted(true);
        Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
        console.log(data.error)
      }else{
        setSubmitted(true);
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: ["USER_STATS_DATA"] }),
          queryClient.invalidateQueries({ queryKey: ["AGENT_LANDLORDS"] }),
           queryClient.invalidateQueries({ queryKey: ["RECENT_LANDLORDS"] }),
        ]);
        handlers.close();
        Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
        helpers.resetForm();
      }
    } catch (error) {
      helpers.setStatus({
        error:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to add landlord. Please try again.",
      });
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        {isEdit ? (
          <Button
            type="button"
            variant="outline"
            className="flex-1 border-slate-200 text-[#071D2B] hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5]"
          >
            <Pencil size={16} className="mr-2" /> Edit
          </Button>
        ) : (
          <button
            type="button"
            className="flex w-full justify-center cursor-pointer min-h-10 items-center font-figtree gap-2 rounded-xl border border-slate-200 bg-primary px-3.5 py-2 text-base font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/15"
          >
            <Plus size={15} />
            Add landlord
          </button>
        )}
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto border-slate-200 bg-white p-0 sm:max-w-[520px] sm:rounded-[24px]">
      
            {/* Dialog heading */}
            <DialogHeader className="border-b border-slate-100 px-6 pb-5 pt-6 text-left sm:px-8 sm:pt-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
                <UserPlus size={24} />
              </div>

              <DialogTitle className="text-xl font-sans font-bold tracking-tight text-[#071D2B] sm:text-2xl">
                {isEdit ? "Edit landlord" : "Add a landlord"}
              </DialogTitle>

              <DialogDescription className="mt-2 font-figtree text-base leading-6 text-slate-500">
                {isEdit
                  ? "Update the landlord's contact details."
                  : "Enter the landlord's details to add them to PLU Developers."}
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
                <Form className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
                  {/* Landlord type */}
                  <div>
                    <Label className="mb-3 block text-sm font-semibold text-[#071D2B]">
                      Landlord type
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <RadioGroup
                      value={values.landlord_type}
                      onValueChange={(value) =>
                        setFieldValue("landlord_type", value)
                      }
                      onBlur={() =>
                        setFieldTouched("landlord_type", true)
                      }
                      className="grid grid-cols-2 gap-3"
                    >
                      <Label
                        htmlFor="landlord-individual"
                        className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                          values.landlord_type === "individual"
                            ? "border-[#168FC5] bg-sky-50/70 ring-2 ring-[#168FC5]/10"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <RadioGroupItem
                          id="landlord-individual"
                          value="individual"
                          className="border-slate-300 text-[#168FC5] data-[state=checked]:border-[#168FC5]"
                        />

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168FC5] shadow-sm">
                          <UserRound size={20} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#071D2B]">
                            Individual
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Personal owner
                          </p>
                        </div>
                      </Label>

                      <Label
                        htmlFor="landlord-company"
                        className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition ${
                          values.landlord_type === "company"
                            ? "border-[#168FC5] bg-sky-50/70 ring-2 ring-[#168FC5]/10"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <RadioGroupItem
                          id="landlord-company"
                          value="company"
                          className="border-slate-300 text-[#168FC5] data-[state=checked]:border-[#168FC5]"
                        />

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168FC5] shadow-sm">
                          <Building2 size={20} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-[#071D2B]">
                            Company
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            Business entity
                          </p>
                        </div>
                      </Label>
                    </RadioGroup>

                    <FieldError>
                      {touched.landlord_type && errors.landlord_type}
                    </FieldError>
                  </div>

                  {/* Landlord name */}
                  <div>
                    <Label
                      htmlFor="landlord-name"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      {values.landlord_type === "company"
                        ? "Company name"
                        : "Full name"}
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <Field name="name">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="landlord-name"
                          autoComplete="name"
                          placeholder={
                            values.landlord_type === "company"
                              ? "e.g. PLU Property Holdings Ltd"
                              : "e.g. Jane Wanjiku"
                          }
                          className={inputClass}
                          aria-invalid={Boolean(
                            touched.name && errors.name
                          )}
                        />
                      )}
                    </Field>

                    <FieldError>
                      {touched.name && errors.name}
                    </FieldError>
                  </div>

                  {/* Phone */}
                  <div>
                    <Label
                      htmlFor="landlord-phone"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Phone number
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <Field name="phone">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="landlord-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+254 712 345 678"
                          className={inputClass}
                          aria-invalid={Boolean(
                            touched.phone && errors.phone
                          )}
                        />
                      )}
                    </Field>

                    <FieldError>
                      {touched.phone && errors.phone}
                    </FieldError>
                  </div>

                  {/* Email */}
                  <div>
                    <Label
                      htmlFor="landlord-email"
                      className="mb-2 block text-sm font-semibold text-[#071D2B]"
                    >
                      Email address
                      <span className="ml-1 text-red-500">*</span>
                    </Label>

                    <Field name="email">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="landlord-email"
                          type="email"
                          autoComplete="email"
                          placeholder="landlord@example.com"
                          className={inputClass}
                          aria-invalid={Boolean(
                            touched.email && errors.email
                          )}
                        />
                      )}
                    </Field>

                    <FieldError>
                      {touched.email && errors.email}
                    </FieldError>
                  </div>

                  {/* Submission error */}
                  {status?.error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                      {status.error}
                    </div>
                  )}

                  {/* Form actions */}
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
                      className="inline-flex cursor-pointer h-11 items-center justify-center gap-2 rounded-xl bg-[#168FC5] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1179A8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                          {isEdit ? "Saving changes..." : "Adding landlord..."}
                        </>
                      ) : (
                        <>
                          {isEdit ? <Pencil size={17} /> : <Plus size={17} />}
                          {isEdit ? "Save changes" : "Add landlord"}
                        </>
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
      </DialogContent>
    </Dialog>
  );
}
