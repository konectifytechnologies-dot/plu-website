import { useQuery } from "@tanstack/react-query";
import PaymentForm from "@/Features/Authentication/Components/Form/PaymentForm";
import axios from "@/lib/axios";
import { useParams } from "react-router";

export default function Invoice() {
  const { id } = useParams();
  const { data: invoice, isPending, isError } = useQuery({
    queryKey: ["INVOICE", { id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/invoice/${id}`);
      return data;
    },
  });

  return (
    <main className="min-h-screen bg-gray-50 px-3 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-lg">
        {isPending && (
          <div className="rounded-2xl bg-white p-6 text-center text-sm text-gray-500 shadow-sm" role="status">
            Loading your rent details…
          </div>
        )}

        {isError && (
          <div className="rounded-2xl bg-white p-6 text-center text-sm text-red-600 shadow-sm" role="alert">
            We couldn’t load your rent details. Please refresh and try again.
          </div>
        )}

        {invoice && (
          <section id="invoice" className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200">
            <header className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 sm:px-5">
              <img src="/logo.png" alt="PLU Developers" className="h-auto w-32 sm:w-36" />
              <p className="text-right text-xs leading-5 text-gray-500">
                PLU Developers<br />
                info@pludevelopers.co.ke
              </p>
            </header>

            <div className="px-4 py-4 sm:px-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Rent payment</p>
                  <h1 className="mt-0.5 truncate text-lg font-semibold text-gray-900">{invoice.shop_name}</h1>
                  <p className="text-sm text-gray-500">{invoice.shop_location}</p>
                </div>
                <div className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800">
                  Payment due
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 px-3 py-2.5 text-sm">
                <div>
                  <dt className="text-xs text-gray-500">Invoice</dt>
                  <dd className="mt-0.5 font-medium text-gray-800">{invoice.invoice_number}</dd>
                </div>
                <div className="text-right">
                  <dt className="text-xs text-gray-500">Due date</dt>
                  <dd className="mt-0.5 font-medium text-gray-800">{invoice.due_date}</dd>
                </div>
              </dl>

              <div className="mt-4 divide-y divide-gray-100">
                {(invoice.items ?? []).map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-4 py-2.5 text-sm">
                    <span className="min-w-0 text-gray-700">{item.description}</span>
                    <span className="shrink-0 font-medium text-gray-900">KES {item.total}</span>
                  </div>
                ))}
              </div>

              <div className="mt-1 flex items-center justify-between border-t border-gray-200 pt-3">
                <span className="text-sm font-medium text-gray-600">Total rent due</span>
                <span className="text-xl font-semibold tracking-tight text-gray-900">KES {invoice.total_amount}</span>
              </div>

              <div className="mt-4">
                <PaymentForm invoice={invoice} />
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
