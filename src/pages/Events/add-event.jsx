import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Calendar,
  ImagePlus,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  DollarSign,
  Loader2,
  Eye,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import EventDetails from "@/Features/Apps/Events/EventDetails";
import { AgendaStep } from "@/Features/Apps/Events/Agendas";
import useQueryParams from "@/hooks/useSearchParams";
import axios from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";
import TicketManager from "@/Features/Apps/Events/TicketManager";
import EventFaqs from "@/Features/Apps/Events/EventFaqs";
import EventSpeaker from "@/Features/Apps/Events/EventSpeakers";
import PublishEvent from "@/Features/Apps/Events/PublishEvent";



// --- Step Components ---

// Step 1: Build Event Page


// Step 2: Add Tickets




// --- Main Multi-Step Event Creator Component ---
export default function CreateEventWizard() {
  const { params, updateParams } = useQueryParams();
  const queryClient = useQueryClient();

  // 1. Defined steps array with string labels
  const steps = [
    { id: 1, label: "event", name: "Build event page", desc: "Add details and let attendees know what to expect" },
    { id: 2, label: "tickets", name: "Add tickets", desc: "Configure paid and free ticket options" },
    { id: 3, label: "agenda", name: "Add Agenda/Itinerary", desc: "Add an itinerary, schedule, or lineup to your event" },
    {id:4, label:'faq', name:'Event FAQ', desc:'Add Event FAQ'},
    {id:5, label:'speaker', name: 'Event Speakers', desc:'Add Event speakers'},
    { id: 6, label: "publish", name: "Publish", desc: "Review configurations and go live" },
  ];

  // 2. Initialize state with string label default ('event')
  const [currentStep, setCurrentStep] = useState("event");
  const [tickets, setTickets] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [speakers, setSpeakers] = useState([])

  // 3. Sync state from URL params using string label
  useEffect(() => {
    if (params?.currentStep) {
      setCurrentStep(params.currentStep);
    }
  }, [params]);

  const { data: event } = useQuery({
    queryKey: ["WEBSITE_EVENT", { id: params?.event_id }],
    queryFn: async () => {
      const { data } = await axios.get(`/api/v2/website/event/${params?.event_id}`);
      return data;
    },
    enabled: !!params?.event_id,
  });

  useEffect(() => {
    if (event) {
      setTickets(event.tickets || []);
      setSchedules(event.schedules || []);
      setFaqs(event.faqs)
      setSpeakers(event.speakers)
    }
  }, [event]);

  // Helper index lookups to preserve completion tracking (e.g. step 3 > step 1)
  const activeStepIndex = steps.findIndex((s) => s.label === currentStep);

  return (
    <div className="min-h-screen bg-muted/10 flex flex-col">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 max-w-7xl w-full mx-auto">
        {/* Left Sidebar Wizard Nav */}
        <aside className="md:col-span-3 border-r p-6 bg-background space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Steps
            </p>
            <div className="space-y-1">
              {steps.map((step, index) => {
                const isActive = currentStep === step.label;
                const isCompleted = activeStepIndex > index;
                const isFirstStep = step.label === "event";

                return (
                  <button
                    key={step.label}
                    disabled={!isFirstStep && !params?.event_id}
                    onClick={() => updateParams({ currentStep: step.label })}
                    className={cn(
                      "w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors hover:bg-muted/50",
                      isActive && "bg-blue-50 border-blue-600",
                      !isFirstStep &&
                        !params?.event_id &&
                        "cursor-not-allowed bg-muted/50 opacity-60"
                    )}
                  >
                    <div className="mt-0.5">
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                      ) : (
                        <div
                          className={`h-5 w-5 rounded-full border-2 flex items-center justify-center text-xs ${
                            isActive
                              ? "border-primary text-primary font-bold"
                              : "border-muted-foreground text-muted-foreground"
                          }`}
                        >
                          {step.id}
                        </div>
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          isActive
                            ? "font-semibold text-foreground"
                            : "text-muted-foreground"
                        }`}
                      >
                        {step.name}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {step.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Content Workspace - Rendered by step.label */}
        <main className="md:col-span-9 p-6 md:p-8 space-y-6 max-w-4xl">
          {currentStep === "event" && <EventDetails event={event} />}
          {currentStep === "tickets" && event && <TicketManager tickets={tickets} />}
          {currentStep === "agenda" && event && <AgendaStep agendas={schedules} />}
          {currentStep === "faq" && event && <EventFaqs faqs={faqs} />}
          {currentStep === "speaker" && event && <EventSpeaker speakers={speakers} />}
          {currentStep === "publish" && event && <PublishEvent event={event} />}
        </main>
      </div>
    </div>
  );
}