import { AboutPodcast } from "@/components/about-podcast";
import { EpisodeCards } from "@/components/episode-cards";
import { PodcastHero } from "@/components/podcast-hero";
import { SubscribeSection } from "@/components/subscribe-section";
import { getAllEpisodes } from "@/lib/episodes";

export default function Home() {
  const episodes = getAllEpisodes();

  return (
    <main className="container max-w-7xl">
      <PodcastHero />
      <EpisodeCards episodes={episodes} section="main" />
      <AboutPodcast />
      <SubscribeSection />
    </main>
  );
}
