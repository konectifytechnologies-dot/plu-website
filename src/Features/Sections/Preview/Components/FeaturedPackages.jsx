import TextElement from "./text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
import HoverBtn from "@/components/ui/hoverbtn";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconListDetails, IconPlus, IconSearch, IconReceiptOff, IconTag } from '@tabler/icons-react';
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
import { useSnapshot } from "valtio";
import { itemsStore, toggleChecked, removeItem } from "@/stores/itemsStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import axios from "@/lib/axios";




export default function FeaturedPackages({ section }) {
    const { mediaquery, editortab, sectionid } = queryParamsStore.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile';
    const icons = [IconListDetails, IconReceiptOff, IconTag]


    const maxWidth = isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'
    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',

        gap: isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        alignItems: isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        justifyContent: 'center'

    }
    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    const { data: items, isPending: pending, isLoading: loading } = useQuery({
        queryKey: ['SECTION_CATEGORIES', { id: section.id }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/section/categories/${section.id}`)
            return data;
        },
    });
    const isPresent = items?.length >= 1;
    return (
        <>
            <div>
                <AddCategory />
            </div>
            <section style={{ backgroundColor: styles.bg_color }}>
                <div style={{ maxWidth, marginInline: 'auto', paddingInline, paddingBlock }}>
                    <div style={sectionStyles}>
                        <div>
                            {textelements.map((element) => (
                                <TextElement key={element.id} element={element} />
                            ))}
                            <div>
                                {buttons.map((btn, index) => {
                                    return (<HoverBtn key={index} {...btn} />)
                                })}
                            </div>
                        </div>
                    </div>
                    {items && (
                        <>
                            {!isPresent ?
                                <div className="py-4 flex items-center gap-2 flex-col justify-center">
                                    <EmptyState icons={icons} title="No Packages to display" description="Add Packages to this section" />
                                    <AddCategory />
                                </div>
                                :
                                <div style={gridStyles}>
                                    <></>
                                </div>
                            }
                        </>
                    )}
                </div>
            </section>
        </>
    )
}

const AddCategory = () => {
    const queryClient = useQueryClient()
    const { sectionid, page, subsection, siteid, count, isFeatured, search_query } = queryParamsStore.state
    const snap = useSnapshot(itemsStore)
    const packages = snap?.items || [];
    const [loading, setLoading] = useState(false)


    const { data: items, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_PACKAGES', { id: siteid, page: count ? count : 1 }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/packages/${siteid}?page=1`)
            return data;
        },
        initialData: () => {
            return queryClient.getQueryData(['WEBSITE_PACKAGES,', { siteid, page: count ? count : 1 }]);
        },
    });


    useEffect(() => {
        if (items) {
            const all = items.data.map((item) => {
                return {
                    id: item.id,
                    name: item.name,
                    picture: item.picture,
                    price: item.price,
                    provider: item.package_provider,
                    isChecked: item.section_id === sectionid ? true : false
                }
            })
            itemsStore.items = all;
        }
    }, [items]);

    const postCategories = async () => {
        try {
            setLoading(true)
            const items = packages.filter((cat) => cat.isChecked)
            const ids = items.map((item) => {
                return item.id
            })
            const url = `/api/v2/section/package/${sectionid}`;
            const { data } = await axios.post(url, { ids });
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                queryClient.invalidateQueries('featured-categories', { id: sectionid })
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })

            }
        } catch (error) {
            console.log(error);
        }



    }
    return (
        <>
            <Sheet>
                <SheetTrigger asChild>
                    <Button>Open Sheet</Button>
                </SheetTrigger>
                <SheetContent side="right" className="flex flex-col h-full">
                    {/* Header (stays fixed) */}
                    <SheetHeader>
                        <SheetTitle>Packages</SheetTitle>
                        <SheetDescription>
                            Select the Packages to add
                            <div className="*:not-first:mt-2 py-2">
                                <div className="relative">
                                    <Input className="peer ps-9 bg-muted" placeholder="Search Packages" type="text" />
                                    <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                        <IconSearch size={16} aria-hidden="true" />
                                    </div>
                                </div>
                            </div>
                        </SheetDescription>
                    </SheetHeader>

                    {/* Scrollable area */}
                    <div className="flex-1 overflow-y-auto mt-4 pr-2">
                        <div className="space-y-4">
                            {isLoading && (
                                <div className="flex flex-col gap-2">
                                    {Array(5)
                                        .fill(0)
                                        .map((_, index) => (
                                            <Skeleton key={index} className="h-[60px] w-full rounded-md" />
                                        ))}
                                </div>
                            )}
                            {packages && (
                                <>
                                    {packages.map((item, index) => {

                                        return (
                                            <button
                                                key={index}
                                                onClick={() => toggleChecked(item.id)}
                                                className={cn("flex gap-2 border border-input w-full py-2 px-2 rounded-md hover:bg-muted hover:shadow-md hover:border-primary transition-all duration-200", item.isChecked && 'border-primary bg-muted')}
                                            >
                                                <img src={item.picture} className="w-16 h-16 object-cover aspect-1 rounded-full" />
                                                <div className="text-left">
                                                    <h6>{item.name}</h6>
                                                    <p className="text-left">Ksh {item.price}</p>
                                                    <p className="text-muted-foreground">{item.provider}</p>
                                                </div>
                                            </button>
                                        )
                                    })}
                                </>
                            )}
                        </div>
                    </div>
                    <SheetFooter>
                        <Submitbtn text="Add Packages" type="button" btnfn={postCategories} loading={loading} />
                        <SheetClose asChild>
                            <Button variant="outline">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </>
    )
}