import bcrypt from "bcryptjs";
import { HttpError } from "../errors.js";
import { User } from "../models/User.js";
import { sessionCookieName, sessionCookieOptions } from "../session.js";

// A wrong email and a wrong password get exactly the same reply, so nobody can
// use the login form to find out which emails have an account.
const LOGIN_FAILED = "Email or password is incorrect";

// A hash that is compared when the email is unknown, so that both kinds of
// failure take about the same time.
const DUMMY_HASH = bcrypt.hashSync("no-account-has-this-password", 12);

// Throws away any old session and starts a new one for this user, so a session
// id someone had before signing in is useless afterwards.
function startSession(req, user) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((err) => {
      if (err) return reject(err);

      req.session.userId = user._id.toString();

      req.session.save((saveErr) => (saveErr ? reject(saveErr) : resolve()));
    });
  });
}

// POST /api/auth/register
export async function register(req, res) {
  const data = req.body ?? {};

  let user;

  try {
    // The model checks the email and the password and hashes the password.
    user = await User.create({ email: data.email, password: data.password });
  } catch (err) {
    if (err.code === 11000) {
      throw new HttpError(409, "An account with that email already exists");
    }
    throw err;
  }

  await startSession(req, user);

  res.status(201).json(user);
}

// POST /api/auth/login
export async function login(req, res) {
  const data = req.body ?? {};

  if (typeof data.email !== "string" || typeof data.password !== "string") {
    throw new HttpError(400, "Validation failed", {
      ...(typeof data.email !== "string" && { email: "Email is required" }),
      ...(typeof data.password !== "string" && { password: "Password is required" }),
    });
  }

  const user = await User.findOne({ email: data.email.trim().toLowerCase() }).select("+passwordHash");

  if (!user) {
    await bcrypt.compare(data.password, DUMMY_HASH);
    throw new HttpError(401, LOGIN_FAILED);
  }

  const matches = await user.checkPassword(data.password);

  if (!matches) {
    throw new HttpError(401, LOGIN_FAILED);
  }

  await startSession(req, user);

  res.status(200).json(user);
}

// POST /api/auth/logout
export async function logout(req, res) {
  await new Promise((resolve, reject) => {
    req.session.destroy((err) => (err ? reject(err) : resolve()));
  });

  res.clearCookie(sessionCookieName, sessionCookieOptions);
  res.status(204).send();
}

// GET /api/auth/me. requireAuth has already loaded the user or sent a 401.
export async function me(req, res) {
  res.status(200).json(req.user);
}
