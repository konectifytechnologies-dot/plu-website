
import {
  Building2,
  Users,
  Receipt,
  Droplets,
} from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const PropertyTabs = ({
  units,
  tenants,
  additionalCosts,
  waterReadings,
}) => {
  const tabs = [
    {
      value: "units",
      label: "Units",
      icon: Building2,
      content: units,
    },
    {
      value: "tenants",
      label: "Tenants",
      icon: Users,
      content: tenants,
    },
    {
      value: "additional-costs",
      label: "Additional Costs",
      icon: Receipt,
      content: additionalCosts,
    },
    {
      value: "water-readings",
      label: "Water Readings",
      icon: Droplets,
      content: waterReadings,
    },
  ];

  return (
    <Tabs defaultValue="units" className="w-full min-w-0">
      {/* Tab Navigation */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5">
        <TabsList className="flex h-auto max-w-5xl justify-start gap-1 bg-transparent p-0">
          {tabs.map(({ value, label, icon: Icon }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="flex cursor-pointer min-h-10 flex-1 gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:text-[#071D2B] data-[state=active]:bg-[#071D2B] data-[state=active]:text-white data-[state=active]:shadow-sm sm:px-4"
            >
              <Icon size={16} className="shrink-0" />
              <span className="font-figtree">{label}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Tab Content */}
      <div className="mt-5 min-w-0">
        {tabs.map(({ value, content }) => (
          <TabsContent
            key={value}
            value={value}
            className="mt-0 min-w-0 outline-none"
          >
            {content ?? (
              <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
                <p className="font-medium text-[#071D2B]">
                  No content available
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Content for this section will appear here.
                </p>
              </div>
            )}
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
};

export default PropertyTabs;
