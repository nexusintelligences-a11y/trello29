import { Card, Checklist, Attachment, CustomField, Location } from '@/types/kanban';
import { User, Tag, CheckSquare, Calendar, Paperclip, MapPin, Settings } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { defaultMembers, defaultLabels } from '@/data/mockData';
import { MemberAvatar } from '../card/MemberAvatar';
import { CardLabel } from '../card/CardLabel';
import { Calendar as CalendarComponent } from '../ui/calendar';
import { useState } from 'react';
import { coverButtonColorClasses } from '@/lib/labelColors';

interface CardSidebarActionsProps {
  card: Card;
  onUpdate: (card: Card) => void;
}

export const CardSidebarActions = ({ card, onUpdate }: CardSidebarActionsProps) => {
  const [labelsOpen, setLabelsOpen] = useState(false);
  const [membersOpen, setMembersOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [attachmentOpen, setAttachmentOpen] = useState(false);
  const [customFieldOpen, setCustomFieldOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);

  const [checklistTitle, setChecklistTitle] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fieldName, setFieldName] = useState('');
  const [fieldType, setFieldType] = useState<'text' | 'number' | 'date' | 'checkbox' | 'select'>('text');
  const [fieldOptions, setFieldOptions] = useState('');
  const [fieldColor, setFieldColor] = useState<'green' | 'yellow' | 'orange' | 'red' | 'purple' | 'blue' | 'sky' | 'lime' | 'pink' | 'black'>('blue');
  const [locationName, setLocationName] = useState('');
  const [locationAddress, setLocationAddress] = useState('');

  const toggleLabel = (labelId: string) => {
    const label = defaultLabels.find((l) => l.id === labelId);
    if (!label) return;

    const hasLabel = card.labels.some((l) => l.id === labelId);
    const updatedLabels = hasLabel
      ? card.labels.filter((l) => l.id !== labelId)
      : [...card.labels, label];

    onUpdate({ ...card, labels: updatedLabels });
  };

  const toggleMember = (memberId: string) => {
    const member = defaultMembers.find((m) => m.id === memberId);
    if (!member) return;

    const hasMember = card.members.some((m) => m.id === memberId);
    const updatedMembers = hasMember
      ? card.members.filter((m) => m.id !== memberId)
      : [...card.members, member];

    onUpdate({ ...card, members: updatedMembers });
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      onUpdate({ ...card, dueDate: date });
      setDateOpen(false);
    }
  };

  const addChecklist = () => {
    if (!checklistTitle.trim()) return;

    const newChecklist: Checklist = {
      id: `checklist-${Date.now()}`,
      title: checklistTitle,
      items: [],
    };

    onUpdate({ ...card, checklists: [...card.checklists, newChecklist] });
    setChecklistTitle('');
    setChecklistOpen(false);
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!attachmentName.trim()) {
        setAttachmentName(file.name);
      }
    }
  };

  const addAttachment = () => {
    // Verificar se tem arquivo selecionado OU URL preenchida
    if (selectedFile) {
      // Upload de arquivo
      if (!attachmentName.trim()) return;
      
      // Criar URL do arquivo para visualização
      const fileUrl = URL.createObjectURL(selectedFile);
      
      const newAttachment: Attachment = {
        id: `attachment-${Date.now()}`,
        name: attachmentName,
        url: fileUrl,
        addedAt: new Date(),
      };

      onUpdate({ ...card, attachments: [...card.attachments, newAttachment] });
      setSelectedFile(null);
      setAttachmentName('');
      setAttachmentUrl('');
      setAttachmentOpen(false);
    } else if (attachmentUrl.trim()) {
      // URL externa
      if (!attachmentName.trim()) return;
      
      const newAttachment: Attachment = {
        id: `attachment-${Date.now()}`,
        name: attachmentName,
        url: attachmentUrl,
        addedAt: new Date(),
      };

      onUpdate({ ...card, attachments: [...card.attachments, newAttachment] });
      setAttachmentUrl('');
      setAttachmentName('');
      setAttachmentOpen(false);
    }
  };

  const addCustomField = () => {
    if (!fieldName.trim()) return;
    if (fieldType === 'select' && !fieldOptions.trim()) return;

    const newField: CustomField = {
      id: `field-${Date.now()}`,
      name: fieldName,
      value: '',
      type: fieldType,
      options: fieldType === 'select' ? fieldOptions.split(',').map(opt => opt.trim()).filter(Boolean) : undefined,
      color: fieldColor,
    };

    onUpdate({ ...card, customFields: [...card.customFields, newField] });
    setFieldName('');
    setFieldOptions('');
    setFieldType('text');
    setFieldColor('blue');
    setCustomFieldOpen(false);
  };

  const addLocation = () => {
    if (!locationName.trim() || !locationAddress.trim()) return;

    const newLocation: Location = {
      id: `location-${Date.now()}`,
      name: locationName,
      address: locationAddress,
    };

    onUpdate({ ...card, location: newLocation });
    setLocationName('');
    setLocationAddress('');
    setLocationOpen(false);
  };

  return (
    <div>
      <h4 className="text-xs font-semibold text-muted-foreground mb-2 uppercase">
        Adicionar ao cartão
      </h4>
      <div className="space-y-1">
        <Popover open={membersOpen} onOpenChange={setMembersOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <User className="w-4 h-4 mr-2" />
              Membros
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Membros</h3>
            <div className="space-y-1">
              {defaultMembers.map((member) => (
                <button
                  key={member.id}
                  onClick={() => toggleMember(member.id)}
                  className="w-full flex items-center gap-2 p-2 rounded hover:bg-secondary transition-colors"
                >
                  <MemberAvatar member={member} size="sm" />
                  <span className="text-sm">{member.name}</span>
                  {card.members.some((m) => m.id === member.id) && (
                    <span className="ml-auto text-xs">✓</span>
                  )}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={labelsOpen} onOpenChange={setLabelsOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Tag className="w-4 h-4 mr-2" />
              Etiquetas
            </Button>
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

        <Popover open={checklistOpen} onOpenChange={setChecklistOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <CheckSquare className="w-4 h-4 mr-2" />
              Checklist
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar checklist</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Título
                </label>
                <Input
                  value={checklistTitle}
                  onChange={(e) => setChecklistTitle(e.target.value)}
                  placeholder="Checklist"
                  onKeyPress={(e) => e.key === 'Enter' && addChecklist()}
                />
              </div>
              <Button onClick={addChecklist} className="w-full">
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={dateOpen} onOpenChange={setDateOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Calendar className="w-4 h-4 mr-2" />
              Datas
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <CalendarComponent
              mode="single"
              selected={card.dueDate}
              onSelect={handleDateChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        <Popover open={attachmentOpen} onOpenChange={setAttachmentOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <Paperclip className="w-4 h-4 mr-2" />
              Anexo
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar anexo</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Nome do arquivo
                </label>
                <Input
                  value={attachmentName}
                  onChange={(e) => setAttachmentName(e.target.value)}
                  placeholder="documento.pdf"
                />
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  Escolher do computador
                </label>
                <div className="relative">
                  <Input
                    type="file"
                    onChange={handleFileSelect}
                    className="cursor-pointer"
                    id="file-upload"
                  />
                  {selectedFile && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Selecionado: {selectedFile.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-popover px-2 text-muted-foreground">Ou</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  URL do arquivo
                </label>
                <Input
                  value={attachmentUrl}
                  onChange={(e) => setAttachmentUrl(e.target.value)}
                  placeholder="https://..."
                  onKeyPress={(e) => e.key === 'Enter' && addAttachment()}
                />
              </div>
              <Button onClick={addAttachment} className="w-full" disabled={!selectedFile && !attachmentUrl.trim()}>
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={customFieldOpen} onOpenChange={setCustomFieldOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start" data-testid="button-custom-fields">
              <Settings className="w-4 h-4 mr-2" />
              Campos personalizados
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar campo personalizado</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Nome do campo
                </label>
                <Input
                  value={fieldName}
                  onChange={(e) => setFieldName(e.target.value)}
                  placeholder="Ex: Prioridade"
                  data-testid="input-field-name"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Tipo do campo
                </label>
                <Select value={fieldType} onValueChange={(value: any) => setFieldType(value)}>
                  <SelectTrigger data-testid="select-field-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text" data-testid="option-field-type-text">Texto</SelectItem>
                    <SelectItem value="number" data-testid="option-field-type-number">Número</SelectItem>
                    <SelectItem value="date" data-testid="option-field-type-date">Data</SelectItem>
                    <SelectItem value="select" data-testid="option-field-type-select">Lista Suspensa</SelectItem>
                    <SelectItem value="checkbox" data-testid="option-field-type-checkbox">Checkbox</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {fieldType === 'select' && (
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">
                    Opções (separadas por vírgula)
                  </label>
                  <Input
                    value={fieldOptions}
                    onChange={(e) => setFieldOptions(e.target.value)}
                    placeholder="Baixa, Média, Alta"
                    data-testid="input-field-options"
                  />
                </div>
              )}
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-2 block">
                  Cor do campo
                </label>
                <div className="flex flex-wrap gap-1">
                  {(['green', 'yellow', 'orange', 'red', 'purple', 'blue', 'sky', 'lime', 'pink', 'black'] as const).map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFieldColor(color)}
                      className={`w-8 h-8 rounded border-2 transition-all ${
                        fieldColor === color ? 'border-foreground scale-110' : 'border-transparent'
                      } ${coverButtonColorClasses[color]}`}
                      data-testid={`button-color-${color}`}
                    />
                  ))}
                </div>
              </div>
              <Button onClick={addCustomField} className="w-full" data-testid="button-add-field">
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <Popover open={locationOpen} onOpenChange={setLocationOpen}>
          <PopoverTrigger asChild>
            <Button variant="secondary" size="sm" className="w-full justify-start">
              <MapPin className="w-4 h-4 mr-2" />
              Local
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <h3 className="font-semibold mb-3">Adicionar local</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Nome do local
                </label>
                <Input
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  placeholder="São Paulo"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">
                  Endereço / Região
                </label>
                <Input
                  value={locationAddress}
                  onChange={(e) => setLocationAddress(e.target.value)}
                  placeholder="São Paulo, Brasil"
                  onKeyPress={(e) => e.key === 'Enter' && addLocation()}
                />
              </div>
              <Button onClick={addLocation} className="w-full">
                Adicionar
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};
