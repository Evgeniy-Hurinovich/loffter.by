export type DirectionSlug = "mebel" | "vorota" | "konstrukcii";

export type CatalogItem = {
  slug: string;
  title: string;
  lead: string;
  body: string;
  materials: string[];
  image: string;
  parent: DirectionSlug;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  parent: DirectionSlug;
  location: string;
  year: string;
  materials: string[];
  summary: string;
  story: string[];
  image: string;
  gallery: string[];
};

export const images = {
  hero: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=80",
  kitchen:
    "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1800&q=80",
  dining:
    "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1800&q=80",
  table:
    "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=1600&q=80",
  loft: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80",
  shelf:
    "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&w=1600&q=80",
  wood: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1600&q=80",
  metal:
    "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1600&q=80",
  weld: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
  workshop:
    "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1600&q=80",
  house:
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
  fence:
    "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
  stairs:
    "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&q=80",
  console:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
  bed: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  welcome: "/images/welcome-post.jpg",
} as const;

export const directions = [
  {
    slug: "mebel" as const,
    title: "Мебель Loft",
    kicker: "01 / Металл + дерево",
    description:
      "Столы, кухни, стеллажи, обувницы, кровати и комплекты для квартир, офисов и студий. Индивидуальные размеры, собственное производство.",
    image: images.dining,
    href: "/mebel",
  },
  {
    slug: "vorota" as const,
    title: "Ворота и заборы",
    kicker: "02 / Под ключ",
    description:
      "Распашные и откатные ворота, ограждения участка. Тот же индустриальный язык, что и у мебели: каркас, геометрия, посадка на объект.",
    image: images.house,
    href: "/vorota",
  },
  {
    slug: "konstrukcii" as const,
    title: "Металлоконструкции",
    kicker: "03 / Сварка",
    description:
      "Лестницы, навесы, каркасы, нестандарт. Сварка любой сложности — от узла до несущей конструкции.",
    image: images.weld,
    href: "/konstrukcii",
  },
];

