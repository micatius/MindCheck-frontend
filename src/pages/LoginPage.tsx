import { useState } from "react";
import type { FormEventHandler } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import { login as loginRequest } from "../services/authService";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submitLogin(usernameValue: string, passwordValue: string) {
    setError(null);
    setIsSubmitting(true);

    try {
      const token = await loginRequest(usernameValue, passwordValue);
      login(usernameValue, token);
      navigate("/entries");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    await submitLogin(username, password);
  };

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-heading">
          <p className="login-eyebrow">MindCheck App</p>
          <h1 id="login-title">Login</h1>
          {/* <p>Prijavite se za pregled i upravljanje svojim dnevnikom raspoloženja.</p> */}
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <p className="login-error">{error}</p>}

          <label htmlFor="username">
            Username
            <input
              id="username"
              name="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <label htmlFor="password">
            Password
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <button type="submit" className="login-submit">
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <button
          className="guest-login-link"
          type="button"
          onClick={() => submitLogin("guest", "guest")}
          disabled={isSubmitting}
        >
          Continue as guest
        </button>

        {/* <Link className="login-back-link" to="/">
          Back to home
        </Link> */}
      </section>
    </main>
  );
}
