import { MoveRight } from "lucide-react";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Check, Loader2, CheckCircle } from "lucide-react"
import { IconPlus } from "@tabler/icons-react";

export default function Submitbtn({text, fullwidth=false, disabled=false,  type="submit", loading,  btnfn}){
    const btntype = type ? type : 'submit';
    const variant = disabled ? 'secondary' : loading ? 'outline' : 'default';

    return(
        <>
            <button 
                type={type} 
                onClick={btnfn ? btnfn : undefined} 
                className={cn("px-4 w-fit cursor-pointer justify-center py-2 text-sm font-medium text-white bg-primary rounded-lg flex items-center gap-2",
                    fullwidth && 'w-full'
                )}
            >
                {loading ? 
                <><Spinner />Loading...</> :

                <><Check className="w-4 h-4" />{text}</>
                }
            </button>
            {/*<Button type={type} className={cn('', fullwidth && 'w-full')} disabled={disabled}  variant={variant} onClick={btnfn ? btnfn : undefined} >
                {loading ? 
                    <span className="flex items-center gap-2">
                        <span className="text-muted-foreground font-text tracking-tight text-sm">Loading...</span>
                        <Spinner size="sm" className="bg-black dark:bg-white" />
                    </span>: 
                    <span className="flex items-center gap-2">
                        <span>{text}</span>
                        <span><MoveRight /></span>
                    </span>
                }
            </Button>*/}
        </>
    )
}