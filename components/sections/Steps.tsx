import SectionHeading from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";

export default function Steps() {
  return (
    <section id="steps" className="section section-glow bg-bark-950 text-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Этапы работы"
          title="Как мы работаем"
          text="От первого выезда до поддержки после сдачи — пять понятных шагов, зафиксированных в договоре."
          tone="light"
          layout="split"
        />

        <ol className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-8">
          {/* Сплошная линия маршрута: вертикальная на мобиле, горизонтальная на десктопе */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-gradient-to-b from-copper-500 via-copper-500/60 to-copper-500/10 lg:top-[1.4rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />

          {steps.map((step) => (
            <li key={step.number} className="relative pl-14 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-4 left-[0.8rem] h-3 w-3 rounded-full border-2 border-copper-400 bg-bark-950 lg:top-[1.03rem] lg:left-0"
              />
              <span className="nums block font-serif text-[2.25rem] leading-none font-medium tracking-[-0.02em] text-copper-400 lg:pt-12 lg:text-[2.75rem]">
                {step.number}
              </span>
              <h3 className="mt-4 text-h3 font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-small text-bark-300">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
