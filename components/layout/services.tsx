"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import type { CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SectionContainer } from "../containers/section-container";
import { Heading } from "../shared/heading";
import { socialLinks } from "../shared/contact-popup";

interface ServicesItem {
  id: string;
  title: string;
  summary: string;
  fullDescription: React.ReactNode;
  image: string;
}

const defaultServicesItems: ServicesItem[] = [
  {
    id: "item-1",
    title: "Разработка сайтов",
    summary:
      "Создаем современные, адаптивные и высокопроизводительные сайты любой сложности.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Мы специализируемся на разработке веб-проектов, которые работают на
          успех вашего бизнеса. Будь то мощный корпоративный портал, продающий
          лендинг или сложный интернет-магазин — мы используем самые современные
          технологии, чтобы ваш проект был быстрым, безопасным и масштабируемым.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>
            UX/UI проектирование с упором на конверсию посетителей в
            покупателей.
          </li>
          <li>
            Адаптивная верстка (Mobile First) для идеального отображения на
            любых устройствах.
          </li>
          <li>
            Высокая производительность и оптимизация загрузки (оценки 90+ в
            Google PageSpeed).
          </li>
          <li>
            Интеграция с внешними сервисами: CRM, платежными шлюзами, 1С и
            складскими программами.
          </li>
        </ul>
      </div>
    ),
    image: "/img/web.webp",
  },
  {
    id: "item-2",
    title: "SEO-продвижение",
    summary:
      "Комплексная поисковая оптимизация для вывода вашего сайта в топ Яндекс и Google.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Красивый сайт не приносит пользы, если его не видят потенциальные
          клиенты. Наша команда SEO-экспертов проводит глубокую аналитику вашей
          ниши и конкурентов, формируя эффективную стратегию вывода веб-ресурса
          в ТОП-10 поисковых систем Яндекса и Google.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>
            Полный технический аудит ресурса и исправление ошибок, мешающих
            ранжированию.
          </li>
          <li>
            Сбор и кластеризация максимально широкого семантического ядра.
          </li>
          <li>
            Написание и оптимизация качественного контента, настройка метатегов.
          </li>
          <li>
            Легальное наращивание трастовой ссылочной массы для роста авторитета
            домена.
          </li>
        </ul>
      </div>
    ),
    image: "/img/seo.webp",
  },
  {
    id: "item-3",
    title: "Контекстная реклама",
    summary:
      "Настройка эффективных рекламных кампаний в Яндекс.Директ. Прозрачная аналитика.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Нужны продажи «уже завтра»? Контекстная реклама — самый быстрый способ
          получить горячих клиентов. Мы настраиваем кампании в Яндекс.Директ
          так, чтобы каждый вложенный рубль возвращался с максимальной прибылью
          (высокий ROAS).
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>
            Анализ целевой аудитории и подбор максимально конверсионных
            запросов.
          </li>
          <li>
            Создание цепляющих текстово-графических объявлений для поиска и РСЯ.
          </li>
          <li>
            Глубокая настройка веб-аналитики (Яндекс.Метрика) для отслеживания
            каждой заявки и звонка.
          </li>
          <li>
            Регулярная оптимизация ставок, чистка площадок и A/B тестирование
            креативов.
          </li>
        </ul>
      </div>
    ),
    image: "/img/ads.webp",
  },
  {
    id: "item-4",
    title: "Дизайн и брендинг",
    summary:
      "Уникальный визуальный стиль, логотипы и UI/UX дизайн, который запоминается.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Дизайн — это не только про красоту, это язык, на котором ваш бренд
          общается с аудиторией. Мы создаем осмысленный визуальный стиль,
          который отстраивает вас от конкурентов, вызывает доверие и напрямую
          влияет на лояльность клиентов.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>
            Разработка логотипов и полноценных брендбуков (фирменный стиль).
          </li>
          <li>
            Проектирование пользовательских интерфейсов (UI/UX) на основе
            аналитики пользовательского поведения.
          </li>
          <li>
            Дизайн промо-материалов, баннеров для соцсетей и рекламных
            креативов.
          </li>
          <li>
            Редизайн устаревших сайтов для соответствия современным трендам.
          </li>
        </ul>
      </div>
    ),
    image: "/img/brand.webp",
  },
  {
    id: "item-5",
    title: "Обслуживание сайтов",
    summary: "Техническая поддержка, обновление контента и защита от вирусов.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Сайт — это живой организм, который требует регулярного ухода. Мы берем
          на себя все технические заботы: от продления домена и хостинга до
          экстренного восстановления после сбоев. Вы занимаетесь бизнесом, а мы
          — бесперебойной работой вашего ресурса.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>Круглосуточный мониторинг доступности сайта (Uptime).</li>
          <li>Регулярное создание и проверка резервных копий (бэкапов).</li>
          <li>
            Защита от DDoS-атак, сканирование и удаление вредоносного кода.
          </li>
          <li>
            Внесение правок в контент, добавление новых страниц и функционала по
            запросу.
          </li>
        </ul>
      </div>
    ),
    image: "/img/services.webp",
  },
  {
    id: "item-6",
    title: "SMM-продвижение",
    summary:
      "Раскрутка в социальных сетях. Создаем вовлекающий контент и настраиваем таргетинг.",
    fullDescription: (
      <div className="space-y-4">
        <p>
          Социальные сети — мощный инструмент для формирования бренд-комьюнити и
          генерации лидов. Мы берем социальные сети вашего бизнеса под ключ:
          генерируем идеи, снимаем, пишем и запускаем рекламу, чтобы превратить
          подписчиков в преданных покупателей.
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-4 text-muted-foreground text-sm">
          <li>Разработка индивидуальной SMM-стратегии и контент-плана.</li>
          <li>
            Оформление сообществ и создание единого визуального стиля профиля.
          </li>
          <li>
            Копирайтинг, продающие и вовлекающие посты, создание Reels/Shorts.
          </li>
          <li>Настройка и ведение таргетированной рекламы (ВКонтакте и др).</li>
        </ul>
      </div>
    ),
    image: "/img/smm.webp",
  },
];

