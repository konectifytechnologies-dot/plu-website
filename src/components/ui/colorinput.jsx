import { useEffect, useRef, useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Popover,
  PopoverContent,
  PopoverTrigger, } from "./popover";
import { cn } from "@/lib/utils";
import axios from "@/lib/axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useQueryParams from "@/hooks/useSearchParams";
import { Button } from "./button";
import { useDisclosure } from "@mantine/hooks";
import { Input } from "./input";


function isValidHex(value) {
  return /^#([0-9A-F]{3}){1,2}$/i.test(value);
}

export default function ColorInput({
  value,
  defaultValue = "#228be6",
  onChange,
  placeholder = "#228be6",
  disabled = false,
  className,
}) {
    const queryClient = useQueryClient()
  //const isControlled = value !== undefined;
    const {params} = useQueryParams()
    const [opened, handlers] = useDisclosure(false);
    const [inputColor, setInputColor] = useState(value || '#000000');
  const [internalValue, setInternalValue] =
    useState(defaultValue);

  //const color = isControlled ? value : internalValue;
  const {data:colors, isPending, isLoading, isError:onError, error:err} = useQuery({
          queryKey:['WEBSITE_COLORS', {id:params?.siteid}], 
          queryFn:async()=> {
              const {data} = await axios.get(`/api/v2/colors/${params?.siteid}`)
              return data;
          },
          initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:params?.siteid}]);}
      }); 

  const validColor = useMemo(() => {
    return isValidHex(value)
      ? value
      : "#000000";
  }, [value]);

  const updateColor = (newColor) => {
    /*if (!isControlled) {
      setInternalValue(newColor);
    }*/
    //console.log(newColor)
    console.log(newColor)
    onChange?.(newColor);
    handlers.toggle()
  };

  const updateInputColor = ()=> {
    const sanitizedColor = inputColor.replace(/\s+/g, '');
    if (isValidHex(sanitizedColor)) {
      onChange?.(sanitizedColor);
      handlers.toggle()
    }
  }

  const handleTextChange = (newVal) => {
    if (newVal === "" ||isValidHex(newVal)) {
      updateColor(newVal);
      handlers.toggle()
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        className
      )}
    >
      {/* Input */}
      <div
        className={cn(
          "flex h-9 items-center gap-2 rounded-md border bg-background px-3",
          "transition-colors",
          "focus-within:ring-2 focus-within:ring-ring",
          disabled &&
            "pointer-events-none opacity-50"
        )}
      >
        {/* Color Preview */}
        <Popover open={opened} onOpenChange={()=>handlers.toggle()}>
          <PopoverTrigger asChild>
            <button
              type="button"
              className="
                h-5
                w-5
                shrink-0
                rounded-full
                border
                border-border
                shadow-sm
                transition-transform
                hover:scale-105
              "
              style={{
                backgroundColor:
                  validColor,
              }}
            />
          </PopoverTrigger>

          <PopoverContent
            align="start"
            className="
              w-65
              rounded-xl
              p-3
            "
          >
            <div className="space-y-4">
              {/* Picker */}
              <HexColorPicker
                color={validColor}
                onChange={updateColor}
                style={{
                  width: "100%",
                }}
              />

              {/* Swatches */}
              {colors && <div
                className="
                  grid
                  grid-cols-7
                  gap-2
                "
              >
                {colors?.map(
                  (color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() =>
                        updateColor(color.hex)
                      }
                      className="
                        h-6
                        w-6
                        rounded-full
                        border
                        transition-transform
                        hover:scale-110
                      "
                      style={{
                        backgroundColor:
                          color.hex,
                      }}
                    />
                  )
                )}
              </div>}
              <Input 
                defaultValue={value ? value : `#${value}`}
                onChange={(e)=> {
                  const cleaned = e.target.value.replace(/#/g, "");
                  setInputColor(`#${cleaned}`);
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleTextChange(e.target.value)
                    }
                }}
              />
              <Button type="button" onClick={updateInputColor} >Set Color</Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* Text Input */}
        <Button type="button" variant="ghost" onClick={()=>handlers.toggle()}>{value}</Button>
      </div>
    </div>
  );
}