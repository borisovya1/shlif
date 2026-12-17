import Link from "next/link";

import Photo from "@/components/ui/Photo";
import { ArrowRightIcon, PhoneIcon } from "@/components/ui/icons";
import { heroBenefits } from "@/lib/content";
import { serviceHref } from "@/lib/services";
import { site } from "@/lib/site";

const heroLink =
  "underline decoration-copper-300/50 underline-offset-4 transition hover:text-white hover:decoration-copper-300";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bark-950 text-white">
      <div className="absolute inset-0">
        <Photo
          src="/assets/1.webp"
          alt="Отделка деревянного дома"
          tone={1}
          priority
          fetchPriority="high"
          sizes="100vw"
          className="h-full w-full"
        />
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(16,13,11,0.94) 0%, rgba(16,13,11,0.82) 45%, rgba(16,13,11,0.35) 100%)",
        }}
      />

      <div
        className="absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full opacity-60"
        style={{
          background: "radial-gradient(circle, rgba(226,165,104,0.4), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="container-page grid gap-10 pt-[8.25rem] pb-14 sm:gap-14 sm:pt-[11rem] sm:pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-[13.25rem] lg:pb-28">
          <div className="min-w-0">
            <h1 className="font-serif text-display font-medium text-balance">
              Отделка деревянного дома
              <span className="mt-3 block text-[0.5em] leading-[1.2] font-normal tracking-[-0.015em] text-copper-300">
                в {site.regionIn}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.65] text-bark-200 sm:text-lg">
              <Link prefetch={false} href={serviceHref("shlifovka")} className={heroLink}>Шлифовка</Link>,{" "}
              <Link prefetch={false} href={serviceHref("pokraska")} className={heroLink}>покраска</Link>,{" "}
              <Link prefetch={false} href={serviceHref("teplyy-shov")} className={heroLink}>тёплый шов</Link>,{" "}
              <Link prefetch={false} href={serviceHref("obsada")} className={heroLink}>обсада</Link> и комплексные работы под ключ. Гарантия на работы,
              фиксированная смета, бесплатный выезд замерщика.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link href="/#quiz" className="btn btn-primary px-7 py-4 text-base">
                Рассчитать стоимость
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <a
                href={site.phone.href}
                className="group inline-flex items-center justify-center gap-3 text-[15px] font-semibold text-bark-100 transition hover:text-white sm:justify-start"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 transition group-hover:border-copper-300 group-hover:text-copper-300">
                  <PhoneIcon className="h-4.5 w-4.5" />
                </span>
                <span className="nums">{site.phone.display}</span>
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-y-6 border-t border-white/10 pt-8 lg:mt-14">
              {heroBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="min-w-0 border-l border-white/15 pr-3 pl-4 sm:pl-5"
                >
                  <dt className="font-serif text-[0.875rem] leading-snug [overflow-wrap:break-word] font-medium tracking-[-0.01em] text-white sm:text-lg">
                    {benefit.title}
                  </dt>
                  <dd className="mt-1 text-sm text-bark-300 sm:text-[0.9375rem]">{benefit.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hidden lg:block">
            <div className="relative ml-auto w-full max-w-md">
              <Photo
                src="/assets/2.webp"
                alt="Фасад деревянного дома после отделки"
                tone={7}
                sizes="(max-width: 1024px) 0px, 28rem"
                className="aspect-4/3 w-full rounded-[2rem] border border-white/15"
              />
              <div className="absolute -bottom-7 -left-12 w-64 rounded-2xl border border-white/15 bg-bark-900/85 px-5 py-4 shadow-2xl shadow-black/40 backdrop-blur-md">
                <p className="font-serif text-base leading-snug font-medium tracking-[-0.01em] text-balance text-bark-100">
                  Мы бережём и улучшаем то,{" "}
                  <span className="text-copper-300">что вам дорого</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
