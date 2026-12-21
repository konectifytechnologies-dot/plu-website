import { useState } from "react"
import Submitbtn from "@/components/reusable/submitbtn"
import { useDisclosure } from "@mantine/hooks"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"
import axios from "@/lib/axios"
import ColorInput from "@/components/ui/colorinput"
import { Label } from "@/components/ui/label"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"



export default function Editcolor({id, variant, shop_id, hex}){
    const queryClient = useQueryClient();
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state
    const [open, handlers] = useDisclosure(false)
    const url = '/api/delete/brand-colors';
    const ids = [id]
    const [brandColor, setColor] = useState(hex);
    const [loading, setLoading] = useState(false)

    const handleEdit = async() => {
        try{
            setLoading(true);
            const url = `/api/v2/brand-color/edit/${id}`;
            const {data} = await axios.patch(url, {hex_value:brandColor})
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
                setLoading(false);
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(['WEBSITE_COLORS', {id:params?.siteid}]);
                queryClient.invalidateQueries(['BRAND_COLORS', {id:params?.siteid}]);
                close();
                setLoading(false);
            }

        }catch(error){
            console.log(error.message);
        }
    }
    return(
        <>
            <div>
                <div className="py-4">
                    <Label>Edit Color</Label>
                    <ColorInput value={brandColor} onChange={(color) => setColor(color)} />
                </div> 
                <Submitbtn text="Save Changes" type="button" btnfn={handleEdit} loading={loading} />
            </div>  
        </>
    )
}