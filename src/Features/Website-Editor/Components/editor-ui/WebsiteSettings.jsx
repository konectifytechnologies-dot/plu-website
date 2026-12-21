import { Dialog, DialogContent,DialogDescription,DialogHeader,DialogTitle,DialogTrigger,} from "@/components/ui/dialog";
import { useDisclosure } from "@mantine/hooks";
import { Settings  } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSnapshot } from "valtio";
import { queryParamsStore } from "@/stores/queryParamsStore";

export default function WebsiteSettings(){
    const params = useSnapshot(queryParamsStore)
    const {siteid} = params?.state;
    const [open, handlers] = useDisclosure(false)
    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild>
                    <button className={cn('flex items-center flex-col py-1 text-blue-200 hover:bg-green-200 hover:text-blue-900 hover:rounded-md')}>
                        <Settings  size={24} />
                        <span className="font-text text-sm">Settings</span>
                    </button>
                </DialogTrigger>
                <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
                    <DialogHeader className="contents space-y-0 text-left">
                        <DialogTitle className="border-b px-6 py-4 text-base">Website Settings</DialogTitle>
                        <div className="overflow-y-auto">
                            <DialogDescription asChild>
                                
                            </DialogDescription>
                        </div>
                    </DialogHeader>
                    
                </DialogContent>
            </Dialog>
        </>
    )
}