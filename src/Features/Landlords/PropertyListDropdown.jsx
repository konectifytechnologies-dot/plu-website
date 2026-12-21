
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Building2, LoaderCircle } from "lucide-react";

export default function PropertyListDropdown({
  properties = [],
  value,
  onChange,
  onBlur,
  name = "property_id",
  placeholder = "Select a property",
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
          className="h-11 w-full rounded-xl border-slate-200 bg-white px-3.5 text-sm text-[#071D2B] shadow-none focus:ring-4 focus:ring-[#168FC5]/10 data-[placeholder]:text-slate-400"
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
              Loading properties...
            </div>
          ) : properties.length === 0 ? (
            <div className="flex flex-col items-center px-4 py-6 text-center">
              <Building2 size={24} className="mb-2 text-slate-400" />
              <p className="text-sm font-medium text-[#071D2B]">
                No properties found
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Add a property before creating a unit.
              </p>
            </div>
          ) : (
            properties.map((property) => (
              <SelectItem
                key={property.id}
                value={String(property.id)}
                className="cursor-pointer rounded-lg py-2.5 text-sm focus:bg-sky-50 focus:text-[#071D2B]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[#168FC5]">
                    <Building2 size={16} />
                  </span>

                  <span className="flex min-w-0 flex-col">
                    <span className="truncate font-medium">
                      {property.name}
                    </span>

                    {property.address && (
                      <span className="truncate text-xs text-slate-500">
                        {property.address}
                      </span>
                    )}
                  </span>
                </div>
              </SelectItem>
            ))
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
