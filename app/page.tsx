import { AboutPodcast } from "@/components/about-podcast";
import { EpisodeCards } from "@/components/episode-cards";
import { PodcastHero } from "@/components/podcast-hero";
import { SubscribeSection } from "@/components/subscribe-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <PodcastHero />
      <EpisodeCards section="main" />
      <AboutPodcast />
      <SubscribeSection />
    </main>
  );
}
