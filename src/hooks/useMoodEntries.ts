import { useEffect, useState } from "react";
import type { MoodEntry, NewMoodEntry } from "../interfaces/MoodEntry";
import api from "../services/axiosConfig";


interface UseMoodEntriesResult {
  data: MoodEntry[];
  loading: boolean;
  error: string | null;
  deleteMoodEntry: (id: number) => void;
  addMoodEntry: (moodEntry: NewMoodEntry) => void;
  updateMoodEntry: (moodEntry: MoodEntry) => void;
}



export function useMoodEntries(): UseMoodEntriesResult {
  const [data, setData] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);


  // use effect hook se izvršava nakon što se komponenta renderira, drugi argument [] znači samo jednom
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     try {
  //       setData(mockMoodEntries);
  //       setLoading(false);
  //     } catch {
  //       setError("Failed to load mood entries.");
  //       setLoading(false);
  //     }
  //   }, 1000);

  //   return () => clearTimeout(timer);
  // }, []);

  async function fetchMoodEntries() {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get<MoodEntry[]>("/moodEntries");
      setData(response.data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMoodEntries();
  }, []);


  // function deleteMoodEntry(id: number) {
  //   setData(prevData => prevData.filter((entry) => entry.id !== id))
  // }

  // function addMoodEntry(moodEntry: MoodEntry) {
  //   setData(prev => [...prev, moodEntry])
  // }

  const addMoodEntry = async (entry: NewMoodEntry) => {
    try {
      await api.post("/moodEntries", entry);
      await fetchMoodEntries();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred.");
      }
    }
  };


  const deleteMoodEntry = async (id: number) => {
    const previousData = data;

    setData((currentData) =>
      currentData.filter((entry) => entry.id !== id)
    );

    try {
      await api.delete(`/moodEntries/${id}`);
    } catch (err) {
      setData(previousData);

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred.");
      }
    }
  };

  const updateMoodEntry = async (entry: MoodEntry) => {
    try {
      await api.put("/moodEntries", entry);
      await fetchMoodEntries();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred.");
      }
    }
  };



  return { data, loading, error, deleteMoodEntry, addMoodEntry, updateMoodEntry };
}
