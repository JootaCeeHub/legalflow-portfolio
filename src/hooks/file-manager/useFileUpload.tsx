
import { useCallback } from 'react';
import { useAsyncOperation } from '@/hooks/useAsyncOperation';
import { FileUploadOptions, useFileValidation } from './useFileValidation';
import { UploadedFile } from './types';

export const useFileUpload = (
  setUploadedFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>
) => {
  const uploadOperation = useAsyncOperation<UploadedFile[]>();
  const { validateFiles } = useFileValidation();

  const generateThumbnail = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/')) {
        reject(new Error('File is not an image'));
        return;
      }

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        const maxSize = 200;
        const ratio = Math.min(maxSize / img.width, maxSize / img.height);
        canvas.width = img.width * ratio;
        canvas.height = img.height * ratio;

        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(file);
    });
  }, []);

  const uploadFiles = useCallback(async (
    files: FileList | File[],
    options: FileUploadOptions = {}
  ): Promise<UploadedFile[]> => {
    return uploadOperation.execute(async () => {
      const { validFiles, invalidFiles } = validateFiles(files, options);

      if (invalidFiles.length > 0) {
        const errorMessages = invalidFiles.map(({ file, errors }) => 
          `${file.name}: ${errors.join(', ')}`
        );
        throw new Error(`Archivos inválidos:\n${errorMessages.join('\n')}`);
      }

      const uploadPromises = validFiles.map(async (file) => {
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

        const uploadedFile: UploadedFile = {
          id: `file_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          name: file.name,
          size: file.size,
          type: file.type,
          url: URL.createObjectURL(file),
          folder: options.folder,
          uploadedAt: new Date(),
          metadata: {
            originalName: file.name,
            uploadOptions: options,
          },
        };

        // Generate thumbnail for images
        if (options.generateThumbnail && file.type.startsWith('image/')) {
          try {
            uploadedFile.thumbnailUrl = await generateThumbnail(file);
          } catch (error) {
            console.warn('Failed to generate thumbnail:', error);
          }
        }

        return uploadedFile;
      });

      const results = await Promise.all(uploadPromises);
      
      setUploadedFiles(prev => [...results, ...prev]);
      
      return results;
    }, {
      successMessage: `Archivo(s) subido(s) correctamente`,
      context: { options },
    });
  }, [uploadOperation, validateFiles, generateThumbnail, setUploadedFiles]);

  return {
    uploadFiles,
    isUploading: uploadOperation.loading,
    uploadError: uploadOperation.error
  };
};
