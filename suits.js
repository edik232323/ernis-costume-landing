/*
  Костюмы на вешалке.
  Чтобы поставить свои фото: замените photo на ссылку или путь к файлу (например, "img/black.jpg").
  position — какая часть фото видна в рамке (CSS object-position).
  Сейчас фото с Pexels (бесплатная лицензия), это пример для демо.
*/
const PEXELS = (id, w = 640) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

window.SUITS = [
  {
    id: "black-classic",
    name: "Классический чёрный",
    occasion: "Свадьба, той, вечерний выход",
    details: ["Однобортный, две пуговицы", "Подходит к любому событию"],
    photo: PEXELS(35564328),
    position: "50% 35%",
    source: "https://www.pexels.com/photo/35564328/"
  },
  {
    id: "tuxedo",
    name: "Смокинг",
    occasion: "Свадьба жениха, выпускной",
    details: ["Атласные лацканы", "Белая сорочка в комплекте"],
    photo: PEXELS(20428090),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/20428090/"
  },
  {
    id: "royal-blue",
    name: "Синий",
    occasion: "Той, свадьба друга, фотосессия",
    details: ["Насыщенный синий цвет", "Приталенный крой"],
    photo: PEXELS(4259798),
    position: "50% 45%",
    source: "https://www.pexels.com/photo/4259798/"
  },
  {
    id: "beige-three",
    name: "Бежевая тройка",
    occasion: "Летняя свадьба, никах",
    details: ["Пиджак, жилет и брюки", "Мягкий светлый оттенок"],
    photo: PEXELS(32427323),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/32427323/"
  },
  {
    id: "burgundy",
    name: "Бордовый",
    occasion: "Той, вечеринка, выпускной",
    details: ["Глубокий винный цвет", "Под бутоньерку"],
    photo: PEXELS(15482079),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/15482079/"
  },
  {
    id: "sky-blue",
    name: "Светло-голубой",
    occasion: "Офис, переговоры, дневное событие",
    details: ["Светлый оттенок для дня", "С белой сорочкой и галстуком"],
    photo: PEXELS(6375747),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/6375747/"
  },
  {
    id: "linen",
    name: "Светлый лён",
    occasion: "Лето, выездная регистрация",
    details: ["Дышащий лён", "Неформальная посадка"],
    photo: PEXELS(29569640),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/29569640/"
  },
  {
    id: "check-vest",
    name: "Жилет в клетку",
    occasion: "Тройка на каждый день",
    details: ["Двубортный жилет", "Серая клетка"],
    photo: PEXELS(5380089),
    position: "50% 40%",
    source: "https://www.pexels.com/photo/5380089/"
  }
];

window.SHOP = {
  name: "Ernis Costumes",
  phone: "+996 501 111 105",
  whatsapp: "996501111105",
  instagram: "https://instagram.com/ernis_costumes.kg",
  instagramHandle: "@ernis_costumes.kg",
  address: "Пр. Чынгыза Айтматова, 287",
  twoGis: "https://2gis.kg/bishkek/search/Ernis%20Costumes"
};
