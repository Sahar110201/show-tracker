import session from "express-session";
import { MongoStore } from "connect-mongo";
import mongoose from "mongoose";

const isProduction = process.env.NODE_ENV === "production";

export const sessionCookieName = "sid";

// httpOnly keeps the cookie away from page JavaScript, sameSite "lax" stops it
// being sent on cross-site form posts, and secure sends it over HTTPS only in production.
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: isProduction,
  path: "/",
};

// Sessions are kept in MongoDB so they survive a server restart.
// This must be called after connectDb() so the connection can be shared.
export function createSessionMiddleware() {
  return session({
    name: sessionCookieName,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      client: mongoose.connection.getClient(),
      collectionName: "sessions",
      ttl: 7 * 24 * 60 * 60,
    }),
    cookie: {
      ...sessionCookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    },
  });
}
