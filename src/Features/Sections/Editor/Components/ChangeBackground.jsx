
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem} from "@/components/ui/radio-group"
import { bulkUpdateSubsections, updateSection } from "@/db/dbPost"
import { useSnapshot } from "valtio"
import { queryParamsStore } from "@/stores/queryParamsStore"
import { Image, SwatchBook } from "lucide-react"
import { cn } from "@/lib/utils"
import { useLiveQuery } from "dexie-react-hooks"
import { db } from "@/db/db"
import { Label } from "@/components/ui/label"
import ColorInput from "@/components/ui/colorinput"
import { FieldSet } from "@/components/ui/field"
import { useQuery } from "@tanstack/react-query"

export default function ChangeBackground({section}){
    const params = useSnapshot(queryParamsStore)
    const {sectionid, subsection, mediaquery} = params?.state

    const id = subsection ? subsection : sectionid;
        
    const activeSection = useLiveQuery(
        async()=> {
            const sec =  await db.sections.get(id)
            return sec
        }, [id]
    )

    const items = [
        {value:'solid', label:'Color', icon:SwatchBook},
        {value:'image', label:'Picture', icon:Image}
    ]

    const type = activeSection?.styles?.type ?? 'solid';
    const editSectionStyles = async(value)=> {
        const update = {type:value}
        //const id = subsection ? subsection : sectionid;
        const data =  await updateSection(id, 'styles', update);
    } 

    return(
        <>
        <Dialog>
            <DialogTrigger asChild><Button>Change Background</Button></DialogTrigger>
            <DialogContent className="sm:max-w-200">
            <DialogHeader>
                <DialogTitle>Change Background</DialogTitle>
                <DialogDescription>Change the background color of this section</DialogDescription>
            </DialogHeader>
                <div className="max-w-5xl">
                    <RadioGroup className="grid-cols-2 gap-2 py-3" value={type} onValueChange={(value)=> editSectionStyles(value)}>
                        {items.map((item, index)=> {
                            const isActive = item.value === type
                            return(
                                <>
                                    <label key={index} className={cn("border-input relative flex flex-col gap-4 rounded-md border p-4 outline-none", isActive && 'border-secondary shadow-md bg-green-200' )}>
                                        <div className="flex items-center justify-between gap-2">
                                            <RadioGroupItem
                                                id={`${index}`}
                                                value={item.value}
                                                className="order-1 after:absolute after:inset-0"
                                            />
                                            <div className="flex items-center gap-2">
                                                <item.icon className="opacity-60" size={16} aria-hidden="true" />
                                                <p className="font-figtree font-sm">{item.label}</p>
                                            </div>
                                        </div>
                                    </label>
                                </>
                            )
                        })}
                    </RadioGroup>
                    <div>
                        {type === 'image' ? <></> : <SetbgColor section={activeSection} />}
                    </div>
                </div>
            <DialogFooter>
                <DialogClose render={<Button variant="outline">Cancel</Button>} />
                <Button type="submit">Save changes</Button>
            </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}

const SetbgColor = ({section})=> {
    const params = useSnapshot(queryParamsStore)
    const {sectionid, siteid, subsection, mediaquery} = params?.state
    
    const backgroundColor = section?.styles?.bg_color ?? '#000000';

    const {data:colors, isPending:pending, isLoading:loading, isError:onError, error:err} = useQuery({
        queryKey:['WEBSITE_COLORS', {id:siteid}], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/colors/${siteid}`)
            return data;
        },

    });

    const editSectionStyles = async(color) => {
        const update = {bg_color:color}
        //const data = subsection ? await bulkUpdateSubsections(sectionid, 'styles', update) : await updateSection(sectionid,  'styles', update)
        const id = subsection ? subsection : sectionid;
        await updateSection(id,  'styles', update)
    } 

    const transparentStyle = {
        backgroundImage: `
        linear-gradient(45deg, #ccc 25%, transparent 25%),
        linear-gradient(-45deg, #ccc 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #ccc 75%),
        linear-gradient(-45deg, transparent 75%, #ccc 75%)
        `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
    };
         
    return(
        <>
            {colors && <fieldset>
                        <label className="text-muted-foreground font-figtree text-xs font-medium">
                            <h6 className="text-primary font-bebas font-medium">Background Color</h6>
                            <p className="text-primary font-figtree text-sm font-medium">Set a Background color for this section</p>
                        </label>
                        <div className="grid grid-cols-8 gap-2 py-2" >
                            {colors.map((item, index)=> {
                                const isActiveColor = item.hex === backgroundColor
                                return(
                                <label 
                                    key={item.id} 
                                    style={item.hex === 'transparent' ? transparentStyle : {background:item.hex}}
                                    className={cn(
                                        "border cursor-pointer rounded-full grid place-items-center w-8 h-8",
                                        isActiveColor ? "ring-2 ring-offset-2 ring-secondary shadow-md" : "border-input"
                                    )}
                                >
                                        <button
                                            className="w-4 h-4 relative flex items-center justify-center"
                                            onClick={() => editSectionStyles(item.hex)}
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
                            <Label className="font-figtree text-sm">Custom Color</Label>
                            <ColorInput value={backgroundColor} onChange={(color) => editSectionStyles(color)} />
                        </div> 
        </fieldset>} 
        </>
    )
}