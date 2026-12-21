
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Droplets,
  Users,
  CalendarDays,
  Wallet,
  Plus,
  LoaderCircle,
  CheckCircle2,
  Home,
  Factory,
  BriefcaseBusiness,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import axios from "@/lib/axios";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import FileDropZone from "@/components/reusable/filedropzone";
import LandlordsDropdown from "@/components/reusable/LandlordsDropdown";
import { IconPhotoEdit } from "@tabler/icons-react";
import useQueryParams from "@/hooks/useSearchParams";
import Notiflix from "notiflix";





const inputClass =
  "h-11 rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none placeholder:text-slate-400 focus-visible:border-[#168FC5] focus-visible:ring-4 focus-visible:ring-[#168FC5]/10";

function validate(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Property name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Property name must contain at least 2 characters.";
  }

  if (
    values.number_of_units === "" ||
    !Number.isInteger(Number(values.number_of_units)) ||
    Number(values.number_of_units) < 1
  ) {
    errors.number_of_units = "Enter a whole number of at least 1.";
  }

  if (
    values.water_unit_cost === "" ||
    !Number.isFinite(Number(values.water_unit_cost)) ||
    Number(values.water_unit_cost) < 0
  ) {
    errors.water_unit_cost = "Enter a valid water cost of zero or more.";
  }

  if (!values.location.trim()) {
    errors.location = "Property location is required.";
  }

  if (!values.landlord_id) {
    errors.landlord_id = "Please select a landlord.";
  }

  if (
    !Number.isInteger(Number(values.rent_due_day)) ||
    Number(values.rent_due_day) < 1 ||
    Number(values.rent_due_day) > 31
  ) {
    errors.rent_due_day = "Choose a day between 1 and 31.";
  }

  if (
    !["residential", "commercial", "industrial"].includes(
      values.property_type
    )
  ) {
    errors.property_type = "Please select a property type.";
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

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
        <Icon size={20} />
      </div>

      <div>
        <h2 className="text-base font-sans font-bold text-[#071D2B]">{title}</h2>
        <p className="mt-1 text-base font-figtree leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );
}

const propertyTypes = [
  {
    value: "residential",
    label: "Residential",
    description: "Homes and apartments",
    icon: Home,
  },
  {
    value: "commercial",
    label: "Commercial",
    description: "Offices and retail",
    icon: BriefcaseBusiness,
  },
  {
    value: "industrial",
    label: "Industrial",
    description: "Warehouses and factories",
    icon: Factory,
  },
];

const toPropertyFormValues = (property = {}) => ({
  picture: property.picture ?? property.image ?? null,
  name: property.name ?? "",
  number_of_units: property.number_of_units ?? property.units ?? "",
  water_unit_cost: property.water_unit_cost ?? property.water_cost ?? "",
  location: property.location ?? "",
  landlord: typeof property.landlord === "string"
    ? property.landlord
    : property.landlord?.name ?? "",
  landlord_id: property.landlord_id ?? property.landlord?.id ?? "",
  rent_due_day: String(property.rent_due_day ?? property.rent_due_date ?? "1"),
  requires_deposit: Boolean(
    property.requires_deposit ?? property.depost_required ?? property.deposit_required ?? true
  ),
  property_type: property.property_type ?? "residential",
});

