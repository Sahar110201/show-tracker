import { HttpError } from "../errors.js";

// This returns a 403 unless the signed-in user owns the item.
// owner is an ObjectId, so it is compared with equals() and not ===.
export function checkOwner(item, user) {
  if (!item.owner || !item.owner.equals(user._id)) {
    throw new HttpError(403, "Only the owner of this item can do this");
  }
}