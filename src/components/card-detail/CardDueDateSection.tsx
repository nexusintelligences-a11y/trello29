import { Card } from '@/types/kanban';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar as CalendarComponent } from '../ui/calendar';
import { Checkbox } from '../ui/checkbox';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState } from 'react';

interface CardDueDateSectionProps {
  card: Card;
  onUpdate: (card: Card) => void;
}

export const CardDueDateSection = ({ card, onUpdate }: CardDueDateSectionProps) => {
  const [open, setOpen] = useState(false);

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      onUpdate({ ...card, dueDate: date });
      setOpen(false);
    }
  };

  const handleRemoveDate = () => {
    onUpdate({ ...card, dueDate: undefined, completed: false });
    setOpen(false);
  };

  const handleToggleComplete = () => {
    onUpdate({ ...card, completed: !card.completed });
  };

  const isDueSoon =
    card.dueDate && !card.completed && card.dueDate.getTime() - Date.now() < 24 * 60 * 60 * 1000;
  const isOverdue = card.dueDate && !card.completed && card.dueDate < new Date();

  if (!card.dueDate) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div className="cursor-pointer">
            <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Data de vencimento
            </h4>
            <Button variant="secondary" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              Adicionar data
            </Button>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
          <CalendarComponent
            mode="single"
            selected={undefined}
            onSelect={handleDateChange}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <div>
      <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase flex items-center gap-2">
        <Clock className="w-4 h-4" />
        Data de vencimento
      </h4>
      <div className="flex items-center gap-2">
        <Checkbox checked={card.completed} onCheckedChange={handleToggleComplete} />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              className={
                card.completed
                  ? 'bg-label-green/10 text-label-green hover:bg-label-green/20'
                  : isOverdue
                  ? 'bg-destructive/10 text-destructive hover:bg-destructive/20'
                  : isDueSoon
                  ? 'bg-label-yellow/10 text-label-yellow hover:bg-label-yellow/20'
                  : ''
              }
            >
              <Calendar className="w-4 h-4 mr-2" />
              {format(card.dueDate, "d 'de' MMMM", { locale: ptBR })}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-4">
            <CalendarComponent
              mode="single"
              selected={card.dueDate}
              onSelect={handleDateChange}
              initialFocus
            />
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={handleRemoveDate}
              className="w-full mt-2"
            >
              Remover data
            </Button>
          </PopoverContent>
        </Popover>
        {card.completed && (
          <span className="text-xs text-label-green font-medium">Concluído</span>
        )}
        {!card.completed && isOverdue && (
          <span className="text-xs text-destructive font-medium">Atrasado</span>
        )}
        {!card.completed && isDueSoon && !isOverdue && (
          <span className="text-xs text-label-yellow font-medium">Vence em breve</span>
        )}
      </div>
    </div>
  );
};
