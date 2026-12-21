import AddLocation from "@/Features/Apps/Properties/Components/AddLocation";
import LocationList from "@/Features/Apps/Properties/Components/LocationList"
import { useLocation } from "react-router"
import Addnew from "@/components/reusable/addnew";
import { Separator } from "@/components/ui/separator";

export default function LocationsPage(){
    const { pathname } = useLocation();
    const path = pathname.split('/').filter(Boolean)[1] || null;

    return(
        <>
            <div>
                <div className="flex items-center justify-between">
                    <h6 className="font-figtree font-medium text-primary uppercase">{path}</h6>
                    <Addnew title={`Add ${path}`} text={`Add ${path}`}>
                        <AddLocation />
                    </Addnew>
                </div>
                <Separator className="my-2" />
                <LocationList />
            </div> 
        </>
    )
}