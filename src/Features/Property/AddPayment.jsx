
import { useMemo, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import {
  Plus,
  CreditCard,
  Loader2,
  Banknote,
  CalendarDays,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "@/lib/axios";
import PropertiesDropdown from "@/components/reusable/PropertiesDropdown";
import { useDisclosure } from "@mantine/hooks";
import TenantsDropdown from "@/components/reusable/TenantsDropdown";
import CostSelection from "./CostSelection";
import Notiflix from "notiflix";


const paymentMethods = [
  { value: "mpesa", label: "M-Pesa" },
  { value: "cash", label: "Cash" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "card", label: "Card" },
  { value: "cheque", label: "Cheque" },
];

const validationSchema = Yup.object({
  property_id: Yup.string()
    .typeError("Please select a property")
    .required("Please select a property"),

  tenant_id: Yup.string()
    .typeError("Please select a tenant")
    .required("Please select a tenant"),

  payment_for: Yup.string()
    .required("Please select what the payment is for"),

  payment_method: Yup.string()
    .required("Please select a payment method"),

  amount: Yup.number()
    .transform((value, originalValue) =>
      originalValue === "" ? undefined : value
    )
    .typeError("Enter a valid amount")
    .moreThan(0, "Amount must be greater than zero")
    .required("Amount paid is required"),

  month: Yup.string()
    .required("Please select the month being paid for"),
});

const getMonthOptions = () => {
  const options = [];
  const now = new Date();

  // Current month and the previous 11 months.
  for (let i = 0; i < 12; i++) {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - i,
      1
    );

    const value = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
    ].join("-");

    options.push({
      value,
      label: date.toLocaleDateString("en-KE", {
        month: "long",
        year: "numeric",
      }),
    });
  }

  return options;
};

