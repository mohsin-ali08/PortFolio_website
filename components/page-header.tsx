interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header >
      {eyebrow && (
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          {eyebrow}
        </p>
      )}
      <h1 className="gold-underline mt-2 break-words text-section-title">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl break-words text-muted-foreground ">
          {description}
        </p>
      )}
    </header>
  );
}
