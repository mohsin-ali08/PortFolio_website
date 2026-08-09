interface SectionHeadingProps {
  eyebrow: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="gold-underline">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-2 break-words text-section-title">{title}</h2>
    </div>
  );
}
