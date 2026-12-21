import { cn } from "@/lib/utils"
export default function TextToggle({icon, active=false, color=null, onclick=null}){
    return(
        <>
            <button className={cn('p-1 rounded-sm hover:bg-white-light', active && 'bg-white-light')}>
                {icon}
            </button>
        </>
    )
}