import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query"
import { useDisclosure, useSetState, useToggle } from "@mantine/hooks"
import { Button } from "@/components/ui/button"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useState } from "react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { IconPlus, IconPhoto, IconFile } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import TextInput from "@/components/ui/textinput"
import { TagInput } from "@/components/reusable/taginput"
import { Label } from "@/components/ui/label"
import FileDropZone from "@/components/reusable/filedropzone"
import Resourcecategory from "./ResourceCategories"
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { queryParamsStore } from "@/stores/queryParamsStore"

import { Skeleton } from "@/components/ui/skeleton"
import { IconEdit } from "@tabler/icons-react"
import { Spinner } from "@/components/ui/spinner"
import { useEffect } from "react"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import useQueryParams from "@/hooks/useSearchParams"
import axios from "@/lib/axios"
import { IconFolderCode } from "@tabler/icons-react"
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from "@/components/ui/empty"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useSnapshot } from "valtio"


export default function Addresource({ initialData, label = "Add a New Resource", title = "Add Resource" }) {

    const [activeTab, setActiveTab] = useState('add_resource');
    const [newCategory, setNewCategory] = useState(false);
    const tabs = [{ label: 'Add Resource', value: 'add_resource' }, { label: 'Resources Categories', value: 'resource_categories' }];

    const headerTexts = {
        title: activeTab === 'resource_categories' ? 'Add Resource Category' : title,
        text: activeTab === 'resource_categories' ? 'Add a new resource category' : label
    }

    return (
        <>
            <Sheet >
                <SheetTrigger asChild>
                    <Button size="lg"><IconPlus />{headerTexts.title}</Button>
                </SheetTrigger>
                <SheetContent className="flex flex-col h-full">
                    <SheetHeader>
                        <SheetTitle>{headerTexts.title}</SheetTitle>
                        <SheetDescription>{headerTexts.text}</SheetDescription>
                        <Separator className="my-3" />
                        {activeTab === 'resource_categories' && <AddResourceCategory newCategory={newCategory} setNewCategory={setNewCategory} />}
                        <div className="flex items-center gap-2">
                            {tabs.map((tab) => {
                                const isActive = tab.value === activeTab
                                return (
                                    <button
                                        key={tab.value}
                                        onClick={() => setActiveTab(tab.value)}
                                        className={cn('border border-input bg-gray-50 rounded-md py-2 px-1 w-full font-text text-sm', isActive && 'border-blue-600 bg-blue-50')}
                                    >
                                        {tab.label}
                                    </button>
                                )
                            })}
                        </div>
                    </SheetHeader>
                    <div className="grid  flex-1 auto-rows-min  overflow-y-scroll py-4">
                        {activeTab === 'resource_categories' ? <ResourceCategories /> : <div className="px-2"><ResourceTab initialData={initialData} /></div>}
                    </div>
                    <SheetFooter className="flex flex-col gap-2">
                        <SheetClose asChild>
                            <Button variant="outline" className="block w-full">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </SheetContent>
            </Sheet>

        </>
    )
}

