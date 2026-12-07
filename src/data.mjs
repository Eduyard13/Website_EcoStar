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
  messengers: { telegram: null, whatsapp: null, max: null },
};

export const menu = [
  ['', 'Услуги'], ['about/', 'О компании'], ['documents/', 'Документы'], ['contacts/', 'Контакты'],
];

export const services = [
  ['waste/', 'Приём и вывоз отходов и грунта', 'Согласуем приём на площадке или вывоз строительных отходов с объекта.', '01_camion', 'Самосвал на площадке'],
  ['gravel/', 'Продажа щебня', 'Вторичный бетонный щебень и отсев с доставкой по Москве и Московской области.', '02_gravel', 'Щебень у конвейера'],
  ['equipment/', 'Аренда спецтехники', 'Экскаваторы, фронтальные погрузчики и бульдозер для работ на объекте.', '03_excavator', 'Экскаватор рядом с насыпью'],
];

export const documentCategories = [
  ['waste', 'Отходы и грунт'], ['gravel', 'Щебень'], ['equipment', 'Аренда техники'], ['forms', 'Договоры и заявки'],
];

export const documents = [
  { title: 'Перечень отходов и кодов ФККО', categories: ['waste'] },
  { title: 'Коммерческое предложение на щебень', categories: ['gravel'] },
  { title: 'Перечень техники и стоимость аренды', categories: ['equipment'] },
  { title: 'Образец договора', categories: ['forms'] },
  { title: 'Заявка на приём или вывоз отходов и грунта', categories: ['waste', 'forms'] },
  { title: 'Заявка на покупку щебня', categories: ['gravel', 'forms'] },
  { title: 'Заявка на аренду спецтехники', categories: ['equipment', 'forms'] },
  { title: 'Карточка предприятия', categories: [] },
];

export const fractions = ['5–20 мм', '20–40 мм', '40–70 мм', '0–5 мм · отсев'];
export const machineCategories = [
  ['excavator', 'Экскаваторы'], ['loader', 'Погрузчики'], ['dozer', 'Бульдозеры'],
];
