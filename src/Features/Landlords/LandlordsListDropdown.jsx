
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { UserRound, Building2, LoaderCircle } from "lucide-react";

export default function LandlordListDropdown({
  landlords = [],
  value,
  onChange,
  onBlur,
  name = "landlord_id",
  placeholder = "Select a landlord",
  disabled = false,
  loading = false,
  error,
}) {
  return (
    <div className="w-full">
      <Select
        name={name}
        value={value ? String(value) : ""}
        onValueChange={onChange}
        disabled={disabled || loading}
      >
        <SelectTrigger
          id={name}
          aria-invalid={Boolean(error)}
          onBlur={onBlur}
          className="h-12 w-full rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none focus:ring-4 focus:ring-[#168FC5]/10 data-[placeholder]:text-slate-400"
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent className="max-h-72 rounded-xl border-slate-200 bg-white">
          {loading ? (
            <div className="flex items-center justify-center gap-2 px-4 py-5 text-sm text-slate-500">
              <LoaderCircle
                size={16}
                className="animate-spin text-[#168FC5]"
              />
              Loading landlords...
            </div>
          ) : landlords.length === 0 ? (
            <div className="flex flex-col items-center px-4 py-6 text-center">
              <UserRound size={24} className="mb-2 text-slate-400" />
              <p className="text-sm font-semibold text-[#071D2B]">
                No landlords found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Register a landlord before adding a property.
              </p>
            </div>
          ) : (
            landlords.map((landlord) => {
              const isCompany = landlord.landlord_type === "company";

              return (
                <SelectItem
                  key={landlord.id}
                  value={String(landlord.id)}
                  className="cursor-pointer rounded-lg py-2.5 focus:bg-sky-50 focus:text-[#071D2B]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#168FC5]">
                      {isCompany ? (
                        <Building2 size={17} />
                      ) : (
                        <UserRound size={17} />
                      )}
                    </span>

                    <span className="flex min-w-0 flex-col">
                      <span className="truncate font-medium">
                        {landlord.name}
                      </span>
                      <span className="truncate text-xs text-slate-500">
                        {isCompany ? "Company" : "Individual"}
                        {landlord.phone ? ` · ${landlord.phone}` : ""}
                      </span>
                    </span>
                  </div>
                </SelectItem>
              );
            })
          )}
        </SelectContent>
      </Select>

      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
