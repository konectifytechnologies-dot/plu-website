
import { useParams, Link } from "react-router-dom";
import {
  Users,
  Building2,
  DoorOpen,
  UserRound,
  Plus,
  ArrowUpRight,
} from "lucide-react";

import AddLandlord from "@/Features/Landlords/AddLandlord";
import AddUnit from "@/Features/Landlords/AddUnit";
import AddTenant from "@/Features/Landlords/AddTenant";
import axios from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

const formatCount = (value) =>
  new Intl.NumberFormat("en-KE").format(value ?? 0);

export default function DashboardSummaryCards({
  totals = {
    landlords: 0,
    properties: 0,
    units: 0,
    tenants: 0,
  },
}) {
  const {data, isPending, isLoading, isError, error} = useQuery({
    queryKey:['USER_STATS_DATA'], 
    queryFn:async()=> {
      const {data} = await axios.get('/api/agent');
      return data;
    }
  });
  const { role } = useParams();

  if (role === "tenant") return null;

  const cards = [
    {
      key: "landlords",
      title: "Total Landlords",
      value: data?.stats?.total_landlords || 0,
      description: "Registered landlords",
      icon: Users,
      accent: "blue",
      visible: role === "agent",
      action: <AddLandlord />,
    },
    {
      key: "properties",
      title: "Total Properties",
      value: data?.stats?.total_properties,
      description: "Properties registered",
      icon: Building2,
      accent: "gold",
      visible: true,
      action: (
        <Link
          to={`/account/${role}/create`}
          className="mt-5 w-full justify-center flex min-h-10 items-center gap-2 rounded-xl border bg-primary border-slate-200 px-3.5 py-2 text-base font-figtree font-semibold text-white transition hover:border-[#168FC5] hover:bg-sky-50 hover:text-[#168FC5]"
        >
          <Plus size={15} />
          Add property
        </Link>
      ),
    },
    {
      key: "units",
      title: "Total Units",
      value: data?.stats?.total_units,
      description: "Units across properties",
      icon: DoorOpen,
      accent: "navy",
      visible: true,
      action: <AddUnit />,
    },
    {
      key: "tenants",
      title: "Total Tenants",
      value: data?.stats.total_tenants,
      description: "Registered tenants",
      icon: UserRound,
      accent: "blue",
      visible: true,
      action: <AddTenant />,
    },
  ];

  const accentStyles = {
    blue: {
      icon: "bg-sky-50 text-[#168FC5]",
      line: "bg-[#168FC5]",
      glow: "bg-sky-100/70",
    },
    gold: {
      icon: "bg-amber-50 text-amber-600",
      line: "bg-[#FFC20E]",
      glow: "bg-amber-100/60",
    },
    navy: {
      icon: "bg-slate-100 text-[#071D2B]",
      line: "bg-[#071D2B]",
      glow: "bg-slate-100",
    },
  };

  return (
    <section
      aria-label="Property management overview"
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 2xl:grid-cols-4"
    >
      {cards
        .filter((card) => card.visible)
        .map((card) => {
          const Icon = card.icon;
          const styles = accentStyles[card.accent];

          return (
            <article
              key={card.key}
              className="group relative isolate min-w-0 overflow-hidden rounded-[22px] border border-slate-100 bg-white p-5 shadow-[0_4px_24px_rgba(7,29,43,0.035)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(7,29,43,0.08)] sm:p-6"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full opacity-60 blur-2xl transition duration-300 group-hover:scale-125 ${styles.glow}`}
              />

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-sans font-medium text-slate-500">
                    {card.title}
                  </p>

                  <p className="mt-4 text-3xl font-bold font-sans tracking-tight text-[#071D2B] sm:text-[34px]">
                    {formatCount(card.value)}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5">
                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-[#168FC5]"
                    />
                    <p className="text-base font-figtree text-slate-500">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.icon}`}
                >
                  <Icon size={23} strokeWidth={1.8} />
                </div>
              </div>

              <div className="mt-6 h-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full w-1/3 rounded-full transition-all duration-500 group-hover:w-2/3 ${styles.line}`}
                />
              </div>

              {/* Action component or navigation link */}
              {card.action && <div className="mt-5">
                {card.action}
              </div>}
            </article>
          );
        })}
    </section>
  );
}
