import { Link, useParams } from "react-router-dom";
import { Building2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import PropertyList from "@/Features/Property/PropertyList";

export default function PropertiesPage() {
  const { role } = useParams();

  return (
    <section className="space-y-6">
      <header className="flex flex-col gap-4 rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-[#168FC5]">
            <Building2 size={25} />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-sans text-[#071D2B]">Properties</h1>
            <p className="mt-1 font-figtree text-base text-slate-500">
              Browse and manage your registered properties.
            </p>
          </div>
        </div>

        <Button asChild className="gap-2 bg-[#168FC5] text-white hover:bg-[#1179A8]">
          <Link to={`/account/${role}/create`}>
            <Plus size={17} /> Register Property
          </Link>
        </Button>
      </header>

      <div className="rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] sm:p-6">
        <PropertyList />
      </div>
    </section>
  );
}
