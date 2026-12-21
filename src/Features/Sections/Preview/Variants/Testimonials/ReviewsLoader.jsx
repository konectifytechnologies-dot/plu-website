import { Skeleton } from '@/components/ui/skeleton';

export default function ReviewsSkeleton({ count = 4 }) {
  return (
      <div className="p-6 space-y-3 flex-1">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="p-4 rounded-xl border border-gray-200 bg-white flex gap-4 items-start"
          >
            {/* Checkbox Placeholder */}
            <div className="mt-1">
              <Skeleton className="w-5 h-5 rounded-full" />
            </div>

            {/* Review Content Placeholder */}
            <div className="flex-1 min-w-0 space-y-3">
              {/* Header: Author + Rating */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {/* Author Photo Skeleton */}
                  <Skeleton className="w-8 h-8 rounded-full shrink-0" />
                  <div className="space-y-1.5">
                    {/* Author Name Skeleton */}
                    <Skeleton className="h-3.5 w-28 rounded-md" />
                    {/* Time Ago Skeleton */}
                    <Skeleton className="h-2.5 w-16 rounded-md" />
                  </div>
                </div>

                {/* Star Rating Skeleton */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Skeleton key={starIndex} className="w-4 h-4 rounded-sm" />
                  ))}
                </div>
              </div>

              {/* Review Text Body Skeleton (Multi-line) */}
              <div className="space-y-2 pt-1">
                <Skeleton className="h-3.5 w-full rounded-md" />
                <Skeleton className="h-3.5 w-4/5 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>
  );
}