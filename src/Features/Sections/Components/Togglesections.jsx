import { useRouter } from "next/router";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/shadcn-ui/button";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";
import { Separator } from "@/components/shadcn-ui/shad-separator";

export default function ToggleSections(){
    const router = useRouter()
    const queryClient = useQueryClient();
    const {page, pagename, name, siteid, sectionid, sectionname, sectiontype, open} = router.query;
    /*const {page, pagename, name, siteid, sectionid, sectionname, sectiontype, open} = router.query;
    const {activeSection,setSectionElements, mediaQuery, hasLocalstorage, isPending } = useSectionContext()
    const [section, setSection] = useSetState(null)
    const url =`/site/site-page?siteid=${siteid}&page=${page}&name=${name}&pagename=${pagename}`

   useEffect(()=> {
    if(activeSection && !hasLocalstorage){
        setSection(activeSection)
    }
   },[activeSection])*/
  
  
   

    return(
        <>
            <div className="flex justify-between items-center">
                <Button variant="outline" asChild>
                    <Link href={url} className="flex items-center gap-2"><IconArrowLeft />Back</Link>
                </Button> 
                           
            </div>
            <Separator className="my-1" />
            {/*isPending && hasLocalstorage && <Listloader />}
            {/*section && 
                <div  className="py-2">
                    {section && 
                    <div className={cn('', mediaQuery === 'mobile' && 'mx-auto w-[23.4375em]')}>
                        {renderSection(section)}  
                    </div>}
                </div>
            }
            {/*<Editsectiondrawer />*/} 
        </>
    )
}