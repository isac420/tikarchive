type Props = {
  params: Promise<{ slug: string }>;
};

const videoMap: Record<
  string,
  {
    title: string;
    videoUrl: string;
    username: string;
  }
> = {
  "user1-eduardkhil": {
    title: "Eduard Khil video",
    videoUrl:
      "https://media.tikarchive.com/userprofile1/14-01-01-000000-0h-2m-46s_Eduard.Khil.mp4",
    username: "user1",
  },
};

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const video = videoMap[slug];

  if (!video) {
    return <main style={{ padding: 24 }}>Video not found.</main>;
  }

  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <a href={`/profiles/${video.username}`}>← Back to profile</a>
      <h1 style={{ marginTop: 16 }}>{video.title}</h1>

      <video
        controls
        playsInline
        style={{ width: "100%", maxWidth: 720, marginTop: 24, borderRadius: 12 }}
      >
        <source src={video.videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </main>
  );
}