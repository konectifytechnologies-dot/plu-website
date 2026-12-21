import SearchBar from "@/components/Form/SearchBar"
import Addnew from "@/components/Reusable/AddNew"
import Collection from "./Collection"
import AddCollection from "./AddCollection"


export default function Collectionlist({collections}){
    return(
        <>
         <div className="md:flex flex-row items-center justify-between">
                <SearchBar text="Collections" />
                <div className="flex items-center gap-2">
                    <Addnew text="Product Collection"><AddCollection /></Addnew>
                </div>
            </div> 
            <div>
                <ul>
                    {collections.data.map((collection=>(
                        <Collection key={collection.id} {...collection} />
                    )))}
                </ul>
            </div>
        </>
    )
}