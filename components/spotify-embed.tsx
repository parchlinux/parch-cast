"use client";

interface SpotifyEmbedProps {
  url: string;
}

export function SpotifyEmbed({ url }: SpotifyEmbedProps) {
  if (!url) return null;

  return (
    <div className="w-full">
      <iframe
        src={url}
        width="100%"
        height="352"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        className="rounded-xl"
      />
    </div>
  );
}
