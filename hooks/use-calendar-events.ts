"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import type {
  CalendarEventFormValues,
  CalendarEventListItem,
} from "@/types/calendar";
import {
  createCalendarEvent,
  deleteCalendarEvent,
  getCalendarEvents,
  updateCalendarEvent,
} from "@/lib/api/calendar";

export function useCalendarEvents() {
  const [events, setEvents] = useState<CalendarEventListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMutating, setIsMutating] = useState(false);

  const loadEvents = useCallback(async () => {
    try {
      setIsLoading(true);

      const data = await getCalendarEvents();
      setEvents(data.events || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load calendar events");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const createEvent = async (values: CalendarEventFormValues) => {
    try {
      setIsMutating(true);

      const data = await createCalendarEvent(values);

      setEvents((prev) => [...prev, data.event]);
      toast.success("Calendar event created");
      return data.event;
    } catch (error) {
      console.error(error);
      toast.error("Failed to create calendar event");
      return null;
    } finally {
      setIsMutating(false);
    }
  };

  const updateEvent = async (
    id: string,
    values: Partial<CalendarEventFormValues>,
  ) => {
    try {
      setIsMutating(true);

      const data = await updateCalendarEvent(id, values);

      setEvents((prev) =>
        prev.map((event) => (event.id === id ? data.event : event)),
      );

      toast.success("Calendar event updated");
      return data.event;
    } catch (error) {
      console.error(error);
      toast.error("Failed to update calendar event");
      return null;
    } finally {
      setIsMutating(false);
    }
  };

  const removeEvent = async (id: string) => {
    try {
      setIsMutating(true);

      await deleteCalendarEvent(id);

      setEvents((prev) => prev.filter((event) => event.id !== id));
      toast.success("Calendar event deleted");
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete calendar event");
      return false;
    } finally {
      setIsMutating(false);
    }
  };

  return {
    events,
    isLoading,
    isMutating,
    loadEvents,
    createEvent,
    updateEvent,
    removeEvent,
  };
}
