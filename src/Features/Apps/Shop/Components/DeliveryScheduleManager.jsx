import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Trash2, CheckCircle2, ChevronRight, ArrowLeft, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import useQueryParams from '@/hooks/useSearchParams';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import Notiflix from 'notiflix';

const WEEKDAYS = [
  { id: 0, label: 'Sunday', short: 'Sun' },
  { id: 1, label: 'Monday', short: 'Mon' },
  { id: 2, label: 'Tuesday', short: 'Tue' },
  { id: 3, label: 'Wednesday', short: 'Wed' },
  { id: 4, label: 'Thursday', short: 'Thu' },
  { id: 5, label: 'Friday', short: 'Fri' },
  { id: 6, label: 'Saturday', short: 'Sat' },
];


export default function DeliveryScheduleManager({initialSelectedDays = [], onClose}) {
  const {params} = useQueryParams()
  const queryClient = useQueryClient();
  const [step, setStep] = useState(1);
  const [selectedDays, setSelectedDays] = useState(initialSelectedDays);
  const [timeSlots, setTimeSlots] = useState([
    { start_time: '09:00', end_time: '12:00' },
  ]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Toggle day selection in Step 1
  const toggleDay = (dayId) => {
    setSelectedDays((prev) =>
      prev.includes(dayId) ? prev.filter((id) => id !== dayId) : [...prev, dayId].sort()
    );
  };

  // Select/Deselect All
  const handleSelectAll = () => {
    if (selectedDays.length === WEEKDAYS.length) {
      setSelectedDays([]);
    } else {
      setSelectedDays(WEEKDAYS.map((d) => d.id));
    }
  };

  // Add/Remove Slot Inputs in Step 2
  const handleAddSlot = () => {
    setTimeSlots((prev) => [...prev, {start_time: '12:00', end_time: '15:00' }]);
  };

  const handleRemoveSlot = (index) => {
    if (timeSlots.length === 1) return;
    setTimeSlots((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSlotChange = (index, field, value) => {
    setTimeSlots((prev) => {
      const updated = [...prev];
      updated[index][field] = value;
      return updated;
    });
  };

  const handleSubmit = async () => {
    setError(null);

    // Validate slots
    for (const slot of timeSlots) {
      if (!slot.start_time || !slot.end_time) {
        setError('Please specify both start and end times for all slots.');
        return;
      }
      if (slot.start_time >= slot.end_time) {
        setError(`Start time (${slot.start_time}) must be earlier than end time (${slot.end_time}).`);
        return;
      }
    }

    // Build flat array of schedule payloads for each day & slot combination
    const payloads = [];
    selectedDays.forEach((dayOfWeek) => {
      timeSlots.forEach((slot) => {
        payloads.push({
          day_of_week: dayOfWeek,
          start_time: slot.start_time,
          end_time: slot.end_time,
          active: true,
        });
      });
    });

    try {
        setLoading(true);
        const url = `/api/v2/shop/delivery_schedules/${params?.siteid}`
        const {data} = await axios.post(url, {schedules:payloads})
        console.log(data);
        if(data.code === 3){
          setLoading(false)
          setError(data.error)
        }else{
          setLoading(false)
          Notiflix.Notify.success(`${data.message}`, {position:'center-top'})
          queryClient.invalidateQueries(['DELIVERY_SCHEDULES', {id:params?.siteid}])
          onClose()
        }
    } catch (err) {
      setError(err?.message || 'Failed to save delivery schedules.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-md border-border">
      <CardHeader className="border-b border-border bg-muted/20">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              Delivery Schedule Setup
            </CardTitle>
            <CardDescription className="mt-1">
              {step === 1
                ? 'Step 1: Choose the days of the week your shop offers delivery'
                : 'Step 2: Define delivery time slots to apply to selected days'}
            </CardDescription>
          </div>
          <Badge variant="outline" className="text-xs font-semibold">
            Step {step} of 2
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-6 space-y-6">
        {error && (
          <div className="p-3 text-xs bg-destructive/15 text-destructive border border-destructive/20 rounded-md font-medium">
            {error}
          </div>
        )}

        {/* STEP 1: Select Days */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-semibold">Select Working Days</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={handleSelectAll}
              >
                {selectedDays.length === WEEKDAYS.length ? 'Deselect All' : 'Select All Days'}
              </Button>
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {WEEKDAYS.map((day) => {
                const isSelected = selectedDays.includes(day.id);
                return (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => toggleDay(day.id)}
                    className={`
                      p-4 rounded-xl border text-left transition flex flex-col justify-between h-24
                      ${
                        isSelected
                          ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                          : 'border-border bg-card hover:border-primary/50 text-foreground'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {day.short}
                      </span>
                      {isSelected && <CheckCircle2 className="h-4 w-4 text-primary" />}
                    </div>
                    <span className="font-semibold text-sm">{day.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 2: Configure Time Slots */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Selected Days Summary Header */}
            <div className="p-3 bg-muted/40 rounded-lg border border-border flex items-center justify-between">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-muted-foreground">Applying to:</span>
                {selectedDays.map((dayId) => {
                  const day = WEEKDAYS.find((d) => d.id === dayId);
                  return (
                    <Badge key={dayId} variant="secondary" className="text-xs">
                      {day?.label}
                    </Badge>
                  );
                })}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs h-7"
                onClick={() => setStep(1)}
              >
                Edit Days
              </Button>
            </div>

            {/* Time Slots Form */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-semibold flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  Time Windows
                </Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAddSlot}
                  className="h-8 text-xs flex items-center gap-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Time Slot
                </Button>
              </div>

              <div className="space-y-3">
                {timeSlots.map((slot, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 border border-border rounded-lg bg-card"
                  >
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">Start Time</Label>
                        <Input
                          type="time"
                          value={slot.start_time}
                          onChange={(e) => handleSlotChange(index, 'start_time', e.target.value)}
                          disabled={loading}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-xs text-muted-foreground">End Time</Label>
                        <Input
                          type="time"
                          value={slot.end_time}
                          onChange={(e) => handleSlotChange(index, 'end_time', e.target.value)}
                          disabled={loading}
                        />
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-destructive self-end mb-1"
                      onClick={() => handleRemoveSlot(index)}
                      disabled={timeSlots.length === 1 || loading}
                      title="Delete Slot"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-4 border-t border-border flex items-center justify-between bg-muted/10">
        {step === 1 ? (
          <div className="w-full flex justify-end">
            <Button
              type="button"
              disabled={selectedDays.length === 0}
              onClick={() => setStep(2)}
              className="flex items-center gap-1.5"
            >
              Configure Times ({selectedDays.length} Days)
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="w-full flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(1)}
              disabled={loading}
              className="flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button type="button" onClick={handleSubmit} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Schedules...
                </>
              ) : (
                'Save Delivery Schedule'
              )}
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}