import { useQuery, useQueryClient } from "@tanstack/react-query";
import EmptyState from "@/components/placeholders/EmptyList";
import { IconList, IconLetterCaseToggle, IconAB, IconPencil } from '@tabler/icons-react';
import AddpostCategory from "./AddPostCategory";
import { Input } from "@/components/ui/input";
import Notiflix from "notiflix";
import { IconSquareRoundedCheckFilled, IconSquareRounded } from '@tabler/icons-react';
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import Submitbtn from "@/components/reusable/submitbtn";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";

export default function PostCategories() {
    const { params } = useQueryParams()
    const url = `/api/v2/feature/categories/${params?.siteid}?type=blog`;
    const { data: categories, isPending, isLoading, isError } = useQuery({
        queryKey: ['BLOG_CATEGORIES', { id: params?.siteid, type: 'blog' }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/feature/categories/${params?.siteid}?type=blog`)
            return data;
        },
    });

    const isLong = categories?.length >= 1;
    const icons = [IconList, IconLetterCaseToggle, IconAB]



    return (
        <>
            {categories && (
                <>
                    {!isLong ?
                        <div className="flex flex-col justify-center items-center gap-4">
                            <EmptyState icons={icons} title="Blog Categories" description="No categories found. Upload your first blog category" />
                            <AddpostCategory />
                        </div>
                        :
                        <>

                            <ul className="py-4 w-full">
                                {categories.map((item, index) => (
                                    <ListCategory {...item} key={index} />
                                ))}
                            </ul>
                            <Separator className="my-1" />
                        </>
                    }
                </>
            )}
        </>
    )
}

export function ListCategory({ id, name, featured, slug }) {
    const queryClient = useQueryClient()
    const { params, updateParams, removeParams } = useQueryParams()
    const [loading, setLoading] = useState(false);
    const isActive = id === params?.categoryid;
    const [category, setCategory] = useState(params?.category || '')



    const handleSet = (type) => {
        updateParams({
            categoryid: id,
            category: name,
            texttype: type
        })
    }

    const handleedit = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/category/${params?.categoryid}`;
            const sendParams = { name: category };
            const { data } = await axios.patch(url, sendParams)
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                queryClient.invalidateQueries(['BLOG_CATEGORIES', { id: params?.siteid, type: 'blog' }])
                setLoading(false)
                updateParams({ texttype: text })
                removeParams(['category', 'categoryid'])
            }

        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <>
            {<li className="flex items-center justify-between gap-2 w-full py-1">
                {params?.texttype === 'input' && isActive ?

                    <Input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
                    :
                    <>
                        <button type="button" className="flex items-center gap-2 cursor-pointer" onClick={() => handleSet('text')}>
                            {isActive ? <IconSquareRoundedCheckFilled /> : <IconSquareRounded />}
                            <label className={cn('text-sm font-text text-muted-fogreground cursor-pointer', isActive && 'text-slate-900')}>{name}</label>
                        </button>
                    </>
                }
                {params?.texttype === 'input' && isActive ?
                    <Submitbtn text="Save" type="button" btnfn={handleedit} loading={loading} />
                    :
                    <Button type="button" variant="ghost" onClick={() => handleSet('input')}><IconPencil /></Button>
                }


            </li>}
        </>
    )
}