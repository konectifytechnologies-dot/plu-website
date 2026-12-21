
import {
  UserRound,
  Building2,
  Phone,
  Mail,
} from "lucide-react";

import AddLandlord from "./AddLandlord";
import DeleteUser from "./DeleteUser";

const LandlordCard = ({landlord, onDeleted}) => {
  const isCompany = landlord.landlord_type === "company";

  const initials = (landlord.name || "Landlord")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Landlord Header */}
      <div className="flex items-center gap-4 bg-[#F3F7FA] p-5 sm:p-6">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#071D2B] text-lg font-bold text-[#FFC20E]">
          {initials || <UserRound size={28} />}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-lg font-sans font-semibold text-[#071D2B]">
            {landlord.name}
          </h3>

          <div className="mt-2 inline-flex items-center font-figtree gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
            {isCompany ? (
              <Building2 size={14} />
            ) : (
              <UserRound size={14} />
            )}
            {isCompany ? "Company" : "Individual"}
          </div>
        </div>
      </div>

      {/* Landlord Details */}
      <div className="space-y-3 p-4 sm:p-5">
        {landlord.number && (
          <div className="flex items-start gap-3 text-sm text-slate-600">
            <Phone size={17} className="mt-0.5 shrink-0 text-[#168FC5]" />
            <span className="break-all font-figtree">{landlord.number}</span>
          </div>
        )}

        {landlord.email && (
          <div className="flex items-start gap-3 text-sm text-slate-600">
            <Mail size={17} className="mt-0.5 shrink-0 text-[#168FC5]" />
            <span className="break-all font-figtree">{landlord.email}</span>
          </div>
        )}

        <div className="flex gap-3 border-t border-slate-100 pt-4">
          <AddLandlord landlord={landlord} />

          <DeleteUser id={landlord.id} name={landlord.name || "this landlord"} onDeleted={onDeleted} />
        </div>
      </div>
    </article>
  );
};

export default LandlordCard;
