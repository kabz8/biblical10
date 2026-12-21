import { getSupabase } from "@/lib/supabase";

let installed = false;

function isSameOriginApiRequest(input: RequestInfo | URL): boolean {
  const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  try {
    const url = new URL(raw, window.location.origin);
    return url.origin === window.location.origin && url.pathname.startsWith("/api/");
  } catch {
    return false;
  }
}

/**
 * Attaches the Supabase access token to same-origin /api requests so the server can authenticate
 * the user without relying on a cookie. Cookies still work; the token is the fallback that keeps
 * enrolling, posting and progress tracking working on every domain and inside embedded previews.
 */
export function installAuthFetch() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  const nativeFetch = window.fetch.bind(window);

  window.fetch = async (input, init) => {
    if (!isSameOriginApiRequest(input)) return nativeFetch(input, init);
    try {
      const { data } = await getSupabase().auth.getSession();
      const token = data.session?.access_token;
      if (token) {
        const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
        if (!headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);
        return nativeFetch(input, { ...init, headers });
      }
    } catch {
      // Supabase is not configured or has no session; fall through as an anonymous request.
    }
    return nativeFetch(input, init);
  };
}
