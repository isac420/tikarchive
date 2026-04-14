type Props = {
  params: Promise<{ username: string }>;
};

const profileMap: Record<
  string,
  {
    displayName: string;
    thumbnail: string;
    videoTitle: string;
    videoSlug: string;
  }
> = {
  user1: {
    displayName: "user1",
    thumbnail:
      "https://media.tikarchive.com/userprofile1/14-01-01-000000-0h-2m-46s_Eduard.Khil-thumbnail.jpeg",
    videoTitle: "Eduard Khil video",
    videoSlug: "user1-eduardkhil",
  },
};

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;
  const profile = profileMap[username];

  if (!profile) {
    return <main style={{ padding: 24 }}>Profile not found.</main>;
  }

  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <a href="/">← Back</a>
      <h1 style={{ marginTop: 16 }}>{profile.displayName}</h1>

      <div style={{ marginTop: 24 }}>
        <a
          href={`/videos/${profile.videoSlug}`}
          style={{ textDecoration: "none", color: "black" }}
        >
          <img
            src={profile.thumbnail}
            alt={profile.videoTitle}
            style={{
              width: "100%",
              maxWidth: 420,
              borderRadius: 12,
              display: "block",
            }}
          />
          <h2 style={{ marginTop: 12 }}>{profile.videoTitle}</h2>
        </a>
      </div>
    </main>
  );
}