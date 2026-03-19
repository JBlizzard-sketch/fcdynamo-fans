import { Skeleton } from "@/components/ui/skeleton";

export const CardSkeleton = ({ count = 3, className = "" }: { count?: number; className?: string }) => (
  <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="premium-card-static overflow-hidden">
        <Skeleton className="h-44 w-full" />
        <div className="p-5 space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
          <Skeleton className="h-3 w-full" />
        </div>
      </div>
    ))}
  </div>
);

export const TableSkeleton = ({ rows = 5 }: { rows?: number }) => (
  <div className="premium-card-static overflow-hidden">
    <div className="p-4 space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-8 w-full" />
      ))}
    </div>
  </div>
);

export const HeroSkeleton = () => (
  <div className="page-hero bg-secondary">
    <div className="container mx-auto px-4 relative">
      <Skeleton className="h-1 w-16 mb-4" />
      <Skeleton className="h-12 w-2/3 mb-3" />
      <Skeleton className="h-5 w-1/2" />
    </div>
  </div>
);

export const ErrorState = ({ message = "Failed to load data" }: { message?: string }) => (
  <div className="text-center py-20">
    <p className="text-destructive font-display text-lg mb-2">⚠️ {message}</p>
    <p className="text-muted-foreground text-sm">Please try refreshing the page.</p>
  </div>
);

export const EmptyState = ({ message = "No data available yet" }: { message?: string }) => (
  <div className="text-center py-20">
    <p className="text-muted-foreground font-display text-lg">{message}</p>
  </div>
);
