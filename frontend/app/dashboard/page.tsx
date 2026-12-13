"use client";

import { useEffect, useState } from "react";
import { getAuthUser } from "@/lib/get-user-info";
import { LogoutButton } from "@/components/auth/LogoutButton";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    getAuthUser().then(setUser);
  }, []);

  if (!user) return (
    <main className="flex min-h-screen items-center justify-center">
      <p>Loading...</p>
    </main>
  );

  return (
    <main className="flex flex-col min-h-screen items-center justify-center">
      <h1>Welcome, {user.name}</h1>
      <p>{user.email}</p>
      <LogoutButton />
    </main>
  );
}
