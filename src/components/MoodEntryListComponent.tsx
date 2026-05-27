import type { MoodEntry } from "../interfaces/MoodEntry";
import { Link } from "react-router";

interface MoodEntryListComponentProps {
  moodEntries: MoodEntry[],
}

export function MoodEntryListComponent({
  moodEntries,
}: MoodEntryListComponentProps) {
  return (
    <div className="section-block">
      <h2>Mood entry list</h2>

      {moodEntries.length === 0 ? (
        <p>No mood entries found.</p>
      ) : (
        <ul className="entry-list">
          {moodEntries.map((entry) => (
            <li
              key={entry.id}
              className="entry-card"
            >
              <Link
                to={`/details/${entry.id}`}
                className="entry-card-link">
                <div>
                  <strong>Mood:</strong> {entry.mood}
                </div>
                <div>
                  <strong>Energy level:</strong> {entry.energyLevel}
                </div>
                <div>
                  <strong>Stress level:</strong> {entry.stressLevel}
                </div>
                 <div>
                  <strong>Notes:</strong> {entry.notes}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
