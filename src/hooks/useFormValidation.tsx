
import { useState, useCallback } from 'react';
import { validateDNI, validateNIF, validateCIF, validateIBAN, validateEmail, validatePhone, validatePostalCode } from '@/utils/legalValidations';

interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
  email?: boolean;
  phone?: boolean;
  dni?: boolean;
  nif?: boolean;
  cif?: boolean;
  iban?: boolean;
  postalCode?: boolean;
}

interface ValidationRules {
  [key: string]: ValidationRule;
}

interface FormState {
  [key: string]: any;
}

interface FormErrors {
  [key: string]: string;
}

export const useFormValidation = (initialState: FormState, rules: ValidationRules) => {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = useCallback((name: string, value: any): string => {
    const rule = rules[name];
    if (!rule) return '';

    if (rule.required && (!value || value.toString().trim() === '')) {
      return 'Este campo es requerido';
    }

    if (!value || value.toString().trim() === '') {
      return '';
    }

    if (rule.minLength && value.length < rule.minLength) {
      return `Debe tener al menos ${rule.minLength} caracteres`;
    }

    if (rule.maxLength && value.length > rule.maxLength) {
      return `No puede tener más de ${rule.maxLength} caracteres`;
    }

    if (rule.email && !validateEmail(value)) {
      return 'Formato de email inválido';
    }

    if (rule.phone && !validatePhone(value)) {
      return 'Formato de teléfono inválido';
    }

    if (rule.dni && !validateDNI(value)) {
      return 'DNI inválido';
    }

    if (rule.nif && !validateNIF(value)) {
      return 'NIF inválido';
    }

    if (rule.cif && !validateCIF(value)) {
      return 'CIF inválido';
    }

    if (rule.iban && !validateIBAN(value)) {
      return 'IBAN inválido';
    }

    if (rule.postalCode && !validatePostalCode(value)) {
      return 'Código postal inválido';
    }

    if (rule.pattern && !rule.pattern.test(value)) {
      return 'Formato inválido';
    }

    if (rule.custom) {
      const customError = rule.custom(value);
      if (customError) return customError;
    }

    return '';
  }, [rules]);

  const setValue = useCallback((name: string, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [touched, validateField]);

  const setTouchedField = useCallback((name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, values[name]);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [values, validateField]);

  const validateAll = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    Object.keys(rules).forEach(name => {
      const error = validateField(name, values[name]);
      if (error) {
        newErrors[name] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched(Object.keys(rules).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    return isValid;
  }, [rules, values, validateField]);

  const handleSubmit = useCallback(async (onSubmit: (values: FormState) => Promise<void> | void) => {
    setIsSubmitting(true);
    
    if (validateAll()) {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
    
    setIsSubmitting(false);
  }, [values, validateAll]);

  const reset = useCallback(() => {
    setValues(initialState);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialState]);

  const setFieldError = useCallback((name: string, error: string) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  const clearFieldError = useCallback((name: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  }, []);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setTouchedField,
    handleSubmit,
    validateAll,
    reset,
    setFieldError,
    clearFieldError,
    isValid: Object.keys(errors).filter(key => errors[key]).length === 0
  };
};
