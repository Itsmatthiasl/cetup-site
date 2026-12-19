export type VslSource =
  | { kind: "empty" }
  | { kind: "file"; src: string }
  | { kind: "embed"; src: string; title: string };

export function resolveVsl(raw: string): VslSource {
  const url = raw.trim();
  if (!url) return { kind: "empty" };

  if (/\.(mp4|webm)(\?|#|$)/i.test(url)) return { kind: "file", src: url };

  const youtube = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i,
  );
  if (youtube) {
    return {
      kind: "embed",
      title: "Cetup video",
      src: `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0&modestbranding=1`,
    };
  }

  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeo) {
    return {
      kind: "embed",
      title: "Cetup video",
      src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`,
    };
  }

  if (/youtube\.com\/embed|player\.vimeo\.com/i.test(url)) {
    return { kind: "embed", title: "Cetup video", src: url };
  }

  return { kind: "file", src: url };
}
