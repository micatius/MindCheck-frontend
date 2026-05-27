export type Mood = "GREAT" | "GOOD" | "OKAY" | "BAD" | "TERRIBLE";

export const moodOptions: Mood[] = [
  "GREAT",
  "GOOD",
  "OKAY",
  "BAD",
  "TERRIBLE",
];

export interface MoodEntry {
    id: number;
    mood: Mood;
    energyLevel: number;
    stressLevel: number;
    loggedAt: string;
    notes: string
}

export type NewMoodEntry = Omit<MoodEntry, "id" | "loggedAt">;
