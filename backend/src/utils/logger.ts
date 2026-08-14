/* Minimal dependency-free logger. Swap for pino/winston later if desired —
 * nothing else in the codebase depends on the implementation. */

function timestamp(): string {
  return new Date().toISOString();
}

export const logger = {
  info: (...args: unknown[]) => console.log(`[${timestamp()}] [INFO]`, ...args),
  warn: (...args: unknown[]) => console.warn(`[${timestamp()}] [WARN]`, ...args),
  error: (...args: unknown[]) => console.error(`[${timestamp()}] [ERROR]`, ...args),
  debug: (...args: unknown[]) => {
    if (process.env.NODE_ENV === "development") {
      console.debug(`[${timestamp()}] [DEBUG]`, ...args);
    }
  },
};
