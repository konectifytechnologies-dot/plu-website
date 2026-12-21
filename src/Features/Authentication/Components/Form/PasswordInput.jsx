import { useToggle } from '@mantine/hooks';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon } from "lucide-react";


export default function PasswordInput({formik, showConfirmPass=false}){
    const [passType, toggle] = useToggle(['password', 'text']);



    return(
        <>
            <div className="*:not-first:mt-2">
                <Label htmlFor="pass">Password</Label>
                <div className="relative">
                    <Input
                        id="pass"
                        className="pe-9"
                        placeholder="Password"
                        type={passType}
                        {...formik.getFieldProps('password')}
                    />
                    <button
                        className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                        type="button"
                        onClick={toggle}
                        aria-label={passType === 'text' ? "Hide password" : "Show password"}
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
            {showConfirmPass && 
            <div className="*:not-first:mt-2 mt-2">
                <Label htmlFor="confirm_pass">Confirm Password</Label>
                <div className="relative">
                    <Input
                        id="confirm_pass"
                        className="pe-9"
                        placeholder="Password"
                        type={passType}
                        {...formik.getFieldProps('confirmPassword')}
                    />
                    <button
                        className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                        type="button"
                        onClick={toggle}
                        aria-label={passType === 'text' ? "Hide password" : "Show password"}
                        aria-controls="password"
                    >
                    {passType === 'text' ? (
                        <EyeOffIcon size={16} aria-hidden="true" />
                    ) : (
                        <EyeIcon size={16} aria-hidden="true" />
                    )}
                    </button>
                </div>
                {formik.errors.confirmPassword && formik.touched.confirmPassword  && <p className="text-destructive mt-2 text-xs" role="alert" aria-live="polite">Passwords do not match</p>}
            </div>
            }
             
        </>
    )
}