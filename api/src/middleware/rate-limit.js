import { rateLimit } from "express-rate-limit";

// The same error shape as the rest of the API, sent with a 429 status.
function tooManyAttempts(req, res, next, options) {
  res.status(options.statusCode).json({
    error: {
      message: "Too many attempts. Please wait a few minutes and try again.",
      details: null,
    },
  });
}

// Each IP gets 10 tries per 15 minutes on each route, which slows down
// password guessing and mass sign ups without getting in a real user's way.
function makeLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    statusCode: 429,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: tooManyAttempts,
  });
}

export const registerLimiter = makeLimiter();
export const loginLimiter = makeLimiter();
