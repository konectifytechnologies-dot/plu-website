import { Link } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import axios from "@/lib/axios";
import { useSearchParams } from "react-router";
import CreateWebsiteMultiStepForm from "@/Features/Authentication/Components/Create/CreateWebsiteMultiStepForm";

export default function CreateWebsite(){
    const [router] = useSearchParams();
    const queryClient = useQueryClient()
    
   
    const loadFont = (font) => {
            const fontId = `font-${font.font_name}`;
            if (!document.getElementById(fontId)) {
              const styleTag = document.createElement('style');
              styleTag.id = fontId;
              styleTag.innerHTML = `
                @font-face {
                  font-family: '${font.font_name}';
                  src: url('${font.font_path}') format('woff2');
                  font-display: swap;
                }
              `;
              document.head.appendChild(styleTag);
            }
        };
    
        const {data:allFonts} = useQuery({
            queryKey:['GLOBAL_FONTS'], 
            queryFn:async()=> {
                const {data} = await axios.get('/api/v2/global/fonts')
                return data;
            },
            initialData:()=>{return queryClient.getQueryData(['GLOBAL_FONTS']);}
        });
    
        useEffect(()=> {
            if(allFonts){
                allFonts.forEach(loadFont);
            }
        },[allFonts])     
    
        
    return(
        <>
            
            <div className=" bg-gray-50 ">
                <div className="bg-white py-2">
                    <div className="container mx-auto max-w-5xl flex items-center justify-between">
                        <img src="/disqav-main.png" width={200} height={200} />
                        <Link to="/account" className="font-text text-muted-foreground flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200" >Skip to Dashboard <IconArrowNarrowRight /></Link>
                    </div>
                </div>
                <div className="min-h-screen flex items-center justify-center px-4">
                    <CreateWebsiteMultiStepForm />
                </div>
            </div>
            
        </>
    )
 
    
}