const ResourceTab = ({ initialData }) => {
    const isEditMode = Boolean(initialData);
    const queryClient = useQueryClient()
    const params = useSnapshot(queryParamsStore);
    const {siteid, mediaquery, subsection} = params?.state; 
    const [resource, setResource] = useSetState({
        file_link: isEditMode ? initialData.name : null,
        title: isEditMode ? initialData.title : '',
        subtitle: isEditMode ? initialData.subtitle : '',
        category: isEditMode ? initialData.category_id : '',
        description: isEditMode ? initialData.description : '',
        image: isEditMode ? initialData.picture : null,
        file: null,
        tags: isEditMode && initialData.tag ? initialData.tag.split(',') : []
    })
    const [opened, handlers] = useDisclosure(false)
    const [selected, setSelected] = useState(isEditMode ? initialData.resource_category : '')
    const [initialFiles, setinitialFiles] = useState([])
    const [loading, setLoading] = useState(false);
    const [attributes, setAttributes] = useSetState({
        original_name: isEditMode ? initialData.name : '',
        file_size: isEditMode ? '0.0' : ''
    });
    const btn_text = isEditMode ? 'Save Changes' : 'Add Resource';



    const handleSelect = (img) => {
        setResource({ image: img.file_path })
    }

    const handleCategory = (item) => {
        setResource({ category: item.value })
    }

    const onUpdate = (data) => {
        console.log(data);
        setResource({ file_link: data.file_path })
        setAttributes({ original_name: data.original_name, file_size: data.file_size })
    }



    const createResource = async () => {
        try {
            setLoading(true)
            const sendParams = {
                name: attributes.original_name,
                title: resource.title,
                subtitle: resource.subtitle,
                page_id: '',
                description: resource.description,
                file_link: resource.file_link,
                tag: resource.tags.join(),
                picture: resource.image,
                category_id: resource.category
            }
            console.log(sendParams)
            const url = isEditMode ? `/api/v2/resource/edit/${initialData.id}` : `/api/v2/resource/create/${params?.siteid}`;
            const method = isEditMode ? 'patch' : 'post'
            const { data } = await axios({ method, url, data: sendParams });
            console.log(data);
            if (data.code === 3) {
                setLoading(false)
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                !isEditMode && setResource({ file_link: null, title: '', category: '', description: '', image: null, file: null, tags: [] })
                queryClient.invalidateQueries(['resources', { id: siteid, category:null, count:1 }])
                setinitialFiles([])
                handlers.toggle()
            }

        } catch (error) {
            console.log(error.message)
        }
    }
    return (
        <>
            <FileDropZone onUpdate={onUpdate} initialFiles={initialFiles} />
            <br />
            {resource.file_link && <div className="flex items-center gap-2 rounded-md border border-input bg-white-light py-2 px-4">
                <div className="grid place-items-center w-16 h-16 rounded-full border border-primary"><IconFile /></div>
                <div>
                    <h6 className="text-sm break-all">{attributes.original_name}</h6>
                    <p>{attributes.file_size} MB</p>
                </div>
            </div>}
            <div className="py-4">
                {resource.image && <img src={resource.image} className="w-full h-auto max-h-48 min-h-48 object-cover rounded-xl py-2" />}
                <Label className="block">Add Picture (Optional)</Label>
                <ChangeImage handleSelect={handleSelect} >
                    <Button><IconPhoto />Select Picture</Button>
                </ChangeImage>
            </div>
            <div className="py-4">
                <Label>Resource Title</Label>
                <Input type="text" value={resource.title} onChange={(e) => setResource({ title: e.target.value })} />
            </div>
            <div className="py-4">
                <Label>Resource Sub-Title</Label>
                <Input type="text" value={resource.subtitle} onChange={(e) => setResource({ subtitle: e.target.value })} />
            </div>
            <Resourcecategory selected={selected} setSelected={setSelected} handleCategory={handleCategory} />
            <div className="py-4">
                <Label>Resource Description (Give this resource a brief description )</Label>
                <TextInput maxLength={400} value={resource.description} setValue={(value) => setResource({ description: value })} />
            </div>
            <Label>Tags (Add Tags serparated by commas e.g Business,Law,Marketing etc)</Label>
            <TagInput
                tags={resource.tags}
                setTags={(newTags) => {
                    setResource({ tags: newTags })
                }
                }
                className=' py-2'
                label="Resource Tags"
            />
            <Submitbtn text={btn_text} type="button" btnfn={createResource} loading={loading} fullwidth={true} />
        </>
    )
}

