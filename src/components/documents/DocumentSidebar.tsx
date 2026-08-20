
import { FolderTree } from "lucide-react";
import { cn } from "@/lib/utils";

interface Folder {
  name: string;
  count: number;
}

interface DocumentSidebarProps {
  folders: Folder[];
  selectedFolder: string;
  setSelectedFolder: (folder: string) => void;
  tags: string[];
}

const DocumentSidebar = ({ folders, selectedFolder, setSelectedFolder, tags }: DocumentSidebarProps) => {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-medium text-gray-900 mb-3">Carpetas</h3>
        <nav className="space-y-1">
          {folders.map((folder) => (
            <button
              key={folder.name}
              onClick={() => setSelectedFolder(folder.name)}
              className={cn(
                "flex items-center justify-between w-full px-3 py-2 text-sm rounded-md",
                selectedFolder === folder.name
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 hover:bg-gray-100"
              )}
            >
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4" />
                <span>{folder.name}</span>
              </div>
              <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                {folder.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-medium text-gray-900 mb-3">Etiquetas</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentSidebar;
