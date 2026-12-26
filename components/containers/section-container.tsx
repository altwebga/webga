import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function SectionContainer({
  children,
  className,
  id,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        "mx-auto w-full max-w-7xl min-w-0 border-x border-b border-dashed px-4 py-16 sm:px-6 md:py-24 lg:px-10",
        className,
      )}
    >
      {children}
    </section>
  );
}
