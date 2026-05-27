import { useParams, Link, useNavigate } from "react-router";
import { useMoodEntries } from "../hooks/useMoodEntries";
import { MoodEntryDetailComponent } from "../components/MoodEntryDetailComponent";
import { useAuth } from "../context/useAuth";

export default function MoodEntryDetailPage() {
  const { id } = useParams<{ id: string }>();

  const { data, loading, error, deleteMoodEntry, updateMoodEntry } = useMoodEntries();

  const numericId = Number(id);
  const navigate = useNavigate();
  const { canManageMoodEntry } = useAuth();

  return (
    <main className="app-page">
      <section className="content-panel">
        <p className="login-eyebrow">MindCheck App</p>
        <h1>Mood Entry Details</h1>

        <Link className="primary-link" to="/entries">Back to list</Link>

        {loading && <p>Loading...</p>}
        {error && <p className="login-error">{error}</p>}

        {!loading && !error && (
          <MoodEntryDetailComponent
            selectedMoodEntryId={numericId}
            moodEntries={data}
            canManage={canManageMoodEntry}
            onDelete={async (id) => {
              await deleteMoodEntry(id);
              navigate("/entries");
            }}
            onUpdate={async (entry) => {
              await updateMoodEntry(entry);
              navigate("/entries");
            }}
          />
        )}
      </section>
    </main>
  );
}
