"use client";

interface SoundCloudEmbedProps {
  url: string;
}

export function SoundCloudEmbed({ url }: SoundCloudEmbedProps) {
  if (!url) return null;

  const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    url,
  )}&color=%23171916&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`;

  return (
    <div className="w-full">
      <iframe
        src={embedUrl}
        width="100%"
        height="455"
        allow="autoplay; encrypted-media"
        title="SoundCloud Player"
        className="w-full"
      />
    </div>
  );
}
