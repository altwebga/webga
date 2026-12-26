import { Card, CardContent } from "@/components/ui/card";
import { Clock, RussianRuble, ThumbsUp, type LucideIcon } from "lucide-react";
import { SectionContainer } from "../containers/section-container";
import { Heading } from "../shared/heading";

interface Stat {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export interface EnhancedStatSectionProps {
  title: string;
  description: string;
  stats: Stat[];
}

const defaultProps: EnhancedStatSectionProps = {
  title: "Наши преимущества",
  description:
    "Мы предлагаем полный спектр услуг по разработке и продвижению сайтов в Горно-Алтайске. Наша команда профессионалов готова помочь вашему бизнесу выделиться на рынке и привлечь больше клиентов.",
  stats: [
    {
      label: "Опыт",
      value: "> 12 лет",
      description: "в веб-разработке",
      icon: Clock,
    },
    {
      label: "Стоимость",
      value: "-30%",
      description: "ниже чем у конкурентов",
      icon: RussianRuble,
    },
    {
      label: "Качество",
      value: "100%",
      description: "гарантия качества",
      icon: ThumbsUp,
    },
  ],
};

function FeaturedPage({ title, description, stats }: EnhancedStatSectionProps) {
  return (
    <SectionContainer id="featured">
      <div>
        <Heading as="h2" title={title} className="text-center mb-8" />
        <p className="mx-auto mb-12 max-w-3xl text-center text-base leading-relaxed text-pretty text-muted-foreground md:mb-16 md:text-lg">
          {description}
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {stats.map((stat) => (
          <div key={stat.label}>
            <Card className="h-full border border-border/70 bg-card/60 transition-colors hover:border-primary/45">
              <CardContent className="flex h-full flex-col items-center justify-center p-6 text-center">
                <stat.icon className="mb-4 size-10 text-primary" aria-hidden="true" />
                <p className="mb-2 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mb-2 text-5xl font-bold tabular-nums text-foreground md:text-6xl">
                  {stat.value}
                </p>
                <p className="text-lg font-semibold text-primary md:text-xl">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}

export const Featured = () => {
  return <FeaturedPage {...defaultProps} />;
};
