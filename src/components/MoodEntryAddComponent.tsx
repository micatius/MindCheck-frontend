import { useState } from "react";
import type { MoodEntry, Mood } from "../interfaces/MoodEntry";
import { moodOptions } from "../interfaces/MoodEntry";

type NewMoodEntry = Omit<MoodEntry, "id" | "loggedAt">;

interface MoodEntryAddComponentProps {
  onAdd: (moodEntry: NewMoodEntry) => void | Promise<void>;
}

export function MoodEntryAddComponent({
  onAdd,
}: MoodEntryAddComponentProps) {
  const [mood, setMood] = useState<Mood>("OKAY");
  const [energyLevel, setEnergyLevel] = useState<number>(1);
  const [stressLevel, setStressLevel] = useState<number>(1);
  const [notes, setNotes] = useState("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const newMoodEntry: NewMoodEntry = {
      mood,
      energyLevel,
      stressLevel,
      notes,
    };

    await onAdd(newMoodEntry);

    setMood("OKAY");
    setEnergyLevel(1);
    setStressLevel(1);

  }

  return (
    <form className="app-form" onSubmit={handleSubmit}>
      <h2>Add mood entry</h2>

      <div className="form-field">
        <label htmlFor="mood">Mood: </label>
        <select
          id="mood"
          value={mood}
          onChange={(e) => setMood(e.target.value as Mood)}
          required
        >
          {moodOptions.map((moodOption) => (
            <option key={moodOption} value={moodOption}>
              {moodOption}
            </option>
          ))}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="energyLevel">Energy level: </label>
        <input
          id="energyLevel"
          type="number"
          min="1"
          max="10"
          value={energyLevel}
          onChange={(e) => setEnergyLevel(Number(e.target.value))}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="stressLevel">Stress level: </label>
        <input
          id="stressLevel"
          type="number"
          min="1"
          max="10"
          value={stressLevel}
          onChange={(e) => setStressLevel(Number(e.target.value))}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="notes">Notes: </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          required
        />
      </div>

      <button className="primary-button" type="submit">Add</button>
    </form>
  );
}
