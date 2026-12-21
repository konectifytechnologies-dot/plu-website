import DeleteItems from "@/components/Form/DeleteItems"
import { MoveRight, Pencil } from "lucide-react"
import links from "@/utils/globalinks"
import { Link } from "react-router"
import RemovePost from "@/Features/Blog/Components/RemovePost"

export const BlogPostsOne = ({ section, posts, type }) => {
    const url = '/api/delete/post';
    const isFeaturedPosts = type === 'FeaturedPosts';
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color;
    return (
        <>
            <div className="mx-auto max-w-5xl py-4">
                <h1 style={{ color: txtcolor }} className="font-medium text-[30px]">{section.title}</h1>
                <p style={{ color: txtcolor }}>{section.text}</p>
            </div>
            <div className="grid grid-cols-12 pb-10  gap-x-8 gap-y-16">
                {posts.map((post) => (
                    <div key={post.id} className="flex flex-col items-start col-span-12  sm:col-span-6 xl:col-span-4">
                        <Link href="#" class="block">
                            <img height={400} width={400} alt={post.title} className="object-cover w-full mb-2 overflow-hidden rounded-lg shadow-sm max-h-56" src={links.IMG_URL + post.picture} />
                        </Link>
                        {/*<div class="bg-purple-500 flex items-center px-3 py-1.5 leading-none rounded-full text-xs font-medium uppercase text-white inline-block">
                                            <span>Lifestyle</span>
                                        </div>*/}
                        <h6>{post.post_category}</h6>
                        <h2 class="text-lg font-bold sm:text-xl md:text-2xl"><Link href="#">{post.title}</Link></h2>
                        <p class="text-sm text-gray-500 py-4">{post.snippet}</p>
                        <p class="pt-2 text-xs font-medium"><span class="mx-1">{post.created_at}</span></p>
                        {<div className="flex items-center gap-2 py-4">
                            <Link href={`/blog-post?postid=${post.id}&category=${post.post_category}&categoryid=${post.category}`} className="flex items-center bg-blue-900 text-white font-text py-2 px-4 gap-2 rounded-md">
                                <Pencil />
                                <span>Edit</span>
                            </Link>
                            <DeleteItems btn={true} title="Delete Article" text="Are you sure you want to delete this blog post" ids={[post.id]} url={url} />
                            {isFeaturedPosts && <RemovePost id={post.id} section_id={post.section_id} />}
                        </div>}
                    </div>
                ))}
            </div>

        </>
    )
}

export const BlogPostsTwo = ({ section, posts, type }) => {
    const url = '/api/delete/post';
    const isFeaturedPosts = type === 'FeaturedPosts';
    const bgcolor = section.colors[0].bg_color;
    const txtcolor = section.colors[0].text_color;
    return (
        <>
            <div>
                <div className="text-center mx-auto max-w-5xl py-4">
                    <h1 style={{ color: txtcolor }} className="font-medium text-[30px]">{section.title}</h1>
                    <p style={{ color: txtcolor }}>{section.text}</p>
                </div>
                <div className="max-w-5xl grid grid-cols-1 md:grid-cols-3">
                    {posts.map((post => (
                        <div key={post.id}>
                            <img width={400} height={400} alt={post.title ? post.title : 'Article Title'} aria-label={post.title} src={links.IMG_URL + post.picture} className="w-full object-cover object-top" />
                            <div>
                                <p style={{ color: txtcolor }} class="pt-2 text-xs font-medium"><span class="mx-1">{post.created_at}</span></p>
                                <h3 style={{ color: txtcolor }} className="font-text font-bold py-4">{post.title}</h3>
                                <p style={{ color: txtcolor }} className="text-medium text-sm">{post.snippet}</p>
                            </div>
                            {<div className="flex items-center gap-2 py-4">
                                <Link href={`/blog-post?postid=${post.id}&category=${post.post_category}&categoryid=${post.category}`} className="flex items-center bg-blue-900 text-white font-text py-2 px-4 gap-2 rounded-md">
                                    <Pencil />
                                    <span>Edit</span>
                                </Link>
                                <DeleteItems btn={true} title="Delete Article" text="Are you sure you want to delete this blog post" ids={[post.id]} url={url} />
                                {isFeaturedPosts && <RemovePost id={post.id} section_id={post.section_id} />}
                            </div>}
                        </div>
                    )))}
                </div>
            </div>

        </>
    )
}