import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import connectPg from "connect-pg-simple";
import { authStorage } from "./storage";
import { randomBytes } from "crypto";
import { pool } from "../../db";
import { verifySupabaseToken } from "../../supabase";
import { findOrCreateLocalUser } from "./routes";

const devSessionSecret = randomBytes(32).toString("hex");

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    throw new Error("SESSION_SECRET must be set in production.");
  }
  return devSessionSecret;
}

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    pool,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: getSessionSecret(),
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production" ? true : "auto",
      sameSite: "lax",
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  if (process.env.NODE_ENV !== "production") {
    // The v0 preview embeds the app in a cross-site iframe, which only sends SameSite=None cookies.
    app.use((req, _res, next) => {
      if (req.secure && req.session) req.session.cookie.sameSite = "none";
      next();
    });
  }
  app.use(passport.initialize());
  app.use(passport.session());

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await authStorage.getUser(id);
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
}

/**
 * Accepts either the server session cookie or a Supabase access token sent as a Bearer header.
 * The token path is stateless, so it keeps working when cookies are blocked (embedded previews,
 * third-party contexts) or when requests land on different serverless instances.
 */
export const isAuthenticated: RequestHandler = async (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) {
    try {
      const supabaseUser = await verifySupabaseToken(header.slice(7).trim());
      const user = supabaseUser ? await findOrCreateLocalUser(supabaseUser) : null;
      if (user) {
        (req as any).user = user;
        return next();
      }
    } catch (err) {
      return next(err);
    }
  }
  res.status(401).json({ message: "Unauthorized" });
};
