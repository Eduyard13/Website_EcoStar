export const business = {
  email: 'info@oooecostar.ru',
  // Public HTTPS endpoint: POST JSON {fields, page, consent}; return 2xx and {ok:true} only after acceptance. Never store SMTP credentials here.
  requestEndpoint: '',
  phones: [
    ['Менеджер', '+7 926 994-59-99', '+79269945999'],
    ['Центр консультационного сопровождения', '+7 902 840-55-55', '+79028405555'],
  ],
  address: '111141, г. Москва, вн. тер. г. муниципальный округ Перово, ул. Плеханова, д. 17',
  tax: 'ИНН 7720499234 · КПП 772001001 · ОГРН 1207700124026',
  map: 'https://yandex.ru/map-widget/v1/?um=constructor%3Ad4f311ddcbf51138b21d504bf95bb723093098992300585f892a4c1a90fddd4a&source=constructor',
  mapVerified: false,
  // Set only confirmed public messenger links.
  messengers: { whatsapp: 'https://wa.me/79028405555', max: 'https://max.ru/u/f9LHodD0cOKnU4AIK_x-NP142bc9HHT0ur8n4B7KerdNt_AX0rLaYvGfL8Y' },
};

export const menu = [
  ['', 'Услуги'], ['about/', 'О компании'], ['documents/', 'Документы'], ['contacts/', 'Контакты'],
];

export const services = [
  ['waste/', 'Приём и вывоз отходов и грунта', 'Согласуем приём на площадке или вывоз строительных отходов с объекта.', '01_camion', 'Самосвал на площадке'],
  ['gravel/', 'Продажа щебня', 'Вторичный бетонный щебень и отсев. Самовывоз с собственной площадки.', '02_gravel', 'Щебень у конвейера'],
  ['equipment/', 'Аренда спецтехники', 'Экскаваторы, фронтальные погрузчики и бульдозер для работ на объекте.', '03_excavator', 'Экскаватор рядом с насыпью'],
];

export const documentCategories = [
  ['waste', 'Отходы и грунт'], ['gravel', 'Щебень'], ['equipment', 'Аренда техники'], ['forms', 'Договоры и заявки'],
];

export const documents = [
  { id: 'company-card', title: 'Карточка предприятия', categories: [], kind: 'company' },
  { id: 'fkko', title: 'Перечень отходов и кодов ФККО', categories: ['waste'], kind: 'fkko' },
  { id: 'waste-license', title: 'Лицензия на сбор, транспортировку, обработку и утилизацию отходов III–IV класса опасности', categories: ['waste'], kind: 'license' },
];
// When originals arrive, add file (relative to assets), preview (first-page image),
// and sizeLabel (verified file size) to each entry. Never publish invented identifiers.

export const fractions = ['5–20 мм', '20–40 мм', '40–70 мм', '0–5 мм · отсев'];
export const machineCategories = [
  ['excavator', 'Экскаваторы'], ['loader', 'Погрузчики'], ['dozer', 'Бульдозеры'],
];
