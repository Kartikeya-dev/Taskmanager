import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import TaskManagement from "./pages/TaskManagement";

export default function App() {
  const [user, setUser] = useState(() => {
    const id   = localStorage.getItem("user_id");
    const name = localStorage.getItem("user_name");
    if (id && name) return { id, name };
    return null;
  });

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_name");
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return <TaskManagement user={user} onLogout={handleLogout} />;
}