import React, { useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import axios from "@/lib/axios"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { useSnapshot } from "valtio"
import { useDisclosure } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollArea } from "@/components/ui/scroll-area"


export function SelectCategories({selectedAppId=null, selectedCategory,setSelectedCategory,}) {
    const stateParams = useSnapshot(queryParamsStore)
    const { sectionid, siteid} = stateParams?.state
     const [open, handlers] = useDisclosure(false)
     const [query, setQuery] = useState('')
     const [category, setCategory] = useState('Select Category')
    const url = `/api/v2/categories/shop/${siteid}?app_id=${selectedAppId}?query=${query.length >= 1 ? query :null}`

    const { data: categories, isPending, isLoading, isError, error } = useQuery({
        queryKey: ['WEBSITE_CATEGORIES', {app_id:selectedAppId, query:query.length >= 1 ? query :null}],
        queryFn: async () => {
          const { data } = await axios.get(`/api/v2/categories/shop/${siteid}?app_id=${selectedAppId}&query=${query.length >= 1 ? query :null}`)
          return data;
        },
      });
      console.log(categories);

  return (
    <>
          <Popover open={open} onOpenChange={()=>handlers.toggle()}>
            <PopoverTrigger asChild>
                   <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between font-normal"
                >
                    {category}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent  className="p-0">
            <Command>
            <CommandInput 
                placeholder="Search categories"
                defaultValue={query}
                onChange={(e) => setQuery(e.target.value)}
            />
          <CommandList>
            {isLoading && (
                <>
                    {Array(10).fill(0).map((_, index)=> (
                        <CommandItem key={index}>
                            <Skeleton  className="h-4 rounded-none w-full" />
                        </CommandItem>
                    ))}
                </>
            )} 
            <CommandGroup heading="Categories" className="auto-rows-min overflow-y-scroll">
                <CommandItem
                    onSelect={() => {
                        setSelectedCategory(null)
                        setCategory('All Categories')
                        handlers.close()
                    }}
                >
                    All Categories
                </CommandItem>
                {categories &&
                    <>
                        {categories.data.map((category)=> (
                            <CommandItem
                                key={category.id}
                                onSelect={() => {
                                    setSelectedCategory(category.id)
                                    setCategory(category.slug)
                                    handlers.close()
                                }}
                                className="flex flex-col items-start"
                            >
                                <span  className="text-primary">{category.name}</span>
                            </CommandItem>
                        ))}
                    </>
                }
              </CommandGroup >
          </CommandList>
        </Command>
    </PopoverContent>
    </Popover>
    </>
    /*<Popover open={open} onOpenChange={()=>handlers.open()}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between font-normal"
        >
          {category}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0" align="start">
        <Command>
          <CommandInput 
            placeholder="Search categories..." 
            value={query} 
            onChange={(e)=> setQuery(e.target.value)}
          />
          <CommandList>
            <CommandEmpty>No category found.</CommandEmpty>
            <CommandGroup>
              <CommandItem
                value="all"
                onSelect={() => {
                  setCategory('')
                  handlers.close()
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    category ? "opacity-100" : "opacity-0"
                  )}
                />
                All Categories
              </CommandItem>
              {categories && (
                <>
                    {categories.data.map((category) => (
                        <CommandItem
                        key={category.id}
                        value={category.id}
                        onSelect={() => {
                            setSelectedCategory(category.id)
                            setCategory(category.slug)
                            handlers.close()
                        }}
                        >
                        <Check
                            className={cn(
                            "mr-2 h-4 w-4",
                            selectedCategory === category
                                ? "opacity-100"
                                : "opacity-0"
                            )}
                        />
                        {category}
                        </CommandItem>
                    ))}
                </>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>*/
  )
}