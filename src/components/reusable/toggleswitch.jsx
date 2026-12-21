import { Switch } from "../ui/switch";
import { cn } from "@/lib/utils";

export default function ToggleSwitch({title, description, isChecked, onchange}){
    return(
        <>
            <label className={cn("border-input relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none my-2", isChecked && 'bg-green-200 shadow-md')}>
                <Switch
                    id="switcher"
                    className="order-1 h-4 w-6 after:absolute after:inset-0 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2 data-[state=checked]:[&_span]:rtl:-translate-x-2"
                    aria-describedby={`description`}
                    checked={isChecked}
                    onCheckedChange={onchange}
                />
                <div className="grid grow gap-2">
                    <span className={cn("text-muted-foreground text-sm leading-[inherit] font-medium", isChecked && 'text-blue-900')}>{title}</span>
                    {description && <p id="switch_label" className={cn("text-muted-foreground text-sm", isChecked && 'text-dark')}>{description}</p>}
                </div>
            </label>
        </>
    )
}