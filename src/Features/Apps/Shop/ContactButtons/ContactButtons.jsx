import { useQuery, useQueryClient } from "@tanstack/react-query"
import { formatWhatsappNumber } from "@/lib/utilFns"
import {  Card,
  CardDescription,
  CardHeader,
  CardContent,
  CardTitle, } from "@/components/ui/card"
import { contact_buttons } from "@/lib/data"
import { Label } from "@/components/ui/label"
import { useDisclosure, useSetState } from "@mantine/hooks"
import { Input } from "@/components/ui/input"
import TextInput from "@/components/ui/textinput"
import ColorInput from "@/components/ui/colorinput"
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useState } from "react"
import { cn } from "@/lib/utils"
import axios from "@/lib/axios"
import useQueryParams from "@/hooks/useSearchParams"


export default function ContactButtons(){
    const {params} = useQueryParams();
    const queryClient = useQueryClient()
    const {data:buttons, isPending, isLoading, isError, error} = useQuery({
        queryKey:['CONTACT_BUTTONS', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/website/contact-buttons/${params?.siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['CONTACT_BUTTONS,', {id:params?.siteid}]);},
    });
    const btns = buttons?.length < 1 ? contact_buttons : buttons;

    return( 
        <>
            {btns && <div className="grid grid-cols-1 gap-2">
                {btns.map((btn, index)=> {
                    const description = btn.label === 'Email' ? 'Provide a valid Email address clients can reach you' : `Provide a valid ${btn.label} Number`
                    return(
                        <Card key={index}>
                            <CardHeader>
                                <CardTitle>{btn.label}</CardTitle>
                                <CardDescription>{description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <BtnForm {...btn} />
                            </CardContent>
                        </Card>
                    )
                })}
            </div>} 
        </>
    )
}

const BtnForm = ({id, title, icon, value, message, background, color, link, label})=> {
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const [open, handlers] = useDisclosure()
    const [btn, setBtn] = useSetState({
        id, title, icon, value, message, background, color, link, label
    })
    const [loading, setLoading] = useState(false)
    const [btnColor, setColor] = useState(color)
    const [btnBackground, setBackgroundColor] = useState(background || '#000000')
    const text = label === 'Email' ? 'Email Address' : `${label} Number`


    const {data:colors, isPending, isLoading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:params?.siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${params?.siteid}`)
            return data;
        },
        initialData:()=>{return queryClient.getQueryData(['WEBSITE_COLORS', {id:params?.siteid}]);}
    });  

    const saveBtn = async()=> {
        try{
            setLoading(true)
            const val =  btn.label === 'Whatsapp' ? formatWhatsappNumber(btn.value) : btn.value
            const sendParams = {
                title:btn.title,
                icon:btn.icon,
                value:val,
                message:btn.message,
                background:btnBackground,
                color:btnColor,
                link:btn.link,
                shop_id:params?.siteid,
                label:btn.label
            }
            const url = `/api/v2/website/contact-button/${id}`
            const {data} = await axios.post(url, sendParams);
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top', timeout:5000});
            }else{ 
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                queryClient.invalidateQueries(['CONTACT_BUTTONS', {id:params?.siteid}])
            }

        }catch(error){
            console.log(error.message)
        }
    }
    return(
        <>
            <form action="">
                <div>
                    <Label>Button Title</Label>
                    <Input type="text" value={btn.title} onChange={(e)=> setBtn({title:e.target.value})} />
                </div>
                <div className="py-4">
                    <Label>Provide a valid {text}</Label>
                    <Input type="text" value={btn.value} onChange={(e)=> setBtn({value:e.target.value})} />
                </div>
                <div>
                    <Label>Message (A short message that acts as a default contact message e.g Hello iam interested)</Label>
                    <TextInput maxLength="155" value={btn.message} setValue={(value)=> setBtn({message:value})} />
                </div>
                {colors && 
                <>
                <div className="py-2 md:w-64">
                    <Label>Button Background Color</Label>
                    <div className="grid grid-cols-7 gap-1.5 py-1">
                        {colors.map((item, index)=> {
                            const isActiveColor = item.hex === btn.background
                            return(
                                <label 
                                    key={item.id} 
                                    style={{background:item.hex}}
                                    className={cn(
                                        "border cursor-pointer rounded-full grid place-items-center w-8 h-8",
                                        isActiveColor ? "ring-2 ring-offset-2 ring-secondary shadow-md" : "border-input"
                                    )}
                                >
                                            <button
                                                className="w-6 h-6 relative flex items-center justify-center"
                                                type="button"
                                                onClick={() => setBackgroundColor(item.hex)} 
                                            >
                                                {isActiveColor && (
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <div className="w-4 h-4 bg-white/80 rounded-full flex items-center justify-center">
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="h-3 w-3 text-black"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                                strokeWidth={3}
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                )}
                                            </button>
                                </label>
                                )
                        })}
                    </div> 
                    <div className="py-4">
                        <Label>Custom Color</Label>
                        <ColorInput value={btnBackground} onChange={setBackgroundColor} />
                    </div>
                </div>
                <div className="py-4 md:w-64">
                    <Label>Select Button Text Color</Label>
                    <div className="grid grid-cols-7 gap-1.5 py-1">
                        {colors.map((item, index)=> {
                            const isActiveColor = item.hex === btn.color
                            return(
                                <label 
                                    key={item.id} 
                                    style={{background:item.hex}}
                                    className={cn(
                                        "border cursor-pointer rounded-full grid place-items-center w-8 h-8",
                                        isActiveColor ? "ring-2 ring-offset-2 ring-secondary shadow-md" : "border-input"
                                    )}
                                >
                                            <button
                                                className="w-6 h-6 relative flex items-center justify-center"
                                                type="button"
                                                onClick={() => setColor(item.hex)} 
                                            >
                                                {isActiveColor && (
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <div className="w-4 h-4 bg-white/80 rounded-full flex items-center justify-center">
                                                            <svg
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="h-3 w-3 text-black"
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                                strokeWidth={3}
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                )}
                                            </button>
                                </label>
                                )
                        })}
                    </div> 
                    <div className="py-4">
                        <Label>Custom Color</Label>
                        <ColorInput value={btnColor} onChange={setColor} />
                    </div>
                </div>
                </>
                }
                <Submitbtn text="Save Changes" type="button" btnfn={saveBtn} loading={loading} />
            </form> 
        </>
    )
}