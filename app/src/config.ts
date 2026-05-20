export interface SiteConfig {
  language: string;
  brandName: string;
  copyright: string;
}

export interface NavigationConfig {
  infoLinkLabel: string;
}

export interface ContactEntry {
  label: string;
  value: string;
  href?: string;
}

export interface InfoPageConfig {
  backLinkLabel: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  contactLabel: string;
  contactEntries: ContactEntry[];
}

export interface OverlayConfig {
  frameDetailLabel: string;
  fileLabel: string;
  seriesLabel: string;
  closeLabel: string;
}

export interface ImageItem {
  src: string;
  category: string;
  title: string;
  description: string;
}

export interface GalleryConfig {
  images: ImageItem[];
}

export const siteConfig: SiteConfig = {
  language: "ru",
  brandName: "ГРАНЬ",
  copyright: "© 2025 Грань — Авторские украшения ручной работы",
};

export const navigationConfig: NavigationConfig = {
  infoLinkLabel: "О мастерской",
};

export const infoPageConfig: InfoPageConfig = {
  backLinkLabel: "Назад",
  eyebrow: "О мастерской — Авторские украшения ручной работы",
  title: "Каждое украшение — это грань между искусством и ремеслом",
  paragraphs: [
    "Мастерская «Грань» — это пространство, где рождаются украшения, не имеющие аналогов. Каждое изделие создаётся вручную, от эскиза до финальной полировки, с вниманием к мельчайшим деталям. Я работаю только с натуральными материалами — благородными металлами, драгоценными и полудрагоценными камнями, жемчугом.",
    "Моя философия проста: украшение должно быть продолжением личности. Оно не кричит, а говорит. Не перегружает, а дополняет. Каждая грань камня, каждая линия оправы несут смысл — это «Грань» между минимализмом и роскошью, между традицией и современностью.",
    "В мастерской я создаю как коллекционные изделия, так и уникальные работы по индивидуальному заказу. Если вы хотите украшение, которое будет только вашим — напишите мне, и мы вместе придумаем что-то особенное.",
  ],
  contactLabel: "Контакты",
  contactEntries: [
    { label: "Телефон", value: "+7 (999) 123-45-67", href: "tel:+79991234567" },
    { label: "WhatsApp", value: "+7 (999) 123-45-67", href: "https://wa.me/79991234567" },
    { label: "Instagram", value: "@gran_jewelry", href: "https://instagram.com/gran_jewelry" },
    { label: "Email", value: "hello@gran.studio", href: "mailto:hello@gran.studio" },
  ],
};

export const overlayConfig: OverlayConfig = {
  frameDetailLabel: "Деталь",
  fileLabel: "Файл",
  seriesLabel: "Серия",
  closeLabel: "Закрыть",
};

export const galleryConfig: GalleryConfig = {
  images: [
    {
      src: "/images/jewelry_01.jpg",
      category: "Кольца",
      title: "Геометрия света — No. 01",
      description: "Золотое кольцо с крупным горным хрусталём огранки emerald. Камень собран из 72 граней, каждая из которых отражает свет по-своему. Вес: 8.4 г. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_02.jpg",
      category: "Серьги",
      title: "Волна — No. 02",
      description: "Длинные золотые серьги в форме волн с подвесками из натурального жемчуга. Движение придаёт им жизнь. Длина: 4.5 см. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_03.jpg",
      category: "Подвески",
      title: "Лунный свет — No. 03",
      description: "Золотая подвеска с лунным камнем опалового оттенка. Тонкая цепочка и изящная оправа в форме полумесяца. Материал: 750 проба.",
    },
    {
      src: "/images/jewelry_04.jpg",
      category: "Кольца",
      title: "Тёмная вода — No. 04",
      description: "Массивное серебряное кольцо с чёрным ониксом. Матовая текстура металла контрастирует с глянцевой поверхностью камня. Материал: серебро 925 пробы.",
    },
    {
      src: "/images/jewelry_05.jpg",
      category: "Браслеты",
      title: "Золотой песок — No. 05",
      description: "Широкий золотой браслет с фактурной поверхностью, напоминающей песчаные дюны. Каждая волна выштампована вручную. Вес: 18.2 г. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_06.jpg",
      category: "Серьги",
      title: "Капли росы — No. 06",
      description: "Золотые пусеты с бриллиантовой обсыпкой. 14 камней в каждой серьге образуют цветок, который сверкает при каждом движении. Материал: 750 проба.",
    },
    {
      src: "/images/jewelry_07.jpg",
      category: "Кольца",
      title: "Минимум — No. 07",
      description: "Тонкое золотое кольцо без камней. Идеальная гладкость поверхности и классический силуэт делают его универсальным украшением на каждый день. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_08.jpg",
      category: "Подвески",
      title: "Кристалл — No. 08",
      description: "Золотая подвеска с сырым необработанным кристаллом горного хрусталя в винтажной оправе. Каждый камень уникален, как и его владелец. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_09.jpg",
      category: "Браслеты",
      title: "Нить — No. 09",
      description: "Тонкий золотой браслет-цепочка с миниатюрным шармом в форме звезды. Едва заметный на запястье, но всегда напоминающий о важном. Материал: 750 проба.",
    },
    {
      src: "/images/jewelry_10.jpg",
      category: "Кольца",
      title: "Сад — No. 10",
      description: "Золотое кольцо с изумрудом в винтажной оправе с гравировкой листьев. Натуральный колумбийский изумруд 1.2 карата. Материал: 750 проба.",
    },
    {
      src: "/images/jewelry_11.jpg",
      category: "Серьги",
      title: "Кольца — No. 11",
      description: "Классические золотые серьги-кольца среднего размера. Матовая шлифовка поверхности придаёт им современный вид. Диаметр: 2.5 см. Материал: 585 проба.",
    },
    {
      src: "/images/jewelry_12.jpg",
      category: "Подвески",
      title: "Перо — No. 12",
      description: "Золотая подвеска в форме пера с тончайшей детализацией прожилок. Длинная цепочка позволяет носить её в несколько оборотов. Материал: 585 проба.",
    },

  ],
};
