// App entry point: creates the Express server, wires up the routes and
// error handlers, and starts listening for requests.
import express from "express";
import helmet from "helmet";
import { notFound, errorHandler } from "./middleware/errorHandlers.js";
import authRouter from "./routes/auth.js";
import commentsRouter from "./routes/comments.js";
import showsRouter from "./routes/shows.js";
import watchlistRouter from "./routes/watchlist.js";
import { connectDb } from "./db.js";
import { createSessionMiddleware } from "./session.js";

// Sessions are signed with this secret, so the server must not run without it.
if (!process.env.SESSION_SECRET) {
  console.error("SESSION_SECRET is not set. Copy .env.example to .env and put a long random string in it.");
  process.exit(1);
}

// Connect to MongoDB before accepting requests. The session store shares this connection.
await connectDb();

const app = express();

// In production the API sits behind a proxy that handles HTTPS, and secure
// cookies are only sent when Express trusts that proxy.
if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

app.use(helmet());
app.use(express.json());
app.use(createSessionMiddleware());

app.use("/api/auth", authRouter);
app.use("/api/comments", commentsRouter);
app.use("/api/shows", showsRouter);
app.use("/api/watchlist", watchlistRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT ?? 4000;

app.listen(PORT, () => {
  console.log(`Show Tracker API running at http://localhost:${PORT}`);
});
