import { useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";

export function LogoutButton() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  if (!token) {
    return null;
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <button className="logout-button" type="button" onClick={handleLogout}>
      Logout
    </button>
  );
}
