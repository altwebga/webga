"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";
import { SectionContainer } from "../containers/section-container";
import { ContactPopup } from "../shared/contact-popup";

interface CallToActionProps {
  icon?: React.ElementType;
  title?: string;
  description?: string;
  features?: string[];
}

export function CallToAction({
  icon: Icon = Zap,
  title = "Готовы начать проект?",
  description = "Напишите нам, и мы свяжемся с вами в течение 15 минут для обсуждения деталей.",
  features = [
    "Бесплатная консультация",
    "Анализ вашего проекта",
    "Разработка стратегии продвижения",
    "Подбор оптимального стека технологий",
  ],
}: CallToActionProps) {
  return (
    <SectionContainer id="cta">
      <div className="max-w-6xl mx-auto">
        <div>
          <Card className="overflow-hidden border-primary/25 bg-card/60">
            <div className="flex flex-col items-center md:flex-row">
              <CardContent className="flex-1 p-8 lg:p-12">
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className="flex size-14 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10"
                  >
                    <Icon className="size-7 text-primary" aria-hidden="true" />
                  </span>
                  <h2 className="bg-linear-to-r from-primary to-primary/70 bg-clip-text text-3xl font-bold text-balance text-transparent lg:text-4xl">
                    {title}
                  </h2>
                </div>
                <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
                  {description}
                </p>
                <ContactPopup />
              </CardContent>
              <div className="hidden md:flex flex-1 p-8 lg:p-12 border-l border-border/50">
                <ul className="space-y-6 text-base font-medium">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </SectionContainer>
  );
}
