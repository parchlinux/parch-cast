import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Calendar, Clock, User } from "lucide-react";
import Image from "next/image";

export default function Podcast() {
  return (
    <main className="min-h-screen">
      <section className="relative pt-20 pb-16 md:pt-36 md:pb-24">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 grid-cols-3 lg:gap-12 ">
            <div className="mx-auto aspect-square overflow-hidden rounded-xl bg-muted">
              <Image
                src="https://picsum.photos/450/450"
                alt="Podcast Cover Art"
                width={450}
                height={450}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4 col-span-2">
              <div className="space-y-3">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink>پارچ کست</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>قسمت اول</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
                <div className="flex flex-col gap-4">
                  <h1 className="text-3xl font-bold sm:text-4xl leading-normal pe-2">
                    قسمت اول: داستان پارچ
                  </h1>{" "}
                  <div className="flex gap-5">
                    <div className="rounded-xl p-6 bg-muted/100">
                      <p className="text-muted-foreground md:text-xl">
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
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar size={18} className="text-gray-400" /> تاریخ
                        انتشار: 11 اسفند 1403
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Clock size={18} className="text-gray-400" /> مدت زمان:
                        64 دقیقه
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <User size={18} className="text-gray-400" /> گویندگان:
                        Erfoux
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
