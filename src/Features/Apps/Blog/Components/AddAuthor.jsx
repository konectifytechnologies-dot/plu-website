import {  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { useDisclosure, useInputState } from "@mantine/hooks"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/shad-input"
import Submitbtn from "@/components/reusable/submitbtn"
import { Button } from "@/components/ui/button"
import { IconPlus, IconUser} from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { useState } from "react"
import TextInput from "@/components/ui/textinput"
import Notiflix from "notiflix"
import { useQueryClient } from "@tanstack/react-query"

export default function AddAuthor(){
    //const {siteid} = router.query;
    const queryClient = useQueryClient()
    const [opened, handlers] = useDisclosure(false);
    const [avatar, setAvatar] = useState(null);
    const [value, setValue] = useState(null)
    const [name, setName] = useInputState('')
    const [email, setEmail] = useInputState('')
    const [loading, setLoading] = useState(false);

    const handleSelect = (img)=> {
        setAvatar(img.file_path);
    }

    const handleAddAuthor = async()=> {
        try{
            const url  = `/api/post/author?id=${siteid}`;
            const params = {
                name,
                email,
                avatar,
                bio:value
            }
            const data = await sendFormData(params, url, 'POST');
            console.log(data);
            if(data.code === 3){
                setLoading(false);
                Notiflix.Notify.failure(`${data.error}`)
            }else{
                setLoading(false);
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
                queryClient.invalidateQueries(['authors', {id:siteid}])
            }
            
        }catch(error){
            console.log(error.message)
        }
    }
    return(
        <>
    <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
      <DialogTrigger asChild>
        <Button><IconPlus />Add Author</Button>
      </DialogTrigger>
      <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
        <DialogHeader className="contents space-y-0 text-left">
          <DialogTitle className="border-b px-6 py-4 text-base">
            Add Author
          </DialogTitle>
          <div className="overflow-y-auto">
            <DialogDescription asChild>
              <div className="px-6 py-4">
                {avatar && (
                    <img
                        className="ring-background rounded-full ring-2"
                        src={avatar}
                        width={80}
                        height={80}
                        alt="Avatar 01"
                    />
                )}
                <ChangeImage handleSelect={handleSelect}>
                    <Button><IconUser /> Select Author Picture</Button>
                </ChangeImage>
                <div className="py-4">
                    <Label>Author Name</Label>
                    <Input type="text" value={name} onChange={setName} placeholder="e.g John Doe"/>
                </div>
                <div className="py-4">
                    <Label>Author Email</Label>
                    <Input type="email" value={email}  onChange={setEmail} placeholder="e.g johndoe@gmail.com"/>
                </div>
                <div className="py-4">
                    <Label>Author Bio</Label>
                    <TextInput maxLength={300} value={value}  setValue={setValue} />
                </div>
                <Submitbtn text="Add Author" type="button" btnfn={handleAddAuthor} loading={loading} />
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
        </>
    )
}