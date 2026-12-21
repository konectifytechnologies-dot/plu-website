import { useState } from "react";
import { EyeIcon , EyeOffIcon } from "lucide-react";
import {  useToggle, useSetState } from "@mantine/hooks";
import {  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,  } from "../ui/card";
  import { Input } from "../ui/input";
  import { Label } from "../ui/label";
  import ErrorAlert from "../ui/error_alert";
import Submitbtn from "../reusable/submitbtn";
import { Button } from "../ui/button";
import { Link } from "react-router";
import axios from "@/lib/axios";
import { getLoggedInUser, csrf } from "@/lib/auth";
import { useNavigate } from "react-router";
import { userStore } from "@/stores/userStore";


export default function LoginForm(){
    const navigate = useNavigate();
    const [error, setError] = useState(false)
    const [values, setValues] = useSetState({email:'', password: ''});
    const [passType, toggle] = useToggle(['password', 'text'])
    const [loading, setLoading]=useState(false)

    
    const handleLogin = async()=> {
        try{
            setLoading(true)
            await csrf();
            await axios.post('/api/v2/auth/session/login', values)
            const user = await getLoggedInUser();
            if(user.id){
                userStore.user = user;
                userStore.account = user.account
                navigate(`/account?account=${user.account}`)
            }
        }catch (error) {
            if (error.response?.status === 422) {
                setLoading(false)
               setError('Incorrect Password or Email, Please check and try again') 
            }
            setLoading(false)
            console.log(error.message)
        }
    }

    return(
        <>
<div className="flex flex-col gap-4">
                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-xl flex justify-center items-center flex-col">
                            <div className="bg-white grid place-items-center w-24 h-24 border border-input rounded-full ">
                                <img src="/DISQAV.svg" className="w-[150px]" />
                            </div>
                            Welcome Back
                        </CardTitle>
                        <CardDescription>
                            Log in to your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div>
                             <div className="grid gap-6">
                                  {error && <ErrorAlert error={error} />}
                                  <form action="#" className="grid gap-6">
                                        <div className="grid gap-3">
                                            <Label htmlFor="email">Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="m@example.com"
                                                value={values.email}
                                                onChange={(e)=> setValues({email:e.target.value})}
                                                required
                                            />
                                        </div>
                                        <div className="grid gap-3">
                                            <div className="flex items-center justify-between">
                                                <Label htmlFor="password">Password</Label>
                                                <Link to="/forgot-password">Forgot Password ?</Link>
                                                
                                            </div>
                                            <div className="*:not-first:mt-2">
                                                <div className="relative">
                                                    <Input
                                                        id="password"
                                                        className="pe-9"
                                                        placeholder="Password"
                                                        value={values.password}
                                                        onChange={(e)=> setValues({password:e.target.value})}
                                                        type={passType}
                                                    />
                                                    <button
                                                        className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                                        type="button"
                                                        onClick={toggle}
                                                        aria-controls="password"
                                                    >
                                                    {passType === 'text' ? (
                                                        <EyeOffIcon size={16} aria-hidden="true" />
                                                    ) : (
                                                        <EyeIcon size={16} aria-hidden="true" />
                                                    )}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                        <Submitbtn text="Login" type="button" btnfn={handleLogin} fullwidth={true} size="md"  loading={loading} />
                                   </form>
                                   <div>
                                    <Button variant="ghost" className="w-full" asChild>
                                        <Link to="/forgot-password">Forgot Password ?</Link>
                                    </Button>
                                   </div>
                                    <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                        <span className="bg-card text-muted-foreground relative z-10 px-2">
                                            New To DISQAV
                                        </span>

                                  </div> 
                                  <Button variant="outline" asChild>
                                     <Link to="/register">Register</Link>
                                  </Button>                   
                             </div>
                            
                        </div>
                    </CardContent>
                </Card>
                <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                    By clicking continue, you agree to our <a href="https://www.disqav.com/terms" className="text-primary font-medium">Terms of Service</a>{" "}
                    and <a href="https://www.disqav.com/privacy-policy" className="text-primary font-medium">Privacy Policy</a>.
                </div>
             </div>
        </>
    )
}