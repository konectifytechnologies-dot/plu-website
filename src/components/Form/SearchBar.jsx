import { Input } from "../ui/input";
import { useRef, useState } from "react"
import { CircleXIcon, ArrowRightIcon, SearchIcon, Terminal } from "lucide-react";
import { queryParamsStore } from "@/stores/queryParamsStore";
import { useUpdateQueryParams } from "@/hooks/useUpdateQueryParams";
import { useSnapshot } from "valtio";
import { Search } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupButton
} from "@/components/ui/input-group"
import { Button } from "../ui/button";
import useQueryParams from "@/hooks/useSearchParams";
import { IconSearch, IconX } from "@tabler/icons-react";

export default function SearchBar({placeholderTitle}){
    const {params, updateParams} = useQueryParams();
    const [term, setTerm] = useState(params?.search_query ?? '');

    const handleClearInput = () => {
        updateParams({search_query:''}); 
        setTerm('')
    };

    const handleSearchInput = ()=> {
        updateParams({search_query:term}); 
    }
    return(
        <div className="flex items-center gap-2">
           <InputGroup className="max-w-xs my-2">
                <InputGroupInput 
                    placeholder={`Search for ${placeholderTitle}`} 
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            updateParams({search_query:e.target.value});
                        }
                    }}
                />
                <InputGroupAddon>
                    <Search />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                    <Button variant="icon" onClick={handleClearInput}><IconX /></Button>
                </InputGroupAddon>
            </InputGroup>
            <Button type="button" onClick={handleSearchInput}><IconSearch />Search</Button>
        </div>
    )
}