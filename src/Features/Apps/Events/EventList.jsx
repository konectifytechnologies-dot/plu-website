import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Ticket,
  Plus,
  Search,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  LayoutGrid,
  List,
  Clock,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router";
import useQueryParams from "@/hooks/useSearchParams";

// --- Types ---


export function EventsDashboard({events = []}) {
  const {params} = useQueryParams()
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");

  // Filter events by title/location and status
  const filteredEvents = events.filter((evt) => {
    const matchesSearch =
      evt.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchTerm.toLowerCase());
    /*const matchesStatus =
      statusFilter === "all" || evt.status === statusFilter;*/
    return matchesSearch;
  });

  /*const getStatusBadge = (status) => {
    switch (status) {
      case "published":
        return (
          <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 font-semibold text-[10px]">
            ● Published
          </Badge>
        );
      case "draft":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-[10px]">
            Draft
          </Badge>
        );
      case "completed":
        return (
          <Badge variant="outline" className="bg-slate-100 text-slate-600 border-slate-200 text-[10px]">
            Completed
          </Badge>
        );
    }
  };*/

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-xl font-bold font-figtree text-slate-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" /> Event Manager
          </h1>
          <p className="text-xs font-figtree text-slate-500 mt-1">
            Manage your scheduled events, agendas, and ticket tiers.
          </p>
        </div>


          <Button
            asChild
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 h-10 rounded-xl shadow-xs transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <Link to={`/events/add-event?siteid=${params?.siteid}&app_id=${params?.app_id}`}>
                <Plus className="w-3.5 h-3.5 mr-1" /> Create Event
              </Link>
          </Button>
        
      </div>

      {/* Filter and View Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search events or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 h-9 text-xs bg-white border-slate-200"
          />
        </div>

        {/* Status Filters & View Switcher */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-3">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            {["all", "published", "draft", "completed"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1 rounded-lg font-medium capitalize transition-all cursor-pointer ${
                  statusFilter === st
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {filteredEvents.length === 0 ? (
        /* Empty State */
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-300">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">No events found</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            {searchTerm
              ? "No events match your search query."
              : "Get started by creating your first event to publish tickets and agendas."}
          </p>
          
            <Button
              variant="outline"
              size="sm"
              asChild
              className="mt-4 text-xs font-semibold text-blue-600 border-blue-200 hover:bg-blue-50 cursor-pointer"
            >
              <Link to={`/events/add-event?siteid=${params?.siteid}&app_id=${params?.app_id}`}>
                <Plus className="w-3.5 h-3.5 mr-1" /> Create Event
              </Link>
            </Button>
        
        </div>
      ) : (
        /* List Layout */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100 shadow-2xs">
          {filteredEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-slate-900 shrink-0 overflow-hidden flex items-center justify-center text-white">
                  {evt.poster_image ? (
                    <img src={evt.poster_image} alt={evt.title} className="w-full h-full object-cover" />
                  ) : (
                    <Calendar className="w-5 h-5 text-slate-400" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 truncate">{evt.name}</h4>
                    {/*getStatusBadge(evt.status)*/}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {new Date(evt.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {evt.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0">
                
                <div className="flex items-center gap-1">
                    <Button
                      asChild
                      className="bg-blue-600 text-white font-figtree"
                    >
                      <Link to={`/events/add-event?siteid=${params?.siteid}&app_id=${params?.app_id}&event_id=${evt.id}&currentStep=event`}>
                        <Edit className="w-3.5 h-3.5" /> Edit Event
                      </Link>
                      
                    </Button>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// DEMO / INTEGRATION USAGE EXAMPLE
// ==========================================
export default function EventsDashboardDemo() {
  const {params} = useQueryParams()
  const [page, setPage] = useState(1);
  const sampleEvents = [
    {
      id: "evt-1",
      title: "Tech Innovators Summit 2026",
      description: "Join tech leaders to discuss AI, Web3, and future cloud scaling architecture.",
      status: "published",
      startDate: "2026-11-15T09:00:00Z",
      location: "Nairobi Convention Center",
      ticketCount: 3,
      currencySymbol: "KSh",
      minPrice: 2500,
    },
    {
      id: "evt-2",
      title: "Shop Builder Developer Workshop",
      description: "Hands-on session building widgets, custom event flows, and storefront APIs.",
      status: "draft",
      startDate: "2026-12-01T14:00:00Z",
      location: "Online / Zoom",
      ticketCount: 1,
      currencySymbol: "KSh",
      minPrice: 0,
    },
  ];

  const { data, isLoading, isError } = useQuery({
    queryKey: ['WEBSITE_EVENTS', { id:params?.siteid, page}],
    queryFn: async () => {
      const {data} = await axios.get(`/api/v2/website/events/${params?.siteid}?page=${page}`)
      return data;
    },
  });
  const events = data?.data;

  return (
    <div className="my-3 bg-slate-100 p-8">
      <div>
        {data && <EventsDashboard
          events={events}
          onAddEvent={() => alert("Open Multi-step Event Wizard")}
          onManageTickets={(evt) => alert(`Manage tickets for ${evt.title}`)}
          onEditEvent={(evt) => alert(`Edit ${evt.title}`)}
          onDeleteEvent={(id) => alert(`Delete event ID: ${id}`)}
        />}
      </div>
    </div>
  );
}