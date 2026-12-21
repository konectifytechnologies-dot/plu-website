import { useMediaQuery } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import EmptyState from "@/components/placeholders/EmptyList";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/lib/axios";
import TextElement from "./text-element";
import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react"
import { InputGroup,
  InputGroupAddon,
  InputGroupInput, } from "@/components/ui/input-group";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Submitbtn from "@/components/reusable/submitbtn";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { updateSectionData } from "@/db/dbPost";
import DynamicFeaturedToursCardList from "../Variants/CardList/featuredtourvariants";
import { ProductsListSheet } from "../Variants/FeaturedProducts/AddProducts";

export default function FeaturedTours({section}){
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, siteid, page, sectionid } = params?.state
    const isDesktop = useMediaQuery('(min-width: 56.25em)');
    const icons = [IconMapPinOff, IconZoomExclamation, IconLocationBroken]
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile';
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'

    const { data:tours, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['SECTION_TOURS', { id: section.id }],
        queryFn: async () => {
          const { data } = await axios.get(`/api/v2/section/products/${section.id}`)
          return data;
        },
    }); 
    const isEmpty = tours?.length < 1;
    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile || !isDesktop ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile || !isDesktop ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile || !isDesktop ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
    }

    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile || !isDesktop ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile || !isDesktop ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }

    return(
        <>
       <section>
        {<div className="flex items-center justify-center py-4 gap-4">
          <ProductsListSheet secIds={section.ids} appid="uG_f39SUAv_JiL6Cfdpdi" />
        </div>}
        <div>
            <div style={{ backgroundColor: styles.bg_color }}>
              <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                <div style={sectionStyles}>
                  <div>
                    {textelements.map((element) => (
                      <TextElement key={element.id} element={element} />
                    ))}
                  </div>
                  <div>
                    {tours && <div>
                         {isEmpty ? 
                         <>
                            <div className="mx-auto flex flex-col gap-2 items-center">
                                <EmptyState title="No tour Packages to show" description="Add tour packages to be displayed" icons={icons} />
                                <AddTours secIds={section.ids} />
                            </div>
                         </>
                         :
                         <div style={gridStyles}>
                            <DynamicFeaturedToursCardList section={section} items={tours} />
                         </div>
                        }   
                    </div>}
                    
                  </div>
                </div>
              </div>
            </div>
        </div>
        {<div className="flex items-center justify-center py-4">
            <ProductsListSheet secIds={section.ids} appid="uG_f39SUAv_JiL6Cfdpdi" />
          </div>}
      </section>     
        </>
    )
}

const AddTours = ({ secIds }) => {
  const queryClient = useQueryClient()
  const params = useSnapshot(queryParamsStore)
  const { sectionid, siteid, page, count } = params?.state
  const [term, setTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [open, handlers] = useDisclosure(false);
  const [ids, setIds] = useState(secIds ? secIds : [])
  const query = term.length >= 1 ? term : null;
  const url = `/api/v2/tour/packages/${siteid}?query=${query}&page=${count || 1}&app_id=uG_f39SUAv_JiL6Cfdpdi`

   const {data:tours, isPending, isLoading, isError, error} = useQuery({
        queryKey:['WEBSITE_TOURS', 
            {
                id:siteid, 
                page:count ? count : 1, 
                query:term,
                app_id:'uG_f39SUAv_JiL6Cfdpdi'
            },
                      
        ], 
        queryFn:async()=> {
            const {data} = await axios.get(url)
            return data;
        },  
    });
  const addId = (id, checked) => {
    if (checked) {
      setIds(prev => [...prev, id])
    } else {
      setIds((prev) => prev.filter((item) => item !== id))
    }
    //setIds(prev => [...prev, id]);
  };

 
  const addlocation = async () => {
    try {
      setLoading(true)
      const url = `/api/v2/section/ids/${sectionid}`
      const params = { ids: ids.join(',') }
      const { data } = await axios.patch(url, params)
      console.log(data);
      if (data.code === 3) {
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
      } else { 
        const updatedData = { ids: data.data.ids }
        await updateSectionData(sectionid, updatedData)
        queryClient.invalidateQueries(['SECTION_TOURS', { id: sectionid }])
        setLoading(false);
        handlers.toggle()
      }

    } catch (error) {
      console.log(error.message)
    }
  }

  return (
    <>
      <Sheet open={open} onOpenChange={() => handlers.toggle()}>
        <SheetTrigger asChild>
          <Button size="lg" className="font-figtree"><IconPlus />Add Tour Packages</Button>
        </SheetTrigger>
        <SheetContent className="flex flex-col h-full">
          <SheetHeader>
            <SheetTitle className="font-figtree">Add Tour Packages</SheetTitle>
            <SheetDescription className="font-figtree">
              Add tour packages to the section
              <InputGroup className="max-w-xs">
                <InputGroupInput 
                    placeholder="Search..."
                    value={term} 
                    onChange={(e) => setTerm(e.target.value)}
                />
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end" className="font-figtree">{tours?.meta?.total} results</InputGroupAddon>
            </InputGroup>
            </SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 overflow-y-scroll py-4 px-2">
            {isLoading && (
              <div className="grid grid-cols-1 gap-2">
                {Array(8)
                  .fill(0)
                  .map((_, index) => (
                    <Skeleton key={index} className="h-20 w-full rounded-md" />
                  ))}
              </div>
            )}
            <div>
              {tours && (
                <div className="grid grid-cols-1 gap-2">
                  {tours.data.map((loc) => {
                    const isChecked = ids.includes(loc.id)
                    return (
                      <label
                        key={loc.id}
                        className={cn("relative flex w-full items-start gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}>
                        <Checkbox
                          className="order-1 after:absolute after:inset-0"
                          id={loc.id}
                          checked={isChecked}
                          onCheckedChange={(checked) =>
                            addId(loc.id, checked)
                          }
                        />
                        <div className="flex grow items-center gap-3">
                          <img src={loc.picture} alt={loc.name} width={150} height={150} className="w-14 h-14 rounded-full object-cover " />
                          <div className="grid gap-2">
                            <span htmlFor={loc.id} className="font-figtree">{loc.name}</span>
                           
                          </div>
                        </div>
                      </label>
                    )
                  })}
                </div>
              )}
            </div>

          </div>
          <SheetFooter>
            <Submitbtn text="Add Tour Packages" type="button" btnfn={addlocation} loading={loading} />
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}