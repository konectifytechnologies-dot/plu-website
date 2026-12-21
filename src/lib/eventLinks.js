import {
  Calendar,
  Ticket,
  PlusCircle,
  BarChart3,
  Settings,
  Home,
  Menu,
  Bell,
  Search,
  User,
  LogOut,
  ChevronDown,
  User2,
} from "lucide-react";

const eventLinks = [
  {name: "Home", link: "/events", icon: Home, url:'/events' },
  {name: "Events", link: "/events/all-events", icon: Calendar, url:'/events/all-events'},
  {name: "Create Event", link: "/events/add-event", icon: PlusCircle, url:'/events/add-event' },
  {name: "Tickets", link: "/events/tickets", icon: Ticket, url:'/events/tickets' },
  {name: "Analytics", link: "/events/analytics", icon: BarChart3, url:'/events/analytics' },
  {name: "Settings", link: "/events/settings", icon: Settings, url:'/events/settings' },
  {name:'Customers', link: '/events/customers', icon:User2, url:'/events/customers'}
]

export default eventLinks