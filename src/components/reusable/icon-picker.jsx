import tablerIcons from "@/lib/tablericons";
import { useState, useRef, useEffect } from "react";
import { Toggle } from "../ui/toggle";
import { Button } from "../ui/button";
import RenderIcon from "./rendericon";


export default function IconPicker({icon, setIcon}){
    const [search, setSearch] = useState("");
    const [isOpen, setIsOpen] = useState(false)
    const triggerRef = useRef(null);
    const [triggerWidth, setTriggerWidth] = useState(0);
    const [item, setItem] = useState(icon)
  

    const filteredIcons = tablerIcons.filter((item) =>
        item.toLowerCase().includes(search.toLowerCase())
    );

    const handleValueChange = (item) => {
        setItem(item)
        setIcon?.(item);
        setSearch("")
        setIsOpen(false)
      };
    
      useEffect(() => {
        if (triggerRef.current) {
          setTriggerWidth(triggerRef.current.offsetWidth);
        }
      }, []);

    return(
        <>
    <div className="relative inline-block w-full">
            <Button
                type="button"
                variant="outline"
                
                onClick={(e)=> {
                  e.stopPropagation();
                  setIsOpen((prev) => !prev)
                }}
                className="w-full justify-start"
            >
                {icon ? <span className="flex items-center gap-2"><RenderIcon icon={icon} />{icon}</span> : <span>Select Icon</span>}
            </Button>
      {isOpen && (
        <div className="absolute z-10 mt-2 w-full rounded-md border bg-white shadow-lg max-h-[300px] overflow-auto">
          {/* Sticky Search Bar */}
          <div className="sticky top-0 bg-white p-2 border-b">
            <input
              type="text"
              placeholder="Search icons..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 border rounded-md text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="p-2">
            <Button variant="outline" className="w-full" onClick={() => handleValueChange(null)}>None</Button>
          </div>
          {/* Icon Grid */}
          <div className="grid grid-cols-6 gap-3 p-3">
            {filteredIcons.map((item, index)=> {
                return(
                    <Toggle aria-label={item} key={index} 
                    onClick={(e) => 
                    {
                      e.stopPropagation();
                      handleValueChange(item)
                    }
                    
                    }>
                       <RenderIcon icon={item} />
                    </Toggle>
                )
            })}
            {filteredIcons.length === 0 && (
              <p className="col-span-6 text-sm text-center text-muted-foreground">No icons found.</p>
            )}
          </div>
        </div>
      )}
    </div>
        </>
    )
}