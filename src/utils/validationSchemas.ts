
import { z } from 'zod';

// Esquemas de validación para formularios
export const loginSchema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email es requerido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  confirmPassword: z.string(),
  phone: z.string().optional(),
  company: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, 'Debe aceptar los términos'),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(5, 'El asunto debe tener al menos 5 caracteres'),
  message: z.string().min(20, 'El mensaje debe tener al menos 20 caracteres'),
  urgency: z.enum(['low', 'medium', 'high']).default('medium'),
});

export const documentSchema = z.object({
  title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
  type: z.string().min(1, 'Seleccione un tipo de documento'),
  category: z.string().min(1, 'Seleccione una categoría'),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  tags: z.array(z.string()).optional(),
  description: z.string().optional(),
});

export const tramiteSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  type: z.string().min(1, 'Seleccione un tipo de trámite'),
  urgency: z.enum(['low', 'medium', 'high']).default('medium'),
  description: z.string().min(20, 'La descripción debe tener al menos 20 caracteres'),
  expectedDate: z.string().optional(),
  documents: z.array(z.string()).optional(),
});

export const leadCaptureSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  company: z.string().optional(),
  interest: z.enum(['empresas', 'civiles', 'propiedad-intelectual', 'consultoria', 'general']),
  budget: z.enum(['under-1000', '1000-5000', '5000-10000', 'over-10000']).optional(),
  timeline: z.enum(['immediate', 'within-month', 'within-quarter', 'not-urgent']).optional(),
  source: z.string().optional(),
  notes: z.string().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type DocumentFormData = z.infer<typeof documentSchema>;
export type TramiteFormData = z.infer<typeof tramiteSchema>;
export type LeadCaptureFormData = z.infer<typeof leadCaptureSchema>;
