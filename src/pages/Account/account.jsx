import AccountsLayout from "@/components/Layouts/AccountsLayout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shadcn-ui/card"
import { useSession } from "next-auth/react"
import {Avatar, AvatarFallback } from "@/components/shadcn-ui/avatar"
import { abbreviateString } from "@/utils/utilFns"
import { Separator } from "@/components/shadcn-ui/shad-separator"
import { Button } from "@/components/shadcn-ui/button"
import { Trash } from "lucide-react"
import { Label } from "@/components/shadcn-ui/label"
import { Input } from "@/components/shadcn-ui/shad-input"
import Link from "next/link"
import ChangeAccountPassword from "@/Features/Authentication/Components/ui/ChangeAccountPassword"
import { useQuery,useQueryClient } from "@tanstack/react-query"
import ChangeProfile from "@/Features/Authentication/Components/ui/ChangeProfile"
import DataLoader from "@/components/Loaders/DataLoader"

async function getUser(){
    try{
        const url = '/api/auth/user';
        const data = await fetch(url);
        const user = await data.json();
        return user;

    }catch(error){
        return {error:error.message, code:3}
    }
}

export default function Account(){
    const queryClient = useQueryClient()
    const {data:session, status} = useSession();
    const initials = session && abbreviateString(session?.name)
    const {data:user, isPending, isLoading, isError, error} = useQuery({
            queryKey:['user'], 
            queryFn:getUser,
            initialData:()=>{
                return queryClient.getQueryData(['user,']);
            }
    });


    return(
        <AccountsLayout>
            <>
                {session &&
                    <Card className="w-[350px] mb-4">
                        <CardContent className="py-2 flex items-center gap-2">
                            <Avatar className="h-16 w-16 rounded-full gap-2 ">
                                <AvatarFallback className="rounded-full bg-sky-50 text-primary">{initials}</AvatarFallback>
                            </Avatar>
                            <div className="py-2">
                                <h3>{session.name}</h3>
                                <p className="text-muted-foreground font-normal whitespace-break-spaces">
                                    {session.email} 
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                }
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Info</CardTitle>
                    </CardHeader>
                    <Separator className="my-3" />
                    <CardContent>
                        {isLoading && <DataLoader />}
                        {user && <ChangeProfile {...user} />}
                    </CardContent>
                </Card>
                <Card className="mt-4">
                    <CardHeader>
                        <CardTitle>Password</CardTitle>
                    </CardHeader>
                    <Separator className="my-3" />
                    <CardContent>
                        <div className="*:not-first:mt-2">
                            <Label htmlFor="account_password">Account Password</Label>
                            <div className="flex gap-2">
                                <Input id="account_password" className="flex-1"  placeholder="....." type="password"   />
                                <ChangeAccountPassword />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="mt-4">
                    <CardHeader>
                        <CardTitle>Close Your Account</CardTitle>
                    </CardHeader>
                    <Separator className="my-3" />
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <p className="text-muted-foreground font-normal max-w-96 whitespace-break-spaces">
                                To close your account, you will need to transfer any domains connected to your account first
                            </p>
                            <Button variant="destructive" asChild>
                                <Link href="/close-account">
                                    <Trash />
                                    Delete Account
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </>
        </AccountsLayout>
    )
}