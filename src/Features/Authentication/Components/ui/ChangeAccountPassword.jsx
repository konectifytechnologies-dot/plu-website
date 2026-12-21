import { AlertDialog, AlertDialogCancel,AlertDialogContent,AlertDialogDescription,AlertDialogFooter,AlertDialogHeader,AlertDialogTitle,AlertDialogTrigger, } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Submitbtn from "@/components/reusable/submitbtn";
import { useRef } from "react";
import { useSetState } from "@mantine/hooks";
import {  Mail, } from "lucide-react"
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";
import SuccessAlert from "@/components/ui/successalert";
import ErrorAlert from "@/components/ui/error_alert";
import axios from "@/lib/axios";
import { useLocation } from "react-router";
 

export default function ChangeAccountPassword(){
    const router = useLocation();
    const path = router.pathname;
    const isLoginPage = path.includes('/login');
    const [loginState, setLoginState] = useSetState({loading:false, error:false, success:false})
    const emailRef = useRef(null)

    const editEmail = async()=> {
        try{
            setLoginState({loading:true})
            const url = '/api/auth/reset-password'
            const {data} = await axios.post({email:emailRef.current.value}, url, 'POST');
            console.log(data);
            if(data.error){
                setLoginState({loading:false, error:data.error})
                emailRef.current.focus()
            }else{
                setLoginState({loading:false, success: `An email with password reset instructions has been sent to your email ${emailRef.current.value}`})
                const timer = setTimeout(() => {
                    signOut()
                  }, 8000); 
            }

        }catch(error){
            console.log(error.message)
        }
    }

    return(
        <>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
                        {isLoginPage ? 'Forgot Password?' : 'Change Password'}                        
                    </a>
                </AlertDialogTrigger>
                <AlertDialogContent className="max-w-112.5">
                    <AlertDialogHeader>
                        <div className="flex items-start justify-between">
                            <div>
                                <AlertDialogTitle>Change Account Password</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Change your account password below
                                </AlertDialogDescription>
                            </div>
                            <AlertDialogCancel className="border-none shadow-none" asChild>
                                <Button type="button" variant="ghost"><X/></Button>
                            </AlertDialogCancel>
                        </div>
                    </AlertDialogHeader>
                    <Separator className="my-3" />
                    <div>
                        {loginState.error && <ErrorAlert error={loginState.error} />}
                        {loginState.success && <SuccessAlert message={loginState.success} />}
                        <div className="*:not-first:mt-2 py-4">
                            <Label htmlFor="email">Enter your Email Address</Label>
                            <div className="relative">
                                <Input id="email" className="peer ps-9" ref={emailRef} placeholder="email address" type="email" />
                                <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                    <Mail size={16} aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel asChild>
                            <Button type="button" variant="outline"><X/>Cancel</Button>
                        </AlertDialogCancel>
                        <Submitbtn text="Reset Password" type="button" loading={loginState.loading} btnfn={editEmail} />
                    </AlertDialogFooter>
                </AlertDialogContent>
                
            </AlertDialog>
        </>
    )
}