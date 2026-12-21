import Categorylist from "@/Features/Apps/Shop/Categories/CategoryList"
import { useLocation } from "react-router"
import Addnew from "@/components/reusable/addnew";
import AddCategoryForm from "@/Features/Apps/Shop/Categories/AddCategoryForm";
import { Separator } from "@/components/ui/separator";

export default function CategoriesPage(){
    const { pathname } = useLocation();
    const path = pathname.split('/').filter(Boolean)[1] || null;
    return(
        <>
            <div>
                <div className="flex items-center justify-between">
                    <h6 className="font-figtree font-medium text-primary uppercase">{path}</h6>
                    <Addnew title={`Add ${path}`} text={`Add ${path}`}>
                        <AddCategoryForm />
                    </Addnew>
                </div>
                <Separator className="my-2" />
                <Categorylist />
            </div>
        </>
    )
}