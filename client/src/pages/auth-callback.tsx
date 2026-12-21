import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSupabase } from "@/lib/supabase";
import { establishServerSession } from "@/hooks/use-auth";

async function completeEmailLink() {
  const supabase = getSupabase();
  const code = new URLSearchParams(window.location.search).get("code");
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) throw error;
  }
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("No session");
  return establishServerSession(data.session.access_token);
}

export default function AuthCallbackPage() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: user, isError } = useQuery({
    queryKey: ["auth-callback"],
    queryFn: completeEmailLink,
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!user) return;
    queryClient.setQueryData(["/api/auth/user"], user);
    setLocation("/");
  }, [user, queryClient, setLocation]);

  return (
    <main className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center gap-4 p-4 text-center">
      {isError ? (
        <>
          <h1 className="text-2xl font-bold">This link is invalid or has expired</h1>
          <p className="text-muted-foreground leading-relaxed">
            Try logging in. If your email is not confirmed yet, register again to receive a new link.
          </p>
          <Button asChild>
            <Link href="/auth">Go to login</Link>
          </Button>
        </>
      ) : (
        <>
          <Loader2 className="h-8 w-8 animate-spin text-primary" aria-hidden="true" />
          <p className="text-muted-foreground">Confirming your account...</p>
        </>
      )}
    </main>
  );
}
