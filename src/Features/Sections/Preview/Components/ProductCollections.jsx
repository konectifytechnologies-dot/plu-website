import { useQuery } from "@tanstack/react-query";
import SingleProduct from "../../Editor/Templates/Featuredproducts/Product";
import LargeEmptyBanner from "@/components/placeholders/largeemptybanner";
import Listloader from "@/Components/Loaders/Listloader";
import CollectionProductsToggle from "@/Features/Shop/Collections/CollectionProductsToggle";
import SectionCollection from "../../Editor/Components/SectionCollection";

const getcollections = async ({ queryKey }) => {
    try {
        const [_key, { id }] = queryKey
        const url = `/api/shop/get/section-collection?id=${id}`;
        const res = await fetch(url);
        const data = await res.json();
        return data;

    } catch (error) {
        return { error: error.message, code: 3 }
    }
}

export default function ProductCollection({ section }) {
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color

    const { data: collection, isPending: pending, isLoading: loading } = useQuery({
        queryKey: ['section-collection', { id: section.id }],
        queryFn: getcollections,
    });
    const isLong = collection?.length >= 1;
    return (
        <>
            <div style={{ background: bgcolor }}>
                <div className="max-w-screen-xl mx-auto px-4 py-2">
                    <div className="py-4 flex items-center gap-2 justify-center">
                        {collection && isLong && <CollectionProductsToggle id={collection.id} />}
                    </div>
                    {loading && <Listloader />}
                    {!isLong &&
                        <div>
                            <LargeEmptyBanner title="No Collection selected" text="Select a collection to display in this section" />
                            <div className="py-4 flex items-center gap-2 justify-center">
                                <SectionCollection id={section.id} />
                            </div>
                        </div>
                    }
                    {collection && isLong &&
                        <>
                            <div>
                                <h5 className="font-medium font-base uppercase py-6">{collection[0].name}</h5>
                                <ul className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                    {collection[0].collection_products.map((product) => (
                                        <li key={product.id}><SingleProduct {...product} section_id={section.id} /></li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    }
                </div>
            </div>
        </>
    )
}