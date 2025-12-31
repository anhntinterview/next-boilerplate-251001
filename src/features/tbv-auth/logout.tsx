import { useAuth } from "@/app/(auth)/auth-context";

export function LogoutButton() {
  const { setUser } = useAuth();

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/login";
  };

  return <button onClick={logout}>Logout</button>;
}