const AddPayment = ({
  properties = [],
  propertiesLoading = false,
  onSubmit,
}) => {
  const [open, handlers] = useDisclosure(false);
  const [availableCosts, setAvailableCosts] = useState([]);

  const monthOptions = useMemo(() => getMonthOptions(), []);

  const [initialValues, setInitialValues] = useState({
    property_id: "",
    property:"",
    tenant_id: "",
    tenancy_id:"",
    cost_id:"",
    payment_for: "",
    payment_method: "",
    amount: "",
    month: monthOptions[0]?.value || "",
  });

  const handleSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      const isRent = values.payment_for === "rent";

      const payload = {
        property_id: values.property_id,
        user_id: values.tenant_id,
        tenancy_id:values.tenancy_id,
        cost_id:values.cost_id,
        payment_for:values.payment_for,
        payment_method: values.payment_method,
        amount: Number(values.amount),
        month: values.month,
      };
      console.log(payload);
      const {data} = await axios.post('/api/payment', payload);
      if (data?.code === 3) {
        //toast.error(data?.error || `Property cost failed to ${isEditing ? "update" : "add"}.`);
      }else{
        resetForm();
        handlers.close();
        setSubmitting(false);
        //await queryClient.invalidateQueries({ queryKey: ["PROPERTY_COSTS", { id }] });
        Notiflix.Notify.success(
          data?.message || `Payment added  successfully.`,
          { position: "center-top" }
        );
      }
      /*await onSubmit(payload);

      resetForm({
        values: {
          ...initialValues,
          month: monthOptions[0]?.value || "",
        },
      });*/

      
    } catch (error) {
      console.error("Failed to record payment:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="w-full cursor-pointer font-figtree flex justify-center min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-primary px-3.5 py-2 text-base font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#168FC5]/15"
        >
          <Plus size={15} />
          Add Payment
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
            <CreditCard size={25} />
          </div>

          <DialogTitle className="text-xl font-sans font-bold text-[#071D2B]">
            Record Payment
          </DialogTitle>

          <DialogDescription className="font-figtree">
            Record a tenant payment for rent or an additional property cost.
          </DialogDescription>
        </DialogHeader>

        <Formik
          initialValues={initialValues}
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
          }) => {
            const selectedCost = availableCosts.find(
              (cost) => String(cost.id) === values.payment_for
            );

            const handleTenantCosts = (costs = [], rent = 0) => {
              const costOptions = [
                { id: "rent", amount: String(rent ?? 0), title: "Rent" },
                ...(Array.isArray(costs) ? costs : []).map((cost) => ({
                  id: String(cost.id ?? ""),
                  amount: String(cost.amount ?? cost.cost ?? ""),
                  title: cost.title ?? "Additional Cost",
                })),
              ];
              setAvailableCosts(costOptions);
            };

            const fieldError = (name) =>
              touched[name] && errors[name] ? (
                <p className="text-sm text-red-500">{errors[name]}</p>
              ) : null;

            return (
              <Form className="mt-4 space-y-5">
                {/* Property */}
                <div className="space-y-2">
                  <Label>
                    Property <span className="text-red-500">*</span>
                  </Label>

                  <PropertiesDropdown 
                      handleSelect={(item)=> {
                        setFieldValue('property_id', item.id)
                        setFieldValue('property', item.name)
                        setFieldValue('tenant_id', '')
                        setFieldValue('tenant', '')
                        setFieldValue('tenancy_id', '')
                        setFieldValue('payment_for', '')
                        setFieldValue('amount', '')
                        setAvailableCosts([])
                      }}
                      property={values.property}
                  />

                  {fieldError("property_id")}
                </div>
                {values.property_id && <div>
                   <Label>Tenant <span className="text-red-500">*</span></Label>
                   <TenantsDropdown 
                       handleSelect={(item)=> {
                        setFieldValue('tenant_id', item.user_id ?? item.id)
                        setFieldValue('tenant', item.name)
                        setFieldValue('tenancy_id', item.id)
                        setFieldValue('payment_for', '')
                        setFieldValue('amount', '')
                        handleTenantCosts(item.costs, item.rent)
                      }}
                      property_id={values.property_id}
                      tenant={values.tenant}
                   />
                </div>}

                {/* Tenant *
                <div className="space-y-2">
                  <Label>
                    Tenant Paying <span className="text-red-500">*</span>
                  </Label>

                  <TenantListDropdown
                    tenants={filteredTenants}
                    value={values.tenant_id}
                    onChange={(value) => setFieldValue("tenant_id", value)}
                    onBlur={() => setFieldTouched("tenant_id", true)}
                    name="tenant_id"
                    placeholder={
                      !selectedPropertyId
                        ? "Select a property first"
                        : "Select tenant"
                    }
                    loading={tenantsLoading}
                    disabled={!selectedPropertyId || tenantsLoading}
                    error={touched.tenant_id ? errors.tenant_id : undefined}
                  />

                  {fieldError("tenant_id")}
                </div>*/}

                {/* Payment purpose */}
                <div className="space-y-2">
                  <Label>
                    Payment For <span className="text-red-500">*</span>
                  </Label>

                  <CostSelection
                    costs={availableCosts}
                    value={values.payment_for}
                    onChange={(value) => {
                      setFieldValue("payment_for", value)
                    }}
                    onCostIdChange={(costId) =>
                      setFieldValue("cost_id", costId)
                    }
                    disabled={!values.tenant_id}
                    placeholder={!values.tenant_id ? "Select a tenant first" : "Select payment purpose"}
                  />

                  {fieldError("payment_for")}

                  {values.tenant_id && availableCosts.length === 1 && (
                      <p className="text-xs text-slate-500">
                        No additional costs are configured for this tenant.
                        Rent is still available.
                      </p>
                    )}
                </div>

                {/* Payment method */}
                <div className="space-y-2">
                  <Label>
                    Payment Method <span className="text-red-500">*</span>
                  </Label>

                  <Select
                    value={values.payment_method}
                    onValueChange={(value) =>
                      setFieldValue("payment_method", value)
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>

                    <SelectContent>
                      {paymentMethods.map((method) => (
                        <SelectItem
                          key={method.value}
                          value={method.value}
                        >
                          {method.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldError("payment_method")}
                </div>

                {/* Amount paid */}
                <div className="space-y-2">
                  <Label htmlFor="amount">
                    Amount Paid (KES){" "}
                    <span className="text-red-500">*</span>
                  </Label>

                  <div className="relative">
                    <Banknote
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <Input
                      id="amount"
                      name="amount"
                      type="number"
                      min="0.01"
                      step="0.01"
                      placeholder="e.g. 15000"
                      value={values.amount}
                      onChange={(event) =>
                        setFieldValue("amount", event.target.value)
                      }
                      onBlur={() => setFieldTouched("amount", true)}
                      className="pl-10 focus-visible:ring-[#168FC5]"
                    />
                  </div>

                  {fieldError("amount")}

                  {selectedCost && (
                    <p className="text-xs text-slate-500">
                      Configured cost: KES{" "}
                      {Number(selectedCost.amount).toLocaleString("en-KE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                      . Enter the amount actually received.
                    </p>
                  )}
                </div>

                {/* Month paid for */}
                <div className="space-y-2">
                  <Label>
                    Month Being Paid For{" "}
                    <span className="text-red-500">*</span>
                  </Label>

                  <Select
                    value={values.month}
                    onValueChange={(value) => setFieldValue("month", value)}
                  >
                    <SelectTrigger className="w-full">
                      <CalendarDays
                        size={16}
                        className="mr-2 shrink-0 text-slate-400"
                      />
                      <SelectValue placeholder="Select month" />
                    </SelectTrigger>

                    <SelectContent>
                      {monthOptions.map((month) => (
                        <SelectItem
                          key={month.value}
                          value={month.value}
                        >
                          {month.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldError("month")}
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
                    disabled={
                      isSubmitting ||
                      propertiesLoading
                    }
                    className="bg-[#168FC5] text-white hover:bg-[#1178A5]"
                  >
                    {isSubmitting && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    {isSubmitting ? "Saving..." : "Record Payment"}
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>
      </DialogContent>
    </Dialog>
  );
};

export default AddPayment;
