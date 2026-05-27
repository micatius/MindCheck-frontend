import { useMoodEntries } from "../hooks/useMoodEntries";
import { useState } from "react";
import { MoodEntryListComponent } from "../components/MoodEntryListComponent";
import { MoodEntryAddComponent } from "../components/MoodEntryAddComponent";
import { useAuth } from "../context/useAuth";

export default function MoodEntriesPage() {
  const { data, loading, error, addMoodEntry } =
    useMoodEntries();
  const [isAdding, setIsAdding] = useState(false);
  const { canCreateMoodEntry } = useAuth();


  return (
    <main className="app-page">
      <section className="content-panel">
        <p className="login-eyebrow">MindCheck App</p>
        <h1>Mood Entries</h1>

        {loading && <p>Loading mood entries...</p>}
        {error && <p className="login-error">{error}</p>}

        {!loading && !error && (
          <>
            {!isAdding ? (
              <>
                <MoodEntryListComponent
                  moodEntries={data}
                />
                {canCreateMoodEntry && (
                  <button className="primary-button" onClick={() => {setIsAdding(true)}}>
                    Add new mood entry
                  </button>
                )}
              </>
            ) : (
              <>
                <MoodEntryAddComponent
                  onAdd={(entry) => {
                    addMoodEntry(entry);
                    setIsAdding(false);
                  }}
                />
                <button className="secondary-button" onClick={() => setIsAdding(false)}>
                  Cancel
                </button>
              </>
            )}
          </>
        )}
      </section>
    </main>
  );
}
