import { ArrowRight, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "../containers/section-container";
import { ContactPopup } from "../shared/contact-popup";

interface HeroProps {
  badgeText?: string;
  title?: string;
  subtitle?: string;
  button2Text?: string;
  button2Link?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export const Hero: React.FC<HeroProps> = ({
  badgeText = "Автоматизация вашего бизнеса",
  title = "Разработка и продвижение сайтов в Горно-Алтайске",
  subtitle = "Мы создаем современные и эффективные сайты, которые помогут вашему бизнесу выделиться на рынке, привлечь больше клиентов и увеличить прибыль.",
  button2Text = "Услуги",
  button2Link = "#services",
  imageSrc = "/img/hero_image.webp",
  imageAlt = "Робот — цифровой помощник студии WebGA",
}) => {
  return (
    <SectionContainer
      id="hero"
      className="bg-[url('/img/hero_bg.svg')] bg-cover bg-center bg-no-repeat"
    >
      <div className="grid min-w-0 items-center gap-10 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:gap-12">
        <div className="hero-copy flex min-w-0 flex-col items-center text-center md:items-start md:text-left">
          <Badge
            variant="outline"
            className="flex h-auto items-center gap-2 px-3 py-2"
          >
            {badgeText}
            <Rocket className="size-4" aria-hidden="true" />
          </Badge>
          <h1 className="my-6 max-w-3xl break-words bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-[clamp(2.5rem,5vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.045em] text-balance text-transparent">
            {title}
          </h1>
          <p className="mb-8 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {subtitle}
          </p>
          <div className="flex w-full flex-col gap-4 sm:flex-row">
            <ContactPopup />
            <Button asChild size="lg" variant="outline" className="h-14 w-full sm:w-48">
              <Link href={button2Link}>
                {button2Text}
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="hero-visual mx-auto aspect-4/5 w-full max-w-lg overflow-hidden rounded-xl">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={960}
            height={1200}
            className="size-full object-contain drop-shadow-lg"
            sizes="(max-width: 767px) calc(100vw - 2rem), 42vw"
            preload
          />
        </div>
      </div>
    </SectionContainer>
  );
};
