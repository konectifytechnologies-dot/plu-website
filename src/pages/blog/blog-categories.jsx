import AddpostCategory from "@/Features/Apps/Blog/Components/AddPostCategory";
import PostCategories from "@/Features/Apps/Blog/Components/PostCategories";

export default function BlogCategories(){
    return(
        <> 
            <div className="flex items-center justify-between">
                <h2>Article Categories</h2>
                <AddpostCategory />
            </div>
            <div>
                <PostCategories />
            </div>
            
        </>
    )
}