"use client";

import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  };

  return (
    <main className="flex min-h-screen items-center justify-center">
      <Button variant="outline" onClick={handleGoogleLogin}>
        Continue with Google
      </Button>
    </main>
  );
}
