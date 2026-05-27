import { useState, useEffect } from "react";
import type { Reminder } from "../interfaces/Reminder";
import api from "../services/axiosConfig";

export function useReminders(moodEntryId: number | null) {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!moodEntryId) {
      setReminders([]);
      return;
    }

    const fetchReminders = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await api.get<Reminder[]>(
          `/reminders/mood-entry/${moodEntryId}`,
        );
        setReminders(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error";
        setError(message);
        console.error("Error fetching reminders:", err);
        setReminders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReminders();
  }, [moodEntryId]);

  return { reminders, loading, error };
}
