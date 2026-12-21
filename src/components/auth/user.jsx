import axios from "@/lib/axios";
import { CircleCheck, ChevronDownIcon } from "lucide-react"
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Popover, PopoverContent, PopoverTrigger,  } from "../ui/popover";
import { useQuery } from "@tanstack/react-query";
import { getLoggedInUser } from "@/lib/auth";
import { abbreviateString } from "@/lib/utilFns";
import { userStore } from "@/stores/userStore";
import { useNavigate } from "react-router";

export default function User(){
    const navigate = useNavigate()
    const {data:accounts, isPending, isLoading, isError, error} = useQuery({
        queryKey:['USER_ACCOUNTS'], 
        queryFn: async()=> {
            const {data} = await axios.get('/api/v2/user/accounts')
            return data;
        }, 
    });
   
    const logOut = async()=> {
      //await csrf()
      const {data} = await axios.post('/api/v2/session/logout')
      console.log(data);
      //await csrf()
      navigate('/')
    } 

    return(
        <>
            <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <UserProfile />
                </Button>
            </PopoverTrigger>
            <PopoverContent>
              <div>
                <Label className="uppercase text-muted-foreground text-xs px-2">My Workspaces</Label>
                {accounts && <ul>
                  {accounts.map((item)=>{
                    //const isActive = item.id === account
                     return(
                        <li key={item.id}  className="hover:bg-white-light text-sm cursor-pointer px-2 py-1 flex items-center gap-2">
                            <Button variant="ghost" type="button" onClick={()=> userStore.setAccountId(item.id)}>
                                {<CircleCheck size={16} />}
                                {item.name}
                            </Button>
                        </li>
                     )
                  })}
                </ul>}
                <Separator className="my-3"/>
                  <Button variant="outline" className="w-full">Create New Workspace</Button>
                <Separator className="my-3"/>
                <Button variant="outline" className="w-full" onClick={logOut} >Log-out</Button>
              </div>
            </PopoverContent> 
        </Popover>
        </>
    )
}

const UserProfile = ()=> {
    const { data: user, isLoading, error } = useQuery({
        queryKey: ["LOGGED_IN_USER"],
        queryFn: getLoggedInUser,
    });
    const initials = user && abbreviateString(user?.name)

    return(
        <>
           
            {user && <div className="flex gap-2 text-left">
                      <Avatar>
                        <AvatarFallback className="bg-blue-900 text-white">{initials}</AvatarFallback>
                      </Avatar>
                      <p className="hidden md:flex flex-col gap-1 items-start"><span>{user.name}</span>  <span>{user.role}</span></p>
                </div>}
            <ChevronDownIcon className="-me-1 opacity-60" size={16} aria-hidden="true" />
        </>
    )
}