import TextElement from "./text-element";
import { queryParamsStore } from "@/stores/queryParamsStore";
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
import { updateSectionData } from "@/db/dbPost";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Notiflix from "notiflix";
import Submitbtn from "@/components/reusable/submitbtn";
import DynamicCategoryList from "../Variants/Featuredcategories/Featuredcategoriesvariants";
import SearchBar from "../Variants/NavbarVariants/SearchBar";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useDisclosure } from "@mantine/hooks";
import { useSnapshot } from "valtio";
import axios from "@/lib/axios";
import AddSectionCategories from "../Variants/Featuredcategories/AddSectionCategories";


export default function Featuredcategories({ section }) {
    const params = useSnapshot(queryParamsStore)
    const { mediaquery, editortab, sectionid } = params?.state
    const cards = section.section_subsections;
    const textelements = section.section_elements.filter(element => element.type === 'text');
    const buttons = section.section_elements.filter(element => element.type === 'button');
    const images = section.section_elements.filter(element => element.type === 'media');
    const { styles, mobileStyles } = section
    const isMobile = mediaquery === 'mobile';
    const icons = [IconListDetails, IconReceiptOff, IconTag]

    const { data: categories, isPending: pending, isLoading: loading } = useQuery({
        queryKey: ['SECTION_CATEGORIES', { id: section.id }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/section/categories/${section.id}`)
            return data;
        },
    });

    const isEmpty = categories?.length < 1;
    const maxWidth = isMobile ? (section.mobileStyles.width ?? '100') + 'rem' : (section.styles.width ?? '100') + 'rem'
    const paddingBlock = isMobile ? (mobileStyles.paddingBlock ?? '0') + 'px' : (styles.paddingBlock + '0') + 'px'
    const paddingInline = isMobile ? (mobileStyles.paddingInline ?? '0') + 'px' : (styles.paddingInline ?? '0') + 'px'
    const sectionStyles = {
        display: 'flex',
        flexDirection: isMobile ? (mobileStyles.flexDirection ?? 'row') : (styles.flexDirection ?? 'row'),
        alignItems: isMobile ? mobileStyles.alignItems || 'left' : styles.alignItems || 'left',
        gap: isMobile ? (section.mobileStyles.gap ?? '0') + 'rem' : (section.styles.gap ?? '0') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
        //justifyContent:'center'

    }
    const gridStyles = {
        display: 'grid',
        gridTemplateColumns: `repeat(${isMobile ? (mobileStyles.gridTemplateColumns ?? '1') : (styles.gridTemplateColumns ?? '3')}, minmax(0, 1fr))`,
        gap: isMobile ? (mobileStyles.gap ?? '1') + 'rem' : (styles.gap ?? '1') + 'rem',
        //alignItems:isMobile ? (section.mobileStyles.alignItems ?? 'center') : (section.styles.alignItems ?? 'center'),
    }
    return (
        <>
            <section>
                {<div className="flex items-center justify-center py-4 gap-4">
                    <AddSectionCategories ids={section.ids} />
                </div>}
                <div>

                    <div style={{ backgroundColor: styles.bg_color }}>
                        <div style={{ maxWidth, marginInline: 'auto', paddingBlock, paddingInline }}>
                            <div> 
                                <div>
                                    {textelements.map((element) => (
                                            <TextElement key={element.id} element={element} />
                                    ))}
                                </div>
                                {categories && <div>
                                    {isEmpty    ? 
                                        <div className="mx-auto flex flex-col gap-2 items-center">
                                            <EmptyState title="No Categories to show" description="Add categories to be displayed" icons={icons} />
                                            <AddCategory ids={section.ids} />
                                        </div>
                                        :
                                        <div style={gridStyles}>
                                            {categories && <DynamicCategoryList section={section} items={categories} />}
                                        </div>
                                    }
                                </div>}
                            </div>
                        </div>
                    </div>
                    
                </div>

                <div className="flex items-center justify-center py-4">
                    <AddSectionCategories ids={section.ids} />
                </div>
            </section>
        </>
    )
}

const AddCategory = ({ ids }) => {
    const params = useSnapshot(queryParamsStore)
    const { sectionid, siteid, page, count, search_query } = params?.state
    const queryClient = useQueryClient()
    const [categoryIds, setCategoryIds] = useState(ids ? ids : [])
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false);


    const { data: items, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['categories', {
            siteid,
            page: count ? count : 1,
            term: search_query ? search_query : null,
            app_id: null,
        }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/categories/shop/${siteid}?page=${count || 1}&query=${search_query || null}&app_id=null`)
            return data;
        },
        initialData: () => {
            return queryClient.getQueryData(['categories,', {
                siteid,
                page: count ? count : 1,
                term: search_query ? search_query : null,
                app_id: null
            }]);
        },
    });

    const addId = (id, checked) => {
        if (checked) {
            setCategoryIds(prev => [...prev, id])
        } else {
            setCategoryIds((prev) => prev.filter((item) => item !== id))
        }
        //setIds(prev => [...prev, id]);
    };

    const addcategories = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/section/ids/${sectionid}`
            const params = { ids: categoryIds.join(',') }
            const { data } = await axios.patch(url, params)
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                const updatedData = { ids: data.data.ids }
                await updateSectionData(sectionid, updatedData)
                queryClient.invalidateQueries(['SECTION_CATEGORIES', { id: sectionid }])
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
                    <Button size="lg"><IconPlus />Add Categories</Button>
                </SheetTrigger>
                <SheetContent side="right" className="flex flex-col h-full">
                    {/* Header (stays fixed) */}
                    <SheetHeader>
                        <SheetTitle>Categories</SheetTitle>
                        <SheetDescription>
                            Select the categories to add
                            <div className="py-3">
                                <SearchBar placeholderTitle="Categories" />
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
                            {items && (
                                <div className="grid grid-cols-1 gap-2">
                                    {items.data.map((item) => {
                                        const isChecked = categoryIds.includes(item.id)
                                        return (
                                            <label
                                                key={item.id}
                                                className={cn("relative flex w-full items-start gap-2 rounded-md border border-input py-2 px-4 shadow-xs outline-none", isChecked && 'bg-green-200 shadow-md border-primary')}
                                            >
                                                <Checkbox
                                                    className="order-1 after:absolute after:inset-0"
                                                    id={item.id}
                                                    checked={isChecked}
                                                    onCheckedChange={(checked) =>
                                                        addId(item.id, checked)
                                                    }
                                                />
                                                <div className="flex grow items-center gap-3">
                                                    <img src={item.picture} alt={item.name} width={150} height={150} className="w-14 h-14 rounded-full object-cover " />
                                                    <div className="grid gap-2">
                                                        <Label htmlFor={item.id}>{item.name}</Label>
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
                        {<Submitbtn text="Add Category" type="button" btnfn={addcategories} loading={loading} />}
                        <SheetClose asChild>
                            <Button variant="outline">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </>
    )
}