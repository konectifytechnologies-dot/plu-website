import { useDisclosure } from "@mantine/hooks"
import axios from "@/lib/axios";
import useQueryParams from "@/hooks/useSearchParams";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  Trash2, 
  Power, 
  Truck, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import DeliveryScheduleManager from "@/Features/Apps/Shop/Components/DeliveryScheduleManager";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useEffect, useState } from "react";
import Notiflix from "notiflix";


export default function DeliverySchedules(){
    const {params} = useQueryParams()
    const queryClient = useQueryClient()
    const [open, handlers] = useDisclosure(false);
    const [preSelectedDay, setPreSelectedDay] = useState(null);
    const [toggleLoading, setToggleLoading] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null)
    const {data:schedules, isLoading} = useQuery({
        queryKey:['DELIVERY_SCHEDULES', {id:params?.siteid}],
        queryFn:async()=> {
            const {data} = await axios.get(`/api/v2/delivery_schedules/${params?.siteid}`)
            return data;
        },
    })
    const WEEKDAYS = [
        { id: 0, label: 'Sunday' },
        { id: 1, label: 'Monday' },
        { id: 2, label: 'Tuesday' },
        { id: 3, label: 'Wednesday' },
        { id: 4, label: 'Thursday' },
        { id: 5, label: 'Friday' },
        { id: 6, label: 'Saturday' },
    ];



    const handleAddSlotForDay = (dayId) => {
        setPreSelectedDay(dayId);
        handlers.open();
    };

    // Open modal without pre-selected days
    const handleOpenGeneralAdd = () => {
        setPreSelectedDay(null);
        handlers.open();
    }

    const handleToggleActive = async (scheduleId, currentActive) => {
        try {
            setToggleLoading(true);
            setSelectedSlot(scheduleId)
            const url = `/api/v2/delivery_schedule/${scheduleId}`
            const {data} = await axios.patch(url, {active:!currentActive})
            console.log(data);
            if(data.code === 3){
                setToggleLoading(false)
                Notiflix.Notify.failure(`${data.error}`, {position:'center-top'})
            }else{
                queryClient.invalidateQueries('DELIVERY_SCHEDULES', {id:params?.siteid})
                setToggleLoading(false)
                Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
            }
        } catch (err) {
        console.error('Failed to update status', err);
        }
    };

    return(
        <>
            <div className="w-full max-w-8xl mx-auto p-6 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
                    <div>
                    <h1 className="text-2xl font-bold tracking-tight font-figtree text-foreground flex items-center gap-2">
                        <Truck className="h-6 w-6 text-primary" />
                        Delivery Schedules
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Manage your store&apos;s recurring weekly delivery days and operating time slots.
                    </p>
                    </div>
                    <Button onClick={handleOpenGeneralAdd} className="flex font-figtree items-center gap-2">
                        <Plus className="h-4 w-4" />
                        Add Delivery Date
                    </Button>
                </div>
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-sm font-figtree font-medium">Loading delivery schedules...</p>

                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {WEEKDAYS.map((weekday)=> {
                            const daySchedules = schedules && schedules?.filter((s) => s.day_of_week === weekday.id);
                            const hasSlots = schedules ? daySchedules.length > 0 : false;

                            return(
                                <Card
                                    key={weekday.id}
                                    className={`flex flex-col justify-between transition-all ${
                                    hasSlots ? 'border-border shadow-sm' : 'border-dashed border-border/60 opacity-70'
                                    }`}
                                >
                                    <CardHeader className="pb-3 border-b border-border/50 bg-muted/20">
                                        <div className="flex items-center justify-between">
                                            <CardTitle className="text-base font-semibold">{weekday.label}</CardTitle>
                                            <Badge variant={hasSlots ? 'default' : 'secondary'} className="text-xs">
                                            {daySchedules.length} {daySchedules.length === 1 ? 'Slot' : 'Slots'}
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="py-4 space-y-3 flex-1">
                                        {!hasSlots ? (
                                            <div className="text-center py-6 text-muted-foreground space-y-1">
                                                <div className="py-4">
                                                    <AlertCircle className="h-5 w-5 mx-auto text-muted-foreground/50" />
                                                    <p className="text-xs font-figtree">No delivery slots configured</p>
                                                </div>
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    className="text-xs h-8 font-figtree flex items-center gap-1 mx-auto"
                                                    onClick={() => handleAddSlotForDay(weekday.id)}
                                                >
                                                    <Plus className="h-3.5 w-3.5" />
                                                    Add Slots
                                                </Button>
                                            </div>
                                        ): (
                                            daySchedules.map((slot)=> (
                                                <div
                                                    key={slot.id}
                                                    className={`flex items-center justify-between p-3 rounded-lg border text-sm transition ${
                                                    slot.active
                                                        ? 'bg-card border-border'
                                                        : 'bg-muted/40 border-border/40 opacity-60'
                                                    }`}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <Clock className="h-4 w-4 text-primary" />
                                                        <span className="font-semibold text-xs tracking-wide">
                                                            {slot.start_time.slice(0, 5)} - {slot.end_time.slice(0, 5)}
                                                        </span>
                                                    </div>
                                                    {toggleLoading && selectedSlot === slot.id ? 
                                                    (
                                                        <div className="flex items-center gap-2">
                                                            <Spinner className="text-primary" />Loading...
                                                        </div>
                                                    ) : 
                                                    (
                                                    <div className="flex items-center gap-2">
                                                        <Switch
                                                            checked={slot.active}
                                                            onCheckedChange={() => handleToggleActive(slot.id, slot.active)}
                                                            title={slot.active ? 'Disable Slot' : 'Enable Slot'}
                                                            className="cursor-pointer"
                                                        />
                                                        {/*<Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-7 w-7 text-muted-foreground hover:text-destructive"
                                                            //onClick={() => handleDeleteSlot(slot.id)}
                                                            title="Delete Slot"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                        </Button>*/}
                                                    </div>
                                                    )}
                                                </div>
                                            ))
                                        )}
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                )}
                <Dialog open={open} onOpenChange={()=>handlers.toggle()}>
                    <DialogContent className="sm:max-w-162.5 p-0 border-0 bg-transparent shadow-none">
                    <DeliveryScheduleManager
                        key={preSelectedDay !== null ? `day-${preSelectedDay}` : 'default'}
                        initialSelectedDays={preSelectedDay !== null ? [preSelectedDay] : []}
                        onClose={()=>handlers.close()}
                    />
                    </DialogContent>
                </Dialog>
            </div>
        </>
    )
}