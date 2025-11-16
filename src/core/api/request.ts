import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";
import qs from "qs";

import type { TApiError } from "@core/api";

export type TRequestOptions = Omit<AxiosRequestConfig, "data"> & {
  query?: Record<string, unknown>;
  body?: AxiosRequestConfig["data"];
};

type ErrorResponse = {
  message?: string;
  error?: string;
  details?: string;
};

// const BASE_URL = import.meta.env.POKEMON_BASE_URL;
const BASE_URL = "https://pokeapi.co/api/v2/";
const DEFAULT_TIMEOUT = 30000;

function buildQueryString(query?: Record<string, unknown>): string {
  if (!query || Object.keys(query).length === 0) return "";

  return qs.stringify(query, {
    addQueryPrefix: true,
    allowEmptyArrays: true,
    skipNulls: true,
    arrayFormat: "repeat",
  });
}

function isFormData(data: unknown): data is FormData {
  return data instanceof FormData;
}

function buildRequestConfig(options: TRequestOptions): AxiosRequestConfig {
  const queryString = buildQueryString(options.query);
  const baseUrl = options.baseURL ?? BASE_URL;
  const url = `${baseUrl}${options.url ?? ""}${queryString}`;

  const config: AxiosRequestConfig = {
    ...options,
    method: options.method,
    data: options.body,
    url,
    headers: {
      ...(isFormData(options.body)
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  };

  return config;
}

function extractErrorMessage(error: AxiosError<unknown>): TApiError {
  if (error.response?.data) {
    const data = error.response.data as Partial<ErrorResponse>;
    const errorMessage =
      (typeof data === "string" && data) ||
      data.message ||
      data.error ||
      data.details ||
      "An error occurred";
    return { message: errorMessage, status: error.response?.status };
  }

  if (error.message) {
    return { message: error.message, status: error.response?.status ?? 500 };
  }

  return { message: "Network error occurred", status: 500 };
}

const apiClient = axios.create({
  timeout: DEFAULT_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    const errorMessage = extractErrorMessage(error);
    return Promise.reject(errorMessage);
  }
);

export async function request<T>(options: TRequestOptions): Promise<T> {
  const config = buildRequestConfig(options);
  const response = await apiClient.request<T>(config);
  return response.data;
}
