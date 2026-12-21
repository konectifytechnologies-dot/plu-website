import {  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow, } from "@/components/shadcn-ui/table"
import { useDisclosure, useInputState } from "@mantine/hooks"
import { Spinner } from "@/components/ui/spinner"
import {  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger, } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { IconUser, IconPencil, IconPhoto, IconTrash } from "@tabler/icons-react"
import ChangeImage from "@/Features/Sections/Editor/Components/ChangeImage"
import { Button } from "@/components/ui/button"
import TextInput from "@/components/ui/textinput"
import { useState } from "react"
import Submitbtn from "@/components/reusable/submitbtn"
import { useQueryClient } from "@tanstack/react-query"
import Notiflix from "notiflix"
import { Checkbox } from "@/components/ui/checkbox"
import useQueryParams from "@/hooks/useSearchParams"

export default function AuthorList({authors}){
  const {params} = useQueryParams
  const queryClient = useQueryClient()
  //const {siteid} = router.query;
  const [ids, setIds] = useState([])
  const [loading, setLoading] = useState(false)
  const toggleId = (id) => {
      setIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      )
  }

    const toggleAll = () => {
      if (ids.length === authors.length) {
        setIds([]) // unselect all
      } else {
        setIds(authors.map((a) => a.id)) // select all
      }
    }

    const isChecked = (id) => ids.includes(id)
    const isAllSelected = authors.length > 0 && ids.length === authors.length
    const hasIds = ids.length >= 1;

    const deleteAuthor = async(delIds)=> {
       try{
          setLoading(true)
          const params = {ids:delIds ? delIds : ids}
          const url = '/api/delete/authors';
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
          {hasIds && <div className="py-4">
          <Label>{ids.length} Selected</Label> 
          <br />
          <Button variant="destructive" onClick={()=>deleteAuthor(null)}>
            {loading ? <><Spinner size="sm" className="bg-black dark:bg-white" />Deleting...</> : <><IconTrash />Delete Selected Authors</>}
          </Button>
          </div> }
          <Table>
            <TableHeader>
                <TableRow className="hover:bg-transparent">
                    <TableHead>
                      <Checkbox
                          id="select_all"
                          checked={isAllSelected}
                          onCheckedChange={toggleAll}
                      />
                    </TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
              {authors.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                      <Checkbox
                        id={`author-${item.id}`}
                        checked={isChecked(item.id)}
                        onCheckedChange={() => toggleId(item.id)}
                      />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <img
                        className="rounded-full w-12 h-12 object-cover object-top"
                        src={item.avatar}
                        width={40}
                        height={40}
                        alt="author image"
                      />
                      <div>
                        <div className="font-medium">{item.name}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell className="text-right">
                    <div>
                      <EditAuthor {...item} />
                      <Button variant="ghost" type="button" onClick={()=>deleteAuthor([item.id])}>
                        {loading ? <><Spinner size="sm" className="bg-black dark:bg-white" /></> : <IconTrash className="text-destructive" />}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody> 
          </Table>
        </>
    )
}

const EditAuthor = ({id, name:author, bio:content, email:mail, avatar:img})=> {
  const router = useRouter();
  const {siteid} = router.query;
  const queryClient = useQueryClient()
  const [opened, handlers] = useDisclosure(false);
  const [avatar, setAvatar] = useState(img);
  const [value, setValue] = useState(content)
  const [name, setName] = useInputState(author)
  const [email, setEmail] = useInputState(mail)
  const [loading, setLoading] = useState(false);

   const handleSelect = (img)=> {
        setAvatar(img.file_path);
  }

  const editAuthor = async()=> {
    setLoading(true)
      try{
        const url = `/api/patch/author?id=${id}`;
        const params = {
          name,
          email,
          avatar,
          bio:value
        }
        const data = await sendFormData(params, url, 'POST')
        console.log(data);
        if(data.code === 3){
          setLoading(false);
          Notiflix.Notify.failure(`${data.error}`)
        }else{
          setLoading(false);
          Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
          queryClient.invalidateQueries(['authors', {id:siteid}])
          handlers.toggle()
        }


      }catch(error){
          console.log(error.message)
      }
  }

  return(
    <>
      <Dialog open={opened} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger asChild>
              <Button variant="ghost"><IconPencil /></Button>
            </DialogTrigger>
            <DialogContent className="flex flex-col gap-0 p-0 sm:max-h-[min(640px,80vh)] sm:max-w-lg [&>button:last-child]:top-3.5">
              <DialogHeader className="contents space-y-0 text-left">
                <DialogTitle className="border-b px-6 py-4 text-base">
                  Edit {name} Details
                </DialogTitle>
                <div className="overflow-y-auto">
                  <DialogDescription asChild>
                    <div className="px-6 py-4">
                      {avatar && (
                          <img
                              className="ring-background rounded-full ring-2 w-32 h-32 object-cover object-top"
                              src={avatar}
                              width={80}
                              height={80}
                              alt="Avatar 01"
                          />
                      )}
                      <br />
                      <ChangeImage handleSelect={handleSelect}>
                          <Button><IconPhoto /> Change Author Picture</Button>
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
                      <Submitbtn text="Save Changes" type="button" btnfn={editAuthor} loading={loading} />
                    </div>
                  </DialogDescription>
                </div>
              </DialogHeader>
            </DialogContent>
          </Dialog>

    </>
  )
}