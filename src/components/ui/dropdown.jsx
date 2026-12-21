import { useState, useRef, useEffect } from "react";
import { IconChevronCompactDown, IconChevronCompactUp  } from '@tabler/icons-react';





export const Dropdown = ({items=[], isOpen, selected, setSelected, placeholder = "Select an option", onValueChange,}) => {
  const [search, setSearch] = useState("");
  const [opened, setIsOpen] = useState(isOpen)
  const [activeItem, setActiveItem] = useState('')
  const triggerRef = useRef(null);
  const [triggerWidth, setTriggerWidth] = useState(0);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const isEmpty = items.length >= 1;

  // Filter items based on the search term.
  const filteredItems = (items ?? []).filter((item) =>
    search ? item.label.toLowerCase().includes(search.toLowerCase()) : true
  ); 


  const handleValueChange = (item) => {
    
    setSelected(item.label);
    onValueChange?.(item);
    setSearch("")
    setIsOpen(false)
  };



  useEffect(() => {
    if (triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, []);

  return (
    <>
    {<div className="relative w-full">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className="w-full px-4 py-2 border rounded-md bg-white flex justify-between items-center"
      >
        <span>{selected || placeholder}</span>
        <span className="ml-2">{isOpen ? <IconChevronCompactUp stroke={1.2} /> : <IconChevronCompactDown stroke={1.2} />}</span>
      </button>

      {opened && (
        <div
          ref={dropdownRef}
          className="absolute mt-1 w-full bg-white border rounded-md shadow-md z-50"
        >
        
          <div className="sticky top-0 bg-white z-10 p-2 border-b">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full px-2 py-2 border rounded"
            />
          </div>

          <div className="max-h-60 overflow-y-auto">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <div
                  key={item.value}
                  onClick={() => handleValueChange(item)}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  {item.label}
                </div>
              ))
            ) : (
              <div className="p-4 text-gray-500">No results found.</div>
            )}
          </div>
        </div>
      )}
    </div>}
    </>
  );
};
