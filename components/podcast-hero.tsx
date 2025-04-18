import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import Image from "next/image";

export function PodcastHero() {
  return (
    <section className="relative pt-20 pb-4 md:pt-24 md:pb-16 lg:pt-36 lg::pb-24">
      <div className="container">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_450px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <div className="flex items-center lg:-ms-2 mb-3 -ms-1">
                <Image
                  src={"/logo.png"}
                  width={55}
                  height={55}
                  className="md:w-auto md:h-auto w-9 h-9 lg:mt-2"
                  alt="logo"
                />
                <h1 className="text-parch text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl leading-normal pe-2">
                  پارچ کست
                </h1>
              </div>

              <p className="text-muted-foreground md:text-xl">
                پادکست “پارچ کست” یک برنامه صوتی جذاب و متنوع است که به بررسی
                موضوعات مختلف فرهنگی، اجتماعی و علمی می‌پردازد. این پادکست با
                میزبانی متخصصان و مهمانان مختلف، تلاش می‌کند تا با ارائه بحث‌ها
                و نظرات عمیق، شنوندگان را به تفکر وادارد و آگاهی آن‌ها را در
                زمینه‌های مختلف افزایش دهد. هر قسمت از “پارچ کست” با رویکردی
                خلاقانه و engaging تولید می‌شود و هدف آن ایجاد فضایی است که در
                آن گوش دادن به اطلاعات جدید همزمان با لذت و سرگرمی همراه باشد.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button
                size="lg"
                className="!rounded-md border-parch [&::before]:!size-[12rem] cursor-pointer"
              >
                <div className="!rounded-md !gap-2.5 border-parch-inner-btn !bg-white text-blue-parch flex items-center px-4 py-1 !text-black ![background:white] text-lg">
                  <span>اکنون گوش کن</span>
                  <Play className="h-5 w-5" />
                </div>
              </Button>
            </div>
          </div>
          <div className="aspect-square overflow-hidden rounded-xl bg-muted lg:order-last">
            <Image
              src="https://picsum.photos/450/450"
              alt="Podcast Cover Art"
              width={450}
              height={450}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
