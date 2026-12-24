import { loginSchema, registerSchema } from '@/lib/schemas';

describe('loginSchema', () => {
  it('accepts a valid email and password', () => {
    expect(loginSchema.safeParse({ email: 'ana@test.com', password: 'x' }).success).toBe(true);
  });

  it('rejects an invalid email with a readable message', () => {
    const r = loginSchema.safeParse({ email: 'no-es-correo', password: 'x' });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].message).toBe('Correo no válido');
  });
});

describe('registerSchema', () => {
  const valid = { name: 'Ana', email: 'ana@test.com', password: 'Segura123', confirmPassword: 'Segura123', acceptTerms: true };

  it('accepts valid data', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true);
  });

  it('flags mismatched passwords on confirmPassword', () => {
    const r = registerSchema.safeParse({ ...valid, confirmPassword: 'Otra1234' });
    expect(r.error?.issues[0].path).toEqual(['confirmPassword']);
  });

  it('requires accepting the terms', () => {
    expect(registerSchema.safeParse({ ...valid, acceptTerms: false }).success).toBe(false);
  });
});
