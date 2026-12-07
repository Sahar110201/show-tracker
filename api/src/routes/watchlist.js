import { Router } from "express";
import { listWatchlist, getWatchlistItem, addWatchlistItem, updateWatchlistItem, deleteWatchlistItem,} from "../controllers/watchlistlogic.js";
import { requireAuth } from "../middleware/require-auth.js";

const router = Router();

// This will get all watchlist items
router.get("/", requireAuth, listWatchlist);

// This will get one watchlist item by ID
router.get("/:id", requireAuth, getWatchlistItem);

// This will add a new watchlist item
router.post("/", requireAuth, addWatchlistItem);

// This will update a watchlist item by ID
router.put("/:id", requireAuth, updateWatchlistItem);

// This will delete a watchlist item by ID
router.delete("/:id", requireAuth, deleteWatchlistItem);

export default router;
