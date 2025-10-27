import axios, { AxiosError, type AxiosResponse } from "axios";
import { logger } from "./logger";

export const apiClient = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
  timeout: 5000,
});

apiClient.interceptors.request.use((config) => {
  logger.info(`[REQUEST] ${config.method?.toUpperCase} ${config.url}`);
  return config;
});

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      logger.error(`[RESPONSE ERROR]`, error.message);

      try {
        await axios.post("http://localhost:8080/api/logs", {
          timestamp: new Date().toISOString(),
          message: axiosError.message,
          status: axiosError.status,
          url: axiosError.config?.url ?? "",
          method: axiosError.config?.method ?? "",
        });
      } catch (error: unknown) {
        if (error instanceof Error) {
          logger.warn("Gagal mengirim log error ke server", error.message);
        } else {
          logger.warn("Gagal mengirim log error ke server error tidak diketahui");
        }
      }
      return Promise.reject(AxiosError);
    }
    logger.error(`Error non axios`);
    return Promise.reject(AxiosError);
  }
);