const ResourceCategories = () => {
    const { params } = useQueryParams()
    const [categoryList, setCategoryList] = useState([])

    const { data: categories, isPending, isLoading, isError } = useQuery({
        queryKey: ['RESOURCES_CATEGORIES', {
            siteid: params?.siteid,
            page: params?.count ? params?.count : 1,
            term: params?.search_query ? params?.search_query : null,
            app_id: null
        }],
        queryFn: async () => {
            const { data } = await axios.get(`/api/v2/categories/shop/${params?.siteid}?page=1$query=${params?.search_query || null}&app_id=null`)
            return data;
        },
    });

    const isEmpty = categories?.data < 1;
    useEffect(() => {
        if (categories) {
            const pArray = categories.data.map((p) => {
                return {
                    id: p.id,
                    name: p.name,
                    type: 'text'
                }
            })
            setCategoryList(pArray)
        }
    }, [categories])

    const changePageType = (id, newType) => {
        setCategoryList(prevCategory =>
            prevCategory.map(category =>
                category.id === id ? { ...category, type: newType } : category
            )
        );
    };
    return (
        <>
            <h2>Resources Categories</h2>
            <div>
                {isLoading && (
                    <ul>
                        {Array(4)
                            .fill(0)
                            .map((_, index) => (
                                <li key={index} className="py-2"><Skeleton className="h-12.5 w-full rounded-md" /></li>
                            ))}
                    </ul>
                )}
                {categories &&
                    <>
                        {isEmpty ?
                            <>
                                <Empty>
                                    <EmptyHeader>
                                        <EmptyMedia variant="icon">
                                            <IconFolderCode />
                                        </EmptyMedia>
                                        <EmptyTitle>No Categories Yet</EmptyTitle>
                                        <EmptyDescription>
                                            You haven&apos;t created any categories yet. Get started by creating
                                            your first resource category.
                                        </EmptyDescription>
                                    </EmptyHeader>
                                    <EmptyContent>
                                        <AddResourceCategory />
                                    </EmptyContent>
                                </Empty>
                            </>
                            :
                            <div className="px-2">
                                {categoryList.map((category, index) => {
                                    return (
                                        <div key={index}>
                                            {category.type === 'input' ?
                                                <>
                                                    <EditPage category={category} changePageType={changePageType} />
                                                </>
                                                :
                                                <div key={category.id} className="border-input my-2 relative flex w-full items-center justify-between gap-2 rounded-md border p-3 shadow-xs outline-none ">
                                                    <div className="grid grow gap-2">
                                                        <div className="flex items-center gap-2">
                                                            <Label>{category.name}</Label>
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Button type="button" variant="icon" onClick={() => changePageType(category.id, 'input')} >
                                                            <IconEdit stroke={1.2} className="text-primary" />Rename
                                                        </Button>
                                                    </div>
                                                </div>
                                            }
                                        </div>
                                    )
                                })}
                            </div>
                        }
                    </>

                }
            </div>
        </>
    )
}

function EditPage({ category, changePageType }) {
    const params = useSnapshot(queryParamsStore)
    const { siteid, count, search_query } = params?.state
    const queryClient = useQueryClient()
    const [value, setValue] = useState(category.name)
    const [loading, setLoading] = useState(false)

    const handleEdit = async () => {
        try {
            setLoading(true);
            const url = `/api/v2/category/${category.id}`
            const params = { name: value }
            const { data } = await axios.patch(url, params)
            if (data.code === 3) {
                console.log(data)
            } else {
                queryClient.invalidateQueries(['RESOURCES_CATEGORIES',
                    {
                        siteid,
                        page: count ? count : 1,
                        term: search_query ? search_query : null,
                        app_id: null
                    }])
                setLoading(false)
                changePageType(category.id, 'text')
            }

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="flex items-center gap-2">
                <Input
                    type="text"
                    autoFocus
                    value={value}
                    onChange={(e) => setValue(e.currentTarget.value)}
                />
                <Button onClick={handleEdit}>
                    {loading ? <Spinner size="sm" className="bg-black dark:bg-white" /> : 'Save'}
                </Button>
            </div>
        </>
    )
}

const AddResourceCategory = () => {
    const { params } = useQueryParams()
    const queryClient = useQueryClient()
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(false)
    const [opened, handlers] = useDisclosure(false);

    const createCategory = async () => {
        try {
            setLoading(true)
            const url = `/api/v2/category/${params?.siteid}`;
            const sendParams = {
                name: category,
                featured: false,
                image: '',
                belongs_to: 'resources'
            }
            const { data } = await axios.post(url, sendParams)
            console.log(data);
            if (data.code === 3) {
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, { position: 'center-top' })
            } else {
                Notiflix.Notify.success(`${data.message}`, { position: 'center-top' })
                queryClient.invalidateQueries(['RESOURCES_CATEGORIES',
                    {
                        siteid,
                        page: count ? count : 1,
                        term: search_query ? search_query : null,
                        app_id: null
                    }])
                handlers.toggle()
                setLoading(false)
                //setNewCategory(false)
            }

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <Dialog open={opened} onOpenChange={() => handlers.toggle()}>
                <DialogTrigger asChild>
                    <Button><IconPlus />Add Category</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                    <DialogHeader>
                        <DialogTitle>Add a New Category</DialogTitle>
                        <DialogDescription>Add a Resource category</DialogDescription>
                    </DialogHeader>
                    <div>
                        <Label>Category Name</Label>
                        <Input type="text" value={category} onChange={(e) => setCategory(e.target.value)} />
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Submitbtn text="Add Category" fullwidth={false} type="button" btnfn={createCategory} loading={loading} />
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}