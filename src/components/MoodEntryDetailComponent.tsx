import type { MoodEntry, Mood } from "../interfaces/MoodEntry";
import { moodOptions } from "../interfaces/MoodEntry";
import { useState } from "react";
import { useReminders } from "../hooks/useReminders";

interface MoodEntryDetailComponentProps {
  selectedMoodEntryId: number | null;
  moodEntries: MoodEntry[];
  onDelete: (id: number) => void;
  onUpdate: (entry: MoodEntry) => void;
  canManage: boolean;
}

export function MoodEntryDetailComponent({
  selectedMoodEntryId,
  moodEntries,
  onDelete,
  onUpdate,
  canManage,
}: MoodEntryDetailComponentProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const selectedMoodEntry = moodEntries.find(
    (entry) => entry.id === selectedMoodEntryId
  );
  const [mood, setMood] = useState<Mood>("OKAY");
  const [energyLevel, setEnergyLevel] = useState<number>(1);
  const [stressLevel, setStressLevel] = useState<number>(1);
  const [notes, setNotes] = useState("");
  const [loggedAt, setLoggedAt] = useState("");
  const { reminders, loading: remindersLoading, error: remindersError } = useReminders(selectedMoodEntryId);

  if (selectedMoodEntryId === null) {
    return <p>Please select a mood entry to see details.</p>;
  }

  if (!selectedMoodEntry) {
    return <p>Selected mood entry not found.</p>;
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedMoodEntry) {
      return;
    }

    const updatedMoodEntry: MoodEntry = {
      id: selectedMoodEntry.id,
      mood,
      energyLevel,
      stressLevel,
      notes,
      loggedAt
    };

    await onUpdate(updatedMoodEntry);

  }

  return editing && canManage ? (
    <form className="app-form" onSubmit={handleSubmit}>
      <h2>Edit mood entry</h2>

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

      <div className="button-row">
        <button className="primary-button" type="submit">Submit changes</button>
        <button className="secondary-button" type="button" onClick={() => setEditing(false)}>Cancel</button>
      </div>
    </form>
  ) : (
    <div className="section-block">
      <h2>Mood entry details</h2>
      <p className="detail-row">
        <strong>Mood:</strong> {selectedMoodEntry.mood}
      </p>
      <p className="detail-row">
        <strong>Energy level:</strong> {selectedMoodEntry.energyLevel}
      </p>
      <p className="detail-row">
        <strong>Stress level:</strong> {selectedMoodEntry.stressLevel}
      </p>
      <p className="detail-row">
        <strong>Logged at:</strong> {selectedMoodEntry.loggedAt}
      </p>
      {canManage && (
        <div className="button-row">
          <button onClick={() => {
            setEditing(true);
            setMood(selectedMoodEntry.mood);
            setEnergyLevel(selectedMoodEntry.energyLevel);
            setStressLevel(selectedMoodEntry.stressLevel);
            setNotes(selectedMoodEntry.notes);
            setLoggedAt(selectedMoodEntry.loggedAt);
          }} className="primary-button">Edit</button>
          <button className="danger-button" onClick={() => onDelete(selectedMoodEntryId)}>Delete</button>
        </div>
      )}

      <hr className="section-divider" />
      <h3>Reminders:</h3>
      {remindersError && (
        <p className="login-error">Error loading reminders: {remindersError}</p>
      )}
      {remindersLoading && <p>Loading reminders...</p>}
      {!remindersLoading && !remindersError && reminders.length === 0 && (
        <p>No reminders for this mood entry.</p>
      )}
      {reminders.length > 0 && (
        <ul className="entry-list">
          {reminders.map((reminder) => (
            <li key={reminder.id} className="reminder-card">
              <strong>{reminder.title}</strong>
              <p>{reminder.message}</p>
              <small>
                Schedule: {reminder.cronExpression} | Status: {reminder.isActive ? "Active" : "Inactive"} | Created: {reminder.createdAt}
              </small>
            </li>
          ))}
        </ul>
      )}

      {/* <p>
        <strong>Activities count:</strong> {selectedMoodEntry.activitiesCount}
      </p> */}
    </div>
  );
}
