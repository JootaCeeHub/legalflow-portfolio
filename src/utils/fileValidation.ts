
interface FileValidationOptions {
  maxSize?: number; // in bytes
  allowedTypes?: string[];
  allowedExtensions?: string[];
  maxFiles?: number;
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export const validateFile = (file: File, options: FileValidationOptions = {}): ValidationResult => {
  const {
    maxSize = 10 * 1024 * 1024, // 10MB default
    allowedTypes = [],
    allowedExtensions = [],
    maxFiles = 1
  } = options;

  const errors: string[] = [];
  const warnings: string[] = [];

  // Check file size
  if (file.size > maxSize) {
    errors.push(`El archivo ${file.name} excede el tamaño máximo de ${formatBytes(maxSize)}`);
  }

  // Check file type
  if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
    errors.push(`Tipo de archivo no permitido: ${file.type}`);
  }

  // Check file extension
  if (allowedExtensions.length > 0) {
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    if (!fileExtension || !allowedExtensions.includes(fileExtension)) {
      errors.push(`Extensión de archivo no permitida: .${fileExtension}`);
    }
  }

  // Security checks
  const dangerousExtensions = ['exe', 'bat', 'cmd', 'scr', 'vbs', 'js', 'jar'];
  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  if (fileExtension && dangerousExtensions.includes(fileExtension)) {
    errors.push('Tipo de archivo potencialmente peligroso');
  }

  // Check for suspicious file names
  if (file.name.includes('..') || file.name.includes('/') || file.name.includes('\\')) {
    errors.push('Nombre de archivo contiene caracteres no permitidos');
  }

  // Performance warnings
  if (file.size > 5 * 1024 * 1024) { // 5MB
    warnings.push('Archivo grande - puede tardar en procesarse');
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
};

export const validateFiles = (files: FileList | File[], options: FileValidationOptions = {}): ValidationResult => {
  const fileArray = Array.from(files);
  const { maxFiles = 10 } = options;
  
  let allErrors: string[] = [];
  let allWarnings: string[] = [];

  // Check number of files
  if (fileArray.length > maxFiles) {
    allErrors.push(`Máximo ${maxFiles} archivos permitidos`);
  }

  // Validate each file
  fileArray.forEach(file => {
    const result = validateFile(file, options);
    allErrors = [...allErrors, ...result.errors];
    allWarnings = [...allWarnings, ...result.warnings];
  });

  // Check for duplicate file names
  const fileNames = fileArray.map(f => f.name);
  const duplicates = fileNames.filter((name, index) => fileNames.indexOf(name) !== index);
  if (duplicates.length > 0) {
    allErrors.push(`Archivos duplicados: ${duplicates.join(', ')}`);
  }

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    warnings: allWarnings
  };
};

export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const getFileIcon = (file: File): string => {
  const extension = file.name.split('.').pop()?.toLowerCase();
  
  const iconMap: Record<string, string> = {
    // Documents
    pdf: '📄',
    doc: '📝',
    docx: '📝',
    txt: '📝',
    rtf: '📝',
    
    // Images
    jpg: '🖼️',
    jpeg: '🖼️',
    png: '🖼️',
    gif: '🖼️',
    svg: '🖼️',
    
    // Spreadsheets
    xls: '📊',
    xlsx: '📊',
    csv: '📊',
    
    // Presentations
    ppt: '📊',
    pptx: '📊',
    
    // Archives
    zip: '📦',
    rar: '📦',
    '7z': '📦',
    
    // Audio/Video
    mp3: '🎵',
    mp4: '🎬',
    avi: '🎬',
    mov: '🎬'
  };

  return iconMap[extension || ''] || '📄';
};
