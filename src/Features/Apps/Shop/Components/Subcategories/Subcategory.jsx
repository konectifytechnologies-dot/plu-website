import ShopItem from "@/components/Reusable/ShopItem"
import EditSubCategory from "./EditSubCategory"
import DeleteItems from "@/components/Form/DeleteItems"
import { useRouter } from "next/router"

export default function Subcategory({id, category, name, picture, categoryID}){
    const router = useRouter();
    const {search,count, category:selectedcat} = router.query;
    const item = {id, category, name, picture, categoryID}
    const url = '/api/shop/delete/subcategories'
    const query = ['subcategories,', {search, count, category:selectedcat}]
    return(
        <>
            <div className={`flex items-center gap-2 border relative border-slate-200 py-2 my-2 px-3 justify-between`}> 
                    <label className="py-1 cursor-pointer">
                        <div className='flex items-center gap-2'>
                            <ShopItem picture={picture}  name={name}  featured={false} optionalText={category}  />
                        </div>
                    </label>
                    <div className='flex items-center gap-2 border-t'>
                        <EditSubCategory {...item} />
                        {<DeleteItems btn={true} query={query} title="Subcategories" text="Are you sure you want to delete this subcategory" ids={[id]} url={url} />}
                    </div> 
            </div>
        </>
    )
}