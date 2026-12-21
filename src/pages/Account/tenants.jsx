import { Users } from "lucide-react";
import TenantList from "@/Features/Landlords/TenantList";

export default function TenantsPage() {
  return (
    <section className="space-y-6">
      <header className="flex items-center gap-3 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
          <Users size={25} />
        </div>
        <div>
          <h1 className="text-2xl font-bold font-sans text-[#071D2B]">Tenants</h1>
          <p className="mt-1 font-figtree text-base text-slate-500">
            Browse and manage tenant contact details and assigned units.
          </p>
        </div>
      </header>

      <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] sm:p-6">
        <TenantList />
      </div>
    </section>
  );
}
