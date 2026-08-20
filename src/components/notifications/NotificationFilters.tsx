
import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface NotificationFiltersProps {
  searchQuery: string;
  filterType: string;
  filterCategory: string;
  sortBy: 'timestamp' | 'priority' | 'type';
  showOnlyUnread: boolean;
  onSearchChange: (query: string) => void;
  onFilterTypeChange: (type: string) => void;
  onFilterCategoryChange: (category: string) => void;
  onSortByChange: (sortBy: 'timestamp' | 'priority' | 'type') => void;
  onShowOnlyUnreadChange: (showOnly: boolean) => void;
}

const NotificationFilters: React.FC<NotificationFiltersProps> = ({
  searchQuery,
  filterType,
  filterCategory,
  sortBy,
  showOnlyUnread,
  onSearchChange,
  onFilterTypeChange,
  onFilterCategoryChange,
  onSortByChange,
  onShowOnlyUnreadChange
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar notificaciones..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="flex items-center gap-2">
        <Select value={filterType} onValueChange={onFilterTypeChange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="success">Éxito</SelectItem>
            <SelectItem value="error">Error</SelectItem>
            <SelectItem value="warning">Advertencia</SelectItem>
            <SelectItem value="info">Información</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterCategory} onValueChange={onFilterCategoryChange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="document">Documentos</SelectItem>
            <SelectItem value="payment">Pagos</SelectItem>
            <SelectItem value="tramite">Trámites</SelectItem>
            <SelectItem value="system">Sistema</SelectItem>
            <SelectItem value="general">General</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={(value: any) => onSortByChange(value)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="timestamp">Fecha</SelectItem>
            <SelectItem value="priority">Prioridad</SelectItem>
            <SelectItem value="type">Tipo</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center space-x-2">
          <Switch
            id="unread-only"
            checked={showOnlyUnread}
            onCheckedChange={onShowOnlyUnreadChange}
          />
          <Label htmlFor="unread-only">Solo no leídas</Label>
        </div>
      </div>
    </div>
  );
};

export default NotificationFilters;
