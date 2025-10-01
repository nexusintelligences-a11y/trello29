import { Card } from '@/types/kanban';
import { CardLabel } from '../card/CardLabel';
import { Tag } from 'lucide-react';
import { defaultLabels } from '@/data/mockData';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { useState } from 'react';

interface CardLabelsSectionProps {
  card: Card;
  onUpdate: (card: Card) => void;
}

export const CardLabelsSection = ({ card, onUpdate }: CardLabelsSectionProps) => {
  const [open, setOpen] = useState(false);

  const toggleLabel = (labelId: string) => {
    const label = defaultLabels.find((l) => l.id === labelId);
    if (!label) return;

    const hasLabel = card.labels.some((l) => l.id === labelId);
    const updatedLabels = hasLabel
      ? card.labels.filter((l) => l.id !== labelId)
      : [...card.labels, label];

    onUpdate({ ...card, labels: updatedLabels });
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        {card.labels.length > 0 ? (
          <div className="cursor-pointer">
            <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Etiquetas
            </h4>
            <div className="flex flex-wrap gap-1">
              {card.labels.map((label) => (
                <CardLabel key={label.id} label={label} size="full" />
              ))}
              <Button variant="secondary" size="sm" className="h-8">
                +
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="ghost" className="w-full justify-start h-auto p-0 hover:bg-transparent">
            <div className="text-left">
              <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Etiquetas
              </h4>
              <Button variant="secondary" size="sm">
                Adicionar etiquetas
              </Button>
            </div>
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <h3 className="font-semibold mb-3">Etiquetas</h3>
        <div className="space-y-1">
          {defaultLabels.map((label) => (
            <button
              key={label.id}
              onClick={() => toggleLabel(label.id)}
              className="w-full flex items-center gap-2 p-2 rounded hover:bg-secondary transition-colors"
            >
              <CardLabel label={label} size="full" />
              {card.labels.some((l) => l.id === label.id) && (
                <span className="ml-auto text-xs">✓</span>
              )}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
