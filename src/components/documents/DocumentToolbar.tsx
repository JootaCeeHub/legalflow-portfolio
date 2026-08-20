
import { Search, Calendar, Filter, SortAsc } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DocumentToolbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  filterStatus: string | null;
  setFilterStatus: (status: string) => void;
  view: "list" | "grid";
  setView: (view: "list" | "grid") => void;
}

const DocumentToolbar = ({
  searchTerm,
  setSearchTerm,
  sortBy,
  setSortBy,
  filterStatus,
  setFilterStatus,
  view,
  setView,
}: DocumentToolbarProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      <div className="flex-1 relative w-full">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Buscar documentos..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Fecha
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
              <DropdownMenuRadioItem value="date">Más recientes</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="name">Nombre</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="type">Tipo</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Estado
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuRadioGroup value={filterStatus || ""} onValueChange={setFilterStatus}>
              <DropdownMenuRadioItem value="">Todos</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Pendiente">Pendiente</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Firmado">Firmado</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Completado">Completado</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="En Revisión">En Revisión</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button
          variant="outline"
          className="gap-2"
          onClick={() => setView(view === "list" ? "grid" : "list")}
        >
          <SortAsc className="w-4 h-4" />
          {view === "list" ? "Grid" : "Lista"}
        </Button>
      </div>
    </div>
  );
};

export default DocumentToolbar;
