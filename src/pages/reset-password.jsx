import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import AuthBackgroundShape from "@/components/auth/auth-background-shape"
import ResetPasswordForm from "@/components/auth/reset-password"


export default function ResetPassword(){
    return(
        <>
            <div className='relative flex h-auto min-h-screen items-center justify-center overflow-x-hidden px-4 py-10 sm:px-6 lg:px-8'>
                <div className='absolute'>
                    <AuthBackgroundShape />
                </div>
                    <Card className='z-1 w-full gap-6 py-6 sm:max-w-md'>
                        <CardHeader className='gap-6 px-6'>
                        <div className="bg-white grid place-items-center w-24 h-24 border border-input rounded-full ">
                            <img src="/DISQAV.svg" className="w-[150px]" />
                        </div>

                        <div>
                            <CardTitle className='mb-1.5 text-2xl font-semibold'>Reset Password?</CardTitle>
                            <CardDescription className='text-base'>
                            Create a new password for your account below
                            </CardDescription>
                        </div>
                        </CardHeader>

                        <CardContent className='space-y-4 px-6'>
                        {/* ForgotPassword Form */}
                        <ResetPasswordForm />
                        </CardContent>
                    </Card>
            </div>
        </>
    )
}