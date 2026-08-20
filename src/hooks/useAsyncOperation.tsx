
import { useState, useCallback, useRef, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { errorHandler, withErrorHandling, AppError } from '@/utils/errorHandler';
import { optimizedAnalyticsService } from '@/services/analytics/optimizedAnalyticsService';
import { auditLogService } from '@/services/auditLog/auditLogService';

export interface AsyncOperationOptions {
  showSuccessToast?: boolean;
  showErrorToast?: boolean;
  successMessage?: string;
  errorMessage?: string;
  retries?: number;
  timeout?: number;
  context?: Record<string, any>;
  trackAnalytics?: boolean;
  logAudit?: boolean;
  onSuccess?: (data: any) => void;
  onError?: (error: AppError) => void;
  onRetry?: (attempt: number) => void;
}

export interface AsyncOperationState<T> {
  data: T | null;
  loading: boolean;
  error: AppError | null;
  success: boolean;
  retryCount: number;
  lastExecuted: Date | null;
}

export const useAsyncOperation = <T = any>(defaultOptions?: AsyncOperationOptions) => {
  const [state, setState] = useState<AsyncOperationState<T>>({
    data: null,
    loading: false,
    error: null,
    success: false,
    retryCount: 0,
    lastExecuted: null,
  });
  
  const { toast } = useToast();
  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const operationIdRef = useRef<string | null>(null);

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: false,
      error: null,
      success: false,
      retryCount: 0,
      lastExecuted: null,
    });
    
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  const execute = useCallback(async (
    operation: () => Promise<T>,
    options: AsyncOperationOptions = {}
  ): Promise<T | null> => {
    const finalOptions = { ...defaultOptions, ...options };
    const operationId = `op_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    operationIdRef.current = operationId;

    // Cancel previous operation if still running
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Create new abort controller
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;

    setState(prev => ({
      ...prev,
      loading: true,
      error: null,
      success: false,
      lastExecuted: new Date(),
    }));

    const startTime = performance.now();

    try {
      // Track operation start
      if (finalOptions.trackAnalytics !== false) {
        optimizedAnalyticsService.trackEvent({
          event: 'async_operation_start',
          category: 'Operation',
          action: 'start',
          label: finalOptions.context?.operation || 'unknown',
          customDimensions: {
            operation_id: operationId,
            context: JSON.stringify(finalOptions.context || {})
          }
        });
      }

      if (finalOptions.logAudit !== false) {
        auditLogService.logUserAction(
          'async_operation_start',
          'operation',
          operationId,
          finalOptions.context
        );
      }

      // Set up timeout
      let timeoutPromise: Promise<never> | null = null;
      if (finalOptions.timeout) {
        timeoutPromise = new Promise<never>((_, reject) => {
          timeoutRef.current = setTimeout(() => {
            reject(new Error(`Operation timed out after ${finalOptions.timeout}ms`));
          }, finalOptions.timeout);
        });
      }

      const operationPromise = operation();
      
      const data = timeoutPromise 
        ? await Promise.race([operationPromise, timeoutPromise])
        : await operationPromise;

      // Clear timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Check if operation was aborted
      if (signal.aborted) {
        throw new Error('Operation was cancelled');
      }

      // Check if this is still the current operation
      if (operationIdRef.current !== operationId) {
        return null;
      }

      const duration = performance.now() - startTime;

      setState(prev => ({
        ...prev,
        data,
        loading: false,
        success: true,
        retryCount: 0,
      }));

      // Track success
      if (finalOptions.trackAnalytics !== false) {
        optimizedAnalyticsService.trackEvent({
          event: 'async_operation_success',
          category: 'Operation',
          action: 'success',
          label: finalOptions.context?.operation || 'unknown',
          value: Math.round(duration),
          customDimensions: {
            operation_id: operationId,
            duration: Math.round(duration).toString(),
            retry_count: state.retryCount.toString()
          }
        });
      }

      if (finalOptions.logAudit !== false) {
        auditLogService.logUserAction(
          'async_operation_success',
          'operation',
          operationId,
          {
            ...finalOptions.context,
            duration: Math.round(duration),
            retry_count: state.retryCount
          }
        );
      }

      // Show success toast if enabled
      if (finalOptions.showSuccessToast && finalOptions.successMessage) {
        toast({
          title: 'Éxito',
          description: finalOptions.successMessage,
        });
      }

      // Call success callback
      if (finalOptions.onSuccess) {
        finalOptions.onSuccess(data);
      }

      return data;
    } catch (error) {
      // Don't handle aborted operations as errors
      if (signal.aborted) {
        return null;
      }

      // Check if this is still the current operation
      if (operationIdRef.current !== operationId) {
        return null;
      }

      const duration = performance.now() - startTime;
      const appError = errorHandler.handleError(
        error as Error,
        'medium',
        {
          ...finalOptions.context,
          operation_id: operationId,
          duration: Math.round(duration),
          retry_count: state.retryCount
        }
      );

      setState(prev => ({
        ...prev,
        error: appError,
        loading: false,
        success: false,
      }));

      // Track error
      if (finalOptions.trackAnalytics !== false) {
        optimizedAnalyticsService.trackEvent({
          event: 'async_operation_error',
          category: 'Operation',
          action: 'error',
          label: finalOptions.context?.operation || 'unknown',
          value: Math.round(duration),
          customDimensions: {
            operation_id: operationId,
            error_message: appError.message,
            error_code: appError.code || 'unknown',
            duration: Math.round(duration).toString(),
            retry_count: state.retryCount.toString()
          }
        });
      }

      if (finalOptions.logAudit !== false) {
        auditLogService.logSystemEvent(
          'async_operation_error',
          {
            operation_id: operationId,
            error_message: appError.message,
            error_code: appError.code,
            duration: Math.round(duration),
            retry_count: state.retryCount,
            context: finalOptions.context
          },
          'medium'
        );
      }

      // Show error toast if enabled
      if (finalOptions.showErrorToast !== false) {
        toast({
          title: 'Error',
          description: finalOptions.errorMessage || appError.message,
          variant: 'destructive',
        });
      }

      // Call error callback
      if (finalOptions.onError) {
        finalOptions.onError(appError);
      }

      return null;
    }
  }, [toast, state.retryCount, defaultOptions]);

  const executeWithRetry = useCallback(async (
    operation: () => Promise<T>,
    options: AsyncOperationOptions & { retries?: number; retryDelay?: number } = {}
  ): Promise<T | null> => {
    const { retries = 3, retryDelay = 1000, ...asyncOptions } = options;
    
    const executeWithRetryAttempt = async (attempt: number): Promise<T | null> => {
      try {
        return await execute(operation, asyncOptions);
      } catch (error) {
        if (attempt < retries) {
          setState(prev => ({ ...prev, retryCount: attempt }));
          
          // Call retry callback
          if (asyncOptions.onRetry) {
            asyncOptions.onRetry(attempt);
          }
          
          // Wait before retrying
          await new Promise(resolve => setTimeout(resolve, retryDelay * attempt));
          
          return executeWithRetryAttempt(attempt + 1);
        }
        
        throw error;
      }
    };
    
    return executeWithRetryAttempt(1);
  }, [execute]);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      
      if (operationIdRef.current) {
        auditLogService.logUserAction(
          'async_operation_cancelled',
          'operation',
          operationIdRef.current
        );
      }
      
      setState(prev => ({
        ...prev,
        loading: false,
      }));
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    ...state,
    execute,
    executeWithRetry,
    reset,
    cancel,
    isLoading: state.loading,
    hasError: !!state.error,
    hasData: !!state.data,
    canRetry: state.retryCount > 0 && !state.loading,
  };
};

// Specialized hook for API calls
export const useAPICall = <T = any>(defaultOptions?: AsyncOperationOptions) => {
  const asyncOp = useAsyncOperation<T>(defaultOptions);
  
  const call = useCallback(async (
    endpoint: string,
    options: RequestInit = {},
    asyncOptions: AsyncOperationOptions = {}
  ) => {
    return asyncOp.execute(async () => {
      const response = await fetch(endpoint, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });
      
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status} ${response.statusText}`);
      }
      
      return response.json();
    }, {
      context: { 
        operation: 'api_call',
        endpoint, 
        method: options.method || 'GET' 
      },
      ...asyncOptions,
    });
  }, [asyncOp]);

  return {
    ...asyncOp,
    call,
  };
};

// Hook for file operations
export const useFileOperation = <T = any>(defaultOptions?: AsyncOperationOptions) => {
  const asyncOp = useAsyncOperation<T>(defaultOptions);
  
  const uploadFile = useCallback(async (
    file: File,
    endpoint: string,
    options: AsyncOperationOptions = {}
  ) => {
    return asyncOp.execute(async () => {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`File upload failed: ${response.status} ${response.statusText}`);
      }
      
      return response.json();
    }, {
      context: { 
        operation: 'file_upload',
        filename: file.name,
        filesize: file.size,
        filetype: file.type,
        endpoint
      },
      ...options,
    });
  }, [asyncOp]);

  const downloadFile = useCallback(async (
    endpoint: string,
    filename: string,
    options: AsyncOperationOptions = {}
  ) => {
    return asyncOp.execute(async (): Promise<any> => {
      const response = await fetch(endpoint);
      
      if (!response.ok) {
        throw new Error(`File download failed: ${response.status} ${response.statusText}`);
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      return { success: true, filename };
    }, {
      context: { 
        operation: 'file_download',
        filename,
        endpoint
      },
      ...options,
    });
  }, [asyncOp]);

  return {
    ...asyncOp,
    uploadFile,
    downloadFile,
  };
};
