import { HttpError } from "../errors.js";
import { User } from "../models/User.js";

// This returns a 401 unless the request has a signed-in session.
// The user is loaded from the database on every request so a deleted account
// stops working straight away, and it is put on req.user for the controllers.
export async function requireAuth(req, res, next) {
  const userId = req.session?.userId;

  if (!userId) {
    throw new HttpError(401, "You must be signed in to do this");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new HttpError(401, "You must be signed in to do this");
  }

  req.user = user;
  next();
}
