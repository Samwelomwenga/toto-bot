"use client";

import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";

function ErrorFallback({ resetErrorBoundary }: { resetErrorBoundary: () => void }) {
  return (
    <div className="grid min-h-svh place-items-center bg-gray-300 px-6 text-center text-black dark:bg-blue-charcoal dark:text-white">
      <div className="rounded bg-white p-6 shadow dark:bg-mirage">
        <h1 className="mb-3 text-2xl font-bold">Something went wrong</h1>
        <p className="mb-6">The request failed. You can try loading this section again.</p>
        <button
          className="rounded bg-bright-orange px-5 py-3 font-semibold text-white hover:bg-transparent hover:text-bright-orange hover:ring-2 hover:ring-bright-orange dark:bg-yellow-green dark:hover:text-yellow-green dark:hover:ring-yellow-green"
          onClick={resetErrorBoundary}
        >
          Try again
        </button>
      </div>
    </div>
  );
}

function AppErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          fallbackRender={({ resetErrorBoundary }) => (
            <ErrorFallback resetErrorBoundary={resetErrorBoundary} />
          )}
          onReset={reset}
        >
          {children}
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}

export default AppErrorBoundary;
