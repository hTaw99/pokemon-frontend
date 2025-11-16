export interface TApiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface TApiError {
  message: string;
  status: number;
}

/**
 * Type guard to check if an error is an TApiError
 * @param error - The error to check
 * @returns True if the error is an TApiError
 */
export function isApiError(error: unknown): error is TApiError {
  return (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    "status" in error &&
    typeof (error as TApiError).message === "string" &&
    typeof (error as TApiError).status === "number"
  );
}
