import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="space-y-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-5 w-full max-w-lg" />
        </div>

        <div className="mt-10 rounded-2xl border bg-card p-8 sm:p-10">
          <Skeleton className="h-7 w-1/2" />
          <Skeleton className="mt-3 h-5 w-1/3" />
          <Skeleton className="mt-6 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
        </div>

        <div className="mt-16 space-y-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-9 w-56" />
          <div className="mt-6 space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
