import { useQuery, useQueryClient } from "@tanstack/react-query"
import SearchBar from "@/components/Form/SearchBar";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import Paginated from "@/components/reusable/paginated";
import Productlist from "@/Features/Apps/Shop/Products/ProductList";
import Listloader from "@/components/ui/listloader";
import useQueryParams from "@/hooks/useSearchParams";
import { useLocation } from "react-router";
import { Button } from "@/components/ui/button";
import { Links } from "react-router";
import { IconPlus } from "@tabler/icons-react";
import { Separator } from "@/components/ui/separator";


export default function Products(){
    const {params, updateParams} = useQueryParams()
    const { pathname } = useLocation();
    const path = pathname.split('/').filter(Boolean)[1] || null;
    const url = `/shop/product?siteid=${params?.siteid}&app_id=${params?.app_id}`;

    return(
        <>
         <div>
            <div>
                <div className="flex items-center justify-between">
                    <h6 className="font-figtree font-medium text-primary uppercase">{path}</h6>
                    <Button asChild>
                        <Link to={url} ><IconPlus /> Add Product</Link>
                    </Button>
                </div>
            </div>
            <Separator className="my-3" />
            <Productlist />
         </div>
        </>
    )
}