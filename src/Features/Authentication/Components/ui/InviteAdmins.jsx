import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus, X, ArrowRight } from "lucide-react"
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { TagInput } from "@/components/reusable/taginput";
import Notiflix from "notiflix";
import { useRef } from "react";
import Submitbtn from "@/components/reusable/submitbtn";
import ErrorAlert from "@/components/ui/error_alert";
import {   Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
 } from "@/components/ui/dialog";
import { useDisclosure } from "@mantine/hooks";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";


export default function InviteAdmins(){
    const cancelRef = useRef(null)
    const [emails, setEmails] = useState([])
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const [open, handlers] = useDisclosure(false);

    const setEmailList = (values)=> {
        const isFull = values.length > 4;
        if(!isFull){
            setEmails(values)
        }else{
            setError('You cannot add more than 4 emails')
        }
    }


    const sendInviteEmail = async()=> {
        try{
            setLoading(true)
            const url = '/api/emails/send-admin-invite';
            const params = {
                emails:emails.join(','),
                adminUrl: `https://web.disqav.com/admin-register`
            }
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                'content-type': 'application/json',
                },
                body: JSON.stringify(params)
            })
            const data = await res.json();
            if(data.error){
                setError(data.error)
                setLoading(false)
            }else{
                setLoading(false)
                setEmails([])
                handlers.toggle()
                Notiflix.Notify.success(`Invite emeails sent successfully`, {position: 'center-top'})
            }

        }catch(error){
            console.log(error);
        }
    }

    return(
        <>
            <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                <DialogTrigger asChild> 
                    <Button>
                        <Plus className="-ms-1 opacity-60" size={16} aria-hidden="true" />
                        Invite Admin
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader >
                        <div className="flex items-start justify-between">
                            <div className="max-w-64">
                                <DialogTitle>Invite Admins</DialogTitle>
                                <DialogDescription>
                                    Invite admins by sending them an invite email
                                </DialogDescription>
                            </div>
                         
                        </div>
                    </DialogHeader>
                    <Separator className="my-3" />
                    {error && <ErrorAlert error={error} />}
                    <form action="#">
                        <Label className="py-3">
                            <strong className="block">Invite via Email</strong>
                            <span className="text-muted-foreground">Enter the email address of the persons you want to invite serparated by commas</span>
                        </Label>
                       <TagInput 
                        tags={emails} 
                        setTags={(newTags)=> {
                            setEmailList(newTags)
                        }} 
                        className='sm:min-w-[450px]'
                        placeholder="e.g johndoe@gmail.com" 
                       />
                       {error && <span className="font-text text-sm text-destructive">{error}</span>}
                    </form>
                    <DialogFooter>
                        <DialogClose ref={cancelRef} asChild>
                            <Button type="button" variant="outline" ><X/>Cancel</Button>
                        </DialogClose>
                        <Button
                            type="button"
                            onClick={sendInviteEmail}
                            disable={emails.length < 1}
                            variant={emails.length < 1 ? 'outline' : 'default'}
                            className={cn('', emails.length < 1 && "bg-gray-50 text-muted-foreground")}
                        >
                            {loading ? 
                            <span className="flex items-center gap-2"><Spinner size="sm" className="bg-black dark:bg-white" />Loading</span>
                            :
                            <>
                                <Plus />Invite Admin
                            </>
                            }
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    )
}