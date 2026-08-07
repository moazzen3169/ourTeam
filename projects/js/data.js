/* Menu data — plain JS mirror of the React version's src/lib/menu-data.ts */
(function () {
  const IMG = {
    kebab: "/assets/image/resturant/1.jpg",
    breakfast: "/assets/image/resturant/3.jpg",
    soup: "/assets/image/resturant/2.jpg",
    dessert: "/assets/image/resturant/4.jpg",
  };

  const gluten = { fa: "گلوتن", en: "Gluten", ar: "غلوتين", tr: "Gluten" };
  const dairy = { fa: "لبنیات", en: "Dairy", ar: "حليب", tr: "Süt" };
  const egg = { fa: "تخم‌مرغ", en: "Egg", ar: "بيض", tr: "Yumurta" };
  const nuts = { fa: "آجیل", en: "Nuts", ar: "مكسرات", tr: "Kuruyemiş" };

  const extraSauce = {
    id: "sauce",
    label: { fa: "سس اضافه", en: "Extra sauce", ar: "صوص إضافي", tr: "Ekstra sos" },
    extra: 25000,
  };
  const extraCheese = {
    id: "cheese",
    label: { fa: "پنیر اضافه", en: "Extra cheese", ar: "جبن إضافي", tr: "Ekstra peynir" },
    extra: 45000,
  };
  const noSpice = {
    id: "mild",
    label: { fa: "بدون ادویه تند", en: "Less spicy", ar: "أقل حرارة", tr: "Az baharatlı" },
    extra: 0,
  };

  const categories = [
    { id: "breakfast", name: { fa: "صبحانه", en: "Breakfast", ar: "فطور", tr: "Kahvaltı" } },
    { id: "lunch", name: { fa: "ناهار", en: "Lunch", ar: "غداء", tr: "Öğle" } },
    { id: "dinner", name: { fa: "شام", en: "Dinner", ar: "عشاء", tr: "Akşam" } },
    { id: "appetizer", name: { fa: "پیش غذا", en: "Appetizer", ar: "مقبلات", tr: "Başlangıç" } },
    { id: "main", name: { fa: "غذا", en: "Main", ar: "أطباق رئيسية", tr: "Ana yemek" } },
    { id: "dessert", name: { fa: "دسر", en: "Dessert", ar: "حلويات", tr: "Tatlı" } },
    { id: "drink", name: { fa: "نوشیدنی", en: "Drink", ar: "مشروبات", tr: "İçecek" } },
  ];

  const dishes = [
    {
      id: "saffron-kebab",
      category: "main",
      image: IMG.kebab,
      name: {
        fa: "جوجه کباب زعفرانی",
        en: "Saffron chicken kebab",
        ar: "كباب دجاج بالزعفران",
        tr: "Safranlı tavuk kebap",
      },
      description: {
        fa: "سینه مرغ مزه‌دار شده با زعفران و کره، همراه پلوی ایرانی.",
        en: "Saffron-butter marinated chicken breast with Persian rice.",
        ar: "صدر دجاج متبل بالزعفران والزبدة مع أرز إيراني.",
        tr: "Safran ve tereyağında marine tavuk göğsü, Pers pilavı ile.",
      },
      price: 890000,
      prepMinutes: 22,
      popularity: 96,
      available: true,
      chefPick: true,
      calories: 620,
      ingredients: {
        fa: "سینه مرغ، زعفران، کره، پیاز، برنج دم‌سیاه",
        en: "Chicken breast, saffron, butter, onion, basmati rice",
        ar: "صدر دجاج، زعفران، زبدة، بصل، أرز بسمتي",
        tr: "Tavuk göğsü, safran, tereyağı, soğan, basmati pirinç",
      },
      allergens: [dairy],
      options: [extraSauce, noSpice],
    },
    {
      id: "lamb-dinner",
      category: "dinner",
      image: IMG.kebab,
      name: {
        fa: "کباب برگ ممتاز",
        en: "Premium lamb barg",
        ar: "كباب برج ممتاز",
        tr: "Premium kuzu barg",
      },
      description: {
        fa: "فیله گوسفندی، آرام پخته و روی زغال برشته شده.",
        en: "Lamb fillet, slow-marinated and finished over charcoal.",
        ar: "فيليه لحم غنم متبل وينضج على الفحم.",
        tr: "Kuzu fileto, uzun marine ve kömürde pişirme.",
      },
      price: 1450000,
      discountPercent: 15,
      prepMinutes: 28,
      popularity: 88,
      available: true,
      chefPick: true,
      calories: 780,
      ingredients: {
        fa: "فیله گوسفند، پیاز، زعفران، کره، گوجه کبابی",
        en: "Lamb fillet, onion, saffron, butter, grilled tomato",
        ar: "فيليه غنم، بصل، زعفران، زبدة، طماطم مشوية",
        tr: "Kuzu fileto, soğan, safran, tereyağı, ızgara domates",
      },
      allergens: [dairy],
      options: [extraSauce],
    },
    {
      id: "mushroom-soup",
      category: "appetizer",
      image: IMG.soup,
      name: {
        fa: "سوپ قارچ خامه‌ای",
        en: "Creamy mushroom soup",
        ar: "شوربة المشروم بالكريمة",
        tr: "Kremalı mantar çorbası",
      },
      description: {
        fa: "قارچ تازه، خامه و کمی جعفری. سرو گرم.",
        en: "Fresh mushrooms, cream and a touch of parsley.",
        ar: "مشروم طازج وكريمة ولمسة بقدونس.",
        tr: "Taze mantar, krema ve bir tutam maydanoz.",
      },
      price: 260000,
      prepMinutes: 8,
      popularity: 74,
      available: true,
      calories: 240,
      ingredients: {
        fa: "قارچ، خامه، پیاز، کره، جعفری",
        en: "Mushroom, cream, onion, butter, parsley",
        ar: "مشروم، كريمة، بصل، زبدة، بقدونس",
        tr: "Mantar, krema, soğan, tereyağı, maydanoz",
      },
      allergens: [dairy, gluten],
      options: [extraCheese],
    },
    {
      id: "persian-breakfast",
      category: "breakfast",
      image: IMG.breakfast,
      name: {
        fa: "صبحانه ایرانی کامل",
        en: "Full Persian breakfast",
        ar: "فطور إيراني كامل",
        tr: "Tam Pers kahvaltısı",
      },
      description: {
        fa: "املت تازه، پنیر، نان سنگک و چای معطر.",
        en: "Fresh omelette, feta, sangak bread and fragrant tea.",
        ar: "أومليت طازج، جبن، خبز سنغك وشاي.",
        tr: "Taze omlet, beyaz peynir, sangak ekmeği ve çay.",
      },
      price: 380000,
      discountPercent: 20,
      prepMinutes: 12,
      popularity: 81,
      available: true,
      calories: 520,
      ingredients: {
        fa: "تخم‌مرغ، پنیر فتا، نان سنگک، کره، چای",
        en: "Eggs, feta cheese, sangak bread, butter, tea",
        ar: "بيض، جبن فيتا، خبز سنغك، زبدة، شاي",
        tr: "Yumurta, beyaz peynir, sangak ekmeği, tereyağı, çay",
      },
      allergens: [egg, dairy, gluten],
      options: [noSpice, extraCheese],
    },
    {
      id: "lunch-plate",
      category: "lunch",
      image: IMG.kebab,
      name: {
        fa: "بشقاب ناهار روز",
        en: "Lunch plate of the day",
        ar: "طبق الغداء اليومي",
        tr: "Günün öğle tabağı",
      },
      description: {
        fa: "غذای روز آشپزخانه با سالاد فصل.",
        en: "Kitchen’s daily dish served with a seasonal salad.",
        ar: "طبق اليوم مع سلطة موسمية.",
        tr: "Günün yemeği, mevsim salatası ile.",
      },
      price: 540000,
      prepMinutes: 15,
      popularity: 69,
      available: true,
      calories: 610,
      ingredients: {
        fa: "برنج، مرغ یا گوشت، سالاد فصل",
        en: "Rice, chicken or beef, seasonal salad",
        ar: "أرز، دجاج أو لحم، سلطة موسمية",
        tr: "Pirinç, tavuk veya et, mevsim salatası",
      },
      allergens: [],
      options: [extraSauce, noSpice],
    },
    {
      id: "saffron-cake",
      category: "dessert",
      image: IMG.dessert,
      name: {
        fa: "کیک زعفران و پسته",
        en: "Saffron pistachio cake",
        ar: "كيك الزعفران والفستق",
        tr: "Safranlı fıstıklı kek",
      },
      description: {
        fa: "کیک نرم زعفرانی با خلال پسته تازه.",
        en: "Soft saffron sponge topped with fresh pistachio.",
        ar: "كيك زعفران طري مع فستق طازج.",
        tr: "Yumuşak safranlı kek, taze fıstıkla.",
      },
      price: 290000,
      prepMinutes: 5,
      popularity: 92,
      available: true,
      chefPick: true,
      calories: 410,
      ingredients: {
        fa: "آرد، تخم‌مرغ، زعفران، پسته، شکر",
        en: "Flour, eggs, saffron, pistachio, sugar",
        ar: "طحين، بيض، زعفران، فستق، سكر",
        tr: "Un, yumurta, safran, fıstık, şeker",
      },
      allergens: [gluten, egg, nuts],
      options: [],
    },
    {
      id: "saffron-icecream",
      category: "dessert",
      image: IMG.dessert,
      name: {
        fa: "بستنی سنتی زعفرانی",
        en: "Traditional saffron ice cream",
        ar: "آيس كريم بالزعفران",
        tr: "Geleneksel safranlı dondurma",
      },
      description: {
        fa: "بستنی زعفرانی با خلال پسته و کمی گلاب.",
        en: "Saffron ice cream with pistachio and rose water.",
        ar: "آيس كريم زعفران مع فستق وماء ورد.",
        tr: "Safranlı dondurma, fıstık ve gül suyu ile.",
      },
      price: 240000,
      prepMinutes: 4,
      popularity: 77,
      available: false,
      calories: 330,
      ingredients: {
        fa: "شیر، خامه، زعفران، پسته، گلاب",
        en: "Milk, cream, saffron, pistachio, rose water",
        ar: "حليب، كريمة، زعفران، فستق، ماء ورد",
        tr: "Süt, krema, safran, fıstık, gül suyu",
      },
      allergens: [dairy, nuts],
      options: [],
    },
    {
      id: "saffron-tea",
      category: "drink",
      image: IMG.breakfast,
      name: { fa: "چای زعفرانی", en: "Saffron tea", ar: "شاي بالزعفران", tr: "Safranlı çay" },
      description: {
        fa: "چای دم‌کشیده با زعفران و نبات.",
        en: "Brewed black tea with saffron and rock candy.",
        ar: "شاي أسود مع زعفران وسكر نبات.",
        tr: "Safran ve nane şekeriyle demlenmiş çay.",
      },
      price: 120000,
      prepMinutes: 5,
      popularity: 85,
      available: true,
      calories: 60,
      ingredients: {
        fa: "چای سیاه، زعفران، نبات",
        en: "Black tea, saffron, rock candy",
        ar: "شاي أسود، زعفران، نبات",
        tr: "Siyah çay, safran, nane şekeri",
      },
      allergens: [],
      options: [],
    },
    {
      id: "lemon-mint",
      category: "drink",
      image: IMG.soup,
      name: {
        fa: "شربت نعنا لیمو",
        en: "Lemon mint cooler",
        ar: "ليمون بالنعناع",
        tr: "Limonlu nane serinliği",
      },
      description: {
        fa: "لیموی تازه، نعنا و یخ خرد شده.",
        en: "Fresh lemon, mint leaves and crushed ice.",
        ar: "ليمون طازج، نعناع وثلج مجروش.",
        tr: "Taze limon, nane ve kırılmış buz.",
      },
      price: 150000,
      discountPercent: 10,
      prepMinutes: 6,
      popularity: 71,
      available: true,
      calories: 110,
      ingredients: {
        fa: "لیمو، نعنا، شکر، یخ",
        en: "Lemon, mint, sugar, ice",
        ar: "ليمون، نعناع، سكر، ثلج",
        tr: "Limon, nane, şeker, buz",
      },
      allergens: [],
      options: [],
    },
  ];

  const finalPrice = (d) =>
    d.discountPercent ? Math.round((d.price * (100 - d.discountPercent)) / 100) : d.price;

  const restaurant = {
    name: { fa: "رستوران زعفران", en: "Saffron Restaurant", ar: "مطعم الزعفران", tr: "Safran Restoran" },
    table: 12,
  };

  window.MenuData = { categories, dishes, finalPrice, restaurant };
})();
