import { useState } from "react";
import axios from "@/lib/axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useQueryParams from "@/hooks/useSearchParams";

function ConfirmPayment({ invoiceId }) {
  const {params} = useQueryParams();
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);

  const confirmPayment = async () => {
    setIsChecking(true);
    setResult(null);
    try {
      const sendData = {
        checkout_request_id:params?.id
      }
      const { data } = await axios.post(`/api/invoice/${invoiceId}/payment/confirm`, sendData);
      console.log(data);
      console.log("Invoice payment confirmation:", data);
      const success = data?.success !== false && !data?.error && data?.code !== 3;
      if (success) {
        const paymentId =
          data?.payment?.id ??
          data?.data?.payment?.id ??
          data?.payment_id ??
          data?.data?.payment_id ??
          data?.data?.id ??
          data?.id;
        if (paymentId) {
          window.location.href = `/payment/${paymentId}`;
          return;
        }
      }
      setResult({ success, data, message: data?.message || data?.error });
    } catch (requestError) {
      const data = requestError.response?.data;
      console.log("Invoice payment confirmation error:", data ?? requestError);
      setResult({
        success: false,
        data,
        message:
          data?.message ||
          data?.error ||
          requestError.message ||
          "Unable to confirm this payment. Please try again.",
      });
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="space-y-3">
      {result && (
        <div
          className={`rounded-md p-3 text-sm ${result.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-700"}`}
          role={result.success ? "status" : "alert"}
        >
          <p className="font-medium">
            {result.success
              ? result.message || "Payment confirmation received."
              : result.message}
          </p>
          {result.data && (
            <pre className="mt-2 max-h-36 overflow-auto whitespace-pre-wrap break-words text-xs">
              {JSON.stringify(result.data, null, 2)}
            </pre>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={confirmPayment}
        disabled={isChecking}
        className="w-full rounded-md bg-primary px-5 py-3 font-medium text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isChecking ? "Checking payment…" : "Confirm payment"}
      </button>
    </div>
  );
}

function normalizeMpesaNumber(value) {
  const digits = value.replace(/\D/g, "");
  if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`;
  if (/^[17]\d{8}$/.test(digits)) return `254${digits}`;
  if (/^254[17]\d{8}$/.test(digits)) return digits;
  return null;
}

export default function PaymentForm({ invoice }) {
  const {updateParams} = useQueryParams()
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentStarted, setPaymentStarted] = useState(false);
  const [error, setError] = useState("");

  const initiatePayment = async (event) => {
    event.preventDefault();
    const normalizedPhone = normalizeMpesaNumber(phoneNumber.trim());
    if (!normalizedPhone) {
      setError("Enter a valid Kenyan M-Pesa number, such as 0712345678.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      const sentData = {
        phone_number:normalizedPhone
      }
      const {data} = await axios.post(`/api/invoice/${invoice.id}/payment`, sentData);
      console.log(data);
      updateParams({inv:invoice.id, id:data.CheckoutRequestID})
      setPaymentStarted(true);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          "We couldn’t start the M-Pesa payment. Please check the number and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={initiatePayment} className="space-y-3">
        <label htmlFor="mpesa-phone" className="block text-sm font-medium text-gray-700">
          M-Pesa phone number
        </label>
        <input
          id="mpesa-phone"
          name="phonenumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="0712 345 678"
          value={phoneNumber}
          onChange={(event) => {
            setPhoneNumber(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "mpesa-phone-error" : "mpesa-phone-help"}
          className="w-full rounded-md border border-gray-300 px-3 py-3 text-base text-gray-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <p id="mpesa-phone-help" className="text-xs text-gray-500">
          Enter a valid MPESA number to receive the payment prompt.
        </p>
        {error && (
          <p id="mpesa-phone-error" className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-primary px-6 py-3.5 font-title font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Starting payment…" : `Pay KES ${invoice.total_amount} with M-Pesa`}
        </button>
      </form>

      <Dialog open={isSubmitting || paymentStarted} onOpenChange={(open) => {
        if (!open && !isSubmitting) setPaymentStarted(false);
      }}>
        <DialogContent showCloseButton={!isSubmitting}>
          {isSubmitting ? (
            <>
              <DialogHeader>
                <DialogTitle>Starting your M-Pesa payment</DialogTitle>
                <DialogDescription>
                  Please wait while we send the request. You’ll receive an STK push on your phone to enter your M-Pesa PIN.
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center gap-3 text-sm text-gray-600" role="status">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-primary" />
                Sending payment request…
              </div>
            </>
          ) : (
            <>
              <DialogHeader>
                <DialogTitle>Check your phone</DialogTitle>
                <DialogDescription>
                  An STK push was initiated for {phoneNumber}. Enter your M-Pesa PIN on your phone to authorize KES {invoice.total_amount}.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <ConfirmPayment invoiceId={invoice.id} />
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
