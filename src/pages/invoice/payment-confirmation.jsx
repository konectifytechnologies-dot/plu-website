import axios from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { Building2, CalendarDays, CheckCircle2, CreditCard, ReceiptText, UserRound } from "lucide-react";

const formatAmount = (amount) =>
  `KES ${Number(amount || 0).toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date) => {
  if (!date) return "—";
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return date;
  return parsedDate.toLocaleString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-3 py-3">
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-0.5 break-words text-sm font-medium text-gray-900">{value || "—"}</p>
      </div>
    </div>
  );
}

export default function PaymentConfirmation() {
  const { id } = useParams();
  const { data, isPending, isError } = useQuery({
    queryKey: ["SINGLE_PAYMENT", { id }],
    queryFn: async () => {
      const { data: response } = await axios.get(`/api/payment/${id}`);
      return response;
    },
  });
  const payment = data?.data || null;
  const status = String(payment?.status || "completed").toLowerCase();
  const isSuccessful = ["paid", "completed", "success", "successful"].includes(status);

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-6 sm:px-6 sm:py-10">
      <section className="mx-auto max-w-lg overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
        <header className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <img src="/logo.png" alt="PLU Developers" className="h-auto w-32" />
          <span className="text-right text-xs leading-5 text-gray-500">
            PLU Developers<br />
            Payment receipt
          </span>
        </header>

        {isPending && (
          <div className="px-5 py-12 text-center" role="status">
            <span className="mx-auto block h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-primary" />
            <p className="mt-3 text-sm text-gray-500">Loading your payment receipt…</p>
          </div>
        )}

        {isError && (
          <div className="px-5 py-10 text-center" role="alert">
            <p className="font-semibold text-red-700">We couldn’t load this payment.</p>
            <p className="mt-1 text-sm text-gray-500">Please refresh the page to try again.</p>
          </div>
        )}

        {!isPending && !isError && payment && (
          <>
            <div className="px-5 pb-5 pt-6 text-center">
              <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${isSuccessful ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"}`}>
                <CheckCircle2 aria-hidden="true" className="h-7 w-7" />
              </div>
              <p className="mt-3 text-sm font-medium text-gray-500">
                {isSuccessful ? "Payment received" : "Payment status"}
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                {formatAmount(payment.amount_paid ?? payment.total_amount)}
              </h1>
              <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${isSuccessful ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                {payment.status || "Completed"}
              </span>
            </div>

            <div className="mx-5 border-t border-dashed border-gray-200" />

            <dl className="divide-y divide-gray-100 px-5 py-1">
              <Detail
                icon={ReceiptText}
                label="Payment reference"
                value={payment.reference_code || payment.reference || `PAY-${payment.id}`}
              />
              <Detail
                icon={CalendarDays}
                label="Date paid"
                value={formatDate(payment.payment_date || payment.created_at)}
              />
              <Detail
                icon={CreditCard}
                label="Payment method"
                value={payment.payment_method || "M-Pesa"}
              />
              <Detail
                icon={UserRound}
                label="Paid by"
                value={payment.user || payment.tenant_name || payment.customer?.name || payment.phone_number}
              />
              <Detail
                icon={Building2}
                label="Property / unit"
                value={payment.property || payment.property_name || payment.shop_name || payment.unit?.name || payment.unit_name}
              />
            </dl>

            <footer className="border-t border-gray-100 bg-gray-50 px-5 py-3 text-center text-xs text-gray-500">
              Thank You For Your Payment
            </footer>
          </>
        )}

        {!isPending && !isError && !payment && (
          <div className="px-5 py-10 text-center" role="alert">
            <p className="font-semibold text-gray-900">Payment receipt unavailable</p>
            <p className="mt-1 text-sm text-gray-500">No payment details were found for this reference.</p>
          </div>
        )}
      </section>
    </main>
  );
}
