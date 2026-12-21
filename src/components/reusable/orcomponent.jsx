import { Link } from "react-router";
import { Button } from "../ui/button";

export default function Orcomponent({text, link}){
    return(
        <>
            <div className="flex items-center gap-4">
                <span className="w-full h-px bg-gray-300"></span>
                <span>OR</span>
                <span className="w-full h-px bg-gray-300"></span>
            </div>
            <Button variant="secondary" className="w-full" asChild>
                <Link href={link} className="text-white">{text}</Link>
            </Button>
            
        </> 
    )
}
