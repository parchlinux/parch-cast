import { EpisodeCards } from "@/components/episode-cards";
import { PodcastPlayer } from "@/components/podcast-player";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { Calendar, CircleDot, Clock, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Podcast() {
  return (
    <main>
      <section className="relative pt-20 sm:pt-24 pb-16 md:pt-36 md:pb-24">
        <div className="lg:container lg:px-8 px-6">
          <div className="grid gap-4 md:gap-6 grid-cols-3 lg:gap-12 md:mb-16 mb-8">
            <div className="aspect-square overflow-hidden rounded-xl bg-muted col-span-3 sm:col-span-1">
              <Image
                src="https://picsum.photos/450/450"
                alt="Podcast Cover Art"
                width={450}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4 sm:col-span-2 col-span-3">
              <div className="space-y-3">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink className="md:tex-sm text-xs">
                        پارچ کست
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage className="md:tex-sm text-xs">
                        قسمت اول
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
                <div className="flex flex-col gap-4">
                  <h1 className="md:text-3xl sm:text-xl font-bold leading-normal pe-2">
                    قسمت اول: داستان پارچ
                  </h1>{" "}
                  <div className="flex flex-col sm:flex-row gap-5">
                    <div className="rounded-xl md:p-5 p-4 bg-muted/100">
                      <p className="text-muted-foreground md:text-lg text-sm text-justify">
                        پادکست “پارچ کست” یک برنامه صوتی جذاب و متنوع است که به
                        بررسی موضوعات مختلف فرهنگی، اجتماعی و علمی می‌پردازد.
                        این پادکست با میزبانی متخصصان و مهمانان مختلف، تلاش
                        می‌کند تا با ارائه بحث‌ها و نظرات عمیق، شنوندگان را به
                        تفکر وادارد و آگاهی آن‌ها را در زمینه‌های مختلف افزایش
                        دهد. هر قسمت از “پارچ کست” با رویکردی خلاقانه و engaging
                        تولید می‌شود و هدف آن ایجاد فضایی است که در آن گوش دادن
                        به اطلاعات جدید همزمان با لذت و سرگرمی همراه باشد.
                      </p>
                    </div>
                    <div className="flex flex-col w-full gap-3">
                      <div className="flex items-center gap-1 text-slate-300">
                        <Calendar size={18} className="text-gray-400" />
                        <span className="lg:text-sm text-xs text-nowrap">
                          تاریخ انتشار: 11 اسفند 1403
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <Clock size={18} className="text-gray-400" />
                        <span className="lg:text-sm text-xs text-nowrap">
                          مدت زمان: 64 دقیقه
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-300">
                        <User size={18} className="text-gray-400" />
                        <span className="lg:text-sm text-xs text-nowrap">
                          گویندگان: Erfoux
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Separator className="mt-5" />
              <div className="flex items-center gap-3">
                <h5>اشتراک گذاری:</h5>
                <div className="flex gap-2">
                  <div className="border p-2 rounded-lg border-parch-active">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 496 512"
                      height="20px"
                      width="20px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm121.8 169.9l-40.7 191.8c-3 13.6-11.1 16.9-22.4 10.5l-62-45.7-29.9 28.8c-3.3 3.3-6.1 6.1-12.5 6.1l4.4-63.1 114.9-103.8c5-4.4-1.1-6.9-7.7-2.5l-142 89.4-61.2-19.1c-13.3-4.2-13.6-13.3 2.8-19.7l239.1-92.2c11.1-4 20.8 2.7 17.2 19.5z"></path>
                    </svg>
                  </div>
                  <div className="border p-2 rounded-lg border-parch-active">
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 448 512"
                      height="20px"
                      width="20px"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid gap-6 grid-cols-12">
            <div className="md:col-span-9 col-span-12">
              <div className="flex flex-col gap-10">
                <div className="flex gap-4 flex-col">
                  <h2 className="md:text-3xl sm:text-xl font-bold leading-normal">
                    متن کامل اپیزود
                  </h2>
                  <div className="rounded-xl md:p-5 p-4 bg-muted/100">
                    <p className="text-muted-foreground md:text-lg text-sm text-justify">
                      پادکست “پارچ کست” یک برنامه صوتی جذاب و متنوع است که به
                      بررسی موضوعات مختلف فرهنگی، اجتماعی و علمی می‌پردازد. این
                      پادکست با میزبانی متخصصان و مهمانان مختلف، تلاش می‌کند تا
                      با ارائه بحث‌ها و نظرات عمیق، شنوندگان را به تفکر وادارد و
                      آگاهی آن‌ها را در زمینه‌های مختلف افزایش دهد. هر قسمت از
                      “پارچ کست” با رویکردی خلاقانه و engaging تولید می‌شود و
                      هدف آن ایجاد فضایی است که در آن گوش دادن به اطلاعات جدید
                      همزمان با لذت و سرگرمی همراه باشد.
                    </p>
                  </div>
                </div>
                <EpisodeCards section={"podcast"} />
              </div>
            </div>
            <div className="md:col-span-3 col-span-12">
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-3">
                  <h4 className="sm:text-lg font-bold mt-1">
                    پرطرفدارترین اپیزودها
                  </h4>
                  <ul className="flex flex-col md:gap-1 gap-2">
                    <li>
                      <Link
                        href={"#"}
                        className="flex items-center gap-1 text-sm text-slate-300"
                      >
                        <CircleDot size={10} />
                        <span>داستان پارچ </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={"#"}
                        className="flex items-center gap-1 text-sm text-slate-300"
                      >
                        <CircleDot size={10} />
                        <span>داستان پارچ </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={"#"}
                        className="flex items-center gap-1 text-sm text-slate-300"
                      >
                        <CircleDot size={10} />
                        <span>داستان پارچ </span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={"#"}
                        className="flex items-center gap-1 text-sm text-slate-300"
                      >
                        <CircleDot size={10} />
                        <span>داستان پارچ پارچ کست </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PodcastPlayer />
    </main>
  );
}
