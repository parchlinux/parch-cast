import FooterSection from "@/components/footer-section";
import Header from "@/components/header";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

const Vazir = localFont({
  src: [
    {
      path: "../public/fonts/Vazirmatn-Regular.woff2",
      weight: "400",
    },
    {
      path: "../public/fonts/Vazirmatn-Bold.woff2",
      weight: "700",
    },
  ],
  variable: "--Vazir",
});

export const metadata: Metadata = {
  title: "پارچ کست",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="dark" suppressHydrationWarning>
      <body
        className={`${Vazir.className} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <div className="w-full">
              <Header />
              <div className="min-h-screen">{children}</div>
              <FooterSection />
            </div>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
