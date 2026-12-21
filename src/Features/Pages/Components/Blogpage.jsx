import icons from "@/utils/icons";
import Link from "next/link"

export default function Blogpage({id,title, name, type, slug, sub_pages, page, main_page_id, has_content, reference_id, has_dropdown}){
    const url = `/page?pageid=${id}&pagename=${slug}&mainpage=${page}&mainpageid=${main_page_id}&has_content=${has_content}&reference=${reference_id}&dropdown=${has_dropdown}`;
    return(
        <>
            <div className="py-2">
                            <details className="group [&_summary::-webkit-details-marker]:hidden">
                                <summary className="flex cursor-pointer items-center justify-between rounded-lg py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700">
                                    <p className="flex items-center gap-4">
                                        {icons.link}
                                        <span className="text-sm font-medium text-gray-700">{title}</span>
                                    </p>
                                    <span className="shrink-0 transition duration-300 group-open:-rotate-180">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path
                                        fillRule="evenodd"
                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                        />
                                    </svg>
                                    </span>
                                </summary>
                                <ul className="mt-1 space-y-1 px-4">
                                    <li className="font-medium text-sm text-gray-400 py-2"><Link href={url} >All Blog Posts</Link></li>
                                    <li className="font-medium text-sm text-gray-400 py-2"><Link href="#">Write Blog Post</Link></li>
                                    <li className="font-medium text-sm text-gray-400 py-2"><Link href="#">Blog Post Categories</Link></li>
                                </ul>
                            </details>
                </div>
        </>
    )
}