export default function AddNewProperty({property}) {
  const {params} = useQueryParams()
  const navigate = useNavigate();
  const propertyId = params?.property_id ?? property?.id;
  const isEdit = Boolean(propertyId || property?.id);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    data: fetchedProperty,
    isLoading: isLoadingProperty,
    isError: isPropertyError,
    error: propertyError,
    refetch: refetchProperty,
  } = useQuery({
    queryKey: ["EDIT_PROPERTY", propertyId],
    queryFn: async () => {
      const { data } = await axios.get(`/api/property/${propertyId}`);
      return data?.property ?? data?.data ?? data;
    },
    enabled: Boolean(propertyId),
  });
  const initialValues = toPropertyFormValues(fetchedProperty ?? property);
  console.log(fetchedProperty);
  const handleSubmit = async (values, helpers) => {
    try {
      //setIsSubmitting(true);
      const sendParams = {
        name: values.name.trim(),
        picture:values.picture,
        units: Number(values.number_of_units),
        location: values.location.trim(),
        property_type: values.property_type,
        water_cost: Number(values.water_unit_cost),
        landlord_id: values.landlord_id,
        depost_required: values.requires_deposit,
        rent_due_date: Number(values.rent_due_day),
      };
      const url = propertyId ? `/api/property/${propertyId}` : `/api/property`
      const method = propertyId ? 'patch' : 'post';
      const {data} = await axios({method, url, data:sendParams})
      if(data.code === 3){
        setIsSubmitting(false)
        setSubmitted(true);
        Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
        console.log(data.error)
      }else{
        setSubmitted(true);
        setIsSubmitting(false)
        //queryClient.invalidateQueries({queryKey:['USER_STATS_DATA']})
        Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
      }

    } catch (error) {
      helpers.setStatus({
        error:
          error?.response?.data?.message ||
          error?.message ||
          "Unable to create property. Please try again.",
      });
    } finally {
      helpers.setSubmitting(false);
    }
  };



  if (isLoadingProperty) {
    return (
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center text-sm text-slate-500">
        Loading property details...
      </div>
    );
  }

  if (propertyId && isPropertyError) {
    return (
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center">
        <p className="text-sm text-slate-600">
          {propertyError?.response?.data?.message || "Unable to load property details."}
        </p>
        <button
          type="button"
          onClick={() => refetchProperty()}
          className="mt-4 rounded-lg bg-[#071D2B] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#12364b]"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      {/* Page heading */}
      <div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#168FC5]"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
                <Building2 size={25} />
              </div>

              <div>
                <h1 className="text-2xl font-sans font-bold tracking-tight text-[#071D2B] sm:text-3xl">
                  {isEdit ? "Edit Property" : "Add Property"}
                </h1>
                <p className="mt-1 text-base font-figtree text-slate-500">
                  {isEdit
                    ? "Update the property details and rental settings."
                    : "Register a property and configure its rental settings."}
                </p>
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
            <span className="h-2 w-2 rounded-full bg-[#FFC20E]" />
            {isEdit ? "Edit property" : "New property"}
          </span>
        </div>
      </div>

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
          <Form className="space-y-6">
            {/* Property details */}
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.025)] sm:p-7">
              <SectionHeading
                icon={Building2}
                title="Property details"
                description="Basic information about the property you're registering."
              />

              <div className="py-2">
                
              {values.picture ?
                <div className="relative h-[40vh] w-full">
                  <div className="absolute top-6 z-10 right-0 mx-4">
                    <Button type="button" className="font-figtree bg-primary" onClick={()=> setFieldValue('picture', null)}>
                      <IconPhotoEdit />Change Image
                    </Button>
                  </div>
                  <img src={values.picture} fill className="w-full h-full object-cover rounded-lg" alt="Article Cover Image"/>
                </div>
                :
                <FileDropZone onUpdate={(data)=> {setFieldValue("picture", data.url)}} />
              }
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label
                    htmlFor="property-name"
                    className="mb-2 block text-sm font-semibold text-[#071D2B]"
                  >
                    Property name <span className="text-red-500">*</span>
                  </Label>

                  <Field name="name">
                    {({ field }) => (
                      <Input
                        {...field}
                        id="property-name"
                        placeholder="e.g. Kilimani Heights Apartments"
                        className={inputClass}
                        aria-invalid={Boolean(touched.name && errors.name)}
                      />
                    )}
                  </Field>

                  <FieldError>{touched.name && errors.name}</FieldError>
                </div>

                <div>
                  <Label
                    htmlFor="number-of-units"
                    className="mb-2 block text-sm font-semibold text-[#071D2B]"
                  >
                    Number of units <span className="text-red-500">*</span>
                  </Label>

                  <Field name="number_of_units">
                    {({ field }) => (
                      <Input
                        {...field}
                        id="number-of-units"
                        type="number"
                        min="1"
                        step="1"
                        placeholder="e.g. 24"
                        className={inputClass}
                        aria-invalid={Boolean(
                          touched.number_of_units && errors.number_of_units
                        )}
                      />
                    )}
                  </Field>

                  <FieldError>
                    {touched.number_of_units && errors.number_of_units}
                  </FieldError>
                </div>

                <div>
                  <Label
                    htmlFor="property-location"
                    className="mb-2 block text-sm font-semibold text-[#071D2B]"
                  >
                    Location <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <Field name="location">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="property-location"
                          placeholder="e.g. Kilimani, Nairobi"
                          className={`${inputClass} pl-10`}
                          aria-invalid={Boolean(
                            touched.location && errors.location
                          )}
                        />
                      )}
                    </Field>
                  </div>

                  <FieldError>
                    {touched.location && errors.location}
                  </FieldError>
                </div>

                <div className="sm:col-span-2">
                  <Label className="mb-3 block text-sm font-semibold text-[#071D2B]">
                    Property type <span className="text-red-500">*</span>
                  </Label>

                  <RadioGroup
                    value={values.property_type}
                    onValueChange={(value) =>
                      setFieldValue("property_type", value)
                    }
                    onBlur={() =>
                      setFieldTouched("property_type", true)
                    }
                    className="grid grid-cols-1 gap-3 md:grid-cols-3"
                  >
                    {propertyTypes.map((type) => {
                      const Icon = type.icon;
                      const selected = values.property_type === type.value;

                      return (
                        <Label
                          key={type.value}
                          htmlFor={`type-${type.value}`}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                            selected
                              ? "border-[#168FC5] bg-sky-50/70 ring-2 ring-[#168FC5]/10"
                              : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <RadioGroupItem
                            id={`type-${type.value}`}
                            value={type.value}
                            className="mt-1 border-slate-300 text-[#168FC5] data-[state=checked]:border-[#168FC5]"
                          />

                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#168FC5] shadow-sm">
                            <Icon size={20} />
                          </div>

                          <div>
                            <p className="text-sm font-semibold font-sans text-[#071D2B]">
                              {type.label}
                            </p>
                            <p className="mt-1 text-base leading-5 font-figtree text-slate-500">
                              {type.description}
                            </p>
                          </div>
                        </Label>
                      );
                    })}
                  </RadioGroup>

                  <FieldError>
                    {touched.property_type && errors.property_type}
                  </FieldError>
                </div>
              </div>
            </section>

            {/* Ownership */}
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.025)] sm:p-7">
              <SectionHeading
                icon={Users}
                title="Property ownership"
                description="Assign this property to its registered landlord."
              />

              <div>
                <Label
                  htmlFor="landlord_id"
                  className="mb-2 block text-sm font-semibold text-[#071D2B]"
                >
                  Select landlord <span className="text-red-500">*</span>
                </Label>
                <LandlordsDropdown handleSelect={(item)=> {
                    setFieldValue('landlord', item.name)
                    setFieldValue('landlord_id', item.id)
                }}
                landlord={values.landlord} />
                {/*<LandlordListDropdown
                  //landlords={landlords}
                  value={values.landlord_id}
                  //loading={landlordsLoading}
                  onChange={(value) => {
                    setFieldValue("landlord_id", value);
                    setFieldTouched("landlord_id", true, false);
                  }}
                  onBlur={() => setFieldTouched("landlord_id", true)}
                  error={
                    touched.landlord_id && errors.landlord_id
                      ? errors.landlord_id
                      : undefined
                  }
                />*/}

                <p className="mt-2 text-xs text-slate-400">
                  Select the landlord responsible for this property.
                </p>
              </div>
            </section>

            {/* Rental settings */}
            <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.025)] sm:p-7">
              <SectionHeading
                icon={Wallet}
                title="Rental settings"
                description="Configure the water rate, rent due date, and deposit requirements."
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <Label
                    htmlFor="water-unit-cost"
                    className="mb-2 block text-sm font-semibold text-[#071D2B]"
                  >
                    Water cost per unit (KES){" "}
                    <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <Droplets
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <Field name="water_unit_cost">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="water-unit-cost"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="e.g. 150"
                          className={`${inputClass} pl-10`}
                          aria-invalid={Boolean(
                            touched.water_unit_cost && errors.water_unit_cost
                          )}
                        />
                      )}
                    </Field>
                  </div>

                  <FieldError>
                    {touched.water_unit_cost && errors.water_unit_cost}
                  </FieldError>

                  <p className="mt-1.5 text-xs text-slate-400">
                    Amount charged per water consumption unit.
                  </p>
                </div>

                <div>
                  <Label
                    htmlFor="rent-due-day"
                    className="mb-2 block text-sm font-semibold text-[#071D2B]"
                  >
                    Monthly rent due date{" "}
                    <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <CalendarDays
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <Field name="rent_due_day">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="rent-due-day"
                          type="number"
                          min="1"
                          max="31"
                          step="1"
                          placeholder="e.g. 5"
                          className={`${inputClass} pl-10`}
                          aria-invalid={Boolean(
                            touched.rent_due_day && errors.rent_due_day
                          )}
                        />
                      )}
                    </Field>
                  </div>

                  <FieldError>
                    {touched.rent_due_day && errors.rent_due_day}
                  </FieldError>

                  <p className="mt-1.5 text-xs text-slate-400">
                    Day of every month, from 1 to 31.
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="requires-deposit"  className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#168FC5]/40">
                    <Checkbox
                      id="requires-deposit"
                      checked={values.requires_deposit}
                      onCheckedChange={(checked) =>
                        setFieldValue("requires_deposit", checked)
                      }
                      className="mt-0.5 border-slate-300 data-[state=checked]:border-[#168FC5] data-[state=checked]:bg-[#168FC5]"
                    />

                    <div className="min-w-0">
                      <h6 className="cursor-pointer font-sans text-sm font-semibold text-[#071D2B]">
                        Require one month's rent as deposit
                      </h6>

                      <p className="mt-1 text-base font-figtree leading-5 text-slate-500">
                        Tenants must pay a security deposit equivalent to
                        one month's rent when applicable.
                      </p>

                      <span
                        className={`mt-2 inline-flex font-figtree rounded-full px-2.5 py-1 text-sm font-semibold ${
                          values.requires_deposit
                            ? "bg-sky-50 text-[#168FC5]"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {values.requires_deposit
                          ? "Deposit required"
                          : "No deposit required"}
                      </span>
                    </div>
                  </label>
                </div>
              </div>
            </section>

            {/* API error */}
            {status?.error && (
              <div
                role="alert"
                className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {status.error}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <p className="text-xs leading-5 text-slate-400">
                Fields marked with <span className="text-red-500">*</span>{" "}
                are required.
              </p>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  disabled={isSubmitting}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#168FC5] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1179A8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      {isEdit ? "Updating property..." : "Creating property..."}
                    </>
                  ) : (
                    <>
                      {isEdit ? <CheckCircle2 size={17} /> : <Plus size={17} />}
                      {isEdit ? "Update property" : "Create property"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
