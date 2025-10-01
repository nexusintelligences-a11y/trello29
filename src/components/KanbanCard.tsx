import { Card } from '@/types/kanban';
import { Calendar, CheckSquare, Paperclip, MessageSquare, Eye, MapPin } from 'lucide-react';
import { CardLabel } from './card/CardLabel';
import { CardCoverDisplay } from './card/CardCoverDisplay';
import { MemberAvatar } from './card/MemberAvatar';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { labelColorClassesWithOpacity } from '@/lib/labelColors';

interface KanbanCardProps {
  card: Card;
  onClick: () => void;
}

export const KanbanCard = ({ card, onClick }: KanbanCardProps) => {
  const totalChecklistItems = card.checklists.reduce((acc, cl) => acc + cl.items.length, 0);
  const completedChecklistItems = card.checklists.reduce(
    (acc, cl) => acc + cl.items.filter((item) => item.completed).length,
    0
  );

  const isDueSoon =
    card.dueDate && !card.completed && card.dueDate.getTime() - Date.now() < 24 * 60 * 60 * 1000;
  const isOverdue = card.dueDate && !card.completed && card.dueDate < new Date();

  return (
    <div
      onClick={onClick}
      className="bg-card rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer border border-border hover:border-primary/20 overflow-hidden group"
    >
      {card.cover && <CardCoverDisplay cover={card.cover} />}

      <div className="p-3">
        {card.labels.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {card.labels.map((label) => (
              <CardLabel key={label.id} label={label} size="compact" />
            ))}
          </div>
        )}

        <h4 className="text-sm font-medium text-card-foreground mb-3 group-hover:text-primary transition-colors">
          {card.title}
        </h4>

        {card.customFields.length > 0 && card.customFields.some(f => f.value) && (
          <div className="flex flex-wrap gap-2 mb-3">
            {card.customFields.filter(f => f.value).map((field) => {
              const colorClass = field.color ? labelColorClassesWithOpacity[field.color] : 'bg-secondary text-secondary-foreground';
              
              return (
                <div
                  key={field.id}
                  className={`px-2 py-1 rounded text-xs font-medium ${colorClass}`}
                  data-testid={`badge-custom-field-${field.id}`}
                >
                  {field.name}: {field.value}
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap gap-2 items-center">
          {card.dueDate && (
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                card.completed
                  ? 'bg-label-green/10 text-label-green'
                  : isOverdue
                  ? 'bg-destructive/10 text-destructive'
                  : isDueSoon
                  ? 'bg-label-yellow/10 text-label-yellow'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              <Calendar className="w-3 h-3" />
              <span>{format(card.dueDate, 'd MMM', { locale: ptBR })}</span>
            </div>
          )}

          {card.description && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <MessageSquare className="w-3.5 h-3.5" />
            </div>
          )}

          {totalChecklistItems > 0 && (
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${
                completedChecklistItems === totalChecklistItems
                  ? 'bg-label-green/10 text-label-green'
                  : 'bg-secondary text-secondary-foreground'
              }`}
            >
              <CheckSquare className="w-3 h-3" />
              <span>
                {completedChecklistItems}/{totalChecklistItems}
              </span>
            </div>
          )}

          {card.attachments.length > 0 && (
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <Paperclip className="w-3.5 h-3.5" />
              <span>{card.attachments.length}</span>
            </div>
          )}

          {card.location && (
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3.5 h-3.5" />
            </div>
          )}

          {card.cover && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Eye className="w-3.5 h-3.5" />
            </div>
          )}
        </div>

        {card.members.length > 0 && (
          <div className="flex gap-1 mt-3">
            {card.members.map((member) => (
              <MemberAvatar key={member.id} member={member} size="sm" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
