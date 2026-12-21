import type { Express } from "express";
import { randomBytes } from "crypto";
import { z } from "zod";
import type { User } from "@shared/models/auth";
import { authStorage } from "./storage";
import { verifySupabaseToken } from "../../supabase";

const sessionBodySchema = z.object({ accessToken: z.string().min(1).max(4096) });

export function toPublicUser(user: User) {
  const { password: _password, ...publicUser } = user;
  return publicUser;
}

export async function findOrCreateLocalUser(supabaseUser: NonNullable<Awaited<ReturnType<typeof verifySupabaseToken>>>) {
  const byId = await authStorage.getUser(supabaseUser.id);
  if (byId) return byId;

  const email = supabaseUser.email?.toLowerCase();
  if (!email) return null;

  // Only link to a pre-existing account once Supabase has verified the email address.
  const existing = await authStorage.getUserByEmail(email);
  if (existing) {
    return supabaseUser.email_confirmed_at ? existing : null;
  }

  const metadata = supabaseUser.user_metadata ?? {};
  return authStorage.upsertUser({
    id: supabaseUser.id,
    email,
    // Passwords are managed by Supabase Auth; this value can never match a login attempt.
    password: `supabase:${randomBytes(16).toString("hex")}`,
    firstName: typeof metadata.first_name === "string" ? metadata.first_name.slice(0, 100) : null,
    lastName: typeof metadata.last_name === "string" ? metadata.last_name.slice(0, 100) : null,
  });
}

export function registerAuthRoutes(app: Express): void {
  app.post("/api/auth/session", async (req, res, next) => {
    const parsed = sessionBodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Invalid request" });
    }
    try {
      const supabaseUser = await verifySupabaseToken(parsed.data.accessToken);
      if (!supabaseUser) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const user = await findOrCreateLocalUser(supabaseUser);
      if (!user) {
        return res.status(403).json({ message: "Please confirm your email address first." });
      }
      req.login(user, (err) => {
        if (err) return next(err);
        res.json(toPublicUser(user));
      });
    } catch (err) {
      next(err);
    }
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.sendStatus(200);
    });
  });

  app.get("/api/auth/user", (req, res) => {
    if (!req.isAuthenticated() || !req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    res.json(toPublicUser(req.user as User));
  });
}
