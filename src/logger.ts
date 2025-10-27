export const logger = {
  info: (msg: string, data?: string) => console.log(`${msg}`, data ?? ""),
  warn: (msg: string, data?: string) => console.warn(`${msg}`, data ?? ""),
  error: (msg: string, data?: string) => console.error(`${msg}`, data ?? ""),
};
