import { useNavigate } from "react-router"
import { useState } from "react"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import Submitbtn from "../reusable/submitbtn"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { IconEyeOff } from "@tabler/icons-react";
import { useSearchParams } from "react-router"
import axios from "@/lib/axios"

export default function ResetPasswordForm(){
    const [params] = useSearchParams()
    const navigate = useNavigate()
    const token = params.get('token')
    const email = params.get('email')
    const [password, setPassword] = useState('')
    const [password_confirmation, setPasswordconfirmation] = useState('')
    const [isVisible, setIsVisible] = useState(false)
    const toggleVisibility = () => setIsVisible((prevState) => !prevState)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const handleChangePassword = async()=> {
        try{
            setLoading(true)
            const params = {
                token,
                email,
                password,
                password_confirmation
            }
            const url = '/api/v2/auth/reset-password'
            const {data} = await axios.post(url, params)
            console.log(data);
            if(data.message){
                navigate('/', { replace: true });
            }

        }catch (error) {
            if (error.response?.status === 404) {
                setLoading(false)
               setError('We could not find this email in our records') 
            }
            setLoading(false)
            console.log(error)
        }
    }
    return(
        <>
            <form>
                {error && <ErrorAlert error={error} />}
                <FieldGroup className='gap-4'>
                    {/* Email */}
                    <Field>
                    <FieldLabel className='leading-5' htmlFor='userEmail'>
                        Password
                    </FieldLabel>
                    <div className="relative">
                        <Input id="password" className="pe-9" value={password} onChange={(e)=> setPassword(e.target.value)} placeholder="Password" type={isVisible ? "text" : "password"}/>
                        <button
                            className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                            type="button"
                            onClick={toggleVisibility}
                            aria-label={isVisible ? "Hide password" : "Show password"}
                            aria-pressed={isVisible}
                            aria-controls="password"
                        >
                        {isVisible ? (<IconEyeOff size={16} aria-hidden="true" />) : (<EyeIcon size={16} aria-hidden="true" />)}
                       </button>
                    </div>
                    </Field>
                    <Field>
                    <FieldLabel className='leading-5' htmlFor='userEmail'>
                        Confirm Password
                    </FieldLabel>
                    <div className="relative">
                        <Input id="password" className="pe-9" value={password_confirmation} onChange={(e)=> setPasswordconfirmation(e.target.value)} placeholder="Password" type={isVisible ? "text" : "password"}/>
                        <button
                            className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                            type="button"
                            onClick={toggleVisibility}
                            aria-label={isVisible ? "Hide password" : "Show password"}
                            aria-pressed={isVisible}
                            aria-controls="password"
                        >
                        {isVisible ? (<IconEyeOff size={16} aria-hidden="true" />) : (<EyeIcon size={16} aria-hidden="true" />)}
                       </button>
                    </div>
                    </Field>
                    <Field>
                        <Submitbtn text="Change Password" type="button" btnfn={handleChangePassword} loading={loading} />

                    </Field>
                </FieldGroup>
            </form>
        </>
    )
}