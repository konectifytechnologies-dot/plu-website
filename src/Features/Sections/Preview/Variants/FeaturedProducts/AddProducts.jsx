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
import { ScrollArea } from "@/components/ui/scroll-area"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/lib/axios"
import SelectApps from "./SelectApps"
import { SelectCategories } from "./SelectCategories"
import { IconPlus } from "@tabler/icons-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import Submitbtn from "@/components/reusable/submitbtn"
import { updateSectionData } from "@/db/dbPost";
import { useDisclosure } from "@mantine/hooks"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"




// Types


export function ProductsListSheet({secIds, appid=null}) {
  const stateParams = useSnapshot(queryParamsStore)
  const { sectionid, siteid} = stateParams?.state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedAppId, setSelectedAppId] = useState(appid)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [page, setPage] = useState(1)
  const [ids, setIds] = useState(secIds ? secIds : [])
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient()
  const [open, handlers] = useDisclosure(false)

  const geturl = `/api/v2/products/shop/${siteid}?page=${page}&category=${selectedCategory}&query=${searchQuery.length >= 1 ? searchQuery : null}&app_id=${selectedAppId}`


  const { data: products, isPending, isLoading, isError, error } = useQuery({
    queryKey: ['SHOP_PRODUCTS', { id: siteid, page, category:selectedCategory, term:searchQuery, app_id:selectedAppId}],
    queryFn: async () => {
      const { data } = await axios.get(geturl)
      return data;
    },
  });

  const productPages = products ? products.meta.last_page : [];

  const visiblePages = useMemo(() => {
    const maxVisible = 4

    if (productPages <= maxVisible) {
      return Array.from({ length: productPages }, (_, i) => i + 1)
    }

    // Determine window based on active page position
    let start = Math.max(1, page - 1)
    let end = start + maxVisible - 1

    if (end > productPages) {
      end = productPages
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

    if (end < productPages) {
      if (end < productPages - 1) pages.push("ellipsis")
      pages.push(productPages)
    }

    return pages
  }, [page, productPages])
 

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
    <Sheet open={open} onOpenChange={() => handlers.toggle()}>
      <SheetTrigger asChild>
          <Button size="lg"><IconPlus />Add Products</Button>
      </SheetTrigger>
      <SheetContent className="w-100 sm:w-135 flex flex-col h-full">
        <SheetHeader className="bg-gray-50">
          <SheetTitle>Products Directory</SheetTitle>
          <SheetDescription>
               <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                    />
                </div>
                <div className="grid grid-cols-1 py-2 gap-3">
                    <div>
                        <Label className="font-figtree text-sm">Filter By App</Label>
                        <SelectApps selectedAppId={selectedAppId} setSelectedAppId={setSelectedAppId}/>
                    </div>
                    <div>
                        <Label className="font-figtree text-sm">Filter By Category</Label>
                        <SelectCategories
                            selectedAppId={selectedAppId}
                            selectedCategory={selectedCategory}
                            setSelectedCategory={setSelectedCategory}
                        />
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
                    <Skeleton key={index} className="h-20 w-full rounded-md" />
                  ))}
              </div>
            )}
            {products && <ScrollArea className="flex-1 pr-4 mt-4">
            {products.data.length > 0 ? (
                <div className="space-y-3">
                    {products.data.map((product) => {
                        const isChecked = ids.includes(product.id)
                        return(
                            <label
                                key={product.id}
                                className={cn("p-3 border cursor-pointer flex items-center rounded-lg  gap-2 hover:bg-accent/50 transition-colors", isChecked && 'border-green-600 bg-green-50 shadow-md' )}
                            >
                                <Checkbox
                                    
                                    id={product.id}
                                    checked={isChecked}
                                    onCheckedChange={(checked) =>
                                        addId(product.id, checked)
                                    }
                                />
                                <div className="flex flex-col items-start gap-2">
                                    <img src={product.picture} className="w-full h-18 object-cover rounded-xl border border-input" />
                                    <div>
                                        <span className="font-medium font-figtree text-sm">{product.name}</span>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <span className="font-figtree text-muted-foreground font-medium">{product.formatted_price}</span>
                                            <span>•</span>
                                            <span className="font-figtree text-muted-foreground font-medium">{product.product_category}</span>
                                        </div>
                                    </div>
                                </div>
                            </label>
                        )
                    })}
                </div>
            ) : (
                <div className="text-center py-8 text-muted-foreground text-sm">
                No products found matching your criteria.
                </div>
            )}
            </ScrollArea>}
            {products && (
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
                      if (page < productPages) setPage((prev) => prev + 1)
                    }}
                    className={
                      page === productPages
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
            {<Submitbtn text="Add Items" type="button" btnfn={addproducts} loading={loading} />}
            <SheetClose asChild>
              <Button variant="outline">Close</Button>
            </SheetClose>
          </SheetFooter>
       
      </SheetContent>
    </Sheet>
  )
}