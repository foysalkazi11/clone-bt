// Converts a user-pasted YouTube or Google Drive share URL into an embeddable URL.
// Returns null if the URL is not a recognised video link.

export type VideoProvider = 'youtube' | 'drive';

export interface VideoEmbedResult {
  provider: VideoProvider;
  embedUrl: string;
}

const YOUTUBE_PATTERNS = [
  /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
];

const DRIVE_PATTERN = /drive\.google\.com\/file\/d\/([^/]+)/;

export function parseVideoUrl(url: string): VideoEmbedResult | null {
  for (const pattern of YOUTUBE_PATTERNS) {
    const match = url.match(pattern);
    if (match) {
      return {
        provider: 'youtube',
        embedUrl: `https://www.youtube.com/embed/${match[1]}`,
      };
    }
  }

  const driveMatch = url.match(DRIVE_PATTERN);
  if (driveMatch) {
    return {
      provider: 'drive',
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return null;
}

export function isVideoUrl(url: string): boolean {
  return parseVideoUrl(url) !== null;
}

export function getYoutubeThumbnailUrl(url: string): string | null {
  for (const pattern of YOUTUBE_PATTERNS) {
    const match = url.match(pattern);
    if (match) {
      return `https://img.youtube.com/vi/${match[1]}/mqdefault.jpg`;
    }
  }
  return null;
}
