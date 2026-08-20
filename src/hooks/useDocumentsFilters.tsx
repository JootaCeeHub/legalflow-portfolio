
import { useState, useMemo } from "react";
import { Document } from "@/types/document";

export const useDocumentsFilters = (documents: Document[]) => {
  const [view, setView] = useState<"list" | "grid">("list");
  const [sortBy, setSortBy] = useState("date");
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("Todos");

  const filteredDocuments = useMemo(() => {
    return documents.filter(doc => {
      if (searchTerm && !doc.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (filterStatus && doc.status !== filterStatus) return false;
      if (selectedFolder !== "Todos" && doc.folder !== selectedFolder) return false;
      return true;
    });
  }, [documents, searchTerm, filterStatus, selectedFolder]);

  return {
    view,
    setView,
    sortBy,
    setSortBy,
    filterStatus,
    setFilterStatus,
    searchTerm,
    setSearchTerm,
    selectedFolder,
    setSelectedFolder,
    filteredDocuments
  };
};
