import { RadioGroup, RadioGroupItem} from "../ui/radio-group"
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

export default function RadioOptions({options, onchange, style='flex', value, defaultvalue}){
    return(
        <>
            <RadioGroup className={cn("gap-2 grid grid-cols-2 py-4", style==='stack' && 'grid-cols-1')} defaultValue={defaultvalue} onValueChange={onchange}>
                {options.map((item, index)=>{
                    const isChecked = item.value === value;
                    return(
                        <label key={index} className={cn("border-input cursor-pointer relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none", isChecked && 'bg-green-100 shadow-md')}>
                            <RadioGroupItem
                                value={item.value}
                                id={index}
                                aria-describedby={`${index}-description`}
                                className="order-1 after:absolute after:inset-0"
                            />
                            <div className="grid grow gap-2">
                                <span className={cn("text-muted-foreground text-sm leading-[inherit] font-medium", isChecked && 'text-blue-900')}>{item.label}</span>
                                <p id={`${index}-page`} className={cn("text-muted-foreground text-xs", isChecked && 'text-dark')}>{item.description}</p>
                            </div>
                        </label>
                    )
                })}
            </RadioGroup>
        </>
    )
}