import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  LoaderCircle,
  PackagePlus,
  Wrench,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import PropertiesDropdown from "@/components/reusable/PropertiesDropdown";
import UnitListDropdown from "@/Features/Landlords/UnitListDropdown";
import axios from "@/lib/axios";
import RepairItems from "./RepairItems";
import Notiflix from "notiflix";
import useQueryParams from "@/hooks/useSearchParams";




function validateRepair(values) {
  const errors = {};
  if (!values.description.trim()) errors.description = "Describe the repair.";
  if (!values.property_id) errors.property_id = "Please select a property.";
  return errors;
}

function FieldError({ children }) {
  return children ? <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{children}</p> : null;
}

export default function AddRepairs() {
  const {params, updateParams} = useQueryParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const repairId = params?.repair_id || null;
  const [activeStep, setActiveStep] = useState(repairId ? 2 : 1);
  const blankRepairValues = {
    description: "",
    property_id: "",
    property: "",
    unit_id: "",
    unit: "",
    cost:0
  };
  const { data: repairResponse, isLoading: isRepairLoading, isError: isRepairError, error: repairError } = useQuery({
    queryKey: ["REPAIR", repairId],
    enabled: Boolean(repairId),
    queryFn: async () => {
      const { data } = await axios.get(`/api/repair/${repairId}`);
      return data;
    },
  });
 
  const repair = repairResponse?.data ?? repairResponse;
  const repairItemsValue = repair?.repairitems ?? [];
  const repairItems = Array.isArray(repairItemsValue) ? repairItemsValue : [];
  const repairInitialValues = repair ? {
    description: repair.description ?? "",
    property_id: repair.property_id ?? repair.property?.id ?? "",
    property: repair.property ?? repair.property_name ?? "",
    unit_id: repair.unit_id ?? repair.unit?.id ?? "",
    unit: repair.unit ?? repair.unit_name ?? "",
    cost: repair.repair_cost ?? repair.estimated_cost ?? 0,
  } : blankRepairValues;
  
  /*useEffect(() => {
    if (repairId) setActiveStep(2);
    else setActiveStep(1);
  }, [repairId]);*/

  const createRepair = async (values, helpers) => {
    try {
      const payload = {
        description: values.description.trim(),
        property_id: values.property_id,
        unit_id:values.unit_id,
        cost:values.cost
      };
      const { data } = repairId
        ? await axios.patch(`/api/repair/${repairId}`, payload)
        : await axios.post("/api/repair", payload);
     
      if (data?.code === 3) {
        helpers.setStatus({ error: data?.error || "Unable to create repair." });
        return;
      }
      if (params?.repair_id) {
        Notiflix.Notify.success(data?.message || "Repair updated successfully.", {position:'center-top'});
        return;
      }
      const createdId = data?.repair?.id ?? data?.data?.repair?.id ?? data?.data?.id ?? data?.id ?? data?.repair_id;
      if (!createdId) {
        helpers.setStatus({ error: "Repair was saved, but the response did not include its ID." });
        return;
      }
      if(!params?.repair_id){
        updateParams({repair_id:createdId})
        setActiveStep(2);
      }
      console.log(data);
      Notiflix.Notify.success(repairId ? "Repair updated successfully" :  "Repair created. Add its items next.", {position:'center-top'});
    } catch (error) {
      helpers.setStatus({
        error: error.response?.data?.message || "Unable to create repair. Please try again.",
      });
    } finally {
      helpers.setSubmitting(false);
    }
  };

  if (repairId && isRepairLoading) {
    return <div className="mx-auto flex min-h-64 max-w-6xl items-center justify-center gap-3 text-sm text-slate-500"><LoaderCircle size={18} className="animate-spin" /> Loading repair...</div>;
  }
  if (repairId && isRepairError) {
    return <div className="mx-auto max-w-6xl rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">{repairError?.response?.data?.message || "Could not load this repair."}</div>;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <header>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#168FC5]"
        >
          <ArrowLeft size={17} /> Back
        </button>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
            <Wrench size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-sans font-bold tracking-tight text-[#071D2B] sm:text-3xl">
              {repairId ? "Edit repair" : "Create a repair"}
            </h1>
            <p className="mt-1 font-figtree text-sm text-slate-500">
              Record the repair first, then add the materials or services it requires.
            </p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <section className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] sm:p-7">
          {activeStep === 1 ? (
            <Formik
              initialValues={repairInitialValues}
              enableReinitialize
              validate={validateRepair}
              onSubmit={createRepair}
            >
              {({ values, errors, touched, setFieldValue, setFieldTouched, status, isSubmitting }) => (
                <Form className="space-y-5">
                  <div>
                    <h2 className="text-lg font-semibold text-[#071D2B]">{repairId ? "Edit repair details" : "Repair details"}</h2>
                    <p className="mt-1 text-sm text-slate-500">{repairId ? "Update this repair record." : "Create the repair record before adding its items."}</p>
                  </div>

                  <div>
                    <Label htmlFor="repair-property">Property <span className="text-red-500">*</span></Label>
                    <div className="mt-2">
                      <PropertiesDropdown
                        property={values.property}
                        handleSelect={(property) => {
                          setFieldValue("property_id", property.id);
                          setFieldValue("property", property.name);
                          setFieldValue("unit_id", "");
                          setFieldValue("unit", "");
                          setFieldTouched("property_id", true, false);
                        }}
                      />
                    </div>
                    <FieldError>{touched.property_id && errors.property_id}</FieldError>
                  </div>

                  {values.property_id && (
                    <div>
                      <Label>Unit (optional)</Label>
                      <div className="mt-2">
                        <UnitListDropdown
                          property_id={values.property_id}
                          unit={values.unit}
                          handleSelect={(unit) => {
                            setFieldValue("unit_id", unit.id);
                            setFieldValue("unit", unit.name);
                          }}
                        />
                      </div>
                    </div>
                  )}
                    <div>
                    <Label htmlFor="repair-cost">Estimated Repair Cost <span className="text-red-500">*</span></Label>
                    <Field name="cost">
                      {({ field }) => 
                      <Input 
                      {...field} 
                      id="repair-cost" 
                      type="number"
                      className="mt-2 h-11 rounded-xl" 
                      />}
                    </Field>
                    <FieldError>{touched.cost && errors.cost}</FieldError>
                  </div>
                  <div>
                    <Label htmlFor="repair-description">Description <span className="text-red-500">*</span></Label>
                    <Field name="description">
                      {({ field }) => (
                        <Textarea
                          {...field}
                          id="repair-description"
                          rows={4}
                          placeholder="Describe the issue and work needed..."
                          className="mt-2 rounded-xl"
                        />
                      )}
                    </Field>
                    <FieldError>{touched.description && errors.description}</FieldError>
                  </div>

                  {status?.error && <p role="alert" className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">{status.error}</p>}

                  <div className="flex justify-end border-t border-slate-100 pt-5">
                    <Button type="submit" disabled={isSubmitting} className="gap-2 bg-[#168FC5] text-white hover:bg-[#1179A8]">
                      {isSubmitting ? <LoaderCircle size={17} className="animate-spin" /> : <PackagePlus size={17} />}
                      {isSubmitting ? (repairId ? "Saving changes..." : "Creating repair...") : (repairId ? "Save repair changes" : "Create repair and continue")}
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          ) : (
            <RepairItems items={repairItems} repairId={repairId} />
          )}
        </section>

        <aside className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)]">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Repair setup</h2>
          <ol className="space-y-3">
            <li>
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${activeStep === 1 ? "bg-sky-50" : "hover:bg-slate-50"}`}
              >
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${repairId ? "bg-emerald-100 text-emerald-700" : activeStep === 1 ? "bg-[#168FC5] text-white" : "bg-slate-100 text-slate-500"}`}>
                  {repairId ? <Check size={15} /> : "1"}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#071D2B]">Create repair</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">Describe the issue and choose a property.</span>
                </span>
              </button>
            </li>
            <li>
              <button
                type="button"
                disabled={!repairId}
                onClick={() => repairId && setActiveStep(2)}
                className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${activeStep === 2 ? "bg-sky-50" : repairId ? "hover:bg-slate-50" : "cursor-not-allowed opacity-50"}`}
              >
                <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${activeStep === 2 ? "bg-[#168FC5] text-white" : "bg-slate-100 text-slate-500"}`}>
                  2
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#071D2B]">Add repair items</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">Add materials or services after saving the repair.</span>
                </span>
              </button>
            </li>
          </ol>

          {repairId && (
            <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">
              Repair #{repairId} has been created.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
