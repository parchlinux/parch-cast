import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Episode } from "@/lib/episodes";

export function EpisodeCards({
  episodes,
  section,
}: {
  episodes: Episode[];
  section: "podcast" | "main";
}) {
  return (
    <section
      className={`${section === "main" ? "py-8 md:py-16 lg:py-20" : ""}`}
    >
      <div className={`${section === "main" ? "container" : ""}`}>
        <div className="flex items-start justify-between gap-4 flex-row md:items-center">
          <div>
            <h2
              className={`${
                section === "main"
                  ? "lg:text-4xl md:text-3xl text-2xl font-bold tracking-tight text-parch leading-normal"
                  : "md:text-3xl sm:text-xl font-bold leading-normal "
              }`}
            >
              آخرین قسمت ها
            </h2>
            <p className="text-muted-foreground text-xs sm:text-base">
              از جدیدترین مکالمات ما مطلع شوید
            </p>
          </div>
          <Button variant="link" className="gap-1 pe-0 text-xs md:text-sm">
            مشاهده همه قسمت ها
          </Button>
        </div>
        <div
          className={`mt-8 grid lg:gap-6 md:gap-4 gap-2 grid-cols-2 ${
            section === "main" ? "lg:grid-cols-3" : "lg:grid-cols-3"
          }`}
        >
          {episodes.map((episode) => (
            <Card
              key={episode.slug}
              className="border-0 flex relative justify-center items-center cursor-pointer border-parch"
            >
              <Link href={`/podcast/${episode.slug}`}>
                <div className="flex flex-col border-parch-inner">
                  <div className="aspect-video w-full overflow-hidden md:px-4 px-2 md:py-5 py-2">
                    <Image
                      src={episode.image || "/placeholder.svg"}
                      alt={episode.title}
                      width={200}
                      height={200}
                      className="w-full object-cover transition-all duration-500 hover:scale-x-105 hover:scale-y-110 rounded-lg h-40"
                    />
                  </div>
                  <div className="flex flex-col gap-2 pt-2">
                    <CardHeader className="flex flex-row items-center justify-between md:px-5 px-2">
                      <CardTitle className="text-base md:text-lg">
                        {episode.title}
                      </CardTitle>
                      <CardDescription className="text-xs md:text-sm">
                        {episode.date}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="md:px-5 px-2 text-xs md:text-sm">
                      <p className="line-clamp-4 text-sm text-muted-foreground">
                        {episode.description}
                      </p>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between md:px-5 px-2 md:pb-5 pb-2">
                      <div className="flex items-center text-muted-foreground text-xs md:text-sm">
                        <Clock className="ml-1 md:h-4 md:w-4 h-3.5 w-3.5" />
                        {episode.duration}
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="gap-1 text-xs md:text-sm"
                      >
                        پخش
                        <Play className="md:h-4 md:w-4 h-3.5 w-3.5" />
                      </Button>
                    </CardFooter>
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
