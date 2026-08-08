import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="space-y-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-12 w-full max-w-lg" />
        <Skeleton className="h-5 w-full max-w-md" />
        <Skeleton className="h-5 w-full max-w-2xl" />
        <div className="flex gap-3 pt-4">
          <Skeleton className="h-11 w-36" />
          <Skeleton className="h-11 w-40" />
        </div>
      </div>
      <div className="mt-16 space-y-4">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-6 pt-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-72 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
