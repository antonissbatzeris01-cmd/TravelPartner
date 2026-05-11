import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SectionCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  accent?: "blue" | "cyan" | "orange" | "green";
};

const accentClasses = {
  blue: "bg-primary/10 text-primary",
  cyan: "bg-sky/20 text-ocean",
  orange: "bg-sunset/15 text-sunset",
  green: "bg-tropical/15 text-tropical",
};

export function SectionCard({
  title,
  description,
  icon: Icon,
  accent = "blue",
}: SectionCardProps) {
  return (
    <Card className="h-full border-white/80 bg-white/86 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
      <CardHeader className="space-y-4">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-2xl",
            accentClasses[accent],
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <CardTitle className="text-lg text-navy">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
