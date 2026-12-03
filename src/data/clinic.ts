// Clinic facts for the homepage. Source: veon/client.json (company.contacts, products_services, W-F001…W-F005).
// Nothing here is invented: services, names, qualifications and prices are copied from the client's site.

export interface Phone { tel: string; display: string; }
export interface Doctor {
  slug: string;
  name: string;
  short: string;
  role: string;
  direction: string;
  photo: { base: string; widths: number[] };
}
export interface PriceRow { service: string; price: string; }
export interface DirectionPart { title?: string; services: string[]; leads: string[]; price: string; }
export interface Direction { id: string; title: string; parts: DirectionPart[]; }

export const clinic = {
  name: "Клініка «МЕД-Б’ЮТІ»",
  short: "МЕД-Б’ЮТІ",
  city: "Київ",
  street: "просп. Валерія Лобановського, 17",
  building: "лікарня «МЕДБУД»",
  floor: "1-й поверх",
  wing: "праве крило",
  email: "med-beauty@ukr.net",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Київ, проспект Валерія Лобановського, 17"),
  phones: [
    { tel: "+380442733433", display: "(044) 273-34-33" },
    { tel: "+380507597373", display: "(050) 759-73-73" },
    { tel: "+380671019947", display: "(067) 101-99-47" },
  ] as Phone[],
  hours: [
    { days: "Понеділок — п’ятниця", short: "Пн–пт", time: "8:00–20:00" },
    { days: "Субота", short: "Сб", time: "9:00–19:00" },
  ],
} as const;

export const mainPhone = clinic.phones[0];

const L = "Логвиненко І. П.";
const SH = "Шелудько-Химинець А. В.";
const K = "Кузнецова А. В.";
const I = "Івженко Н. В.";
const Z = "Журавель М. В.";

export const directions: Direction[] = [
  {
    id: "stomatolohiia",
    title: "Стоматологія",
    parts: [
      {
        services: [
          "Професійна чистка, Air-Flow",
          "Лікування карієсу ICON",
          "Відбілювання",
          "Вініри",
          "Дизайн усмішки DSD",
          "Дитяча стоматологія",
          "Ортодонтія, виправлення прикусу",
          "Дентальна імплантація",
          "Ультразвукова хірургія",
          "Видалення зубів",
        ],
        leads: [SH, K, I, L],
        price: "Первинна консультація стоматолога 250 грн",
      },
    ],
  },
  {
    id: "kosmetolohiia",
    title: "Косметологія",
    parts: [
      {
        title: "Обличчя",
        services: [
          "Ін’єкції молодості",
          "Біоревіталізація",
          "Мезотерапія",
          "Збільшення об’єму губ",
          "Видалення бородавок, папілом, судинних і родимих плям",
        ],
        leads: [L, K],
        price: "Вартість після консультації",
      },
      {
        title: "Тіло",
        services: ["Антицелюлітні програми", "Масаж", "Пілінг", "Чистка спини і декольте", "Шоколадне обгортання"],
        leads: [Z],
        price: "Консультація дерматолога 200 грн",
      },
    ],
  },
  {
    id: "khirurhiia",
    title: "Щелепно-лицева хірургія",
    parts: [
      {
        services: [
          "Ортогнатична хірургія",
          "Щелепна кіста",
          "Камені в слинних залозах",
          "Блефаропластика",
          "Кругова підтяжка обличчя",
          "Пластика вух",
          "Контурна пластика, заповнення зморшок",
          "Видалення рубців",
        ],
        leads: [L],
        price: "Вартість після консультації",
      },
    ],
  },
];

export const leadDoctor = {
  name: "Логвиненко Ірина Петрівна",
  role: "Провідний спеціаліст клініки, щелепно-лицевий хірург",
  rank: "Лікар вищої категорії, кандидат медичних наук, доцент",
  facts: [
    { value: "16", unit: "років", label: "медичного стажу" },
    { value: "29", unit: "", label: "наукових публікацій" },
    { value: "8", unit: "", label: "патентів на винахід" },
    { value: "2007", unit: "з", label: "3D-планування операцій і імплантації в Simplant" },
  ],
  photo: { base: "/img/logvynenko", widths: [400, 640, 800] },
};

export const doctors: Doctor[] = [
  {
    slug: "sheludko-khymynets",
    name: "Шелудько-Химинець Анна Володимирівна",
    short: SH,
    role: "Головний лікар, стоматолог-терапевт",
    direction: "Стоматологія",
    photo: { base: "/img/sheludko-khymynets", widths: [320, 480] },
  },
  {
    slug: "kuznetsova",
    name: "Кузнецова Анна Володимирівна",
    short: K,
    role: "Стоматолог-терапевт, ін’єкційна косметологія",
    direction: "Стоматологія і косметологія",
    photo: { base: "/img/kuznetsova", widths: [320, 480, 640] },
  },
  {
    slug: "ivzhenko",
    name: "Івженко Наталія Віталіївна",
    short: I,
    role: "Стоматолог-ортодонт, Invisalign і Incognito з 2015 р.",
    direction: "Стоматологія",
    photo: { base: "/img/ivzhenko", widths: [320, 480, 640] },
  },
  {
    slug: "zhuravel",
    name: "Журавель Марина Володимирівна",
    short: Z,
    role: "Косметолог-дерматолог",
    direction: "Косметологія",
    photo: { base: "/img/zhuravel", widths: [320, 480, 640] },
  },
];

export const pricesDental: PriceRow[] = [
  { service: "Первинна консультація", price: "250" },
  { service: "Анестезія", price: "240" },
  { service: "Чистка Air-Flow", price: "500" },
  { service: "Комплексна чистка", price: "1100" },
  { service: "Лікування карієсу ICON", price: "1300" },
  { service: "Фотополімерна пломба", price: "440–1900" },
  { service: "Лікування пульпіту одноканального зуба", price: "1000–2000" },
];

export const pricesBody: PriceRow[] = [
  { service: "Консультація дерматолога", price: "200" },
  { service: "Чистка спини", price: "450" },
  { service: "Чистка декольте", price: "300" },
  { service: "Масаж загальний", price: "300–450" },
  { service: "Масаж шиї і голови", price: "200" },
  { service: "Масаж камінням, 1,5 год", price: "600" },
  { service: "Шоколадне обгортання", price: "400" },
];

export const srcset = (base: string, widths: number[]) => widths.map((w) => `${base}-${w}.webp ${w}w`).join(", ");
