import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
}

export function EmptyState({
  title = "Nothing here yet",
  description = "There's no data to show right now. Check back soon.",
}: EmptyStateProps) {
  return (
    <div className="flex w-full max-w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-border/70 bg-card/50 px-6 py-16 text-center">
      <Inbox className="size-10 shrink-0 text-muted-foreground" />
      <h3 className="mt-4 break-words text-lg font-semibold">{title}</h3>
      <p className="mt-1 max-w-sm break-words text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
