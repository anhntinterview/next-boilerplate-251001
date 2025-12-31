"use client";

import { useAuth } from "@/app/(auth)/auth-context";

export function DashboardHeader() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;

  return <div>Welcome {user?.email}</div>;
}

export default function Dashboard() {
  return (
    <>
      <DashboardHeader />
    </>
  );
}
