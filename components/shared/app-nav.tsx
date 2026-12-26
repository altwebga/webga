"use client";

import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

import { useScrollspy } from "@/hooks/use-scrollspy";

const navLinks = [
  { title: "Главная", href: "/#hero", id: "hero" },
  { title: "Услуги", href: "/#services", id: "services" },
  { title: "Как мы работаем", href: "/#process", id: "process" },
  { title: "Контакты", href: "/#cta", id: "cta" },
];

const navIds = navLinks.map((link) => link.id);

function MobileNav() {
  const [open, setOpen] = useState(false);
  const activeId = useScrollspy(navIds, 80);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" className="h-11 px-3">
          <Menu aria-hidden="true" />
          <span className="ml-2">Меню</span>
        </Button>
      </SheetTrigger>
      <SheetContent side={"left"} aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle className="sr-only">Меню</SheetTitle>
        </SheetHeader>
        <nav className="px-4 mt-8">
          <ul className="flex flex-col gap-6 list-none">
            {navLinks.map((link) => {
              const isActive =
                activeId === link.id || (activeId === "" && link.id === "hero");
              return (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative flex min-h-11 items-center rounded-sm text-lg transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                      isActive
                        ? "text-primary font-medium"
                        : "text-muted-foreground",
                    )}
                  >
                    {link.title}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

function DesktopNav() {
  const activeId = useScrollspy(navIds, 80);

  return (
    <nav>
      <ul className="flex gap-8 list-none">
        {navLinks.map((link) => {
          const isActive =
            activeId === link.id || (activeId === "" && link.id === "hero");
          return (
            <li key={link.title}>
              <Link
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-11 items-center rounded-sm py-2 text-sm font-medium transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                  isActive ? "text-primary" : "text-muted-foreground",
                )}
              >
                {link.title}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AppNav() {
  return (
    <>
      <div className="md:hidden">
        <MobileNav />
      </div>
      <div className="hidden md:block">
        <DesktopNav />
      </div>
    </>
  );
}
