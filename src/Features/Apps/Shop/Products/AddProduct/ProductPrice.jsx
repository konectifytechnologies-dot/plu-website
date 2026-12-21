import { useRouter } from "next/router"
import { Input } from "@/components/ui/input";
import { updateRouterQuery } from "@/lib/utilFns";
import { Switch } from "@mantine/core";
import { cn } from "@/lib/utils";
import { useContext } from "react";
import { ProductFormContext } from "../Contexts/ProductFomContext";

export default function Productprice(){
    const router = useRouter();
    const {isOnSale, isFeaturedHome, isFeaturedCat} = router.query
    const {formik} = useContext(ProductFormContext)
    const toggleChecked = (checked)=> {
        const query = {...router.query, isOnSale:checked}
        updateRouterQuery(query, router);
    }

    return(
        <>
            <div>
                <label 
                    className={cn(
                        "flex items-center gap-2 border border-slate-200 rounded-md py-2 px-4 my-4", 
                        isOnSale === 'true' && 'bg-green-200'
                    )}
                >
                    <Switch
                        checked={isOnSale === 'true'}
                        onChange={(event) => toggleChecked(event.currentTarget.checked)}
                    />
                    <div>
                        <p className="font-text text-muted-foreground text-base">Is this Product on sale?</p>
                    </div>
                </label>
                {isOnSale === 'true' && (
                    <>
                        <div className="py-4">
                            <label className="text-muted-foreground text-sm font-text">Product Sale Price</label>
                            <Input value={formik.values.salePrice} {...formik.getFieldProps('salePrice')}/>
                        </div>
                    </>
                )}
            </div>
        </>
    )
}