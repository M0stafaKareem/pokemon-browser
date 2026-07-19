import type { ReactNode } from 'react'
import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { QueryErrorResetBoundary } from '@tanstack/react-query'
import { ErrorFallback } from './ErrorFallback'
import { SkeletonGrid } from './SkeletonGrid'

type QueryBoundaryProps = {
  children: ReactNode
  fallback?: ReactNode
}

export function QueryBoundary({
  children,
  fallback = <SkeletonGrid />,
}: QueryBoundaryProps) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ErrorBoundary
          onReset={reset}
          fallbackRender={({ error, resetErrorBoundary }) => (
            <ErrorFallback
              error={error instanceof Error ? error : new Error(String(error))}
              resetErrorBoundary={resetErrorBoundary}
            />
          )}
        >
          <Suspense fallback={fallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  )
}
