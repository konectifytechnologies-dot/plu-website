import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Dropdown } from "@/components/ui/dropdown"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { queryParamsStore } from "@/stores/queryParamsStore"
import Notiflix from "notiflix"
import { useState } from "react"
import { useInputState } from "@mantine/hooks"
import { Spinner } from "@/components/ui/spinner"
import axios from "@/lib/axios"


export default function Resourcecategory({ selected, setSelected, handleCategory }) {
    const queryClient = useQueryClient()
    const { siteid, count, search_query } = queryParamsStore.state
    const [loading, setLoading] = useState(false)
    const [category, setCategory] = useInputState('')


    const { data: categories, isPending: catPending, isLoading: catLoading, isError: catiserror } = useQuery({
        queryKey: ['RESOURCE_CATEGORIES', {
            siteid,
            page: count ? count : 1,
            term: search_query ? search_query : null,
            app_id: null
        }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/categories/shop/${siteid}?page=${count}&query=${search_query}&app_id=null`)
            return data;
        },
    });


    const items = categories && categories.data.length >= 1 && categories.data.map((item, index) => {
        return { label: item.name, value: item.id }
    })
    const isPresent = items?.length >= 1;

    const createCategory = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/category?id=${siteid}`;
            const params = {
                name: category,
                featured: false,
                image: '',
                belongs_to: 'resources'
            }
            const { data } = await axios.post(url, params)
            console.log(data);
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                queryClient.invalidateQueries(['categories', {
                    siteid,
                    page: count ? count : 1,
                    term: search_query ? search_query : null,
                    app_id: null
                }])
                setSelected(data.data.name)
                handleCategory(data.data)
                setLoading(false)
            }

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            {categories &&
                <div>
                    {!isPresent ?
                        <>
                            <div className="*:not-first:mt-2">
                                <label>
                                    <p>Resource Category</p>
                                    <span>Create a new Resource Category (optional)</span>
                                </label>
                                <div className="flex gap-2">
                                    <Input className="flex-1" value={category} onChange={setCategory} type="text" />
                                    <Button type="button" onClick={createCategory}>
                                        {loading ? <><Spinner size="sm" className="bg-white dark:bg-white" /></> : 'Create'}
                                    </Button>
                                </div>
                            </div>
                        </>
                        :
                        <div>
                            <Label>Resource Category</Label>
                            <Dropdown items={items} isOpen={false} placeholder="Select Category" selected={selected} setSelected={setSelected} onValueChange={handleCategory} />
                        </div>
                    }
                </div>
            }
        </>
    )
}