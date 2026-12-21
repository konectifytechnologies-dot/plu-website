import { cn } from "@/lib/utils";
import Dropdownpage from "./DropdownPage";


export default function DesktopNav({pages, font, color}){ 
  


    return(
      <>
            {pages &&  <>
            <ul className="flex flex-col md:flex-row md:items-center gap-6">
                {pages.map((page)=>{
                    return(
                        
                        <li key={page.id}>
                            {!page.has_dropdown ? 
                                <>

                                    <a href="#" style={{fontFamily:`${page.page_font.text}`}} className={cn('text-sm font-medium text-gray-800' )}>{page.title}</a>
                                
                                </> 
                                :
                                <Dropdownpage activePage={activePage} slug={page.slug} title={page.title} subpages={page.sub_pages} font={font} />
                            }
                        </li> 
                       
                    )
                })}
            </ul>
        </>}
      </>
    )
}