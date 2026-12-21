import { useQuery } from "@tanstack/react-query";
import { Table,TableBody,TableCell,TableHead,TableHeader,TableRow } from "@/components/ui/table";
import { Ellipsis } from 'lucide-react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import InviteAdmins from "../Authentication/Components/ui/InviteAdmins";
import axios from "@/lib/axios";
import { abbreviateString } from "@/lib/utilFns";

export default function AdminList(){
    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['ACCOUNT_ADMINS'], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/account/admins`)
            return data;
        }, 
    });
    
    const admins = data?.admins; 

    return(
        <>
            {data && 
                    <div>
                        <div className="bg-white py-2 px-2">
                            <p className="font-medium font-text text-base flex items-center gap-2"><span>{data.admin_number}</span> <span>Admins</span></p>
                        </div>
                        
                        <Table>
                            <TableHeader>
                                <TableRow className="hover:bg-white-light" >
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Date Joined</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            {admins && <TableBody>
                                {admins.map((admin)=>{
                                    const initials = abbreviateString(admin.name)
                                    return(
                                        <TableRow key={admin.id}>
                                           <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar><AvatarFallback className="bg-primary text-white">{initials}</AvatarFallback></Avatar>
                                                <div>
                                                    <div className="font-medium">{admin.name}</div>
                                                </div>
                                            </div>
                                          </TableCell>
                                          <TableCell>{admin.email}</TableCell>
                                          <TableCell>{admin.role}</TableCell> 
                                          <TableCell>{admin.created_at}</TableCell>
                                          <TableCell className="text-right"><Button variant="ghost"><Ellipsis className="text-muted-foreground" /></Button></TableCell>    
                                        </TableRow>
                                    )
                                })}
                            </TableBody>}
                        </Table>
                    </div>}
        </>
    )
}