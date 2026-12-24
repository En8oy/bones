/**
 * HTTP CLIENT: every network call goes through here.
 * - JSON in/out, timeout, readable (es) error messages
 * - optional Zod `schema` to validate the response shape (recommended for real APIs)
 * - `api(path)` prefixes env.apiUrl, so endpoints never hardcode hosts
 */
import type { z } from 'zod';

import { env } from '@/config/env';
import { logger } from '@/lib/logger';

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
  }
}

type Options<S extends z.ZodType> = RequestInit & { timeoutMs?: number; schema?: S; body?: unknown };

export async function fetchJson<S extends z.ZodType = z.ZodType<unknown>>(
  url: string,
  { timeoutMs = 10000, headers, schema, body, ...rest }: Options<S> = {},
): Promise<z.infer<S>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...rest,
      body: body === undefined ? undefined : JSON.stringify(body),
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...headers },
      signal: controller.signal,
    });
    if (!res.ok) throw new ApiError(`Error del servidor (${res.status})`, res.status);
    const json: unknown = await res.json();
    if (!schema) return json as z.infer<S>;
    const parsed = schema.safeParse(json);
    if (!parsed.success) {
      logger.error(parsed.error, { url });
      throw new ApiError('Respuesta inesperada del servidor');
    }
    return parsed.data;
  } catch (e) {
    if (e instanceof ApiError) throw e;
    if ((e as Error).name === 'AbortError') throw new ApiError('La solicitud tardó demasiado');
    throw new ApiError('Sin conexión o servidor no disponible');
  } finally {
    clearTimeout(timer);
  }
}

/** fetchJson against env.apiUrl: api('/users', { schema: UserList }) */
export function api<S extends z.ZodType = z.ZodType<unknown>>(path: string, options?: Options<S>) {
  if (!env.apiUrl) throw new ApiError('EXPO_PUBLIC_API_URL no está configurada');
  return fetchJson<S>(env.apiUrl.replace(/\/$/, '') + path, options);
}
