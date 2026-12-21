
import { Card } from "@/components/ui/card"
import Editcollection from "./EditCollection"
import { useRouter } from "next/router";
import DeleteItems from "@/components/Form/DeleteItems";
import CollectionProductsToggle from "./CollectionProductsToggle";

export default function Collection({id, name, slug}){
    const router = useRouter();
    const {search, count} = router.query;
    const url = '/api/shop/delete/collections';
    return(
        <Card className="my-4 px-2 py-2">
            <div className={`flex items-center justify-between`}>
                <label className="py-1 cursor-pointer">
                    <div className='flex items-center gap-2'>
                        <p className="px-3 text-sm font-medium font-text text-gray-900">{name}</p>
                    </div>
                </label>
                <div className='flex items-center gap-4 px-3'>
                     <Editcollection id={id} name={name} /> 
                     <CollectionProductsToggle id={id} />
                     <DeleteItems btn={true} query={['collections', {count, value:search}]} title="Collections" text="Are you sure you want to delete this collection" ids={[id]} url={url} />
                </div>
            </div>
        </Card>
    )
}