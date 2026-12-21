/**
 * Полезные ссылки (страница «Полезные ссылки»).
 * Только официальные сайты госорганов и проверенные бесплатные ресурсы.
 * Перед добавлением новой ссылки: убедитесь, что это официальный домен.
 */
import type { Localized } from './school';

export interface UsefulLink {
  url: string;
  title: Localized;
  note: Localized;
}

export interface LinkGroup {
  id: string;
  title: Localized;
  links: UsefulLink[];
}

export const linkGroups: LinkGroup[] = [
  {
    id: 'government',
    title: { kk: 'Мемлекеттік органдар', ru: 'Государственные органы', en: 'Government bodies' },
    links: [
      {
        url: 'https://www.gov.kz/memleket/entities/edu',
        title: {
          kk: 'Қазақстан Республикасы Оқу-ағарту министрлігі',
          ru: 'Министерство просвещения Республики Казахстан',
          en: 'Ministry of Education of the Republic of Kazakhstan',
        },
        note: {
          kk: 'Мектептерге арналған нормативтік құжаттар, оқу жылы мен демалыс мерзімдері',
          ru: 'Нормативные документы для школ, сроки учебного года и каникул',
          en: 'Regulations for schools, school-year and holiday dates',
        },
      },
      {
        url: 'https://www.gov.kz/memleket/entities/atyrau-bilim',
        title: {
          kk: 'Атырау облысының білім басқармасы',
          ru: 'Управление образования Атырауской области',
          en: 'Atyrau Region Education Department',
        },
        note: {
          kk: 'Облыстағы білім беру мәселелері, байланыс телефондары',
          ru: 'Вопросы образования в области, контактные телефоны',
          en: 'Regional education matters and contact numbers',
        },
      },
      {
        url: 'https://www.gov.kz/memleket/entities/akimat-atyrau',
        title: {
          kk: 'Атырау қаласының әкімдігі',
          ru: 'Акимат города Атырау',
          en: 'Atyrau City Akimat',
        },
        note: {
          kk: 'Қала әкімдігінің ресми беті',
          ru: 'Официальная страница акимата города',
          en: 'Official page of the city administration',
        },
      },
      {
        url: 'https://www.gov.kz/memleket/entities/sci',
        title: {
          kk: 'Қазақстан Республикасы Ғылым және жоғары білім министрлігі',
          ru: 'Министерство науки и высшего образования Республики Казахстан',
          en: 'Ministry of Science and Higher Education of the Republic of Kazakhstan',
        },
        note: {
          kk: 'ЖОО-ға түсу, білім гранттары',
          ru: 'Поступление в вузы, образовательные гранты',
          en: 'University admission and state education grants',
        },
      },
    ],
  },
  {
    id: 'services',
    title: { kk: 'Мемлекеттік қызметтер', ru: 'Госуслуги', en: 'Public services' },
    links: [
      {
        url: 'https://egov.kz/',
        title: { kk: 'eGov — «электрондық үкімет» порталы', ru: 'eGov — портал «электронного правительства»', en: 'eGov — e-government portal' },
        note: {
          kk: 'Мемлекеттік қызметтерді онлайн алу',
          ru: 'Получение государственных услуг онлайн',
          en: 'Public services online',
        },
      },
      {
        url: 'https://www.gov.kz/services/5219',
        title: {
          kk: '1-сыныпқа қабылдау үшін құжаттарды қабылдау',
          ru: 'Прием документов для зачисления в 1 класс',
          en: 'Applying for Grade 1 enrolment',
        },
        note: {
          kk: 'Мемлекеттік қызметтің сипаттамасы: құжаттар, мерзімдер',
          ru: 'Описание госуслуги: документы и сроки',
          en: 'Service description: documents and deadlines',
        },
      },
    ],
  },
  {
    id: 'exams',
    title: { kk: 'Тестілеу және олимпиадалар', ru: 'Тестирование и олимпиады', en: 'Testing and olympiads' },
    links: [
      {
        url: 'https://testcenter.kz/',
        title: { kk: 'Ұлттық тестілеу орталығы', ru: 'Национальный центр тестирования', en: 'National Testing Centre' },
        note: {
          kk: 'ҰБТ туралы ресми ақпарат, тіркелу',
          ru: 'Официальная информация о ЕНТ, регистрация',
          en: 'Official information on the UNT and registration',
        },
      },
      {
        url: 'https://daryn.kz/',
        title: { kk: '«Дарын» республикалық ғылыми-практикалық орталығы', ru: 'Республиканский научно-практический центр «Дарын»', en: '“Daryn” Republican Scientific and Practical Centre' },
        note: {
          kk: 'Республикалық пән олимпиадалары мен ғылыми жобалар',
          ru: 'Республиканские предметные олимпиады и научные проекты',
          en: 'National subject olympiads and research projects',
        },
      },
    ],
  },
  {
    id: 'learning',
    title: { kk: 'Тегін оқу ресурстары', ru: 'Бесплатные учебные ресурсы', en: 'Free learning resources' },
    links: [
      {
        url: 'https://kk.khanacademy.org/',
        title: { kk: 'Khan Academy (қазақ тілінде)', ru: 'Khan Academy на казахском языке', en: 'Khan Academy in Kazakh' },
        note: {
          kk: 'Математика мен жаратылыстану бойынша тегін сабақтар',
          ru: 'Бесплатные уроки по математике и естественным наукам',
          en: 'Free lessons in mathematics and science',
        },
      },
      {
        url: 'https://www.khanacademy.org/',
        title: { kk: 'Khan Academy (ағылшын тілінде)', ru: 'Khan Academy на английском языке', en: 'Khan Academy (English)' },
        note: {
          kk: 'Коммерциялық емес ұйымның тегін курстары',
          ru: 'Бесплатные курсы некоммерческой организации',
          en: 'Free courses from a non-profit organisation',
        },
      },
      {
        url: 'https://kazneb.kz/',
        title: { kk: 'Қазақстан ұлттық электрондық кітапханасы', ru: 'Национальная электронная библиотека Казахстана', en: 'National Electronic Library of Kazakhstan' },
        note: {
          kk: 'Кітаптар мен құжаттардың цифрлық көшірмелері',
          ru: 'Цифровые копии книг и документов',
          en: 'Digital copies of books and documents',
        },
      },
    ],
  },
];
