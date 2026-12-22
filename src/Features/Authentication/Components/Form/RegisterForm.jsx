import { useFormik } from "formik";
import Notiflix from "notiflix";
import registerValidate from "../../assets/validation/validation";
import { useState } from "react";
import { Label } from "@/components/ui/label";
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { IconEyeOff } from "@tabler/icons-react";
import Submitbtn from "@/components/reusable/submitbtn";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "@/lib/axios";
import { csrf } from "@/lib/auth";
import { getLoggedInUser } from "@/lib/auth";
import { useNavigate } from "react-router";
import { useSearchParams } from "react-router";
import ErrorAlert from "@/components/ui/error_alert";





export default function RegisterForm(){
    const [router] = useSearchParams();
    const account_id = router.get('account_id');
    const navigate = useNavigate()
    const [checked, setChecked] = useState(false);
    const [isVisible, setIsVisible] = useState(false)
    const toggleVisibility = () => setIsVisible((prevState) => !prevState)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)

    const handleRegistration = async(values)=> {
        try{
            setLoading(true)
            await csrf();
            const params = {
                name:values.name,
                email:values.email,
                number:values.number,
                role:'agent',
                password:values.password,
                password_confirmation:values.password
            }
            await axios.post('/api/register', params)
            const user = await getLoggedInUser();
            console.log(user);
            if(user.id){
                navigate(`/account/${user.role}/dashboard`)
            }else{
                Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
            }


        }catch (error) {
            
            if (error.response?.status === 422) {
                const errors = error.response.data.errors;
                const firstError = Object.values(errors)[0][0];
                setError(firstError)
               //setError('Incorrect Password or Email, Please check and try again') 
               //Notiflix.Notify.failure('Incorrect Password or Email, Please check and try again', {position: 'center-top'});
               setLoading(false)
            }
            console.log(error);
            setLoading(false)
        }
    }
  

    const formik = useFormik({
        initialValues:{
            name:"",
            email:"",
            number:"",
            password:"",
            confirmPassword:''
        },
        validate:registerValidate,
        onSubmit:handleRegistration
    });
    return( 
        <>

                <form action="#" onSubmit={formik.handleSubmit} className="my-8">
                    {error && <ErrorAlert error={error} />}
                    <div className="py-4">
                        <Label className="font-figtree py-2">Full Name</Label>
                        <input
                            type="text"
                            required
                            value={formik.values.name} 
                            {...formik.getFieldProps('name')}
                            placeholder="e.g John Doe"
                            className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                        />
                        {formik.errors.name && formik.touched.name  &&
                            <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">{formik.errors.name}
                        </p>} 
                    </div>
                    <div>
                        <Label className="font-figtree">Email Address</Label>
                        <input
                            type="email"
                            required
                            value={formik.values.email} 
                            {...formik.getFieldProps('email')} 
                            placeholder="Email address"
                            className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                        />
                        
                        {formik.errors.email && formik.touched.email  &&
                            <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">{formik.errors.email}
                        </p>} 
                    </div>
                    <div className="py-4">
                        <Label className="font-figtree">Phone Number</Label>
                        <input
                            type="text"
                            required
                            value={formik.values.number} 
                            {...formik.getFieldProps('number')}
                            placeholder="Enter a Valid Phone number"
                            className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                        />
                        {formik.errors.number && formik.touched.number  &&
                            <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">{formik.errors.number}
                        </p>} 
                    </div>

                    <div className="py-4">
                        <Label htmlFor="password" className="font-figtree">Password</Label>
                        <div className="relative">
                            <input
                                type={isVisible ? "text" : "password"}
                                required
                                value={formik.values.password} {...formik.getFieldProps('password')}
                                placeholder="Password"
                                className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                            />
                            
                            <button
                                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                type="button"
                                onClick={toggleVisibility}
                                aria-label={isVisible ? "Hide password" : "Show password"}
                                aria-pressed={isVisible}
                                aria-controls="password"
                            >
                            {isVisible ? (
                                    <IconEyeOff size={16} aria-hidden="true" />
                                ) : (
                                    <EyeIcon size={16} aria-hidden="true" />
                            )}
                            </button>
                        </div>
                        {formik.errors.password && formik.touched.password  &&
                            <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">{formik.errors.password}
                        </p>} 
                    </div>

                    <div className="py-4">
                        <Label htmlFor="password" className="font-figtree">Confirm Password</Label>
                        <div className="relative">
                            <input
                                type={isVisible ? "text" : "password"}
                                required
                                value={formik.values.confirmPassword} 
                                {...formik.getFieldProps('confirmPassword')} 
                                placeholder="Password Confirmation"
                                className="w-full px-5 py-3.5 bg-gray-100/80 border border-transparent rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-base font-medium"
                            />
                            <button
                                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                                type="button"
                                onClick={toggleVisibility}
                                aria-label={isVisible ? "Hide password" : "Show password"}
                                aria-pressed={isVisible}
                                aria-controls="password"
                            >
                            {isVisible ? (
                                    <IconEyeOff size={16} aria-hidden="true" />
                                ) : (
                                    <EyeIcon size={16} aria-hidden="true" />
                            )}
                            </button> 
                        </div>
                        {formik.errors.confirmPassword && formik.touched.confirmPassword  &&
                            <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">{formik.errors.cpassword}
                        </p>} 
                    </div>
                    {/*<div className="flex items-center gap-2 py-4">
                        <Checkbox id="confirm" onChange={(event) => setChecked(event.currentTarget.checked)} />
                        <Label htmlFor="confirm" className="font-figtree">Accept Our <a href="https://disqav.com/terms" target="_blank" className="text-blue-900 font-semibold">Terms & Conditions</a></Label>
                    </div>*/}
                    <Submitbtn text="Create Account" type="submit" fullwidth={true} loading={loading} />
                </form>
        </>
    )
}