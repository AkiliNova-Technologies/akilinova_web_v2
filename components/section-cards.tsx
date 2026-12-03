"use client";

import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface SectionCard {
  title: string;
  value: string | number;
  description?: string;
  trend?: {
    direction?: "up" | "down";
    value?: string;
    label?: string;
  };
  footer?: {
    primary: string;
    secondary?: string;
  };
  icon?: React.ReactNode;
}

interface SectionCardsProps {
  cards: SectionCard[];
  layout?: "1x4" | "2x2" | "1x3" | "auto";
}

export function SectionCards({ cards, layout = "auto" }: SectionCardsProps) {
  const gridLayouts: Record<
    NonNullable<SectionCardsProps["layout"]>,
    string
  > = {
    "1x4": "grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4",

    "2x2": "grid-cols-1 md:grid-cols-2",

    "1x3": "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",

    auto: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4",
  };

  const getGridClass = () => gridLayouts[layout];

  return (
    <div
      className={cn(
        "grid gap-4 px-4 lg:px-0",
        "dark:*:data-[slot=card]:bg-card",
        getGridClass(),
      )}
    >
      {cards.map((card, index) => (
        <Card key={index} className="@container/card">
          <CardHeader>
            <div className="flex items-start gap-2">
            <CardDescription>{card.title}</CardDescription>

            {card.icon && (
              <div className="ml-auto flex h-10 w-10 items-center justify-center rounded-md bg-muted">
                <div className="text-muted-foreground">{card.icon}</div>
              </div>
            )}
            </div>

            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {card.value}
            </CardTitle>
          </CardHeader>
          {(card.footer || card.trend) && (
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              {card.trend && (
                <div className="line-clamp-1 flex gap-2 font-medium">
                  {card.trend.label ||
                    `Trending ${card.trend.direction} this period`}
                  {card.trend.direction}
                </div>
              )}
              {card.footer && (
                <>
                  {card.footer.primary && (
                    <div className="line-clamp-1 font-medium">
                      {card.footer.primary}
                    </div>
                  )}
                  {card.footer.secondary && (
                    <div className="text-muted-foreground">
                      {card.footer.secondary}
                    </div>
                  )}
                </>
              )}
              {card.description && !card.footer && (
                <div className="text-muted-foreground">{card.description}</div>
              )}
            </CardFooter>
          )}
        </Card>
      ))}
    </div>
  );
}
