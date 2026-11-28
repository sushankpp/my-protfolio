export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; lang?: string; code: string };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt?: string;
  date: string; // ISO, e.g. "2026-11-02"
  readTime?: string;
  tags: string[];
  /** Article body. Without it the post page shows a "coming soon" state. */
  content?: BlogBlock[];
}

export const blogData = {
  label: "Blog",
  title: "Notes from what I'm building.",
  link: "/blogs",
  // Placeholder topics drawn from my projects. Replace with real posts and add `content`.
  posts: [
    {
      slug: "adaptive-bitrate-streaming-cinematra",
      title: "How adaptive bitrate streaming works, and how I built it for Cinematra",
      excerpt:
        "Segmenting video, producing multiple renditions and letting the player pick the right one for the viewer's connection.",
      date: "2026-11-10",
      readTime: "8 min read",
      tags: ["Go", "Streaming", "Video"],
      // Sample body so you can see the post layout. Rewrite it in your own words.
      content: [
        {
          type: "p",
          text: "Not every viewer has the same connection. Adaptive bitrate streaming solves this by encoding one video into several qualities and letting the player switch between them while it plays.",
        },
        { type: "h2", text: "The basic idea" },
        {
          type: "p",
          text: "The source video is transcoded into multiple renditions, for example 360p, 720p and 1080p. Each rendition is cut into short segments of a few seconds, and a playlist describes where every segment lives.",
        },
        {
          type: "list",
          items: [
            "Transcode the upload into several resolutions and bitrates.",
            "Split each rendition into small, independently playable segments.",
            "Publish a master playlist that lists every rendition.",
            "Let the player measure its download speed and pick the best fit.",
          ],
        },
        { type: "h2", text: "What a playlist looks like" },
        {
          type: "code",
          lang: "m3u8",
          code: [
            "#EXTM3U",
            "#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360",
            "360p/index.m3u8",
            "#EXT-X-STREAM-INF:BANDWIDTH=2800000,RESOLUTION=1280x720",
            "720p/index.m3u8",
          ].join("\n"),
        },
        {
          type: "quote",
          text: "The player does the clever part: it just keeps asking for the next segment at the quality its connection can afford.",
        },
      ],
    },
    {
      slug: "wordpress-acf-blocks-lessons",
      title: "Lessons from a year and a half of building WordPress ACF blocks",
      excerpt:
        "Patterns that kept client sites maintainable, and the mistakes I would avoid next time.",
      date: "2026-10-18",
      readTime: "6 min read",
      tags: ["WordPress", "ACF", "Frontend"],
    },
    {
      slug: "tfidf-recommendation-engine",
      title: "A small recommendation engine with TF-IDF and cosine similarity",
      excerpt:
        "No heavy ML stack needed: turning film metadata into vectors and finding what is closest.",
      date: "2026-09-27",
      readTime: "7 min read",
      tags: ["Python", "Recommendations", "Search"],
    },
    {
      slug: "ffmpeg-aac-transcoding-symphonia",
      title: "Shrinking audio files with FFmpeg's AAC codec in Symphonia",
      excerpt:
        "Transcoding uploads on the server to cut file sizes while keeping the music sounding good.",
      date: "2026-08-30",
      readTime: "5 min read",
      tags: ["Laravel", "FFmpeg", "Audio"],
    },
  ] satisfies BlogPost[],
};
