// ============================================================
//  ЕДИНОЕ МЕСТО ДЛЯ ДАННЫХ КОМПАНИИ.
//  Значения отсюда подставляются в шапку, футер, контакты,
//  метатеги, sitemap и разметку schema.org.
// ============================================================

export const site = {
  name: "Доктор Шлиф",
  tagline: "Отделка деревянных домов",
  description:
    "Шлифовка, покраска, тёплый шов и обсада деревянных домов. Работаем по договору с фиксированной сметой, гарантия на все виды работ 1 год.",

  url: "https://doctor-shlif.ru",

  /** Номер счётчика Яндекс Метрики (metrika.yandex.ru) */
  metrikaId: 114258403,

  phone: {
    display: "+7 (968) 566-24-24",
    href: "tel:+79685662424",
    note: "Ежедневно с 9:00 до 21:00",
  },
  max: {
    display: "Написать в Max",
    href: "https://max.ru/u/f9LHodD0cOJjHqpYitNPXzDxGBLox4qiqGbGoRG7x1SD5oL_dDQotQS1-vs",
    note: "Отвечаем в мессенджере",
  },
  telegram: {
    display: "Подписывайтесь на нас в Telegram",
    href: "https://max.ru/u/f9LHodD0cOJjHqpYitNPXzDxGBLox4qiqGbGoRG7x1SD5oL_dDQotQS1-vs",
    note: "Группа с новостями и работами",
  },
  email: {
    display: "i@dshlif.ru",
    href: "mailto:i@dshlif.ru",
    note: "Ответим в течение дня",
  },
  // ЗАМЕНИТЬ: пока заглушка
  address: {
    display: "г. Москва",
    note: "Офис",
  },

  workingHours: "Ежедневно, 9:00–21:00",

  // ЗАМЕНИТЬ ВСЕ ЗНАЧЕНИЯ В КВАДРАТНЫХ СКОБКАХ реквизитами оператора.
  // Подставляются в политику, согласие, оферту и подвал (ст. 9 Закона о защите прав
  // потребителей и ст. 18.1 152-ФЗ). Пока скобки на месте — на сайте видны заглушки.
  operator: {
    legalName: "ИП Климов Алексей Валерьевич",
    inn: "580601822634",
    ogrn: "",
    ogrnLabel: "", // для ООО: "ОГРН"
    legalAddress: "",
  },

  /** Дата действующей редакции политики и согласия */
  legalUpdated: "15 ноября 2026 г.",

  /** Именительный падеж — для карточек и schema.org */
  region: "Москва и Московская область",
  /** Предложный падеж — для заголовков «работаем в …» */
  regionIn: "Москве и Московской области",
  /** Короткая форма — для title, чтобы не вылезать за 60 символов */
  regionShort: "Москве и МО",

  stats: {
    warranty: "1 год",
  },
} as const;

/** Реквизиты оператора одной строкой; пустые значения (ОГРНИП) пропускаются. */
export function operatorIdentity(): string {
  const { legalName, inn, ogrn, ogrnLabel } = site.operator;
  const ogrnText: string = ogrn ? `${ogrnLabel || "ОГРНИП"} ${ogrn}` : "";
  return [legalName, inn ? `ИНН ${inn}` : "", ogrnText].filter(Boolean).join(", ");
}

/** Юридический адрес оператора или пустая строка, пока адрес не указан. */
export function operatorAddress(): string {
  const address: string = site.operator.legalAddress;
  return address.trim();
}

export const navLinks = [
  { label: "Главная", href: "/#top" },
  { label: "Квиз", href: "/#quiz" },
  { label: "Этапы", href: "/#steps" },
  { label: "До/После", href: "/#before-after" },
  { label: "О компании", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Контакты", href: "/#contacts" },
] as const;
