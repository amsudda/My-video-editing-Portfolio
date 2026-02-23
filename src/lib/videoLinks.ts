export function parseVideoLinks(videoUrl: string, videoUrls?: string[] | null): string[] {
  if (Array.isArray(videoUrls) && videoUrls.length > 0) {
    return videoUrls.filter((value) => typeof value === 'string' && value.trim().length > 0);
  }

  const trimmed = videoUrl.trim();
  if (!trimmed) {
    return [];
  }

  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is string => typeof value === 'string' && value.trim().length > 0);
    }
  } catch {
    // use fallback formats
  }

  if (trimmed.includes('\n')) {
    return trimmed.split('\n').map((value) => value.trim()).filter(Boolean);
  }

  if (trimmed.includes(',')) {
    return trimmed.split(',').map((value) => value.trim()).filter(Boolean);
  }

  return [trimmed];
}

export function normalizeEmbedUrl(url: string): { type: 'embed'; src: string } | { type: 'native'; src: string } {
  const trimmed = url.trim();

  const youtubeMatch =
    trimmed.match(/(?:youtube\.com\/watch\?v=)([^&]+)/i) ??
    trimmed.match(/(?:youtube\.com\/shorts\/)([^?&/]+)/i) ??
    trimmed.match(/(?:youtu\.be\/)([^?&/]+)/i);
  if (youtubeMatch?.[1]) {
    return { type: 'embed', src: `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&controls=1&modestbranding=1&rel=0` };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch?.[1]) {
    return { type: 'embed', src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&controls=1` };
  }

  return { type: 'native', src: trimmed };
}

export function getVideoPreviewSource(
  url: string,
): { type: 'embed'; src: string } | { type: 'file'; src: string } | { type: 'unknown'; src: string } {
  const trimmed = url.trim();
  if (!trimmed) {
    return { type: 'unknown', src: '' };
  }

  const youtubeMatch =
    trimmed.match(/(?:youtube\.com\/watch\?v=)([^&]+)/i) ??
    trimmed.match(/(?:youtube\.com\/shorts\/)([^?&/]+)/i) ??
    trimmed.match(/(?:youtu\.be\/)([^?&/]+)/i);
  if (youtubeMatch?.[1]) {
    const id = youtubeMatch[1];
    return {
      type: 'embed',
      src: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=1&loop=1&playlist=${id}&modestbranding=1&rel=0`,
    };
  }

  const vimeoMatch = trimmed.match(/vimeo\.com\/(\d+)/i);
  if (vimeoMatch?.[1]) {
    return {
      type: 'embed',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1&loop=1&controls=1&title=0&byline=0&portrait=0`,
    };
  }

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)) {
    return { type: 'file', src: trimmed };
  }

  return { type: 'unknown', src: trimmed };
}
