import { QueryClientProvider } from "@tanstack/react-query";

import { queryClient } from "@core/api/query-client";
import { ErrorBoundary } from "@shared/components/error-boundary";
import Router from "@core/router";

function App() {
  return (
    <ErrorBoundary showDetails={import.meta.env.DEV}>
      <QueryClientProvider client={queryClient}>
        <Router />
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
