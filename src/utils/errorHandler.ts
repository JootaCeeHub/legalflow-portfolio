
// Enhanced error handling system
export type ErrorSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface AppError {
  id: string;
  message: string;
  code?: string;
  severity: ErrorSeverity;
  context?: Record<string, any>;
  timestamp: Date;
  userId?: string;
  stack?: string;
}

export interface ErrorHandlerOptions {
  showToast?: boolean;
  logToConsole?: boolean;
  reportToService?: boolean;
  retryable?: boolean;
}

class ErrorHandler {
  private errors: AppError[] = [];
  private maxErrors = 100;

  private generateId(): string {
    return `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  public handleError(
    error: Error | string,
    severity: ErrorSeverity = 'medium',
    context?: Record<string, any>,
    options: ErrorHandlerOptions = {}
  ): AppError {
    const appError: AppError = {
      id: this.generateId(),
      message: typeof error === 'string' ? error : error.message,
      severity,
      context,
      timestamp: new Date(),
      stack: typeof error === 'object' && error.stack ? error.stack : undefined,
    };

    // Store error
    this.errors.unshift(appError);
    if (this.errors.length > this.maxErrors) {
      this.errors = this.errors.slice(0, this.maxErrors);
    }

    // Log to console in development
    if (options.logToConsole !== false) {
      this.logToConsole(appError);
    }

    // TODO: Report to error service when integrated
    if (options.reportToService && severity === 'critical') {
      this.reportToService(appError);
    }

    return appError;
  }

  private logToConsole(error: AppError): void {
    const logMethod = {
      low: console.info,
      medium: console.warn,
      high: console.error,
      critical: console.error,
    }[error.severity];

    logMethod(`[${error.severity.toUpperCase()}] ${error.message}`, {
      id: error.id,
      context: error.context,
      timestamp: error.timestamp,
      stack: error.stack,
    });
  }

  private reportToService(error: AppError): void {
    // TODO: Implement error reporting service integration
    console.warn('Error reporting service not implemented yet:', error);
  }

  public getErrors(severity?: ErrorSeverity): AppError[] {
    if (severity) {
      return this.errors.filter(error => error.severity === severity);
    }
    return [...this.errors];
  }

  public clearErrors(): void {
    this.errors = [];
  }

  public getErrorById(id: string): AppError | undefined {
    return this.errors.find(error => error.id === id);
  }

  // Helper methods for common error types
  public handleAuthError(error: Error | string, context?: Record<string, any>): AppError {
    return this.handleError(error, 'high', { type: 'authentication', ...context });
  }

  public handleAPIError(error: Error | string, endpoint?: string, context?: Record<string, any>): AppError {
    return this.handleError(error, 'medium', { type: 'api', endpoint, ...context });
  }

  public handleValidationError(error: Error | string, field?: string, context?: Record<string, any>): AppError {
    return this.handleError(error, 'low', { type: 'validation', field, ...context });
  }

  public handleFileError(error: Error | string, filename?: string, context?: Record<string, any>): AppError {
    return this.handleError(error, 'medium', { type: 'file', filename, ...context });
  }

  public handlePaymentError(error: Error | string, context?: Record<string, any>): AppError {
    return this.handleError(error, 'high', { type: 'payment', ...context });
  }
}

// Global error handler instance
export const errorHandler = new ErrorHandler();

// React error boundary helper
export const handleReactError = (error: Error, errorInfo: any) => {
  errorHandler.handleError(error, 'critical', {
    type: 'react',
    componentStack: errorInfo.componentStack,
  });
};

// Async operation wrapper with error handling
export const withErrorHandling = async <T>(
  operation: () => Promise<T>,
  context?: Record<string, any>,
  options?: ErrorHandlerOptions
): Promise<{ data?: T; error?: AppError }> => {
  try {
    const data = await operation();
    return { data };
  } catch (error) {
    const appError = errorHandler.handleError(error as Error, 'medium', context, options);
    return { error: appError };
  }
};

// Utility function for retrying operations
export const retryOperation = async <T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  delay: number = 1000,
  context?: Record<string, any>
): Promise<T> => {
  let lastError: Error;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries) {
        errorHandler.handleError(lastError, 'high', {
          ...context,
          attempts: attempt,
          finalAttempt: true,
        });
        throw lastError;
      }
      
      // Log retry attempt
      errorHandler.handleError(lastError, 'low', {
        ...context,
        attempt,
        retrying: true,
      });
      
      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }
  
  throw lastError!;
};
