/**
 * ZOD SCHEMAS: one place for all validation rules and their messages (es-MX).
 * Form types are inferred from the schemas: `z.infer<typeof loginSchema>`.
 */
import { z } from 'zod';

export const emailField = z.string().trim().min(1, 'Ingresa tu correo').pipe(z.email('Correo no válido'));

export const passwordField = z
  .string()
  .min(8, 'Mínimo 8 caracteres')
  .regex(/[A-Z]/, 'Incluye al menos una mayúscula')
  .regex(/[0-9]/, 'Incluye al menos un número');

export const nameField = z.string().trim().min(2, 'Ingresa tu nombre').max(60, 'Máximo 60 caracteres');

export const phoneField = z
  .string()
  .trim()
  .refine((v) => v === '' || /^\d{10}$/.test(v), 'Debe tener 10 dígitos');

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Ingresa tu contraseña'),
});
export type LoginForm = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: nameField,
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, 'Confirma tu contraseña'),
    acceptTerms: z.boolean().refine((v) => v, 'Debes aceptar los términos'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    error: 'Las contraseñas no coinciden',
  });
export type RegisterForm = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({ email: emailField });
export type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

export const profileSchema = z.object({ name: nameField, phone: phoneField });
export type ProfileForm = z.infer<typeof profileSchema>;
