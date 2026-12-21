import { Mail, Phone, DoorOpen, UserRound } from "lucide-react";
import AddTenant from "./AddTenant";
import RemoveTenant from "./RemoveTenant";
import DeleteUser from "./DeleteUser";

export default function TenantCard({ tenant, onTenantUpdated }) {
  const name = tenant.name || "Unnamed Tenant";
  const initials = name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join("");
  const unitName = tenant.house_number || tenant.unit_name || tenant.unit?.name || tenant.unit?.unit_name;
  const unitId = tenant.unit_id ?? tenant.unit?.id;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
      <div className="flex items-center gap-3 bg-[#F3F7FA] p-4 sm:p-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#071D2B] text-sm font-bold text-[#FFC20E]">
          {initials || <UserRound size={22} />}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-[#071D2B]">{name}</h3>
          <p className="mt-1 text-xs text-slate-500">Tenant ID: {tenant.id}</p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          Tenant
        </span>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex min-w-0 items-start gap-3 text-sm text-slate-600">
          <Phone size={16} className="mt-0.5 shrink-0 text-[#168FC5]" />
          <span className="break-all">{tenant.number || tenant.phone || "No phone number"}</span>
        </div>
        <div className="flex min-w-0 items-start gap-3 text-sm text-slate-600">
          <Mail size={16} className="mt-0.5 shrink-0 text-[#168FC5]" />
          <span className="break-all">{tenant.email || "No email address"}</span>
        </div>
        <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#168FC5]">
            <DoorOpen size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Assigned Unit</p>
            <p className="mt-1 truncate text-sm font-medium text-[#071D2B]">
              {unitName || "No unit assigned"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 px-4 pb-4 pt-3 sm:px-5">
        <AddTenant initialValue={tenant} />
        {unitId != null && (
          <RemoveTenant
            id={tenant.id}
            tenantName={name}
            query={["ALL_TENANTS"]}
          />
        )}
        <DeleteUser id={tenant.user_id ?? tenant.id} name={name} onDeleted={onTenantUpdated} />
      </div>
    </article>
  );
}
