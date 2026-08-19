"use client";

import { Github, Instagram, Twitter, Youtube } from "lucide-react";
import Image from "next/image";
import { Footer, FooterBottom, FooterColumn, FooterContent } from "./ui/footer";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FooterSection() {
  const pathname = usePathname();

  return (
    <footer className="w-full bg-background">
      <div className="mx-auto">
        <Footer className={`${pathname.includes("/podcast/") ? "pb-12" : ""}`}>
          <FooterContent className="container">
            <FooterColumn className="col-span-2 sm:col-span-3 md:col-span-1">
              <div className="flex items-center">
                <Image src={"/logo.png"} width={30} height={30} alt="logo" />
                <h3 className="text-xl font-bold text-parch">پارچ کست</h3>
              </div>
            </FooterColumn>
            <FooterColumn>
              <h3 className="text-md pt-1 font-semibold">همراه با ما</h3>
              {/* <Link
                href="/contact-us"
                className="text-sm text-muted-foreground"
              >
                تماس با ما
              </Link> */}
              <Link href="/about-us" className="text-sm text-muted-foreground">
                درباره ما
              </Link>
              <Link
                href="/contact-us"
                className="text-sm text-muted-foreground"
              >
                حمایت از پادکست{" "}
              </Link>
              {/* <Link
                href="/contact-us"
                className="text-sm text-muted-foreground"
              >
                همکاری اسپانسر{" "}
              </Link> */}
            </FooterColumn>
            <FooterColumn>
              <h3 className="text-md pt-1 font-semibold">پربازدیدترین‌ها</h3>
              <Link href="/" className="text-sm text-muted-foreground">
                داستان پارچ
              </Link>
              <Link href="/" className="text-sm text-muted-foreground">
                داستان پارچ کست
              </Link>
              <Link href="/" className="text-sm text-muted-foreground">
                پارچ گیمینگ
              </Link>
            </FooterColumn>
            <FooterColumn className="col-span-2 sm:col-span-3 md:col-span-1">
              <h3 className="text-md pt-1 font-semibold">ما را دنبال کنید</h3>
              <span className="text-sm text-muted-foreground text-justify">
                مطالب بیشتر و اطلاعات گوناگونی در شبکه‌های اجتماعی رخ منتشر
                می‌شود که شما را به دنبال کردن آن‌ها دعوت می‌کنیم.
              </span>
              <div className="flex gap-4">
                <Link
                  href={"/"}
                  className="flex justify-center items-center !rounded-full bg-gray-700 border-parch transition [&::before]:!size-[3rem]"
                >
                  <div className="border-parch-inner flex justify-center items-center !rounded-full size-[2rem]">
                    <Github size={16} />
                  </div>
                </Link>
                <Link
                  href={"/"}
                  className="flex justify-center items-center !rounded-full bg-gray-700 border-parch transition [&::before]:!size-[3rem]"
                >
                  <div className="border-parch-inner flex justify-center items-center !rounded-full size-[2rem]">
                    <Twitter size={16} />
                  </div>
                </Link>
                <Link
                  href={"/"}
                  className="flex justify-center items-center !rounded-full bg-gray-700 border-parch transition [&::before]:!size-[3rem]"
                >
                  <div className="border-parch-inner flex justify-center items-center !rounded-full size-[2rem]">
                    <Instagram size={16} />
                  </div>
                </Link>
                <Link
                  href={"/"}
                  className="flex justify-center items-center !rounded-full bg-gray-700 border-parch transition [&::before]:!size-[3rem]"
                >
                  <div className="border-parch-inner flex justify-center items-center !rounded-full size-[2rem]">
                    <Youtube size={16} />
                  </div>
                </Link>
              </div>
            </FooterColumn>
          </FooterContent>
          <FooterBottom>
            <div className="container flex justify-between">
              <div>© 2025 پارچ کست. تمامی حقوق محفوظ است</div>

              <div className="flex items-center gap-4">
                <Link href="/">سیاست حفظ حریم خصوصی</Link>
                <Link href="/">شرایط خدمات</Link>
              </div>
            </div>
          </FooterBottom>
        </Footer>
      </div>
    </footer>
  );
}
