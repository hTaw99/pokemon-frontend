import "@tanstack/react-query";
import type { TApiError } from "@core/api/types";

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: TApiError;
  }
}