export const catalog: CatalogItem[] = [
  {
    slug: "stoly",
    parent: "mebel",
    title: "Столы на металлокаркасе",
    lead: "Обеденные, журнальные, барные и рабочие. Массив держит тепло, сталь — геометрию.",
    body: "Каркас из профильной трубы, порошковая окраска, столешница из массива дуба или ореха. Размер под помещение: от компактной студии до длинной барной группы.",
    materials: ["Сталь 40×40 / 60×40", "Массив дуба 40 мм", "Порошок RAL 9005"],
    image: images.table,
  },
  {
    slug: "stellazhi",
    parent: "mebel",
    title: "Стеллажи",
    lead: "Практичность и дизайн в каждой детали. Для дома, офиса и студии.",
    body: "Открытые системы хранения с жёстким каркасом и деревянными полками. Легко читается как мебель, а не как складской стеллаж.",
    materials: ["Сталь", "Массив / щит", "Скрытый крепёж"],
    image: images.shelf,
  },
  {
    slug: "obuvnitsy",
    parent: "mebel",
    title: "Обувницы",
    lead: "Для тех, кто ценит стиль и порядок. Компактные, прочные, на годы.",
    body: "Индивидуальные размеры под прихожую. Закрытые и открытые модели, сиденье, крючки, зеркало — по задаче.",
    materials: ["Металлокаркас", "Дерево / МДФ", "Надёжная фурнитура"],
    image: images.console,
  },
  {
    slug: "kukhni",
    parent: "mebel",
    title: "Кухни Loft",
    lead: "Чёрные фасады, тёплый массив, свет в нишах. Кухня как центр квартиры.",
    body: "Комплекс: каркасы, острова, полки, обеденная группа в одном языке. Проектируем под характер пространства, а не под шаблон кухни из каталога.",
    materials: ["Сталь", "Массив", "Фасады мат", "Подсветка"],
    image: images.kitchen,
  },
  {
    slug: "kompleksy",
    parent: "mebel",
    title: "Комплексы для лофт-апартаментов",
    lead: "От одной вещи — до мебели на всю квартиру. Один каркас, один характер.",
    body: "Собираем комплект: кухня, стол, стеллажи, кровать, перегородки. Одинаковый металл, согласованное дерево, единый RAL.",
    materials: ["Единый каркас", "Одна порода дерева", "Авторский эскиз"],
    image: images.loft,
  },
  {
    slug: "raspashnye",
    parent: "vorota",
    title: "Распашные ворота",
    lead: "Геометрия лофта на въезде. Рама, заполнение, калитка в одном рисунке.",
    body: "Изготавливаем и монтируем под проём. Автоматика по запросу. Визуально — продолжение дома, не «типовой забор».",
    materials: ["Профильная труба", "Лист / штакетик", "Порошковая окраска"],
    image: images.house,
  },
  {
    slug: "otkatnye",
    parent: "vorota",
    title: "Откатные ворота",
    lead: "Под ключ: замер, изготовление, монтаж, автоматика.",
    body: "Откатная схема для узких дворов и широких въездов. Каркас рассчитываем под ветровую нагрузку и частоту использования.",
    materials: ["Несущая балка", "Ролики", "Автоматика"],
    image: images.fence,
  },
  {
    slug: "zabory",
    parent: "vorota",
    title: "Заборы и ограждения",
    lead: "Линия участка в индустриальном языке. Ритм ламелей, чёрный металл, посадка на рельеф.",
    body: "Секции, столбы, калитки, интеграция с воротами. Можем повторить рисунок мебели дома — тогда двор и интерьер читаются как одно.",
    materials: ["Сталь", "RAL на выбор", "Монтаж под ключ"],
    image: images.fence,
  },
  {
    slug: "lestnitsy",
    parent: "konstrukcii",
    title: "Лестницы",
    lead: "Каркас, который держит этаж. Открытые марши, перила, площадки.",
    body: "Сварной косоур, ступени дерево или металл, ограждение в стиле лофт. Считаем геометрию под ваш проём.",
    materials: ["Сварной каркас", "Ступени массив", "Перила"],
    image: images.stairs,
  },
  {
    slug: "navesy",
    parent: "konstrukcii",
    title: "Навесы и каркасы",
    lead: "Козырьки, навесы над авто, каркасы террас и нестандартные рамы.",
    body: "Несущие решения с чистой геометрией. Не прячем сварку — делаем её частью вида.",
    materials: ["Профиль", "Поликарбонат / профнастил", "Анкерный монтаж"],
    image: images.workshop,
  },
  {
    slug: "nestandart",
    parent: "konstrukcii",
    title: "Нестандарт и сварка",
    lead: "Любая сложность: узлы, рамы, усиление, объекты «под задачу».",
    body: "Если нет готового названия изделия — пришлите эскиз или фото. Сварим, покроем, привезём и поставим.",
    materials: ["Сталь", "Индивидуальный чертёж", "Контроль шва"],
    image: images.weld,
  },
];

