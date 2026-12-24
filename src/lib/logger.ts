/**
 * LOGGER: the single place where errors/events are reported.
 * Today: console (dev only for debug/info). To add Sentry/analytics later,
 * hook it in `error()`: no other file needs to change.
 */
const dev = typeof __DEV__ !== 'undefined' ? __DEV__ : process.env.NODE_ENV !== 'production';

export const logger = {
  debug: (...args: unknown[]) => dev && console.debug('[debug]', ...args),
  info: (...args: unknown[]) => dev && console.info('[info]', ...args),
  warn: (...args: unknown[]) => console.warn('[warn]', ...args),
  error: (error: unknown, context?: Record<string, unknown>) => {
    console.error('[error]', error, context ?? '');
    // e.g. Sentry.captureException(error, { extra: context });
  },
};
