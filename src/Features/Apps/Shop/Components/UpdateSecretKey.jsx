import { Button } from "@/components/ui/button"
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
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axios from "@/lib/axios"
import { useState } from "react"
import { Eye, EyeOff } from 'lucide-react';
import Submitbtn from "@/components/reusable/submitbtn"
import Notiflix from "notiflix"
import { useDisclosure } from "@mantine/hooks"

export default function ChangeSecretKey({method}){
    const [key, setKey] = useState('')
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [open, handlers] = useDisclosure(false);

    const updatekey = async()=> {
        try{
            setLoading(true)
            const url = `/api/v2/payment_method/secret_key/${method.id}`
            const {data} = await axios.patch(url, {secret_key:key})
            console.log(data);
            if(data.code === 3){
                setLoading(false)
                setError(data.error)
            }else{
                setLoading(false)
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                handlers.close()

            }

        }catch(error){
            console.log(error);
        }
    }
    
    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline" className="font-figtree text-sm">Change Secret Key</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>Update Secret Key</DialogTitle>
                    <DialogDescription>
                    </DialogDescription>
                </DialogHeader>
                    <Field>
                    <FieldLabel htmlFor="input-demo-api-key">Secret Key</FieldLabel>
                    <div className="relative flex items-center">
                        <Input
                            id="input-demo-api-key"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="sk-..."
                            className="pr-10"
                            value={key}
                            onChange={(e)=> setKey(e.target.value)}
                        />
                        <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-0 h-full px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-transparent"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                        {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                        ) : (
                            <Eye className="h-4 w-4" />
                        )}
                        </Button>
                    </div>
                    <FieldDescription>
                        Your Secret key is encrypted and stored securely.
                    </FieldDescription>
                    </Field>
                <DialogFooter>
                    <DialogClose render={<Button variant="outline">Cancel</Button>} />
                    <Submitbtn text="Update Key" type="button" btnfn={updatekey} loading={loading} />
                </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
        </>
    )
}