import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { YandexMetrika } from "@/components/shared/yandex-metrika";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://webga.ru"),
  title: "Разработка и продвижение сайтов в Горно-Алтайске | WebGA",
  description:
    "Студия WebGA предлагает профессиональную разработку сайтов, SEO-продвижение, контекстную рекламу и SMM в Горно-Алтайске. Увеличьте продажи вашего бизнеса в интернете!",
  openGraph: {
    title: "Разработка и продвижение сайтов в Горно-Алтайске | WebGA",
    description:
      "Разрабатываем сайты и продвигаем бизнес в интернете: SEO, реклама, SMM и поддержка.",
    locale: "ru_RU",
    type: "website",
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090a0c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-dvh flex-col antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground transition-transform focus-visible:translate-y-0"
          >
            Перейти к содержимому
          </a>
          <Header />
          <main id="main-content" className="grow" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <YandexMetrika />
      </body>
    </html>
  );
}
