import {  Popover,
  PopoverContent,
  PopoverTrigger, } from "../ui/popover"
import { Button } from "../ui/button"
import { format } from "date-fns"
import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "../ui/calendar"
import { useDisclosure } from "@mantine/hooks"

export default function DatePicker({value, onChange}){
    const [open, handlers] = useDisclosure(false)
    return(
        <>
        <Popover open={open} onOpenChange={()=>handlers.toggle()}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={!value}
                    className="data-[empty=true]:text-muted-foreground w-[212px] justify-between text-left font-normal"
                >
                {value ? format(value, "PPP") : <span>Pick a date</span>}
                <ChevronDownIcon />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                mode="single"
                selected={value}
                onSelect={(value)=>{
                    onChange(value)
                    handlers.toggle()
                }}
                defaultMonth={value}
                />
            </PopoverContent>
        </Popover>
        </>
    )
}