export const projects: Project[] = [
  {
    slug: "kuhnya-grafit",
    title: "Кухня «Графит»",
    category: "Кухня + стол",
    parent: "mebel",
    location: "Минск",
    year: "2026",
    materials: ["RAL 9005", "Дуб масло", "Подсветка ниш"],
    summary:
      "Чёрные матовые фасады, тёплая столешница, обеденный стол на том же каркасе. Интерьер из нашего приветственного кадра.",
    story: [
      "Задача — собрать кухню и обеденную зону так, чтобы металл не спорил с деревом, а держал его.",
      "Каркас стола повторяет ритм полок. Свет в нишах — тёплый, как масло на дубе.",
      "Результат: пространство, в котором хочется провести рукой по кромке — и услышать тишину цеха.",
    ],
    image: images.kitchen,
    gallery: [images.kitchen, images.dining, images.table, images.welcome],
  },
  {
    slug: "stellazh-studio",
    title: "Стеллаж для студии",
    category: "Стеллаж",
    parent: "mebel",
    location: "Беларусь",
    year: "2026",
    materials: ["Сталь 30×30", "Ясень", "Открытые полки"],
    summary: "Лёгкий на вид, жёсткий в работе. Книги, объекты, воздух между полками.",
    story: [
      "Студия просила стеллаж, который не забьёт стену, но выдержит архив и технику.",
      "Каркас собрали на сварке с видимым швом. Полки — ясень под маслом.",
      "Сборка на объекте заняла меньше часа: заложили точные отверстия ещё в цехе.",
    ],
    image: images.shelf,
    gallery: [images.shelf, images.loft, images.wood],
  },
  {
    slug: "obuvnica-prihozhaya",
    title: "Обувница в прихожую",
    category: "Обувница",
    parent: "mebel",
    location: "Минск",
    year: "2026",
    materials: ["Металлокаркас", "Дуб", "Закрытые ниши"],
    summary: "Порядок у входа без шкафа-стенки. Сиденье, закрытый низ, крючки.",
    story: [
      "Узкая прихожая, нестандартный проём, просьба «чтобы выглядело как мебель, не как гардероб».",
      "Сделали низкие закрытые секции и открытую полку под акцент дерева.",
      "Клиент получил вещь, которая работает каждый день и не спорит с лофт-квартирой.",
    ],
    image: images.console,
    gallery: [images.console, images.loft, images.metal],
  },
  {
    slug: "vorota-linia",
    title: "Ворота «Линия»",
    category: "Откатные ворота",
    parent: "vorota",
    location: "Минская область",
    year: "2026",
    materials: ["Несущая балка", "Ламели", "Автоматика"],
    summary: "Откатной въезд с ритмом вертикальных ламелей. Калитка в том же шаге.",
    story: [
      "Участок с узким карманом — распашные створки съедали бы двор.",
      "Собрали откатную схему, калитку и секцию забора в одном рисунке.",
      "Монтаж под ключ: от закладных до пульта.",
    ],
    image: images.house,
    gallery: [images.house, images.fence, images.metal],
  },
  {
    slug: "lestnica-kosour",
    title: "Лестница на косоуре",
    category: "Лестница",
    parent: "konstrukcii",
    location: "Беларусь",
    year: "2026",
    materials: ["Сварной косоур", "Дуб", "Тросовые ограждения"],
    summary: "Открытый марш, дерево на металле, свет между ступенями.",
    story: [
      "Двусветная гостиная требовала лестницу как скульптуру, а не как закрытый короб.",
      "Косоур сварили в цехе, ступени подогнали по месту.",
      "Ограждение лёгкое — чтобы не перебить каркас.",
    ],
    image: images.stairs,
    gallery: [images.stairs, images.weld, images.wood],
  },
  {
    slug: "naves-dvor",
    title: "Навес во дворе",
    category: "Навес",
    parent: "konstrukcii",
    location: "Беларусь",
    year: "2026",
    materials: ["Профиль", "Покрытие", "Анкерный монтаж"],
    summary: "Каркас над авто и входом. Чистые узлы, чёрный металл, без лишнего декора.",
    story: [
      "Нужно было закрыть машину и крыльцо, не превратив двор в ангар.",
      "Геометрию вывели из линии дома и ворот.",
      "Сварка и покраска в цехе, сборка — за один выезд.",
    ],
    image: images.workshop,
    gallery: [images.workshop, images.weld, images.fence],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Заявка",
    text: "Звонок, Direct или форма. Коротко: что нужно, город, размеры или фото места.",
  },
  {
    n: "02",
    title: "Замер и задача",
    text: "Уточняем посадку, нагрузку, стиль. Выезд замерщика — по договорённости.",
  },
  {
    n: "03",
    title: "Эскиз",
    text: "Каркас, порода дерева, цвет RAL. Согласуем, пока не станет «это оно».",
  },
  {
    n: "04",
    title: "Производство",
    text: "Сварка, шлифовка, порошок, дерево, масло. Собственный цех.",
  },
  {
    n: "05",
    title: "Доставка и сборка",
    text: "По Беларуси. Ставим, проверяем геометрию, оставляем вещь, которой пользуются годы.",
  },
];

export function getCatalogByParent(parent: DirectionSlug) {
  return catalog.filter((item) => item.parent === parent);
}

export function getCatalogItem(parent: DirectionSlug, slug: string) {
  return catalog.find((item) => item.parent === parent && item.slug === slug);
}

export function getProjectsByParent(parent: DirectionSlug) {
  return projects.filter((item) => item.parent === parent);
}

export function getProject(slug: string) {
  return projects.find((item) => item.slug === slug);
}

export function getDirection(slug: DirectionSlug) {
  return directions.find((item) => item.slug === slug);
}
