import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDisclosure } from "@mantine/hooks";
import { IconChevronCompactDown } from "@tabler/icons-react";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import axios from "@/lib/axios";

export default function TenantsDropdown({
  handleSelect,
  tenant = null,
  property_id,
  placeholder = "Select Tenant",
}) {
  const [query, setQuery] = useState("");
  const triggerRef = useRef(null);
  const [triggerWidth, setTriggerWidth] = useState(0);
  const [opened, handlers] = useDisclosure(false);
  const hasPropertyFilter = property_id !== undefined && property_id !== null && property_id !== "";

  const { data: response, isLoading, isError } = useQuery({
    queryKey: ["USER_TENANTS", { query, property_id: hasPropertyFilter ? property_id : "" }],
    queryFn: async () => {
      const { data } = await axios.get("/api/tenants", {
        params: {
          page: 1,
          query: query || null,
          ...(hasPropertyFilter ? { property_id } : {}),
        },
      });
      return data;
    },
  });

  const tenants = Array.isArray(response?.data?.data)
    ? response.data.data
    : Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response?.items)
        ? response.items
        : Array.isArray(response) ? response : [];

  useEffect(() => {
    if (triggerRef.current) setTriggerWidth(triggerRef.current.offsetWidth);
  }, []);
  console.log(tenants);
  return (
    <Popover
      open={opened}
      onOpenChange={(nextOpen) => (nextOpen ? handlers.open() : handlers.close())}
    >
      <PopoverTrigger ref={triggerRef} asChild>
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="w-full rounded-xl font-figtree flex items-center justify-between"
        >
          <span className="truncate">{tenant || placeholder}</span>
          <IconChevronCompactDown stroke={1.2} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0" style={{ width: triggerWidth || undefined }}>
        <Command shouldFilter={false}>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder="Search tenants..."
            className="sticky top-0 z-10"
          />
          <CommandList>
            {isLoading ? (
              Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="px-2 py-2">
                  <Skeleton className="h-8 w-full" />
                </div>
              ))
            ) : isError ? (
              <p className="p-3 text-sm text-red-600">Could not load tenants.</p>
            ) : (
              <>
                <CommandEmpty>No tenants found.</CommandEmpty>
                {tenants.map((item) => (
                  <CommandItem
                    key={item.id}
                    value={`${item.name ?? ""} ${item.number ?? item.phone ?? ""} ${item.email ?? ""}`}
                    onSelect={() => {
                      handleSelect?.(item);
                      handlers.close();
                    }}
                    className="flex items-center gap-2 py-2"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#168FC5]">
                      <UserRound size={17} />
                    </div>
                    <div className="min-w-0">
                      <span className="block truncate font-medium text-[#071D2B]">
                        {item.name || "Unnamed tenant"}
                      </span>
                      <span className="block truncate text-xs text-slate-500">
                        {item.number || item.phone || item.email || `Tenant ${item.id}`}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
