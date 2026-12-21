import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Shield,
  ShieldCheck,
  Eye,
  Mail,
  Trash2,
  Check,
  X,
  Search,
} from 'lucide-react';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useDisclosure } from '@mantine/hooks';





// Helper to extract initials from a name (e.g. "Alex Morgan" -> "AM")
function getInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}



export default function AccountAdmins() {
  //const [admins, setAdmins] = useState(initialAdmins);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Admin');

    const {data, isPending, isLoading, isError, error} = useQuery({
        queryKey:['ACCOUNT_ADMINS'], 
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/account/admins`)
            return data;
        }, 
    });
    const admins = data?.admins || [];

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    const newAdmin = {
      id: String(Date.now()),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      status: 'pending',
      addedAt: 'Just now',
    };

    //setAdmins((prev) => [newAdmin, ...prev]);
    setInviteEmail('');
    setIsInviteOpen(false);
  };

  const handleRemove = (id) => {
    //setAdmins((prev) => prev.filter((admin) => admin.id !== id));
  };

  const filteredAdmins = data && admins.filter(
    (admin) =>
      admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role) => {
    switch (role) {
      case 'owner':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-purple-200 bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:border-purple-800 dark:text-purple-300 text-xs font-semibold">
            <ShieldCheck className="h-3 w-3" /> Owner
          </span>
        );
      case 'admin':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-blue-200 bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-300 text-xs font-medium">
            <Shield className="h-3 w-3" /> Admin
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-border bg-muted/50 text-muted-foreground text-xs font-medium">
            <Eye className="h-3 w-3" /> Viewer
          </span>
        );
    }
  };

  return (
    <div className="w-full bg-background min-h-screen text-foreground p-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 gap-4 border-b border-border">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-primary font-figtree">Account Team & Admins</h1>
          <p className="text-sm text-muted-foreground mt-0.5 font-figtree">
            Manage administrative permissions and team access for your site builder workspace.
          </p>
        </div>
        <InviteAdmin />
      </div>

      {/* Control Toolbar */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search team member by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-4 rounded-md border border-input bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      {/* Admins Table */}
      <div className="mt-4 border border-border rounded-xl bg-card overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
         {data && <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-muted-foreground text-xs font-medium">
                <th className="py-3 px-4 font-semibold text-foreground">User</th>
                <th className="py-3 px-4 font-semibold text-foreground">Role</th>
                <th className="py-3 px-4">Date Added</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredAdmins.map((admin) => (
                <tr key={admin.id} className="hover:bg-muted/20 transition-colors">
                  {/* User Initials Avatar + Details */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-muted text-foreground flex items-center justify-center font-semibold text-xs border border-border select-none shrink-0">
                        {getInitials(admin.name)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground leading-none">{admin.name}</p>
                        <p className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1">
                          <Mail className="h-3 w-3" /> {admin.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="py-3.5 px-4 whitespace-nowrap">{getRoleBadge(admin.role)}</td>

                  {/* Status */}
                  

                  {/* Added Date */}
                  <td className="py-3.5 px-4 text-xs text-muted-foreground">{admin.created_at}</td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    {admin.role !== 'owner' && (
                      <button
                        onClick={() => handleRemove(admin.id)}
                        className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-muted transition-colors cursor-pointer"
                        title="Remove Admin"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>}
        </div>
      </div>
    </div>
  );
}

const InviteAdmin = ()=> {
    const [open, handlers] = useDisclosure(false);
    const [inviteEmail, setInviteEmail] = useState('')
    return(
        <>
        <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
            <DialogTrigger>
            <button
                className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-xs hover:bg-primary/90 transition-colors cursor-pointer"
            >
                <UserPlus className="h-4 w-4" /> Invite Admin
            </button>
            </DialogTrigger >
            <DialogContent>
                <DialogHeader>
                <DialogTitle>
                    <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        <h2 className="text-lg font-figtree font-semibold text-foreground">Invite Admin</h2>
                    </div>
                </DialogTitle>
                <DialogDescription className="font-figtree">
                    Invite an admin via email.
                </DialogDescription>
                </DialogHeader>
                <div className="-mx-4 no-scrollbar max-h-[50vh] overflow-y-auto px-4">
                    <form action="">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium">Email Address</label>
                            <input
                                type="email"
                                required
                                placeholder="e.g. teammate@company.com"
                                value={inviteEmail}
                                onChange={(e) => setInviteEmail(e.target.value)}
                                className="w-full h-9 rounded-md border border-input bg-transparent px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                            />
                        </div>
                    </form>
                </div>
                <DialogFooter>
                <DialogClose>
                    <button
                        type="button"
                        className="px-4 py-2 rounded-md border border-input text-sm font-medium hover:bg-accent transition-colors"
                    >
                        Cancel
                    </button>
                </DialogClose>
                    <button
                        type="submit"
                        className="px-4 py-2 rounded-md bg-blue-600 text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                        Send Invitation
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
        </>
    )
}