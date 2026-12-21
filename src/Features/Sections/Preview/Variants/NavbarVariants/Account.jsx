import { User } from "lucide-react"

export default function Account({color}){
    return(
        <>
            <button variant="ghost" className="flex items-center md:gap-2">
                <User color={color} size="28" />
                <span style={{color:color}} className="hidden md:block font-text text-base">Account</span>
            </button>
        </>
    )
}