import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import LenisProvider from "@/components/lenis-provider";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isRu = locale === "ru";
  
  return {
    title: {
      template: "%s | Nurbek Burkhanoff",
      default: isRu ? "Нурбек Бурханов | Senior Full-Stack Разработчик" : "Nurbek Burkhanoff | Senior Full-Stack Developer",
    },
    description: isRu 
      ? "Портфолио Нурбека Бурханова - Senior Full-Stack разработчика и UI/UX дизайнера. Проектирование высоконагруженных систем, Next.js, FastAPI, PostgreSQL."
      : "Portfolio of Nurbek Burkhanoff - Senior Full-Stack Engineer and UI/UX Designer. High-performance systems, Next.js, FastAPI, PostgreSQL.",
    metadataBase: new URL("https://burkhanoff.dev"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        uz: "/uz",
        ru: "/ru",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ru" ? "ru_RU" : "uz_UZ",
      url: `https://burkhanoff.dev/${locale}`,
      title: isRu ? "Нурбек Бурханов | Senior Full-Stack Разработчик" : "Nurbek Burkhanoff | Senior Full-Stack Developer",
      description: isRu 
        ? "Портфолио Нурбека Бурханова - Senior Full-Stack разработчика и UI/UX дизайнера."
        : "Portfolio of Nurbek Burkhanoff - Senior Full-Stack Engineer and UI/UX Designer.",
      siteName: "Nurbek Burkhanoff Portfolio",
    },
    twitter: {
      card: "summary_large_image",
      title: isRu ? "Нурбек Бурханов | Senior Full-Stack Разработчик" : "Nurbek Burkhanoff | Senior Full-Stack Developer",
      description: isRu 
        ? "Портфолио Нурбека Бурханова - Senior Full-Stack разработчика и UI/UX дизайнера."
        : "Portfolio of Nurbek Burkhanoff - Senior Full-Stack Engineer and UI/UX Designer.",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  if (!["uz", "ru"].includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" style={{ colorScheme: 'dark' }}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased min-h-screen relative bg-[#050505] text-white overflow-x-hidden selection:bg-[#7C3AED] selection:text-white">
        {/* Persistent background effects */}
        <div className="noise-overlay" />
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="grid-bg" />
          <div className="glow-spot w-[600px] h-[600px] top-[-10%] left-[-10%] bg-[#7C3AED]" />
          <div className="glow-spot w-[500px] h-[500px] bottom-[10%] right-[-5%] bg-[#4F46E5] opacity-10" />
        </div>

        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <div className="relative z-10 min-h-screen flex flex-col">
              {children}
            </div>
          </LenisProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
