import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import TemplateCard from "@/Features/Website-Editor/Components/brand/TemplateCard";
import axios from "@/lib/axios";
import { getLoggedInUser } from "@/lib/auth";



export default function Templates(){
    
    const {data:templates, isPending, isLoading, isError, error} = useQuery({
        queryKey:['DISQAV_TEMPLATES'], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/templates?category=M3xGCD2rkftnGC9EXDrow`)
            return data;
        }, 
    }); 

    
    const {data:user, isLoading:loading} = useQuery({
        queryKey:['LOGGEDIN_USER'], 
        queryFn:getLoggedInUser
    });


    
    return(
       <>
                   <div className="bg-gray-100">
                       <div className="bg-white py-2">
                           <div className="container mx-auto max-w-8xl flex flex-col md:flex-row md:items-center md:justify-between">
                               <img src="https://assets.disqav.com/disqav/disqav-logo.svg" width={200} height={200} />
                               {user && (
                                <>
                                {user.id ? 
                                    <Link href="/account/sites" className="font-text text-muted-foreground flex items-center gap-2 hover:gap-4 transition-all ease-in duration-200" >Skip to Dashboard <IconArrowNarrowRight /></Link>
                                    :
                                    <Link href="/register" className="flex items-center justify-center md:justify-start  bg-primary text-white font-medium text-lg gap-2 rounded-md py-2 px-4 md:py-4 md:px-8 hover:bg-secondary hover:gap-4 transition-all ease-in duration-200">
                                        <span>Get Started</span> <IconArrowNarrowRight />
                                    </Link>
                               }
                                </>
                               )}
                           </div>
                       </div>
                       <div className="bg-white py-12 border-t border-input">
                           <div className="flex items-center flex-col justify-center md:mx-auto">
                                <div className="relative z-10 mx-auto max-w-5xl text-center">
                                    <h1 className="text-balance text-primary font-text text-3xl font-semibold md:text-5xl lg:text-6xl">Pick A Website <br /> Template</h1>
                                    <p className="mx-auto text-muted-foreground my-8 max-w-2xl font-sans text-base md:text-xl">Explore DISQAV's collection of customizable templates and pick one that fits your brand</p>
                                </div>
                           </div>
                       </div>
                       <div className="py-4 max-w-7xl mx-auto px-4 md:px-0">
                           {isLoading && (
                                           <ul className="grid grid-cols-3 gap-3 py-4 px-6">
                                               {Array(4)
                                                   .fill(0)
                                                   .map((_, index) => (
                                                        <li key={index} className="flex flex-col space-y-3">
                                                           <Skeleton className="h-[625px] w-full rounded-xl" />
                                                           <div className="space-y-2">
                                                               <Skeleton className="h-4 w-[250px]" />
                                                               <Skeleton className="h-4 w-[200px]" />
                                                           </div>
                                                       </li>
                                               ))}
                                          </ul>
                           )}
                           {templates && 
                               <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {templates.map((card)=> {
                                    return(
                                        <TemplateCard key={card.id} template={card}  />
                                    )
                                })}
                               </ul>
                           }
                       </div>
                   </div>
               </>
    )
}

const TemplateOptions = ({category, setCategory}) => {
    const {data:categories, isPending, isLoading, isError, error} = useQuery({
            queryKey:['WEBSITE_CATEGORIES'], 
            queryFn:async()=> {
                const {data} = await axios.get('/api/v2/main-categories')
                return data;
            }
    });
    console.log(categories)
    
    return(
        <>
           <div className="flex items-center gap-2">
                <button 
                    onClick={()=>setCategory('all')} 
                    className={cn('text-xs md:text-sm leading-none md:font-medium border border-input py-2 px-4 md:py-4 md:px-8 rounded-md hover:text-blue-600 hover:bg-blue-50 hover:border-blue-600 transition-all ease-in duration-150', category === 'all' && 'text-blue-600 border-blue-600 bg-blue-50')}
                >
                    All Templates
                </button>
                {categories && (
                    <>
                        {categories.data.map((option)=> {
                            const isActive = option.id === category;
                            return(
                                <div  key={option.id} >
                                    <button 
                                        onClick={()=>setCategory(option.id)}
                                        className={cn('text-xs md:text-sm leading-none md:font-medium border border-input py-2 px-4 md:py-4 md:px-8 rounded-md text-slate-900 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-600 transition-all ease-in duration-150', isActive && 'text-blue-600 border-blue-600 bg-blue-50')}
                                    >
                                        {option.name}
                                    </button>
                                </div>
                            )
                        })}
                    </>
                )}
            </div>     
        </>
    )
}