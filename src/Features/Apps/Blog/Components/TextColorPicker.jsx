import { useState } from "react"
import { HexColorPicker } from "react-colorful";
import { IconTextColor } from '@tabler/icons-react';
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger} from '@/components/tiptap-ui-primitive/dropdown-menu';
import TextToggle from "./TextToggle";
import useQueryParams from "@/hooks/useSearchParams";


export default function TextColorPicker({editor}){
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const [colorValue, setColorValue] = useState('#000000')

    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${params?.siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:params?.siteid}]);}
    });

    
    const handleColor = (col)=> {
        editor.chain().focus().setColor(col).run()
        setColorValue(col)
        //onChange(col)
    }
    return(
        <>
            {<DropdownMenu>
                      <DropdownMenuTrigger onClick={(e) => e.stopPropagation()} >
                        <TextToggle icon={<IconTextColor size={28} />} color={colorValue} />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent side="bottom" align="start" className="bg-white w-full">
                        <div className="p-1">
                            <HexColorPicker color={colorValue ?? '#ffffff'} onChange={handleColor} />
                            {colors && <div className="grid grid-cols-5 gap-1 py-1">
                                {colors.map((color, index)=> (
                                    <button
                                        key={index}
                                        type="button"
                                        style={{backgroundColor:color.hex}}
                                        className="border border-input w-8 h-8 rounded-md"
                                        onClick={()=> handleColor(color.hex)}
                                    >

                                    </button>
                                ))}
                            </div>}
                            {/*<input type="text" value={colorValue} className="w-full border border-input bg-white-light rounded-md py-1 px-2 my-2" />*/}
                        </div>
                      </DropdownMenuContent>
                </DropdownMenu>}
        </> 
    )
}