const defaultCarouselOptions = {
  align: "start" as const,
  loop: true,
  breakpoints: {
    "(max-width: 768px)": {
      dragFree: true,
    },
  },
};

interface ServicesProps {
  title?: string;
  items?: ServicesItem[];
}

function Services({
  title = "Наши услуги",
  items = defaultServicesItems,
}: ServicesProps) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };

    updateSelection();
    carouselApi.on("select", updateSelection);

    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  return (
    <SectionContainer id="services">
      <div>
        <div className="mb-8 flex items-end justify-between gap-4">
          <Heading as="h2" title={title} />
          <div className="flex shrink-0 items-center justify-center gap-2">
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!canScrollPrev}
              aria-label="Предыдущие услуги"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!canScrollNext}
              aria-label="Следующие услуги"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
      <div className="mx-auto min-w-0 overflow-hidden">
        <Carousel setApi={setCarouselApi} opts={defaultCarouselOptions}>
          <CarouselContent>
              {items.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="pl-5 md:basis-1/2 lg:basis-1/4"
                >
                  <div className="h-full">
                    <Dialog>
                      <DialogTrigger asChild>
                        <button
                          type="button"
                          className="group flex h-full w-full flex-col justify-between rounded-xl border border-transparent p-4 text-left transition-colors hover:border-border hover:bg-accent/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <div>
                            <div className="flex aspect-square bg-accent-foreground text-clip rounded-xl overflow-hidden">
                              <div className="flex-1">
                                <div className="relative size-full origin-bottom py-6 transition-transform duration-300 group-hover:scale-[1.03]">
                                  <Image
                                    src={item.image}
                                    alt={item.title}
                                    width={960}
                                    height={1200}
                                    className="size-full rounded-lg object-contain object-center drop-shadow-md"
                                    sizes="(max-width: 767px) calc(100vw - 5rem), (max-width: 1023px) 44vw, 22vw"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="mb-2 line-clamp-3 wrap-break-word pt-4 text-lg font-medium md:mb-3 md:pt-4 md:text-xl lg:pt-4 lg:text-2xl transition-colors">
                            {item.title}
                          </div>
                          <div className="mb-4 line-clamp-2 text-sm text-muted-foreground md:text-base">
                            {item.summary}
                          </div>
                          <div className="mt-auto flex items-center text-sm font-semibold text-primary">
                            Подробнее{" "}
                            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                          </div>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle className="text-2xl">
                            {item.title}
                          </DialogTitle>
                          <DialogDescription asChild>
                            <div className="pt-4">{item.fullDescription}</div>
                          </DialogDescription>
                        </DialogHeader>
                        <div className="mt-6 flex flex-wrap justify-end gap-3">
                          {socialLinks.map((link) => (
                            <Button
                              key={link.title}
                              asChild
                              variant="outline"
                              className="flex h-12 w-full min-w-32 items-center gap-2 md:w-auto"
                            >
                              <a
                                href={`${link.url}?text=${encodeURIComponent(`Здравствуйте! Меня интересует: ${item.title}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Image
                                  src={link.icon}
                                  alt=""
                                  width={20}
                                  height={20}
                                  className="size-5"
                                  aria-hidden="true"
                                />
                                {link.title}
                              </a>
                            </Button>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>
    </SectionContainer>
  );
}

export { Services, defaultServicesItems as data };
