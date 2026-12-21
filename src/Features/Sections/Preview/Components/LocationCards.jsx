import { queryParamsStore } from "@/stores/queryParamsStore";
import DynamicLocationCardList from "../Variants/CardList/LocationcardVariants";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconMapPinOff, IconZoomExclamation, IconLocationBroken, IconX, IconPlus } from '@tabler/icons-react';
import { useState } from "react";
import { useQueryClient, useQuery } from "@tanstack/react-query";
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
import TextElement from "./text-element";
import Submitbtn from "@/components/reusable/submitbtn";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Notiflix from "notiflix";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { useDisclosure } from "@mantine/hooks";
import { useMediaQuery } from "@mantine/hooks";
import { updateSectionData } from "@/db/dbPost";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";


export default function LocationCards({ section }) {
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



  const { data: locations, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SECTION_LOCATIONS', { id: section.id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/section/locations/${section.id}`)
      return data;
    }, 
  });

  const isEmpty = locations?.length < 1;

  return (
    <>
      <section>
        {<div className="flex items-center justify-center py-4 gap-4">
          <AddLocations secIds={section.ids} />
        </div>}
        <div>
          {isEmpty ?
            <div className="mx-auto flex flex-col gap-2 items-center">
              <EmptyState title="No Locations to show" description="Add a location to be displayed" icons={icons} />
              <AddLocations secIds={section.ids} />
            </div>
            :
            <div style={{ backgroundColor: styles.bg_color }}>
              <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                <div style={sectionStyles}>
                  <div>
                    {textelements.map((element) => (
                      <TextElement key={element.id} element={element} />
                    ))}
                  </div>
                  <div>
                    <div style={gridStyles}>
                      {locations && <DynamicLocationCardList section={section} items={locations} />}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
        {
          <div className="flex items-center justify-center py-4">

          </div>}
      </section>
    </>
  );
}

const AddLocations = ({ secIds }) => {
  const params = useSnapshot(queryParamsStore)
  const { sectionid, siteid, page, count, search_query } = params?.state
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false)
  const [open, handlers] = useDisclosure(false);
  const [ids, setIds] = useState(secIds ? secIds : [])
 

  const { data: locations, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['WEBSITE_LOCATIONS', {
      id: siteid,
      page: count ? count : 1,
      query: search_query ? search_query : null,
      app_id: null
    }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/website/locations/${siteid}?page=${count || 1}&query=${search_query}&app_id=null`)
      return data;
    },
    initialData: () => {
      return queryClient.getQueryData(['WEBSITE_LOCATIONS,', {
        id: siteid,
        page: count ? count : 1,
        query: search_query ? search_query : null,
        app_id: null
      }]);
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
      const url = `/api/v2/section/locations/${sectionid}`
      const params = { ids: ids.join(',') }
      const { data } = await axios.post(url, params)
      if (data.code === 3) {
        setLoading(false)
        Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
      } else {
        const updatedData = { ids: data.data.ids }
        await updateSectionData(sectionid, updatedData)
        queryClient.invalidateQueries(['section-locations', { id: sectionid }])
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
          <Button size="lg"><IconPlus />Add Locations</Button>
        </SheetTrigger>
        <SheetContent className="flex flex-col h-full">
          <SheetHeader>
            <SheetTitle>Add Locations</SheetTitle>
            <SheetDescription>
              Add a new location to the section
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
              {locations && (
                <div className="grid grid-cols-1 gap-2">
                  {locations.data.map((loc) => {
                    const isChecked = ids.includes(loc.id)
                    return (
                      <div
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
                          <img src={loc.image} alt={loc.name} width={150} height={150} className="w-14 h-14 rounded-full object-cover " />
                          <div className="grid gap-2">
                            <Label htmlFor={loc.id}>{loc.name}</Label>
                            <p className="text-muted-foreground text-xs" id={`${loc.id}`}>{loc.created_at}</p>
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
            <Submitbtn text="Add Locations" type="button" btnfn={addlocation} loading={loading} />
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  )
}
