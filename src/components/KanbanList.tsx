import { useState } from 'react';
import { List, Card as CardType } from '@/types/kanban';
import { KanbanCard } from './KanbanCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Plus, MoreHorizontal, Archive, Copy, ArrowRight, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';

interface KanbanListProps {
  list: List;
  onCardClick: (card: CardType) => void;
  onArchiveList?: (listId: string) => void;
  onCopyList?: (listId: string) => void;
  onMoveAllCards?: (listId: string, targetListId: string) => void;
  onAddCard?: (listId: string, title: string) => void;
  allLists?: List[];
}

export const KanbanList = ({ 
  list, 
  onCardClick,
  onArchiveList,
  onCopyList,
  onMoveAllCards,
  onAddCard,
  allLists
}: KanbanListProps) => {
  const [addingCard, setAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const handleAddCard = () => {
    if (newCardTitle.trim() && onAddCard) {
      onAddCard(list.id, newCardTitle.trim());
      setNewCardTitle('');
      setAddingCard(false);
      toast({
        title: "Cartão adicionado",
        description: "Um novo cartão foi criado na lista",
      });
    }
  };

  const handleArchiveList = () => {
    if (onArchiveList) {
      onArchiveList(list.id);
      toast({
        title: "Lista arquivada",
        description: "A lista foi arquivada com sucesso",
      });
    }
  };

  const handleCopyList = () => {
    if (onCopyList) {
      onCopyList(list.id);
      toast({
        title: "Lista copiada",
        description: "Uma cópia da lista foi criada",
      });
    }
  };

  return (
    <div className="min-w-[280px] bg-list rounded-xl p-3 flex flex-col max-h-full" data-testid={`list-${list.id}`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <h3 className="font-semibold text-sm text-foreground">{list.title}</h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-7 w-7 hover:bg-card-hover"
              data-testid={`button-list-menu-${list.id}`}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem 
              onClick={() => setAddingCard(true)}
              data-testid={`menu-item-add-card-${list.id}`}
            >
              <Plus className="w-4 h-4 mr-2" />
              Adicionar cartão
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={handleCopyList}
              data-testid={`menu-item-copy-list-${list.id}`}
            >
              <Copy className="w-4 h-4 mr-2" />
              Copiar lista
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleArchiveList}
              data-testid={`menu-item-archive-list-${list.id}`}
            >
              <Archive className="w-4 h-4 mr-2" />
              Arquivar esta lista
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto flex-1 pr-1">
        {list.cards.map((card) => (
          <KanbanCard key={card.id} card={card} onClick={() => onCardClick(card)} />
        ))}
      </div>

      {addingCard ? (
        <div className="mt-2 space-y-2">
          <Input
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            placeholder="Digite um título para este cartão..."
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddCard();
              if (e.key === 'Escape') {
                setAddingCard(false);
                setNewCardTitle('');
              }
            }}
            data-testid={`input-new-card-${list.id}`}
          />
          <div className="flex gap-2">
            <Button 
              size="sm" 
              onClick={handleAddCard}
              data-testid={`button-add-card-confirm-${list.id}`}
            >
              Adicionar cartão
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              onClick={() => {
                setAddingCard(false);
                setNewCardTitle('');
              }}
              data-testid={`button-add-card-cancel-${list.id}`}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ) : (
        <Button
          variant="ghost"
          className="mt-2 justify-start text-muted-foreground hover:bg-card-hover hover:text-foreground w-full"
          size="sm"
          onClick={() => setAddingCard(true)}
          data-testid={`button-add-card-${list.id}`}
        >
          <Plus className="w-4 h-4 mr-1" />
          Adicionar um cartão
        </Button>
      )}
    </div>
  );
};
