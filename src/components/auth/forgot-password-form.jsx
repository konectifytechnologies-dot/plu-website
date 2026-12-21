import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldLabel, FieldGroup } from '@/components/ui/field'
import axios from '@/lib/axios'
import { useState } from 'react'
import { useDisclosure } from '@mantine/hooks'
import Submitbtn from '../reusable/submitbtn'
import {  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger, } from '../ui/alert-dialog'
import ErrorAlert from '../ui/error_alert'


const ForgotPasswordForm = () => {
    const [email, setEmail] = useState('')
    const [loading, setLoading] = useState(false);
    const [opened, handlers] = useDisclosure(false);
    const [error, setError] = useState('')

    const handleForgotpassword = async()=> {
        try{
            setLoading(true)
            const url = '/api/v2/auth/forgot-password';
            const {data} = await axios.post(url, {email})
            if(data.code === 0){
                setLoading(false)
                handlers.toggle()
            }

        }catch (error) {
            if (error.response?.status === 404) {
                setLoading(false)
               setError('We could not find this email in our records') 
            }
            setLoading(false)
            console.log(error.message)
        }
    }
  return (
    <>
    <form>
        {error && <ErrorAlert error={error} />}
        <FieldGroup className='gap-4'>
            {/* Email */}
            <Field>
            <FieldLabel className='leading-5' htmlFor='userEmail'>
                Email address*
            </FieldLabel>
            <Input type='email' id='userEmail' placeholder='Enter your email address' value={email} onChange={(e)=> setEmail(e.target.value)} />
            </Field>
            <Field>
                <Submitbtn text="Send Reset Link" type="button" btnfn={handleForgotpassword} loading={loading} />

            </Field>
        </FieldGroup>
    </form>
    <AlertDialog open={opened} onOpenChange={()=>handlers.toggle()}>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className="hidden">Show Dialog</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Password Reset Link Sent</AlertDialogTitle>
          <AlertDialogDescription>
            Check Your email <strong className='font-sans font-medium text-primary'>{email}</strong> for a password reset link.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  )
}

export default ForgotPasswordForm
