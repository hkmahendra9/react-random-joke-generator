import React, { useState } from "react";
import "./App.css";

function App() {
  // Step 1: Create state variables
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 2: Function to fetch joke
  const fetchJoke = async () => {
    setJoke(null);
    setError("");
    setLoading(true);

    try {
      // Step 3: Call the exact API URL expected by the tests
      const response = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );

      if (!response.ok) {
        throw new Error("API request failed");
      }

      // Step 4: Convert response into JSON
      const data = await response.json();

      if (!data.setup || !data.punchline) {
        throw new Error("Invalid joke response");
      }

      // Step 5: Store setup and punchline
      setJoke({ setup: data.setup, punchline: data.punchline });
    } catch (err) {
      // Step 6: Handle API error
      setError("Could not fetch a joke. Try again.");
    } finally {
      // Step 7: Stop loading
      setLoading(false);
    }
  };

  // Step 8: Display UI
  return (
    <div className="app-container">
      <div className="joke-card">
        <h1>Random Joke</h1>

        <p className="description">
          Click the button to fetch a fresh one.
        </p>

        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>

        <div className="joke-content">
          {!loading && !joke && !error && (
            <p className="initial-message">No joke yet.</p>
          )}

          {joke && (
            <div className="joke-text">
              <p className="joke-setup">{joke.setup}</p>
              <p className="joke-punchline">{joke.punchline}</p>
            </div>
          )}

          {error && (
            <div className="error-section">
              <p className="error-message">{error}</p>

              <button
                className="retry-button"
                onClick={fetchJoke}
                disabled={loading}
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;