
import { useState } from 'react';
import { useFileValidation } from './file-manager/useFileValidation';
import { useFileUpload } from './file-manager/useFileUpload';
import { useFileOperations } from './file-manager/useFileOperations';
import { UploadedFile } from './file-manager/types';

export type { FileUploadOptions, FileValidationResult } from './file-manager/useFileValidation';
export type { UploadedFile } from './file-manager/types';

export const useFileManager = () => {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  
  const { validateFile, validateFiles } = useFileValidation();
  const { uploadFiles, isUploading, uploadError } = useFileUpload(setUploadedFiles);
  const { 
    deleteFile, 
    getFile, 
    getFilesByFolder, 
    getStats, 
    isDeleting, 
    deleteError 
  } = useFileOperations(uploadedFiles, setUploadedFiles);

  return {
    uploadedFiles,
    uploadFiles,
    deleteFile,
    validateFile,
    validateFiles,
    getFile,
    getFilesByFolder,
    getStats,
    isUploading,
    isDeleting,
    uploadError,
    deleteError,
  };
};
