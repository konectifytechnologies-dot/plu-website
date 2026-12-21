import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { X, Mail, UserIcon, Phone } from "lucide-react";
import axios from "@/lib/axios";
import Submitbtn from "@/components/reusable/submitbtn";
import { useFormik } from "formik";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Notiflix from "notiflix";




export default function ChangeProfile({id, name, email, number}){
    const queryClient = useQueryClient()
    const url = `/api/v2/auth/edit/${id}`
    const {mutateAsync:editProfileMutation, isPending} = useMutation({
            mutationFn:async(values)=>await axios.patch(url, {name:values.name, email:values.email, number:values.number}),
            onSuccess:(data)=>{
                console.log(data);
                if(data.code === 3){
                    Notiflix.Notify.failure(`${data.error}`, {position: 'center-top'});
                }else{
                    Notiflix.Notify.success(`${data.message}`, {position: 'center-top'})
                    queryClient.invalidateQueries(['LOGGED_IN_USER'])
                }
                
            }
    })
    
    const formik = useFormik({
        initialValues:{
            name,
            email,
            number,
        },
        onSubmit:editProfileMutation
    });
    return(
        <>
           <form action="#" onSubmit={formik.handleSubmit}>
                <div className="grid grid-cols-2 gap-2">
                    <div className="*:not-first:mt-2">
                        <Label htmlFor="username">Name</Label>
                        <div className="relative">
                            <Input id="username" value={formik.values.name} {...formik.getFieldProps('name')}  className="peer ps-9" placeholder="" type="text" />
                            <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                            <UserIcon size={16} aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                    <div className="*:not-first:mt-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                            <Input id="email" value={formik.values.email} {...formik.getFieldProps('email')}  className="peer ps-9" placeholder="" type="email" />
                            <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                            <Mail size={16} aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="*:not-first:mt-2 my-4">
                        <Label htmlFor="number">Phone Number</Label>
                        <div className="relative">
                            <Input id="number" className="peer ps-9" value={formik.values.number} {...formik.getFieldProps('number')}  placeholder="" type="text" />
                            <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                            <Phone size={16} aria-hidden="true" />
                            </div>
                        </div>
                </div>
                <Submitbtn text="Save Changes" type="submit" loading={isPending} />
           </form>
        </>
    )
}