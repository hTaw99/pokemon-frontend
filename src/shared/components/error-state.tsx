import { AlertTriangleIcon, RefreshCwIcon } from "lucide-react";

import { Button } from "@design-system/button";
import { cn } from "@design-system/helpers/cn";
import { isApiError } from "@core/api/types";
import type { TApiError } from "@core/api/types";

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
  title?: string;
  message?: string;
  className?: string;
  showDetails?: boolean;
}

export function ErrorState({
  error,
  onRetry,
  title,
  message,
  className,
  showDetails = false,
}: ErrorStateProps) {
  const apiError: TApiError | null = isApiError(error)
    ? error
    : error instanceof Error
    ? { message: error.message, status: 500 }
    : { message: "An unexpected error occurred", status: 500 };

  const displayTitle = title || getErrorTitle(apiError.status);
  const displayMessage = message || apiError.message;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center min-h-[300px] p-8",
        className
      )}
      role="alert"
      aria-live="assertive"
    >
      <div className="max-w-md w-full text-center space-y-4">
        <div className="flex justify-center">
          <AlertTriangleIcon
            className="size-12 text-red-500"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-gray-900">{displayTitle}</h2>
          <p className="text-gray-600">{displayMessage}</p>
        </div>

        {showDetails && apiError.status && (
          <div className="mt-4 text-sm text-gray-500">
            Error Code: {apiError.status}
          </div>
        )}

        {onRetry && (
          <div className="flex justify-center mt-6">
            <Button
              onClick={onRetry}
              variant="primary"
              aria-label="Retry loading data"
            >
              <RefreshCwIcon className="size-4" aria-hidden="true" />
              Try Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Get user-friendly error title based on HTTP status code
 */
function getErrorTitle(status: number): string {
  switch (status) {
    case 400:
      return "Bad Request";
    case 401:
      return "Unauthorized";
    case 403:
      return "Access Forbidden";
    case 404:
      return "Not Found";
    case 408:
      return "Request Timeout";
    case 429:
      return "Too Many Requests";
    case 500:
      return "Server Error";
    case 502:
      return "Bad Gateway";
    case 503:
      return "Service Unavailable";
    case 504:
      return "Gateway Timeout";
    default:
      return "Something went wrong";
  }
}
