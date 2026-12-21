import {  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { useDisclosure } from "@mantine/hooks"
import { IconPencil } from "@tabler/icons-react"


export default function PropertyQuickEdit({id, name, picture, price, meta_data, categoryID, location_id, type_id, product_category, product_location, product_type}){
    const [open, handlers] = useDisclosure(false);
    
    return(
        <>
        <Dialog open={open} onOpenChange={()=>toggle()}>
            <DialogTrigger asChild>
                <Button size="lg"><IconPencil />Edit</Button> 
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:hidden">
                <div className="overflow-y-auto">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="px-6 pt-6 text-base">
                            Edit Property
                        </DialogTitle>
                        <DialogDescription asChild>
                            <div className="p-6">
                               
                                    
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                </div>
                <DialogFooter className="border-t px-6 py-4">
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                        {/*<Submitbtn text="Save Changes" type="button" btnfn={editlocation}   loading={loading} />*/}
                    </DialogFooter>
                </DialogContent>
                </Dialog>
        </>
    )
}