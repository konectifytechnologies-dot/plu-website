import { useDisclosure } from "@mantine/hooks";
import Notiflix from "notiflix";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "../ui/button";
import { Trash, X } from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "@/lib/axios";
import { AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger, } from "../ui/alert-dialog";
import { IconTrash, IconX } from "@tabler/icons-react";
import { Spinner } from "../ui/spinner";

export default function DeleteItems({ids, url, fullwidth=false, label="Delete", setIds=null, title, size='default', btntitle, text, query, btn}){
    const queryClient = useQueryClient()
    const [opened, {close, open}] = useDisclosure(false);
    const [loading, setLoading] = useState(false);

    async function deleteitem(){
        try{
            console.log(ids);
            setLoading(true)
            const {data} = await axios.delete(url, {data: {ids}});
            console.log(data);
            if(data.code === 3){
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }else{
                Notiflix.Notify.success(`${data.message}`, {position: 'center-top'});
                setLoading(false)
                close()
                queryClient.invalidateQueries(query);
                setIds && setIds([])
            } 

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
            
            <AlertDialog>
                <AlertDialogTrigger asChild>
                   {btn ? 
                    <Button type="button" variant="destructive" size={size} className={cn("flex items-center gap-2", fullwidth && 'w-full')} onClick={open}>
                        <Trash size={18}/>
                        <span>{label}</span>
                    </Button> : 
                    <ActionIcon onClick={open} color="red" variant="subtle"><Trash color="#d36940" /></ActionIcon> 
                    }
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {text}
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel><IconX />Cancel</AlertDialogCancel>
                   
                        <Button type="button" variant="destructive" onClick={deleteitem} className="flex font-figtree text-sm font-medium items-center gap-2" >
                        {loading ? 
                            <><span className="flex  items-center gap-2">Deleting <Spinner /></span></>
                            :
                            <>
                                <Trash />
                                <span>Yes, Delete</span>
                            </>
                        }
                        </Button>
                    
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/*<Modal opened={opened} onClose={close}  title={title} className="z-50">
                <Alert variant="light" color="red" title={title} icon={icons.error}>
                    <p className="text-sm font-medium text-slate-600">{text}</p>
                </Alert>
                <Space h="md" />
                <div className="flex items-center gap-2">
                    <Button onClick={close} className="flex items-center gap-2">
                        <X/>
                        <span>No, Cancel</span>
                    </Button>
                    <Button type="button" variant="destructive" onClick={deleteitem} className="flex items-center gap-2" >
                        {loading ? 
                            <><span className="flex items-center gap-2">Deleting <Loader type="dots" color="green" /></span></>
                            :
                            <>
                                <Trash />
                                <span>Yes, Delete</span>
                            </>
                        }
                    </Button>
                </div>
            </Modal>*/}

        </>
    )
}