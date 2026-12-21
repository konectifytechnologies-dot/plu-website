import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router";
import Loader from "@/components/reusable/loading";
import axios from "@/lib/axios";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle, 
} from "@/components/ui/empty"
import AddTenant from "../Landlords/AddTenant";
import { IconFolderCode } from "@tabler/icons-react"
import { Phone, Mail, DoorOpen, UserRound, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function TenantList(){
    const {id} = useParams()
    const queryClient = useQueryClient();
    const {data:tenants, isLoading} = useQuery({
        queryKey: ['PROPERTY_TENANTS', {id}],
        queryFn: async()=> {
            const {data} = await axios.get(`/api/property/tenants/${id}`)
            return data;
        }
    })

    if(isLoading){
        return <Loader message="Loading Property Tenants" />
    }

    const handleDelete = async (tenantId) => {
        try {
            const { data } = await axios.delete(`/api/tenant/${tenantId}`);
            if (data?.code === 3) {
                toast.error(data?.error || "Could not delete tenant.");
                return;
            }
            toast.success(data?.message || "Tenant deleted successfully.");
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["PROPERTY_TENANTS", { id }] }),
                queryClient.invalidateQueries({ queryKey: ["PROPERTY_UNITS", { id }] }),
                queryClient.invalidateQueries({ queryKey: ["USER_PROPERTY", { id }] }),
            ]);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete tenant. Please try again.");
        }
    };


    return(
        <>
        {tenants && (
             <div className="min-w-0 space-y-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-lg font-figtree font-semibold text-[#071D2B]">
                            Property Tenants
                        </h2>
                        <p className="mt-1 font-figtree text-sm text-slate-500">
                            View tenant contact information and assigned units.
                        </p>
                    </div>
                </div>
                {tenants.length > 0 ? 
                (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
                        {tenants.map((tenant)=> (
                            <TenantCard key={tenant.id} tenant={tenant} onDelete={handleDelete} />
                        ))}
                    </div>
                ) : 

                (
                    <Empty>
                                <EmptyHeader>
                                    <EmptyMedia variant="icon">
                                    <IconFolderCode />
                                    </EmptyMedia>
                                    <EmptyTitle>No Tenants Yet</EmptyTitle>
                                    <EmptyDescription>
                                    You haven&apos;t added any tenants to this property. Get started by creating
                                    your first tenant.
                                    </EmptyDescription>
                                </EmptyHeader>
                                <EmptyContent className="flex-row justify-center gap-2">
                                    <AddTenant />
                                </EmptyContent>
                        </Empty>
                )}
             </div>
        )}
        </>
    )
}

const TenantCard = ({ tenant, onDelete }) => {
  const name = tenant.name || "Unnamed Tenant";

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Tenant header */}
      <div className="flex items-center gap-3 bg-[#F3F7FA] p-4 sm:p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#071D2B] text-sm font-bold text-[#FFC20E]">
          {initials || <UserRound size={22} />}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-[#071D2B]">
            {name}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Tenant ID: {tenant.id}
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          Tenant
        </span>
      </div>

      {/* Contact details */}
      <div className="space-y-3 p-4 sm:p-5">
        {tenant.number ? (
          <div className="flex min-w-0 items-start gap-3 text-sm text-slate-600">
            <Phone
              size={16}
              className="mt-0.5 shrink-0 text-[#168FC5]"
            />
            <span className="break-all">{tenant.number}</span>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Phone size={16} />
            <span>No phone number</span>
          </div>
        )}

        {tenant.email ? (
          <div className="flex min-w-0 items-start gap-3 text-sm text-slate-600">
            <Mail
              size={16}
              className="mt-0.5 shrink-0 text-[#168FC5]"
            />
            <span className="break-all">{tenant.email}</span>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Mail size={16} />
            <span>No email address</span>
          </div>
        )}

        {/* Assigned unit */}
        <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#168FC5]">
            <DoorOpen size={18} />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-slate-500">Assigned Unit</p>
            <p className="mt-1 font-figtree truncate text-sm font-medium text-[#071D2B]">
              {tenant.house && tenant.house} . {tenant.house_number ||
                tenant.unit_name ||
                tenant.unit?.unit_name ||
                "No unit assigned"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 px-4 pb-4 pt-3 sm:px-5">
        <AddTenant initialValue={tenant} />
        <button
          type="button"
          onClick={() => onDelete(tenant.id)}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30"
          aria-label={`Delete tenant ${name}`}
        >
          <Trash2 size={15} /> Delete
        </button>
      </div>
    </article>
  );
};
