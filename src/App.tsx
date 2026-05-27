import MoodEntriesPage from "./pages/MoodEntriesPage";
import MoodEntryDetailPage from "./pages/MoodEntryDetailPage";
import LoginPage from "./pages/LoginPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { LogoutButton } from "./components/LogoutButton";
import { Link, Routes, Route} from "react-router";

function HomePage() {
  return (
    <main className="app-page">
      <section className="content-panel">
        <p className="login-eyebrow">MindCheck App</p>
        <h1>MindCheck App</h1>
        <Link className="primary-link" to="/entries">Go to mood entry list</Link>
      </section>
    </main>
  );
}

function App() {
  return (
    <>
      <LogoutButton />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/entries"
          element={
            <ProtectedRoute>
              <MoodEntriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/details/:id"
          element={
            <ProtectedRoute>
              <MoodEntryDetailPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}



export default App;
