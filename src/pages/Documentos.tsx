
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useToast } from "@/components/ui/use-toast";
import DocumentList from "@/components/documents/DocumentList";
import DocumentGrid from "@/components/documents/DocumentGrid";
import DocumentSidebar from "@/components/documents/DocumentSidebar";
import DocumentToolbar from "@/components/documents/DocumentToolbar";
import DocumentsHeader from "@/components/documents/DocumentsHeader";
import { useDocumentsData } from "@/hooks/useDocumentsData";
import { useDocumentsFilters } from "@/hooks/useDocumentsFilters";

const Documentos = () => {
  const { toast } = useToast();
  const { documents, folders } = useDocumentsData();
  const {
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
  } = useDocumentsFilters(documents);

  const handleAction = (action: string, documentId: number) => {
    const document = documents.find(doc => doc.id === documentId);
    toast({
      title: `Acción: ${action}`,
      description: `${action} el documento: ${document?.title}`,
      duration: 3000,
    });
  };

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      toast({
        title: "Subiendo documento",
        description: `Subiendo: ${files[0].name}`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <DocumentsHeader onUpload={handleUpload} />

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-3">
              <DocumentSidebar 
                folders={folders}
                selectedFolder={selectedFolder}
                setSelectedFolder={setSelectedFolder}
                tags={Array.from(new Set(documents.flatMap(d => d.tags || [])))}
              />
            </div>

            <div className="col-span-9 space-y-4">
              <DocumentToolbar 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                sortBy={sortBy}
                setSortBy={setSortBy}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                view={view}
                setView={setView}
              />

              {view === "list" ? (
                <DocumentList 
                  documents={filteredDocuments}
                  handleAction={handleAction}
                />
              ) : (
                <DocumentGrid 
                  documents={filteredDocuments}
                  handleAction={handleAction}
                />
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Documentos;
