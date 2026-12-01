import Photo from "@/components/ui/Photo";
import { advantages, companyStats, supportTeam, teamMembers } from "@/lib/content";

const portraitSizes =
  "(min-width: 1280px) 285px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 42vw";

// Горизонтальный снимок 3:2 заполняет портрет 4:5 по высоте. До обрезки он в 1,875 раза шире карточки.
const landscapePortraitSizes =
  "(min-width: 1280px) 535px, (min-width: 1024px) calc(47vw - 66px), (min-width: 640px) calc(94vw - 56px), calc(79vw - 35px)";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-bark-100">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow">
              <span className="h-px w-7 bg-copper-500" aria-hidden="true" />
              О компании
            </p>
            <h2 id="about-title" className="mt-3 max-w-2xl font-serif text-h2 font-medium text-bark-900">
              Специализируемся на деревянных домах
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-bark-600 sm:text-lg">
            Берём на себя весь цикл отделки деревянного дома, от подготовки древесины до
            финишной покраски и тёплого шва. Работаем по договору с фиксированной сметой
            и используем сертифицированные материалы.
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-bark-300 py-6 sm:mt-10 sm:grid-cols-4 sm:py-8">
          {companyStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-[0.9375rem] text-bark-600">{stat.label}</dt>
              <dd className="nums font-serif text-xl font-medium text-copper-700 sm:text-2xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <section aria-labelledby="team-title" className="mt-12 sm:mt-16">
          <h3 id="team-title" className="font-serif text-2xl font-medium text-bark-900 sm:text-3xl">
            Наша команда
          </h3>
          <ul className="mt-5 grid gap-5 sm:mt-7 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <li
                key={member.photo}
                className="grid grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] items-start gap-3 border-b border-bark-300 pb-4 min-[400px]:gap-5 sm:flex sm:flex-col sm:gap-4 sm:border-b-0 sm:pb-0"
              >
                {/* Единая подача портретов: одинаковый кадр, тёплая тонировка и мягкая виньетка
                    сглаживают разные фоны исходных снимков */}
                <div className="relative w-full overflow-hidden rounded-xl bg-bark-200 ring-1 ring-bark-300/70">
                  <Photo
                    src={member.photo}
                    alt={`${member.surname} ${member.givenNames}`}
                    position={member.photoPosition}
                    sizes={member.landscapePhoto ? landscapePortraitSizes : portraitSizes}
                    quality={member.landscapePhoto ? 90 : undefined}
                    className="aspect-[4/5] w-full [&_img]:sepia-[.12] [&_img]:saturate-[.92]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_25%,transparent_55%,rgba(27,23,19,0.28)_100%)]"
                  />
                </div>
                <div>
                  <h4 className="font-serif text-base leading-snug font-medium text-bark-900 sm:text-lg">
                    <span className="block text-lg sm:text-xl">{member.surname}</span>{" "}
                    {member.givenNames}
                  </h4>
                  <p className="mt-1 text-sm text-bark-600">{member.age}, г. Москва</p>
                  <ul className="mt-2 space-y-0.5 text-sm leading-snug font-bold text-copper-700">
                    {member.roles.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-sm leading-snug text-bark-600">
                    <span className="block font-semibold text-bark-800">Образование</span>
                    {member.education}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="support-team-title" className="mt-12 overflow-hidden rounded-card bg-bark-900 sm:mt-16 lg:grid lg:grid-cols-[1.25fr_1fr]">
          <Photo
            src="/assets/team/team.webp"
            alt="Общий снимок команды компании"
            sizes="(min-width: 1280px) 670px, (min-width: 1024px) 55vw, 100vw"
            className="aspect-[3/2] w-full lg:self-stretch"
          />
          <div className="px-5 py-7 sm:p-9 lg:self-center">
            <h3 id="support-team-title" className="font-serif text-2xl font-medium text-bark-50 sm:text-3xl">
              Наш тыл компании
            </h3>
            <dl className="mt-4 divide-y divide-bark-700 text-sm sm:mt-5 sm:text-base">
              {supportTeam.map(({ role, name }) => (
                <div key={role} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5 last:pb-0">
                  <dt className="text-bark-200">{role}</dt>
                  <dd className="font-bold text-bark-50">{name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="advantages-title" className="mt-12 sm:mt-16">
          <h3 id="advantages-title" className="font-serif text-2xl font-medium text-bark-900 sm:text-3xl">
            Почему выбирают нас
          </h3>
          <ul className="mt-5 grid gap-x-8 gap-y-5 sm:mt-7 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((advantage) => (
              <li key={advantage.title} className="border-t border-bark-300 pt-3">
                <h4 className="font-bold text-bark-900">{advantage.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-bark-600">{advantage.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
