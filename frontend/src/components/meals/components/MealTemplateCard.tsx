import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// This type is based on the structure in /lib/constant.ts
// It should be updated to match the actual API response type later.
export interface Template {
  id: string;
  name: string;
  category: string;
  description: string;
  duration: string;
  createdBy: string;
  createdAt: string;
}

interface MealTemplateCardProps {
  template: Template;
}

export const MealTemplateCard = ({ template }: MealTemplateCardProps) => {
  // Placeholder for data not in the current model
  const usageCount = Math.floor(Math.random() * 100);

  return (
    <Card className="w-96 h-96 flex flex-col justify-between bg-card text-card-foreground border-2 border-foreground/20 rounded-lg p-6 hover:border-primary transition-colors cursor-pointer">
      <div className="flex flex-col gap-3">
        <h2 className="text-2xl font-bold">{template.name}</h2>
        <Badge variant="outline" className="w-fit">{template.category}</Badge>
        <p className="text-muted-foreground mt-4 text-sm">
          {template.description}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between w-full text-sm text-muted-foreground">
          <span>Duration: {template.duration}</span>
          <span>Used: {usageCount} times</span>
        </div>
        <Separator className="bg-border" />
        <div className="flex justify-between w-full text-sm text-muted-foreground">
          <span>By: {template.createdBy}</span>
          <span>{new Date(template.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, '-')}</span>
        </div>
      </div>
    </Card>
  );
};