import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { toJSONOptions } from "./to-json.js";

// bcrypt only looks at the first 72 bytes of a password, so anything longer is
// refused instead of being cut short without the user knowing.
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;
const SALT_ROUNDS = 12;

// Mongoose schema for a user account.
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: [254, "Email cannot be longer than 254 characters"],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email is not valid"],
    },

    // Only the bcrypt hash is stored, never the password itself.
    // select: false keeps it out of every query unless it is asked for by name.
    passwordHash: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      ...toJSONOptions,
      transform(doc, ret, options) {
        const { passwordHash, ...fields } = toJSONOptions.transform(doc, ret, options);
        return fields;
      },
    },
  }
);

// The plain password is set through this virtual so it is never saved.
// It is checked and hashed in the pre("validate") hook below.
userSchema.virtual("password").set(function (password) {
  this._password = password;
});

userSchema.pre("validate", async function () {
  if (this._password === undefined) {
    if (this.isNew) {
      this.invalidate("password", "Password is required");
    }
    return;
  }

  const password = this._password;

  if (typeof password !== "string" || password.length < MIN_PASSWORD_LENGTH) {
    this.invalidate("password", `Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
    return;
  }

  if (Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES) {
    this.invalidate("password", `Password cannot be longer than ${MAX_PASSWORD_BYTES} bytes`);
    return;
  }

  this.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  this._password = undefined;
});

// Compares a login attempt with the stored hash. The user must have been
// loaded with .select("+passwordHash") for this to work.
userSchema.methods.checkPassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

export const User = mongoose.model("User", userSchema);
