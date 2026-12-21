/**
 * ЕДИНЫЙ ИСТОЧНИК ФАКТОВ О ШКОЛЕ.
 *
 * Всё, что здесь записано, показывается на сайте (шапка, футер, «Контакты», разметка Schema.org).
 * Меняете телефон или email — меняйте только здесь.
 *
 * Правило: каждый факт должен быть в RESEARCH.md с источником.
 * Если факт ещё не подтверждён — ставьте null: на сайте появится пометка «Уточняется».
 */

export type Lang = 'kk' | 'ru' | 'en';
export type Localized = Record<Lang, string>;

export const school = {
  /** Название в шапке (полное). RESEARCH.md §1 */
  name: {
    kk: 'Жапақ Қаражігітов атындағы №16 мектеп-лицей',
    ru: 'Школа-лицей №16 имени Жапака Каражигитова',
    en: 'Zhapak Karazhigitov School-Lyceum No. 16',
  } satisfies Localized,

  /** Короткое название (мобильная шапка, заголовки вкладок). */
  shortName: {
    kk: '№16 мектеп-лицей',
    ru: 'Школа-лицей №16',
    en: 'School-Lyceum No. 16',
  } satisfies Localized,

  /** Официальное наименование юридического лица (госреестр, БИН 010440000164). RESEARCH.md §1 */
  legalName: {
    kk: '«№16 Ж. Қаражігітов атындағы мектеп-лицей» коммуналдық мемлекеттік мекемесі',
    ru: 'КГУ «Школа-лицей №16 имени Ж. Каражигитова» отдела образования города Атырау Управления образования Атырауской области',
    en: 'Municipal State Institution “School-Lyceum No. 16 named after Zh. Karazhigitov”, Atyrau City Education Department',
  } satisfies Localized,

  city: { kk: 'Атырау', ru: 'Атырау', en: 'Atyrau' } satisfies Localized,

  /** Адрес. RESEARCH.md §2 */
  address: {
    // ПРОВЕРИТЬ ПЕРЕВОД: написание названия улицы на казахском
    kk: 'Атырау қаласы, Адмирал Лев Владимирский көшесі, 21',
    ru: 'г. Атырау, ул. Адмирала Льва Владимирского, 21',
    en: '21 Admiral Lev Vladimirsky Street, Atyrau, Kazakhstan',
  } satisfies Localized,
  /** Для Schema.org */
  streetAddress: 'ул. Адмирала Льва Владимирского, 21',
  postalCode: null as string | null, // [УТОЧНИТЬ: почтовый индекс]

  /** Телефон (подтверждён: my.edu.kz). Код города Атырау — 7122. */
  phone: { display: '+7 7122 21-44-01', tel: '+77122214401' },

  /** Email (подтверждён владельцем сайта 21.12.2026). */
  email: 'atyrau_school16@mail.ru',

  /** Режим работы приёмной. null → «Уточняется». */
  hours: null as Localized | null,

  /** Число учеников (подтверждено владельцем сайта 21.12.2026: около 3000). */
  students: 3000,

  /** Здание построено (Kazpravda, 25.08.2019). */
  buildingYear: 1984,
  /** Имя Ж. Каражигитова присвоено (Постановление Правительства РК от 20.10.2000 № 1576). */
  namedYear: 2000,

  /** Координаты здания (из старой карты; см. RESEARCH.md §2). */
  geo: { lat: 47.10131, lon: 51.88835 },

  maps: {
    twoGis: 'https://2gis.kz/atyrau/firm/70000001034750945',
    google: 'https://www.google.com/maps/search/?api=1&query=47.10131%2C51.88835',
  },

  /** Официальные соцсети школы — только подтверждённые. Пока нет ни одной. */
  social: [] as { name: string; url: string }[],
};

/** Управление образования Атырауской области (gov.kz). RESEARCH.md §7 */
export const educationDepartment = {
  name: {
    kk: 'Атырау облысының білім басқармасы',
    ru: 'Управление образования Атырауской области',
    en: 'Atyrau Region Education Department',
  } satisfies Localized,
  phone: { display: '+7 7122 32-10-05', tel: '+77122321005' },
  email: 'obl.bilim@atyrau.gov.kz',
  url: 'https://www.gov.kz/memleket/entities/atyrau-bilim',
};

/**
 * Учебный год 2026–2027 и каникулы.
 * Источник: Министерство просвещения РК, 31.07.2026
 * https://www.gov.kz/org/edu/press/news/details/1266458?lang=ru
 * На новый учебный год — заменить даты и ссылку.
 */
export const academicYear = {
  label: '2026–2027',
  start: '2026-09-01',
  end: '2027-05-25',
  source: 'https://www.gov.kz/org/edu/press/news/details/1266458?lang=ru',
  holidays: [
    { id: 'autumn', from: '2026-10-26', to: '2026-11-01', days: 7 },
    { id: 'winter', from: '2026-12-28', to: '2027-01-10', days: 14 },
    { id: 'firstGrade', from: '2027-02-08', to: '2027-02-14', days: 7 },
    { id: 'spring', from: '2027-03-22', to: '2027-03-28', days: 7 },
  ],
  /** Количество учебных недель по четвертям */
  quarters: [8, 8, 10, 8],
};
