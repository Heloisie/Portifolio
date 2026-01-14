import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function SkillCard({ icon: Icon, title, description }: SkillCardProps) {
  return (
    <Card className="shadow-none w-[278px] h-[72px]">
      <CardContent className="flex items-center gap-4 h-full px-4 py-0">
        {/* Ícone */}
        <div className="w-10 h-10 flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6" />
        </div>

        {/* Separador */}
        <Separator orientation="vertical" className="h-10" />

        {/* Texto */}
        <div className="space-y-0 leading-tight">
          <h4 className="font-semibold text-base leading-none">
            {title}
          </h4>
          <p className="text-[10px] text-muted-foreground leading-none">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
