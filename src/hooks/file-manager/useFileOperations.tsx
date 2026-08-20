
import { useCallback } from 'react';
import { useAsyncOperation } from '@/hooks/useAsyncOperation';
import { UploadedFile } from './types';

export const useFileOperations = (
  uploadedFiles: UploadedFile[],
  setUploadedFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>
) => {
  const deleteOperation = useAsyncOperation<void>();

  const deleteFile = useCallback(async (fileId: string): Promise<void> => {
    return deleteOperation.execute(async () => {
      // Simulate deletion delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
    }, {
      successMessage: 'Archivo eliminado correctamente',
      context: { fileId },
    });
  }, [deleteOperation, setUploadedFiles]);

  const getFile = useCallback((fileId: string): UploadedFile | undefined => {
    return uploadedFiles.find(file => file.id === fileId);
  }, [uploadedFiles]);

  const getFilesByFolder = useCallback((folder: string): UploadedFile[] => {
    return uploadedFiles.filter(file => file.folder === folder);
  }, [uploadedFiles]);

  const getStats = useCallback(() => {
    const totalSize = uploadedFiles.reduce((sum, file) => sum + file.size, 0);
    const typeStats = uploadedFiles.reduce((stats, file) => {
      const category = file.type.split('/')[0];
      stats[category] = (stats[category] || 0) + 1;
      return stats;
    }, {} as Record<string, number>);

    return {
      totalFiles: uploadedFiles.length,
      totalSize,
      totalSizeMB: (totalSize / 1024 / 1024).toFixed(2),
      byType: typeStats,
      byFolder: uploadedFiles.reduce((stats, file) => {
        const folder = file.folder || 'general';
        stats[folder] = (stats[folder] || 0) + 1;
        return stats;
      }, {} as Record<string, number>),
    };
  }, [uploadedFiles]);

  return {
    deleteFile,
    getFile,
    getFilesByFolder,
    getStats,
    isDeleting: deleteOperation.loading,
    deleteError: deleteOperation.error
  };
};
