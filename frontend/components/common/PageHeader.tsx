interface PageHeaderProps {
  title: string;
  subtitle: string;
}

/** Opens every inner page. Not animated, so it is readable at first paint. */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="shell pt-20 pb-12 sm:pt-28 sm:pb-16">
      <h1 className="type-page">{title}</h1>
      <p className="type-lead mt-4 max-w-xl">{subtitle}</p>
    </header>
  );
}
