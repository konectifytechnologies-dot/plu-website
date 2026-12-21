import { queryParamsStore } from "@/stores/queryParamsStore"
import { useDisclosure } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger, } from "@/components/ui/sheet";
import { useEffect, useState } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils";
import { sectionStore } from "@/stores/sectionStore"
import Submitbtn from "@/components/reusable/submitbtn"
import { IconPlus } from "@tabler/icons-react"
import SearchBar from "@/components/Form/SearchBar"
import Notiflix from "notiflix"
import { useSnapshot } from "valtio"
import { updateSectionData } from "@/db/dbPost"

export default function AddPropertiesToSections(){
    const {sectionid, siteid, page, sectiontype, count, search_query} = queryParamsStore.state
    const queryClient = useQueryClient();
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false)
    const snap = useSnapshot(sectionStore)
    const sections = snap?.sections || [];
    const localsection = sections.find((sec) => sec?.id === sectionid);
    const [ids, setIds] = useState([]);
   
    useEffect(()=> {
      if(localsection && localsection.ids){
        setIds(localsection.ids)
      }
    },[localsection])
 
    

    const {data:properties, isPending, isLoading, isError, error} = useQuery({ 
                queryKey:['properties', 
                    {
                        id:siteid, 
                        term:search_query ? search_query : null, 
                        count:count ? count : 1,  
                    }
                ], 
                queryFn:async()=> {
                  const {data} = await axios.get(`/api/v2/properties/${siteid}?term=${search_query}&page=${count}`)
                  return data;
                },
                initialData:()=>{
                    return queryClient.getQueryData(['properties', 
                        {
                          id:siteid, 
                          term:search_query ? search_query : null, 
                          count:count ? count : 1,  
                        } 
                    ]);
                },
              
    });
    
     const addId = (id, checked) => {
          if(checked){
            setIds(prev => [...prev, id])
          }else{
            setIds((prev) => prev.filter((item) => item !== id))
          }
            //setIds(prev => [...prev, id]);
        };
    
        const addproperties = async()=> {
            try{
                setLoading(true) 
                const url = `/api/v2/section/${sectionid}`
                const params = {ids:ids.join(',')}
                const data = await axios.patch(url, params)
                if(data.code === 3){
                    setLoading(false)
                    Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
                }else{
                    const updatedData = {ids: data.data.ids}
                    await updateSectionData(sectionid, updatedData)
                    setLoading(false);
                    queryClient.invalidateQueries(['section-properties', {id:sectionid}])
                    handlers.toggle() 
                }
    
            }catch(error){
                console.log(error.message)
            } 
        }
    return(
        <>
            <Sheet open={open} onOpenChange={()=>handlers.toggle()}>
                                  <SheetTrigger asChild>
                                     <Button size="lg"><IconPlus />Add Properties</Button>
                                  </SheetTrigger>
                                  <SheetContent className="flex flex-col h-full">
                                    <SheetHeader>
                                      <SheetTitle>Add Locations</SheetTitle>
                                      <SheetDescription>
                                        Add a new location to the section
                                        <div className="py-3">
                                          <SearchBar placeholderTitle="Properties" /> 
                                        </div>
                                        
                                      </SheetDescription> 
                                    </SheetHeader>
                                    <div className="grid flex-1 auto-rows-min gap-6 overflow-y-scroll py-4">
                                        {isLoading && (
                                            <div className="grid grid-cols-1 gap-2">
                                              {Array(8)
                                                .fill(0)
                                                .map((_, index) => (
                                                     <Skeleton key={index} className="h-[80px] w-full rounded-md" />             
                                              ))}
                                            </div>
                                        )} 
                                         <div>
                                          {properties && (
                                              <div className="grid grid-cols-1 gap-2">
                                                {properties.data.map((prop)=> {
                                                  const isChecked = ids.includes(prop.id)
                                                  
                                                    return(
                                                    <div 
                                                      key={prop.id} 
                                                      className={cn("relative flex w-full items-start gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}>
                                                          <Checkbox
                                                            className="order-1 after:absolute after:inset-0"
                                                            id={prop.id}
                                                            checked={isChecked}
                                                            onCheckedChange={(checked) =>
                                                                addId(prop.id, checked)
                                                            }
                                                          />
                                                          <div className="flex grow items-center gap-3">
                                                            <Image src={prop.picture} alt={prop.name} width={150} height={150} className="w-14 h-14 rounded-full object-cover " />
                                                            <div className="grid gap-2">
                                                                <Label htmlFor={prop.id}>{prop.name}</Label>
                                                                <p className="text-muted-foreground text-xs" id={`${prop.id}`}>{prop.location}</p>
                                                            </div>
                                                          </div>
                                                      </div>
                                                    )
                                                })}
                                              </div>
                                          )}
                                         </div> 
                                      
                                    </div>
                                    <SheetFooter>
                                      <Submitbtn text="Add Properties" type="button" btnfn={addproperties} loading={loading} />
                                      <SheetClose asChild>
                                        <Button variant="outline">Close</Button>
                                      </SheetClose>
                                    </SheetFooter>
                                  </SheetContent>
                                </Sheet>
        </>
    )
}