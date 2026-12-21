import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function CostSelection({
  costs = [],
  value,
  onChange,
  onCostIdChange,
  disabled = false,
  placeholder = "Select payment purpose",
}) {
  return (
    <Select
      value={value}
      onValueChange={(selectedId) => {
        onChange?.(selectedId);
        onCostIdChange?.(selectedId === "rent" ? "" : selectedId);
      }}
      disabled={disabled}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {costs.map((cost) => (
          <SelectItem key={cost.id} value={String(cost.id)}>
            {cost.title} — KES {Number(cost.amount || 0).toLocaleString("en-KE")}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
