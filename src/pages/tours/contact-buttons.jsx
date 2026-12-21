 import { Separator } from "@/components/ui/separator"
 import ContactButtons from "@/Features/Apps/Shop/ContactButtons/ContactButtons"
 
 
 export default function ToursContactbtns(){
     return(
        <>
             <div>
                 <div className="flex items-center justify-between">
                     <h2 className="font-text text-lg font-medium">Contact Buttons</h2>
                 </div>
                 <Separator className="my-3" />
                 <ContactButtons />
             </div>
         </>
     )
 }