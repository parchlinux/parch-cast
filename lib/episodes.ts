import fs from "fs";
import path from "path";
import matter from "gray-matter";

const episodesDir = path.join(process.cwd(), "content/episodes");

export interface Episode {
  slug: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  image: string;
  audioUrl?: string;
  soundcloudUrl?: string;
  spotifyUrl?: string;
  hosts?: string[];
  tags?: string[];
  featured?: boolean;
  order?: number;
  content: string;
}

function getEpisodeData(fileName: string): Episode {
  const slug = fileName.replace(/\.mdx$/, "");
  const filePath = path.join(episodesDir, fileName);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || "",
    description: data.description || "",
    date: data.date || "",
    duration: data.duration || "",
    image: data.image || "",
    audioUrl: data.audioUrl || "",
    soundcloudUrl: data.soundcloudUrl || undefined,
    spotifyUrl: data.spotifyUrl || undefined,
    hosts: data.hosts || [],
    tags: data.tags || [],
    featured: data.featured || false,
    order: data.order || 0,
    content,
  };
}

export function getAllEpisodes(): Episode[] {
  const fileNames = fs.readdirSync(episodesDir);
  const episodes = fileNames
    .filter((name) => name.endsWith(".mdx"))
    .map((fileName) => getEpisodeData(fileName));

  return episodes.sort((a, b) => {
    if (a.order && b.order) return a.order - b.order;
    return a.date.localeCompare(b.date);
  });
}

export function getEpisode(slug: string): Episode | undefined {
  const fileName = `${slug}.mdx`;
  const filePath = path.join(episodesDir, fileName);

  if (!fs.existsSync(filePath)) return undefined;

  return getEpisodeData(fileName);
}

export function getFeaturedEpisodes(): Episode[] {
  return getAllEpisodes().filter((ep) => ep.featured);
}

export function getAllSlugs(): string[] {
  const fileNames = fs.readdirSync(episodesDir);
  return fileNames
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => name.replace(/\.mdx$/, ""));
}
