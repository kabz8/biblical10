import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (client) return client;
  const url = import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error("Supabase is not configured.");
  }
  client = createClient(url, anonKey, {
    auth: { flowType: "pkce", persistSession: true, detectSessionInUrl: false },
  });
  return client;
}

export function getAuthRedirectUrl(): string {
  return (
    import.meta.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
    `${window.location.origin}/auth/callback`
  );
}

type AuthErrorLike = { code?: string; status?: number; message?: string } | null;

export function describeAuthError(error: AuthErrorLike): string {
  if (!error) return "Something went wrong. Please try again.";
  switch (error.code) {
    case "invalid_credentials":
    case "user_not_found":
      return "Invalid email or password.";
    case "email_not_confirmed":
      return "Please confirm your email address before logging in.";
    case "weak_password":
      return "That password is too weak. Use at least 6 characters with a mix of letters and numbers.";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Too many attempts. Please wait a moment and try again.";
    case "email_address_invalid":
      return "Please use a valid email address.";
  }
  if (error.status === 429) return "Too many attempts. Please wait a moment and try again.";
  return "Something went wrong. Please try again.";
}
