
import { SearchIcon, X } from "lucide-react";






export default function SearchBar() {
    return (
        <div className="relative md:w-full md:block">
            <div className="flex items-center">
                <div className="relative flex flex-1 flex-shrink-0">
                    <label htmlFor="search" className="sr-only">
                    Search
                    </label>
                    <input
                        className="peer block w-full  border border-gray-400 rounded-md py-[10px] pl-10 text-sm outline-2 placeholder:text-gray-500"
                        placeholder="Search Products"
                        value=""
                    />
                    <SearchIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
                    <button  className="absolute right-3 translate-y-1/2 h-[18px] w-[18px]"><X className="text-gray-500 peer-focus:text-gray-900" /></button>
                </div>
            </div>
        </div>
      
    );
  }