import React from "react"
import {
  User,
  Settings,
  Shield,
  LogOut,
  Bell,
  CreditCard,
  Sparkles,
  ChevronDown,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import axios from "@/lib/axios"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router"
import { getLoggedInUser } from "@/lib/auth"


export function UserCard() {
    const navigate = useNavigate()
     const { data: user, isLoading, error } = useQuery({
            queryKey: ["LOGGED_IN_USER"],
            queryFn: getLoggedInUser,
        });
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

   const logOut = async()=> {
        //await csrf()
        const {data} = await axios.post('/api/v2/session/logout')
        console.log(data);
        //await csrf()
        navigate('/')
      } 
  return (
    <>
        {user && (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative flex items-center gap-2 px-2 py-1.5 h-auto hover:bg-accent rounded-full sm:rounded-lg transition-colors"
        >
          {/* User Avatar */}
          <Avatar className="h-8 w-8 border shrink-0">
            <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          {/* User Details (Hidden on mobile, visible on desktop) */}
          <div className="hidden md:flex flex-col text-left leading-none">
            <span className="text-xs font-semibold text-foreground truncate max-w-[120px]">
              {user.name}
            </span>
            <span className="text-[10px] text-muted-foreground mt-0.5 truncate max-w-[120px]">
              {user.email}
            </span>
          </div>

          <ChevronDown className="hidden md:block h-3.5 w-3.5 text-muted-foreground opacity-60" />
        </Button>
      </DropdownMenuTrigger>

      {/* Profile Dropdown Menu */}
      <DropdownMenuContent className="w-56" align="end" forceMount>
        {/* Header Profile Summary */}
        <DropdownMenuLabel className="font-normal p-3">
          <div className="flex flex-col space-y-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold leading-none">{user.name}</p>
              {user.role && (
                <Badge variant="secondary" className="text-[10px] h-4 px-1.5 font-mono">
                  {user.role}
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground leading-none">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {/* Account Quick Links */}
        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer text-xs">
            <User className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Profile Details</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer text-xs">
            <CreditCard className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Billing & Store Plan</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer text-xs">
            <Settings className="mr-2 h-4 w-4 text-muted-foreground" />
            <span>Store Settings</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        {/* Security / System Items */}
        

        <DropdownMenuSeparator />

        {/* Logout Trigger */}
        <DropdownMenuItem
          onClick={logOut}
          className="cursor-pointer text-xs text-destructive focus:text-destructive focus:bg-destructive/10"
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
        )}
    </>
  )
}