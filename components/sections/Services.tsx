import Link from "next/link";

import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon, ServiceIcon } from "@/components/ui/icons";
import { featuredServices, getChildren, serviceHref } from "@/lib/services";

// Дочерние страницы основных услуг: даём на них прямые ссылки с описательными анкорами
const subServices = featuredServices.flatMap((service) => getChildren(service));

export default function Services() {
  return (
    <section id="services" className="section bg-bark-50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Наши услуги"
          title="Широкий спектр работ с деревянным домом"
          text="От подготовки древесины до финишной отделки — все направления закрывает одна команда."
          layout="split"
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, index) => (
            <Link
              key={service.slug}
              href={serviceHref(service.slug)}
              className="card group flex flex-col p-6 transition hover:-translate-y-1 hover:border-copper-300 hover:shadow-lg hover:shadow-bark-900/5"
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-copper-50 text-copper-600 transition group-hover:bg-copper-500 group-hover:text-white">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <span className="nums font-serif text-sm font-medium text-bark-300 transition group-hover:text-copper-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-h3 font-medium text-bark-900">
                {service.menuTitle ?? service.title}
              </h3>
              <p className="mt-2 flex-1 text-small text-bark-600">
                {service.excerpt}
              </p>

              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-copper-600">
                Подробнее
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {subServices.length > 0 ? (
          <nav aria-label="Направления работ" className="mt-10">
            <p className="text-sm font-semibold text-bark-600">Работаем по направлениям:</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {subServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={serviceHref(service.slug)}
                    className="inline-flex rounded-full border border-bark-200 bg-white px-4 py-2 text-sm font-semibold text-bark-700 transition hover:border-copper-300 hover:text-copper-600"
                  >
                    {service.menuTitle ?? service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/uslugi/"
                  className="inline-flex items-center gap-2 rounded-full border border-copper-300 px-4 py-2 text-sm font-semibold text-copper-600 transition hover:bg-copper-50"
                >
                  Все услуги
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
