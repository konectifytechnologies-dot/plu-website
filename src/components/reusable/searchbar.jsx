import { Input } from "../ui/input";
import { useRef } from "react"
import { CircleXIcon, ArrowRightIcon, SearchIcon } from "lucide-react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { useSnapshot } from "valtio";

export default function SearchBar({placeholderTitle}){
    const inputRef = useRef(null);
    const params = useSnapshot(queryParamsStore)
    const {search_query} = params?.state
    const updateQueryParams = useUpdateQueryParams();
    const handleClearInput = () => {
        updateQueryParams({search_query:''}); 
    };

    const handleSearchInput = (e)=> {
        const value = e.target.value;
        updateQueryParams({search_query:value}); 
    }
    return(
        <>
            <div className="relative">
                    <Input
                        id="search_bar"
                        className="peer ps-9 pe-9"
                        placeholder={`Search ${placeholderTitle}`}
                        type="text"
                        value={search_query ? search_query : ''}
                        onChange={handleSearchInput}
                    /> 
                <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                <SearchIcon size={16} />
                </div>
                <button
                    className="text-muted-foreground/80 hover:text-foreground outline-ring/30 dark:outline-ring/40 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-lg outline-offset-2 transition-colors focus:z-10 focus-visible:outline-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Submit search"
                    type="submit"
                    onClick={handleClearInput}

                >
                    <CircleXIcon size={16} aria-hidden="true" />
                </button>
            </div>
        </>
    )
}