import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-secondary pb-[55px] pt-[75px] max-md:pb-[40px] max-md:pt-[52px]">
      <div className="container-wide">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-3 font-display text-[58px] leading-[1.05] text-foreground max-md:text-[38px]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-[540px] text-[12px] leading-[1.9] text-muted-foreground max-md:text-[11px]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
