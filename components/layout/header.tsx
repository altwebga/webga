import { AppNav } from "../shared/app-nav";
import { Logo } from "../shared/logo";
import { AnimatedThemeToggler } from "../ui/animated-theme-toggler";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-dashed bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          aria-label="WebGA — на главную"
          className="flex min-h-11 items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Logo />
          <span className="hidden text-lg font-bold md:block">webga</span>
        </Link>
        <div className="flex flex-row-reverse items-center gap-3 md:flex-row md:gap-6">
          <div>
            <AppNav />
          </div>
          <AnimatedThemeToggler className="flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
        </div>
      </div>
    </header>
  );
}
