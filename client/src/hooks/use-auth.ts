import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "@shared/models/auth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { describeAuthError, getAuthRedirectUrl, getSupabase } from "@/lib/supabase";

export type PublicUser = Omit<User, "password">;

type Credentials = { email: string; password: string };
type RegisterData = Credentials & { firstName: string; lastName: string };
export type RegisterResult = { user: PublicUser | null; needsConfirmation: boolean };

const USER_QUERY_KEY = ["/api/auth/user"];

export async function establishServerSession(accessToken: string): Promise<PublicUser> {
  const res = await apiRequest("POST", "/api/auth/session", { accessToken });
  return res.json();
}

async function fetchUser(): Promise<PublicUser | null> {
  const response = await fetch("/api/auth/user", { credentials: "include" });
  if (response.ok) return response.json();
  if (response.status !== 401) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }
  // Restore the server session from a still-valid Supabase session (e.g. after a cookie expiry).
  const { data } = await getSupabase().auth.getSession();
  if (!data.session) return null;
  try {
    return await establishServerSession(data.session.access_token);
  } catch {
    return null;
  }
}

export function useAuth() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: user, isLoading } = useQuery<PublicUser | null>({
    queryKey: USER_QUERY_KEY,
    queryFn: fetchUser,
    retry: false,
  });

  const showError = (title: string) => (error: Error) => {
    toast({ title, description: error.message, variant: "destructive" });
  };

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }: Credentials) => {
      const { data, error } = await getSupabase().auth.signInWithPassword({ email, password });
      if (error || !data.session) throw new Error(describeAuthError(error));
      return establishServerSession(data.session.access_token);
    },
    onSuccess: (loggedIn) => queryClient.setQueryData(USER_QUERY_KEY, loggedIn),
    onError: showError("Login failed"),
  });

  const registerMutation = useMutation({
    mutationFn: async ({ email, password, firstName, lastName }: RegisterData): Promise<RegisterResult> => {
      const { data, error } = await getSupabase().auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: getAuthRedirectUrl(),
          data: { first_name: firstName, last_name: lastName },
        },
      });
      if (error) throw new Error(describeAuthError(error));
      if (!data.session) return { user: null, needsConfirmation: true };
      const created = await establishServerSession(data.session.access_token);
      return { user: created, needsConfirmation: false };
    },
    onSuccess: (result) => {
      if (result.user) queryClient.setQueryData(USER_QUERY_KEY, result.user);
    },
    onError: showError("Registration failed"),
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await getSupabase().auth.signOut();
      await apiRequest("POST", "/api/logout");
    },
    onSuccess: () => queryClient.setQueryData(USER_QUERY_KEY, null),
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
  };
}
