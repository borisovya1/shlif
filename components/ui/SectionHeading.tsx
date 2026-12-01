import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  /** split — заголовок слева, описание справа (на десктопе) */
  layout?: "stack" | "split";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  layout = "stack",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";
  const isSplit = layout === "split" && Boolean(text);

  const heading = (
    <div>
      {eyebrow ? (
        <span className={`eyebrow ${isLight ? "text-copper-300" : ""}`}>
          <span className={`h-px w-7 ${isLight ? "bg-copper-300" : "bg-copper-500"}`} />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`mt-3 font-serif text-h2 font-medium ${
          isLight ? "text-white" : "text-bark-900"
        }`}
      >
        {title}
      </h2>
    </div>
  );

  const description = text ? (
    <p
      className={`text-base leading-[1.65] sm:text-body ${
        isSplit ? "mt-4 lg:mt-0 lg:pb-1.5" : "mt-4"
      } ${isLight ? "text-bark-200" : "text-bark-600"}`}
    >
      {text}
    </p>
  ) : null;

  if (isSplit) {
    return (
      <div
        className={`grid gap-x-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end ${className}`}
      >
        {heading}
        {description}
      </div>
    );
  }

  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""} ${className}`}>
      {heading}
      {description}
    </div>
  );
}
