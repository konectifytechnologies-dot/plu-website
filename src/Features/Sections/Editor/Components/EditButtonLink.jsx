import { useDidUpdate, useDisclosure, useSetState } from "@mantine/hooks"
import { IconLink, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Pagedropdown from "@/components/Form/Pagedropdown"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { formatWhatsappNumber } from "@/lib/utilFns"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { UpdateAriaLabel } from "./SectionMediaEditor" 
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "@/db/db"
import { updateElements } from "@/db/dbPost"
import CustomModal from "@/components/reusable/custom-modal"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useState, useEffect } from "react"

export default function EditLinkModal({element}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, subsection, selectedelement} = params?.state
    const [link, setLink] = useSetState(element.data || {text:'', link:'', redirect_to:'page', variant:'link'})
    const [open, handlers] = useDisclosure(false);
    
    const activeElement = useLiveQuery(
        async()=> {
            const el =  await db.elements.get(element.id)
            return el
        }, [element.id]
    )
    const [message, setMessage] = useState('')
    useEffect(()=> {
        if(activeElement){
            setMessage(activeElement.data.message)
        }
    },[activeElement])

    const section = useLiveQuery(
        async()=> {
            const sec =  await db.sections.get(sectionid)
            return sec
        }, [sectionid]
    )
    const isContactUs = section?.type === 'ContactUs';
    

    function resolveLink(link) { 
        if (!link) return "#"
        const whatsappnumber = link.redirect_to === 'whatsapp' && formatWhatsappNumber(link.link)
        switch (link.redirect_to) {
            case "email":
                return isContactUs ? link.link : `mailto:${link.link}`
            case "phone_number":
                return `tel:${link.link}`
            case "whatsapp":
                return `https://wa.me/${whatsappnumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`
            default:
                return link.link
        }
    }

    const handleUpdatelink = async()=> {
        const update = {link:resolveLink(link), redirect_to:link.redirect_to, message}
        const data = await updateElements(activeElement?.id, 'data', update)
        console.log(data);
        handlers.toggle()
    }
    

    const options = [ 
        {
            label:'Page',
            value:'page',
            component:<></>
        },
        {
            label:'Web Address',
            value:'web_address',
            component:<></>

        },
        {
            label:'Email',
            value:'email',
            component:<></>
        },
        {
            label:'Phone Number',
            value:'phone_number',
            component:<></>
        },
        {
            label:'Whatsapp',
            value:'whatsapp',
            component:<></>
        } 
    ]
    return(
        <>
            <Button
                onClick={(e)=> {
                    e.stopPropagation();
                    handlers.toggle()
                }}
                className="font-figtree text-sm bg-blue-600"
            >
                <IconLink />Edit link
            </Button>
            <CustomModal isOpen={open} onClose={()=>handlers.toggle()} >
                <>
                    <div 
                        className="grid grid-cols-12 gap-0 min-h-90"
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                    >
                        <div className="col-span-4  px-2 py-6">
                            <RadioGroup
                                value={link.redirect_to}
                                onValueChange={(value)=> setLink({redirect_to:value})}
                                className="space-y-2"
                            >
                                {options.map((option)=> {
                                    return(
                                    <label
                                            key={option.value}
                                            className="flex items-center font-figtree gap-3 rounded-lg border px-3 py-2 cursor-pointer hover:bg-background"
                                        >
                                            <RadioGroupItem value={option.value} />
                                            <span className="text-sm font-medium">{option.label}</span>
                                        </label>
                                    )
                                })}
                            </RadioGroup>
                            
                        </div>
                        <div className="col-span-8 px-6 py-6 space-y-4">
                            {link.redirect_to === 'page' && (
                                <div className="py-2">
                                    <Label className="font-figtree">Redirect Page</Label>
                                    <Pagedropdown page={link.link} setPage={(value)=> setLink({link:value.page_link})} />
                                </div> 
                            )}
                            {link.redirect_to === 'web_address' && (
                                <div>
                                    <Label className="font-figtree">Web Address or URL to Redirect to</Label>
                                    <Input
                                        placeholder="https://example.com"
                                        value={link.link}
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                        onChange={(e) => setLink({ link: e.target.value })}
                                    />
                                </div>
                            )}
                            {link.redirect_to === 'email' && (
                                <div>
                                    <Label className="font-figtree">Enter a Valid Email Address</Label>
                                    <Input
                                        placeholder="example@gmail.com"
                                        value={link.link}
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                        onChange={(e) => setLink({ link: e.target.value })}
                                    />
                                </div>
                            )}
                            {link.redirect_to === 'phone_number' && (
                                <div>
                                    <Label className="font-figtree">Enter a Valid Phone Number</Label>
                                    <Input
                                        placeholder="07000"
                                        value={link.link}
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                        onChange={(e) => setLink({ link: e.target.value })}
                                        className="font-figtree"
                                    />
                                </div>
                            )}
                            {link.redirect_to === 'whatsapp' && (
                                <div>
                                    <Label className="font-figtree">Enter a Valid whatsapp number</Label>
                                    <Input
                                        placeholder="2547000"
                                        value={link.link}
                                        onClick={(e) => e.stopPropagation()}
                                        onMouseDown={(e) => e.stopPropagation()}
                                        onChange={(e) => setLink({ link: e.target.value })}
                                        className="font-figtree"
                                    />
                                    
                                    <div className="py-3">
                                        <Label>Whatsapp Message (e.g Hi can i get more info)</Label>
                                        <Textarea 
                                            value={message}
                                            onMouseDown={(e) => e.stopPropagation()}
                                            onChange={(e)=> {
                                                e.stopPropagation();
                                                setMessage(e.target.value)
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                            <Separator />
                            {<div>
                                <Label className="font-figtree">Aria Label for Screen Readers</Label>
                                <UpdateAriaLabel element={element} />
                            </div>}
                        </div>
                        
                    </div>
                    <Separator className="my-3" />
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="lg" className="font-figtree" onClick={()=>handlers.close()}><IconX />Cancel</Button>
                                <Button 
                                    type="button"
                                    size="lg"
                                    onClick={(e)=> {
                                        e.stopPropagation();
                                        handleUpdatelink()
                                    }} 
                                    className="font-figtree"
                                >
                                    Save changes
                                </Button>
                            </div>
                    </>
            </CustomModal>
        </>
    )
}