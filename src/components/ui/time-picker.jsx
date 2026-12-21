import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Clock, Check, ChevronDown } from 'lucide-react';
import { Button } from './button';
import { Label } from './label';




// --- Quick Presets & Options ---

const PRESETS = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '12:00 PM',
  '02:00 PM',
  '05:00 PM',
  '07:00 PM',
];

const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES = ['00', '15', '30', '45'];

// --- Reusable Portal-Based Easy Time Picker Component ---

export default function TimePicker({
  value = '09:00 AM',
  onChange,
  label,
  placeholder = 'Select time',
  disabled = false,
  className = '',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
  const triggerRef = useRef(null);
  const popoverRef = useRef(null);

  // Parse current value string (e.g. "09:30 AM")
  const parseTime = (timeStr) => {
    if (!timeStr) return { hour: '09', minute: '00', period: 'AM' };
    const parts = timeStr.trim().split(/[: ]/);
    if (parts.length < 3) return { hour: '09', minute: '00', period: 'AM' };
    return {
      hour: parts[0].padStart(2, '0'),
      minute: parts[1].padStart(2, '0'),
      period: parts[2].toUpperCase(),
    };
  };

  const { hour, minute, period } = parseTime(value);

  // Calculate and update bounding position for the portal dropdown
  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
  };

  const toggleDropdown = () => {
    if (!disabled) {
      if (!isOpen) {
        updatePosition();
      }
      setIsOpen((prev) => !prev);
    }
  };

  // Close dropdown on outside click or scroll/resize
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target) &&
        popoverRef.current &&
        !popoverRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleScrollOrResize = () => {
      if (isOpen) {
        updatePosition();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', handleScrollOrResize);
    window.addEventListener('scroll', handleScrollOrResize, true);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen]);

  const updateTime = (newHour, newMinute, newPeriod) => {
    const formatted = `${newHour}:${newMinute} ${newPeriod}`;
    if (onChange) {
      onChange(formatted);
    }
  };

  const handleSelectPreset = (preset) => {
    if (onChange) {
      onChange(preset);
    }
    setIsOpen(false);
  };

  return (
    <div className={`space-y-1.5 ${className}`}>

      <div className="relative">
        {/* Trigger Button */}
        <button
          ref={triggerRef}
          type="button"
          disabled={disabled}
          onClick={toggleDropdown}
          className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="flex items-center gap-2 font-medium text-foreground">
            <Clock className="h-4 w-4 text-muted-foreground" />
            {value || placeholder}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Portal Dropdown Menu - Escapes parent Card overflow restrictions */}
        {isOpen &&
          typeof window !== 'undefined' &&
          createPortal(
            <div
              ref={popoverRef}
              style={{
                position: 'absolute',
                top: `${coords.top}px`,
                left: `${coords.left}px`,
              }}
              className="z-[9999] w-72 rounded-xl border border-border bg-background p-3 shadow-xl ring-1 ring-black/5 animate-in fade-in-50 zoom-in-95"
            >
              {/* Direct Quick Pick Slots */}
              <div className="grid grid-cols-3 gap-2 pb-3 border-b border-border">
                {/* Hour Wheel */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block text-center">
                    Hour
                  </span>
                  <div className="h-32 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                    {HOURS.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => updateTime(h, minute, period)}
                        className={`w-full text-center py-1 rounded text-xs font-medium transition-colors ${
                          hour === h
                            ? 'bg-primary text-primary-foreground font-semibold'
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Minute Wheel */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block text-center">
                    Minute
                  </span>
                  <div className="h-32 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
                    {MINUTES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => updateTime(hour, m, period)}
                        className={`w-full text-center py-1 rounded text-xs font-medium transition-colors ${
                          minute === m
                            ? 'bg-primary text-primary-foreground font-semibold'
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        :{m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* AM / PM Toggle */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block text-center">
                    Period
                  </span>
                  <div className="flex flex-col gap-1.5 pt-1">
                    {['AM', 'PM'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => updateTime(hour, minute, p)}
                        className={`w-full py-2 rounded text-xs font-bold transition-all ${
                          period === p
                            ? 'bg-primary text-primary-foreground shadow-xs'
                            : 'bg-muted/50 hover:bg-muted text-muted-foreground'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Common Quick Presets */}
              <div className="pt-2">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block mb-1.5">
                  Quick Presets
                </span>
                <div className="flex flex-wrap gap-1">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded border transition-colors ${
                        value === preset
                          ? 'border-primary bg-primary/10 text-primary font-semibold'
                          : 'border-border bg-muted/20 text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Confirm Action */}
              <div className="mt-3 pt-2 border-t border-border flex justify-end">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="w-full gap-1 h-7 text-xs"
                >
                  <Check className="h-3 w-3" /> Done
                </Button>
              </div>
            </div>,
            document.body
          )}
      </div>
    </div>
  );
}