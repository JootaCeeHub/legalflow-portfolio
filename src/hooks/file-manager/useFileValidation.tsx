
import { useCallback } from 'react';

export interface FileUploadOptions {
  maxSize?: number;
  allowedTypes?: string[];
  folder?: string;
  generateThumbnail?: boolean;
  compress?: boolean;
}

export interface FileValidationResult {
  isValid: boolean;
  errors: string[];
}

export const useFileValidation = () => {
  const validateFile = useCallback((
    file: File,
    options: FileUploadOptions = {}
  ): FileValidationResult => {
    const errors: string[] = [];
    const {
      maxSize = 10 * 1024 * 1024, // 10MB default
      allowedTypes = ['image/*', 'application/pdf', 'text/*'],
    } = options;

    // Size validation
    if (file.size > maxSize) {
      errors.push(`El archivo es demasiado grande. Máximo permitido: ${(maxSize / 1024 / 1024).toFixed(1)}MB`);
    }

    // Type validation
    const isAllowedType = allowedTypes.some(allowedType => {
      if (allowedType.endsWith('/*')) {
        const category = allowedType.replace('/*', '');
        return file.type.startsWith(category);
      }
      return file.type === allowedType;
    });

    if (!isAllowedType) {
      errors.push(`Tipo de archivo no permitido. Tipos permitidos: ${allowedTypes.join(', ')}`);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }, []);

  const validateFiles = useCallback((
    files: FileList | File[],
    options: FileUploadOptions = {}
  ): { validFiles: File[]; invalidFiles: { file: File; errors: string[] }[] } => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const invalidFiles: { file: File; errors: string[] }[] = [];

    fileArray.forEach(file => {
      const validation = validateFile(file, options);
      if (validation.isValid) {
        validFiles.push(file);
      } else {
        invalidFiles.push({ file, errors: validation.errors });
      }
    });

    return { validFiles, invalidFiles };
  }, [validateFile]);

  return {
    validateFile,
    validateFiles
  };
};
