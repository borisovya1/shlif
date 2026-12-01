import LeadForm from "@/components/ui/LeadForm";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MailIcon,
  MaxIcon,
  PhoneIcon,
  TelegramIcon,
} from "@/components/ui/icons";
import { site } from "@/lib/site";

const perks = ["Бесплатная консультация", "Без спама и рассылок", "Смета по телефону"];

// Адрес офиса временно скрыт (site.address — заглушка). Чтобы вернуть, добавьте строку с PinIcon.
const contactRows = [
  { icon: PhoneIcon, title: site.phone.display, note: site.phone.note, href: site.phone.href, external: false },
  { icon: MaxIcon, title: site.max.display, note: site.max.note, href: site.max.href, external: true },
  { icon: TelegramIcon, title: site.telegram.display, note: site.telegram.note, href: site.telegram.href, external: true },
  { icon: MailIcon, title: site.email.display, note: site.email.note, href: site.email.href, external: false },
];

export default function Contacts() {
  return (
    <section id="contacts" className="section bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Связаться"
            title="Оставьте заявку"
            text="Расскажите о вашем доме — перезвоним в течение 30 минут, ответим на вопросы и рассчитаем стоимость."
          />

          <ul className="mt-10 grid gap-3">
            {contactRows.map(({ icon: Icon, title, note, href, external }) => (
              <li key={title}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-bark-200 bg-bark-50/60 p-3 pr-4 transition hover:-translate-y-0.5 hover:border-copper-300 hover:bg-white hover:shadow-lg hover:shadow-bark-900/5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-copper-50 text-copper-600 transition group-hover:bg-copper-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold text-bark-900 transition group-hover:text-copper-700">
                      {title}
                    </span>
                    <span className="block text-sm text-bark-600">{note}</span>
                  </span>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-bark-400 transition group-hover:translate-x-1 group-hover:text-copper-600" />
                </a>
              </li>
            ))}

            <li className="flex items-center gap-4 p-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bark-100 text-bark-700">
                <ClockIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-bold text-bark-900">Режим работы</span>
                <span className="block text-sm text-bark-600">{site.workingHours}</span>
              </span>
            </li>
          </ul>
        </div>

        <div className="rounded-[2rem] bg-bark-900 p-7 text-white sm:p-9">
          <h3 className="font-serif text-2xl font-medium tracking-[-0.02em]">Оставьте телефон</h3>
          <p className="mt-2 text-[0.9375rem] text-bark-200">
            Перезвоним в течение 30 минут и уточним детали проекта.
          </p>

          <LeadForm
            source="contacts"
            tone="dark"
            withName
            buttonLabel="Отправить заявку"
            className="mt-6"
          />

          <ul className="mt-7 grid gap-2.5 border-t border-white/10 pt-6 text-[0.9375rem] text-bark-200">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2.5">
                <CheckIcon className="h-4 w-4 shrink-0 text-copper-300" strokeWidth={2.5} />
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
