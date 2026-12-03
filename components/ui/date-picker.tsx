"use client"

import { useId, useState, useEffect } from "react"
import { format, setHours, setMinutes } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"

interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  mode?: "date" | "datetime"
  placeholder?: string
  titleLabel?: string
  confirmLabel?: string
  className?: string
  disabledDates?: Date[]
}

export function DatePicker({
  value,
  onChange,
  mode = "date",
  placeholder = "Pick a date",
  titleLabel = "Book your appointment",
  confirmLabel = "Confirm",
  className,
  disabledDates,
}: DatePickerProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [selectedTime, setSelectedTime] = useState<string>("09:00")

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const totalMinutes = i * 30 
    const hour = Math.floor(totalMinutes / 60)
    const minute = totalMinutes % 60
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  })

  useEffect(() => {
    if (value && mode === "datetime") {
      const hours = value.getHours().toString().padStart(2, "0")
      const minutes = value.getMinutes().toString().padStart(2, "0")
      setSelectedTime(`${hours}:${minutes}`)
    }
  }, [value, mode])

  const handleDateSelect = (newDate: Date | undefined) => {
    if (!newDate) {
      onChange?.(undefined)
      return
    }

    if (mode === "datetime" && selectedTime) {
      const [hours, minutes] = selectedTime.split(":").map(Number)
      const dateWithTime = setMinutes(setHours(newDate, hours), minutes)
      onChange?.(dateWithTime)
    } else {
      onChange?.(newDate)
    }
  }

  const handleTimeSelect = (timeStr: string) => {
    setSelectedTime(timeStr)
    const baseDate = value ? new Date(value) : new Date()
    const [hours, minutes] = timeStr.split(":").map(Number)
    const updatedDate = setMinutes(setHours(baseDate, hours), minutes)
    onChange?.(updatedDate)
  }

  const getTriggerText = () => {
    if (!value) return placeholder
    return mode === "datetime" ? format(value, "PPP 'at' HH:mm") : format(value, "PPP")
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          className={cn(
            "group/pick-date w-60 justify-between font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <span className="truncate">{getTriggerText()}</span>
          <CalendarIcon className="opacity-60 transition-opacity group-hover/pick-date:opacity-100 size-4" />
        </Button>
      </PopoverTrigger>
      
      <PopoverContent align="start" className="w-auto p-0 shadow-lg">
        <div className="flex flex-col">
          {mode === "datetime" && (
            <div className="flex h-max items-center justify-start border-b px-4 py-3">
              <span className="font-semibold text-sm">{titleLabel}</span>
            </div>
          )}

          <div className={cn("relative flex flex-col md:flex-row", mode === "datetime" && "md:pr-48")}>
            <div className="p-3">
              <Calendar
                mode="single"
                selected={value}
                onSelect={handleDateSelect}
                defaultMonth={value}
                disabled={disabledDates}
                showOutsideDays={false}
              />
            </div>

            {mode === "datetime" && (
              <div 
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                className="inset-y-0 right-0 flex w-full flex-col gap-4 border-t h-72 md:h-[320px] max-md:h-60 md:absolute md:w-48 md:border-t-0 md:border-l"
              >
                <ScrollArea className="h-full">
                  <div className="flex flex-col gap-1.5 p-3">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        size="sm"
                        variant={selectedTime === time ? "default" : "outline"}
                        onClick={() => handleTimeSelect(time)}
                        className="w-full shadow-none text-xs"
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            )}
          </div>

          {mode === "datetime" && (
            <div className="flex flex-col gap-4 border-t px-4 py-3 md:flex-row md:items-center">
              <div className="flex max-w-64 items-center gap-2 text-xs text-muted-foreground">
                {value && selectedTime ? (
                  <>
                    <span>
                      Selected:{" "}
                      <span className="font-medium text-foreground">
                        {format(value, "eeee, MMMM d")}
                      </span>{" "}
                      at <span className="font-medium text-foreground">{selectedTime}</span>
                    </span>
                  </>
                ) : (
                  <span>Select a date and time.</span>
                )}
              </div>
              <Button
                disabled={!value || !selectedTime}
                className="w-full md:ml-auto md:w-auto h-8 text-xs"
                onClick={() => setOpen(false)}
              >
                {confirmLabel}
              </Button>
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}