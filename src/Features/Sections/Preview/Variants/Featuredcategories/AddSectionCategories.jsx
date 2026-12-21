import { useSnapshot } from "valtio"
import { useState, useMemo } from "react"
import { Search, Filter, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useQueryClient, useQuery } from "@tanstack/react-query"
import { Checkbox } from "@/components/ui/checkbox"
import Notiflix from "notiflix"
import axios from "@/lib/axios"
import { updateSectionData } from "@/db/dbPost"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useDisclosure } from "@mantine/hooks"
import Submitbtn from "@/components/reusable/submitbtn"
import SelectApps from "../FeaturedProducts/SelectApps"
import { Skeleton } from "@/components/ui/skeleton"
import { Label } from "@/components/ui/label"
import { IconPlus } from "@tabler/icons-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"


export default function AddSectionCategories({ids, appid=null}){
    const params = useSnapshot(queryParamsStore)
    const { sectionid, siteid } = params?.state
    const queryClient = useQueryClient()
    const [categoryIds, setCategoryIds] = useState(ids ? ids : [])
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false);
    const [query, setQuery] = useState('')
    const [selectedAppId, setSelectedAppId] = useState(appid)
    const [page, setPage] = useState(1)

     const { data: items, isPending, isLoading, isError, error } = useQuery({
            queryKey: ['WEBSITE_CATEGORIES', {
                siteid,
                page,
                term: query.length >= 1 ? query : null,
                app_id:selectedAppId
            }],
            queryFn: async () => {
                const { data } = await axios.get(`/api/v2/categories/shop/${siteid}?page=${page}&query=${query.length >=1 ? query : null}&app_id=${selectedAppId}`)
                return data;
            },
    });

    const itemPages = items ? items?.meta.last_page : [];
    
  const visiblePages = useMemo(() => {
    const maxVisible = 4

    if (itemPages <= maxVisible) {
      return Array.from({ length: itemPages }, (_, i) => i + 1)
    }

    // Determine window based on active page position
    let start = Math.max(1, page - 1)
    let end = start + maxVisible - 1

    if (end > itemPages) {
      end = itemPages
      start = end - maxVisible + 1
    }

    const pages = []

    if (start > 1) {
      pages.push(1)
      if (start > 2) pages.push("ellipsis")
    }

    for (let i = start; i <= end; i++) {
      if (!pages.includes(i)) {
        pages.push(i)
      }
    }

    if (end < itemPages) {
      if (end < itemPages - 1) pages.push("ellipsis")
      pages.push(itemPages)
    }

    return pages
  }, [page, itemPages])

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
    return(
        <>
 <Sheet open={open} onOpenChange={() => handlers.toggle()}>
      <SheetTrigger asChild>
          <Button size="lg"><IconPlus />Add Categories</Button>
      </SheetTrigger>
      <SheetContent className="w-100 sm:w-135 flex flex-col h-full">
        <SheetHeader className="bg-gray-50">
          <SheetTitle>Categories</SheetTitle>
          <SheetDescription>
            <p className="font-medium font-figtree text-sm">
                Page {page} of {items?.meta.last_page}
            </p>
               <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search categories..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <div className="grid grid-cols-1 py-2 gap-3">
                    <div>
                        <Label className="font-figtree text-sm">Filter By App</Label>
                        <SelectApps selectedAppId={selectedAppId} setSelectedAppId={setSelectedAppId}/>
                    </div>
                </div>
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 overflow-y-scroll py-4">
            {isLoading && (
              <div className="grid grid-cols-1 gap-2">
                {Array(8)
                  .fill(0)
                  .map((_, index) => (
                    <Skeleton key={index} className="h-10 w-full rounded-md" />
                  ))}
              </div>
            )}
            {items && <ScrollArea className="flex-1 pr-4 mt-4">
            {items.data.length > 0 ? (
                <div className="space-y-3">
                    {items.data.map((item) => {
                        const isChecked = categoryIds.includes(item.id)
                        return(
                            <label
                                key={item.id}
                                className={cn("p-3 border cursor-pointer flex items-center rounded-lg  gap-2 hover:bg-accent/50 transition-colors", isChecked && 'border-green-600 bg-green-50 shadow-md' )}
                            >
                                <Checkbox
                                    id={item.id}
                                    checked={isChecked}
                                    onCheckedChange={(checked) =>
                                        addId(item.id, checked)
                                    }
                                />
                                <div className="flex items-center gap-2">
                                    <img src={item.picture} className="w-18 h-18 rounded-xl border border-input" />
                                    <span className="font-medium font-figtree text-sm">{item.name}</span>
                                </div>
                            </label>
                        )
                    })}
                </div>
            ) : (
                <div className="text-center py-8 text-muted-foreground text-sm">
                No categories found matching your criteria.
                </div>
            )}
            </ScrollArea>}
            {items?.meta.last_page > 1 && (
          <div className="pt-4 border-t mt-auto">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (page > 1) setPage((prev) => prev - 1)
                    }}
                    className={
                      page === 1
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>

                {visiblePages.map((pageItem, index) => (
                  <PaginationItem key={index}>
                    {pageItem === "ellipsis" ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink
                        href="#"
                        isActive={page === pageItem}
                        onClick={(e) => {
                          e.preventDefault()
                          setPage(pageItem)
                        }}
                        className="cursor-pointer"
                      >
                        {pageItem}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      if (page < itemPages) setPage((prev) => prev + 1)
                    }}
                    className={
                      page === itemPages
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
        </div>
        <SheetFooter>
            {<Submitbtn text="Add Categories" type="button" btnfn={addcategories} loading={loading} />}
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
       
      </SheetContent>
    </Sheet>
        </>
    )
}