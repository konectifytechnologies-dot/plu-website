import { useQuery, useQueryClient } from "@tanstack/react-query"
import TextElement from "./text-element";
import DynamicFeaturedProducts from "../Variants/FeaturedProducts/DynamicFeaturedProducts";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import EmptyState from "@/components/placeholders/EmptyList";
import { Search, CircleXIcon} from "lucide-react"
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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import SearchBar from "@/components/Form/SearchBar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Submitbtn from "@/components/reusable/submitbtn";
import { updateSectionData } from "@/db/dbPost";
import HoverBtn from "@/components/ui/hoverbtn";
import axios from "@/lib/axios";
import { useSnapshot } from "valtio";
import CategoryFilter from "@/Features/Apps/Shop/Products/Categoryfilter";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ProductsListSheet } from "../Variants/FeaturedProducts/AddProducts";



export default function Featuredproducts({ section }) {
  const params = useSnapshot(queryParamsStore)
  const { mediaquery, siteid, page, sectionid } = params?.state
  const isDesktop = useMediaQuery('(min-width: 56.25em)');
  const icons = [IconMapPinOff, IconZoomExclamation, IconLocationBroken]
  const { styles, mobileStyles } = section
  const isMobile = mediaquery === 'mobile';
  const button = section.section_elements.find(element => element.type === 'button');
  const textelements = section.section_elements.filter(element => element.type === 'text');
  const maxWidth = isMobile || !isDesktop ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
  const paddingBlock = isMobile || !isDesktop ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
  const paddingInline = isMobile || !isDesktop ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'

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

  const { data: products, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SECTION_PRODUCTS', { id: section.id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/section/products/${section.id}`)
      return data;
    },
  });
  const isEmpty = products?.length < 1;
  return (
    <>
      <section>
        {<div className="flex items-center justify-center py-4 gap-4">
          {<ProductsListSheet secIds={section.ids}  appid="jIpYNp2PIsb6zyK_ba11I" />}
        </div>}
        <div>
          {isEmpty ?
            <div className="mx-auto flex flex-col gap-2 items-center">
              <EmptyState title="No Locations to show" description="Add a location to be displayed" icons={icons} />
              {<ProductsListSheet secIds={section.ids} appid="jIpYNp2PIsb6zyK_ba11I"  />}
            </div>
            :
            <div style={{ backgroundColor: styles.bg_color }}>
              <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                <div style={sectionStyles}>
                  <div>
                    <div className="flex items-center justify-between">
                      <div>
                        {textelements.map((element) => (
                          <TextElement key={element.id} element={element} />
                        ))}
                      </div>
                      
                    </div>
                    <div style={gridStyles}>
                      {products && <DynamicFeaturedProducts section={section} items={products} />}
                    </div>
                    <div>{button && <HoverBtn {...button} />} </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
        {<div className="flex items-center justify-center py-4 gap-4">
          {<ProductsListSheet secIds={section.ids} appid="jIpYNp2PIsb6zyK_ba11I"  />}
        </div>}
      </section> 
    </>
  )
}

const AddProducts = ({ secIds }) => {
  const stateParams = useSnapshot(queryParamsStore)
  const { sectionid, siteid, page, count, search_query } = stateParams?.state
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false)
  const [open, handlers] = useDisclosure(false);
  const [ids, setIds] = useState(secIds ? secIds : [])
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('all')
  const geturl = `/api/v2/products/shop/${siteid}?page=1&category=${category === 'all' ? null: category}&query=${term.length >= 1 ? term : null}&app_id=null`

  const { data: products, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SHOP_PRODUCTS', { id: siteid, page: 1, category, term}],
    queryFn: async () => {
      const { data } = await axios.get(geturl)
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

  const addproducts = async () => {
    try {
      setLoading(true)
      const url = `/api/v2/section/ids/${sectionid}`
      const params = { ids: ids.join(',') }
      const { data } = await axios.patch(url, params)
      if (data.code === 3) {
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
      } else {
        const updatedData = { ids: data.data.ids }
        await updateSectionData(sectionid, updatedData)
        queryClient.invalidateQueries(['SECTION_PRODUCTS', { id: sectionid }])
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
          <Button size="lg"><IconPlus />Add Products</Button>
        </SheetTrigger>
        <SheetContent className="flex flex-col h-full">
          <SheetHeader>
            <SheetTitle>Add Products</SheetTitle>
            <SheetDescription>
              Add  Products to the section
              <div className="py-3">
                <InputGroup className="max-w-xs my-2">
                    <InputGroupInput 
                      placeholder="Search..."
                      value={term}
                      onChange={(e) => setTerm(e.target.value)}
                      onKeyDown={(e) => {
                          if (e.key === "Enter") {
                              updateParams({search_query:e.target.value});
                          }
                      }}

                    />
                    <InputGroupAddon>
                      <Search />
                    </InputGroupAddon>
                    <InputGroupAddon align="inline-end">
                    <div className="flex items-center gap-0.5">
                      <button
                        className="text-muted-foreground/80 hover:text-foreground outline-ring/30 dark:outline-ring/40 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-lg outline-offset-2 transition-colors focus:z-10 focus-visible:outline-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                        aria-label="Submit search"
                        type="submit"
                        onClick={()=>setTerm('')}
                      
                      >
                        <CircleXIcon size={16} aria-hidden="true" />
                      </button>
                      
                    </div>
                    </InputGroupAddon>
                </InputGroup>
                <CategoryFilter category={category} setCategory={setCategory} />
              </div>
            </SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-6 overflow-y-scroll py-4">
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
              {products && (
                <div className="grid grid-cols-1 gap-2">
                  {products.data.map((loc) => {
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
                            <Label htmlFor={loc.id}>{loc.name}</Label>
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
            {<Submitbtn text="Add Products" type="button" btnfn={addproducts} loading={loading} />}
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
