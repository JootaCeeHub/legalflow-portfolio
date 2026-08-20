
import { useState, useCallback } from 'react';
import { ZodSchema } from 'zod';
import { useToast } from '@/hooks/use-toast';

interface UseAdvancedFormOptions<T> {
  schema: ZodSchema<T>;
  onSubmit: (data: T) => Promise<void> | void;
  defaultValues?: Partial<T>;
  resetAfterSubmit?: boolean;
}

export const useAdvancedForm = <T extends Record<string, any>>({
  schema,
  onSubmit,
  defaultValues = {},
  resetAfterSubmit = false,
}: UseAdvancedFormOptions<T>) => {
  const { toast } = useToast();
  const [data, setData] = useState<Partial<T>>(defaultValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback((name: keyof T, value: any) => {
    setData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as string]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as string];
        return newErrors;
      });
    }
  }, [errors]);

  const setTouchedField = useCallback((name: keyof T) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const validateField = useCallback((name: keyof T, value: any) => {
    try {
      // Validate the entire object but only return error for the specific field
      schema.parse({ ...data, [name]: value });
      return null;
    } catch (error: any) {
      // Find error for the specific field
      const fieldError = error.errors?.find((err: any) => err.path?.[0] === name);
      return fieldError?.message || 'Error de validación';
    }
  }, [schema, data]);

  const validateAll = useCallback(() => {
    try {
      schema.parse(data);
      setErrors({});
      return true;
    } catch (error: any) {
      const newErrors: Record<string, string> = {};
      error.errors?.forEach((err: any) => {
        if (err.path?.[0]) {
          newErrors[err.path[0]] = err.message;
        }
      });
      setErrors(newErrors);
      return false;
    }
  }, [data, schema]);

  const handleSubmit = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsSubmitting(true);

    try {
      if (validateAll()) {
        await onSubmit(data as T);
        
        if (resetAfterSubmit) {
          setData(defaultValues);
          setTouched({});
        }

        toast({
          title: 'Éxito',
          description: 'Operación completada correctamente',
        });
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message || 'Ha ocurrido un error',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [data, validateAll, onSubmit, resetAfterSubmit, defaultValues, toast]);

  const reset = useCallback(() => {
    setData(defaultValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [defaultValues]);

  const getFieldProps = useCallback((name: keyof T) => ({
    value: data[name] || '',
    onChange: (value: any) => setValue(name, value),
    onBlur: () => setTouchedField(name),
    error: touched[name as string] ? errors[name as string] : undefined,
  }), [data, errors, touched, setValue, setTouchedField]);

  return {
    data,
    errors,
    touched,
    isSubmitting,
    setValue,
    setTouchedField,
    validateField,
    validateAll,
    handleSubmit,
    reset,
    getFieldProps,
    isValid: Object.keys(errors).length === 0,
  };
};
