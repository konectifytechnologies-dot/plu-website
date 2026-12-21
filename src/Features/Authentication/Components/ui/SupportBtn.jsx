import { Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { IconMessageReport, IconBrandWhatsapp ,IconMail, IconPhone } from '@tabler/icons-react';
import { Label } from "@/components/ui/label";

export default function SupportBtn(){
    return(
        <>
        <Dialog>
            <DialogTrigger asChild>
                <Button size="lg">
                    <IconMessageReport />Contact Support
                </Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                    Contact Us
                </DialogTitle>
                <div className="overflow-y-auto">
                    <DialogDescription asChild>
                    <div className="px-6 py-4">
                        <div>
                            <Label>Whatsapp</Label>
                            <button
                               className="flex items-center text-white font-text text-lg gap-2 w-full py-3 px-2 border border-input bg-white rounded-md hover:shadow-md hover:bg-white-light transition-all duration-200 ease-in"
                                onClick={() =>
                                window.open("https://wa.me/254747180969", "_blank")
                                }
                             style={{backgroundColor: '#075E54'}}
                            >
                                <IconBrandWhatsapp size={48}/>
                                0747180969
                            </button>

                        </div>
                        <div className="py-3">
                            <Label>Call</Label>
                            <button
                             className="flex bg-primary items-center text-white font-text text-lg gap-2 w-full py-3 px-2 border border-input  rounded-md hover:shadow-md hover:bg-secondary transition-all duration-200 ease-in"
                                onClick={() => (window.location.href = "tel:+254747180969")}
                            >
                                <IconPhone size={48} />
                                0747180969
                            </button>
                        </div>
                        <div>
                            <Label>Email</Label>
                            <button
                                className="flex bg-primary items-center text-white font-text text-lg gap-2 w-full py-3 px-2 border border-input rounded-md hover:shadow-md hover:bg-secondary transition-all duration-200 ease-in"
                                onClick={() => (window.location.href = "mailto:info@disqav.com")}
                            >
                                <IconMail size={48} />
                                info@disqav.com
                            </button>
                        </div>
                    </div>
                    </DialogDescription>
                    <DialogFooter className="px-6 pb-6 sm:justify-start">
                    
                    </DialogFooter>
                </div>
                </DialogHeader>
            </DialogContent>
        </Dialog>
        </>
    )
}