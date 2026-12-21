
import { Separator } from "@/components/ui/separator";
import {
  Banknote,
  Building2,
  CheckCircle2,
  DoorOpen,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";
import AddUnit from "../Landlords/AddUnit";
import AddTenant from "../Landlords/AddTenant";
import AddWaterReading from "./AddWaterReading";
import AddPropertyCost from "./AdditionalCost";
import { useParams } from "react-router";

function PropertyRevenueCard({ propertyId }) {
  const {id} = useParams();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["PROPERTY_REVENUE", { id }],
    queryFn: async () => {
      const { data: response } = await axios.get(`/api/property/revenue/${id}`);
      return response;
    },
  });

  const revenue =
    data?.total_revenue ??
    data?.total_revenue_earned ??
    data?.revenue ??
    data?.total ??
    data?.data?.total_revenue ??
    data?.data?.revenue ??
    data?.data?.total ??
    0;

  return (
    <div className="rounded-xl border border-slate-200 border-t-4 border-t-emerald-500 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-figtree font-medium text-slate-500">Total Revenue</p>
          <p className="mt-3 break-words text-2xl font-figtree font-bold tracking-tight text-[#071D2B] sm:text-3xl">
            {isLoading ? "Loading…" : isError ? "Unavailable" : `KES ${Number(revenue || 0).toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          </p>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Banknote size={24} strokeWidth={1.8} />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500">Total revenue earned from this property</p>
    </div>
  );
}


const PropertyOverviewCards = ({property}) => {

 
  const cards = [
    {
      title: "Total Units",
      value: property.units,
      description: "Total units in this property",
      icon: Building2,
      iconBg: "bg-blue-50",
      iconColor: "text-[#168FC5]",
      accent: "border-t-[#168FC5]",
    },
    {
      title: "Occupied Units",
      value: property.occupied_units,
      description: "Units currently occupied",
      icon: UsersRound,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      accent: "border-t-emerald-500",
    },
    {
      title: "Vacant Units",
      value: property.vacant_units,
      description: "Units available for occupancy",
      icon: DoorOpen,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      accent: "border-t-[#FFC20E]",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Property Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-base font-figtree font-medium text-[#168FC5]">
              <Building2 size={17} />
              Property Overview
            </div>

            <h1 className="text-2xl font-bold tracking-tight font-figtree text-[#071D2B] sm:text-3xl">
              {property.name}
            </h1>

            <div className="mt-4 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <div className="flex items-center gap-2">
                <UserRound size={17} className="shrink-0 text-[#168FC5]" />
                <span>
                  Owned by{" "}
                  <span className="font-semibold font-figtree text-[#071D2B]">
                    {property.landlord}
                  </span>
                </span>
              </div>

              <div className="flex items-center font-figtree gap-2">
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-[#168FC5]"
                />
                <span className="font-figtree">
                  Managed by{" "}
                  <span className="font-semibold text-[#071D2B]">
                    {property.agent}
                  </span>
                </span>
              </div>
              <Separator className="my-3" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <AddUnit />
                <AddTenant />
                <AddWaterReading />
                <AddPropertyCost />
              </div>
            </div>
          </div>

          <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#071D2B] text-[#FFC20E] sm:flex">
            <Building2 size={32} strokeWidth={1.7} />
          </div>
        </div>
      </div>

      {/* Unit Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 xl:grid-cols-4">
        <PropertyRevenueCard propertyId={property.id} />
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className={`rounded-xl border border-slate-200 border-t-4 ${card.accent} bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-figtree font-medium text-slate-500">
                    {card.title}
                  </p>

                  <p className="mt-3 text-3xl font-figtree font-bold tracking-tight text-[#071D2B] sm:text-4xl">
                    {Number(card.value ?? 0).toLocaleString()}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${card.iconBg} ${card.iconColor}`}
                >
                  <Icon size={24} strokeWidth={1.8} />
                </div>
              </div>

              <p className="mt-4 text-base font-figtree text-slate-500">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PropertyOverviewCards;
