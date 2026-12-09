"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "../../../components/AuthContext";

// Form for editing an existing watchlist item
export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const { user, loading } = useAuth();

  // Get the watchlist item ID from the URL, Tvmaze ID, status, episodes watched, and rating from the form state
  const watchlistId = params.id;
  const [tvmazeId, setTvmazeId] = useState("");
  const [status, setStatus] = useState("plan_to_watch");
  const [episodesWatched, setEpisodesWatched] = useState("");
  const [rating, setRating] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // If nobody is signed in, send them to the login page
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [loading, user, router]);

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");

    // This will send a updated item to the API to update the watchlist item with the new values
    try {
      const showResponse = await fetch(
        "/api/shows/" + tvmazeId
      );

      if (!showResponse.ok) {
        setError("Show could not be found.");
        setSaving(false);
        return;
      }

      const show = await showResponse.json();

      const response = await fetch(
        "/api/watchlist/" + watchlistId,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            tvmazeId: Number(tvmazeId),
            name: show.name,
            status,
            episodesWatched: Number(episodesWatched),
            rating: Number(rating),
          }),
        }
      );

      // If the user is signed out, send them to the login page
      if (response.status === 401) {
        router.push("/login");
        return;
      }

      // If the user does not own the item, show an error
      if (response.status === 403) {
        setError("You are not allowed to edit this watchlist item.");
        setSaving(false);
        return;
      }

      if (!response.ok) {
        setError("Could not update watchlist item.");
        setSaving(false);
        return;
      }

      // This will push the user back to watchlist page after his changes have been saved
      router.push("/watchlist");
      router.refresh();
    } catch (error) {
      console.error(error);
      setError("Could not update watchlist item.");
    } finally {
      setSaving(false);
    }
  }

  // Wait until the account check is finished before showing the form
  if (loading || !user) {
    return <p>Checking account...</p>;
  }

  return (
    <>
      <h1>Edit Watchlist Item</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label>
            TVMaze ID
            <br />
            <input
              type="number"
              value={tvmazeId}
              onChange={(e) => setTvmazeId(e.target.value) }
            />
          </label>
        </p>

        <p>
          <label>
            Status
            <br />
            <select
              value={status} onChange={(e) => setStatus(e.target.value) }
            >
              <option value="plan_to_watch">
                Plan to watch
              </option>

              <option value="watching">
                Watching
              </option>

              <option value="finished">
                Finished
              </option>

              <option value="dropped">
                Dropped
              </option>
            </select>
          </label>
        </p>

        <p>
          <label>
            Episodes Watched
            <br />
            <input
              type="number"
              min="0"
              value={episodesWatched}
              onChange={(e) => setEpisodesWatched(e.target.value) }
            />
          </label>
        </p>

        <p>
          <label>
            Rating
            <br />
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value) }
            />
          </label>
        </p>

        {error && <p className="field-error">{error}</p>}
        <button type="submit" disabled={saving} > {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </>
  );
}