import { useQueryClient } from "@tanstack/react-query"
import { useDidUpdate, useDisclosure, useListState } from '@mantine/hooks';
import Notiflix from "notiflix";
import { useState } from "react";
import { ColorPicker } from "@/components/ui/color-picker";
import Submitbtn from "@/components/reusable/submitbtn";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";

const colorList = [
    {
        id:1,
        "variant":'primary',
        "description": "This is your main brand color that is most dominant on your logo and other brand materials",
        'hex_value': '#ffffff'
    },
    {
        id:2,
        "variant":'secondary',
        "description": "This is your secondary brand color",
        'hex_value': '#121212'
    },
    {
        id:3,
        "variant":'accent',
        "description": "This is your third brand color that is the least dominant on your logo and brand materials",
        'hex_value': '#000000'
    }
]
export default function Addbrandcolor(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params.state
    const queryClient = useQueryClient()
    const [colors, handlers] = useListState(colorList);
    const [loading, setLoading] = useState(false)

    const handlesend = async()=>{
        try{
            setLoading(true)
            const url = `/api/v2/brand-color/create/${siteid}`;
            const {data} = await axios.post(url, {colors})
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
                setLoading(false);
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(['colors', {id:siteid}]);
                //handleClose();
                setLoading(false);
            }

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
                {colors.map((color, index)=>(
                    <>
                      <Color key={index} {...color} handlers={handlers} index={index} />
                    </>
                ))}
                
                <Submitbtn text="Add Brand Colors" loading={loading} fullwidth={true} btnfn={handlesend}/>
        </>
    )
}

function Color({id, index, description, hex_value, handlers}){
    const [value, setValue] = useState(hex_value)
    const [open, colorHandlers] = useDisclosure(false)
    useDidUpdate(()=> {
        handlers.setItemProp(index, 'hex_value', value)
    },[value])

    return(
        <>
            <div className="flex items-center gap-2 py-2">
                <ColorPicker open={open} setOpen={()=>colorHandlers.toggle()} value={value} onChange={setValue} disabled={false} name="Color Picket" />
                <button type="button"  className="border border-gray-300 w-full py-2 rounded-md px-2" onClick={()=>colorHandlers.toggle()}>{value}</button>
            </div>
        </>
    )
}