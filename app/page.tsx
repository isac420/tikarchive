"use client";

import { useMemo, useState } from "react";

const profiles = [
  {
    username: "user1",
    displayName: "user1",
  },
];

export default function Home() {
  const [query, setQuery] = useState("");

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) =>
      profile.username.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>TikArchive</h1>
      <p>Simple beta test</p>

      <div style={{ marginTop: 24, marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Search profiles..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: "100%",
            maxWidth: 420,
            padding: 12,
            fontSize: 16,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />
      </div>

      <section>
        <h2>Profiles</h2>
        <div style={{ display: "grid", gap: 16, maxWidth: 420 }}>
          {filteredProfiles.map((profile) => (
            <a
              key={profile.username}
              href={`/profiles/${profile.username}`}
              style={{
                display: "block",
                padding: 16,
                border: "1px solid #ddd",
                borderRadius: 12,
                textDecoration: "none",
                color: "black",
              }}
            >
              <strong>{profile.displayName}</strong>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}