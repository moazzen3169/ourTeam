/* i18n — plain JS mirror of src/lib/i18n.tsx */
(function () {
  const LANGS = [
    { code: "fa", label: "فارسی", short: "FA" },
    { code: "en", label: "English", short: "EN" },
    { code: "ar", label: "العربية", short: "AR" },
    { code: "tr", label: "Türkçe", short: "TR" },
  ];

  const dirOf = (lang) => (lang === "fa" || lang === "ar" ? "rtl" : "ltr");

  const dict = {
    table: { fa: "میز", en: "Table", ar: "طاولة", tr: "Masa" },
    searchPlaceholder: {
      fa: "جست‌وجوی غذا…",
      en: "Search dishes…",
      ar: "ابحث عن طبق…",
      tr: "Yemek ara…",
    },
    chefPicks: { fa: "پیشنهاد سرآشپز", en: "Chef’s picks", ar: "اختيار الشيف", tr: "Şefin seçimi" },
    offers: { fa: "تخفیف‌های امروز", en: "Today’s offers", ar: "عروض اليوم", tr: "Bugünün fırsatları" },
    menu: { fa: "منو", en: "Menu", ar: "القائمة", tr: "Menü" },
    allItems: { fa: "همه غذاها", en: "All dishes", ar: "كل الأطباق", tr: "Tüm yemekler" },
    min: { fa: "دقیقه", en: "min", ar: "دقيقة", tr: "dk" },
    toman: { fa: "تومان", en: "IRT", ar: "تومان", tr: "IRT" },
    available: { fa: "موجود", en: "Available", ar: "متوفر", tr: "Mevcut" },
    soldOut: { fa: "ناموجود", en: "Sold out", ar: "غير متوفر", tr: "Tükendi" },
    popular: { fa: "پرطرفدار", en: "Popular", ar: "الأكثر طلباً", tr: "Popüler" },
    chef: { fa: "سرآشپز", en: "Chef", ar: "الشيف", tr: "Şef" },
    add: { fa: "افزودن", en: "Add", ar: "إضافة", tr: "Ekle" },
    addToCart: { fa: "افزودن به سبد", en: "Add to cart", ar: "أضف إلى السلة", tr: "Sepete ekle" },
    ingredients: { fa: "مواد اولیه", en: "Ingredients", ar: "المكونات", tr: "İçindekiler" },
    calories: { fa: "کالری", en: "Calories", ar: "سعرات", tr: "Kalori" },
    allergens: { fa: "حساسیت‌زا", en: "Allergens", ar: "مسببات الحساسية", tr: "Alerjenler" },
    prepTime: { fa: "زمان آماده‌سازی", en: "Prep time", ar: "وقت التحضير", tr: "Hazırlık süresi" },
    customize: { fa: "سفارشی‌سازی", en: "Customize", ar: "تخصيص", tr: "Özelleştir" },
    notes: { fa: "یادداشت برای آشپزخانه", en: "Note for the kitchen", ar: "ملاحظة للمطبخ", tr: "Mutfağa not" },
    notesPlaceholder: {
      fa: "مثلاً بدون پیاز…",
      en: "e.g. no onions…",
      ar: "مثلاً بدون بصل…",
      tr: "örn. soğansız…",
    },
    quantity: { fa: "تعداد", en: "Quantity", ar: "الكمية", tr: "Adet" },
    cart: { fa: "سبد خرید", en: "Cart", ar: "السلة", tr: "Sepet" },
    items: { fa: "مورد", en: "items", ar: "عنصر", tr: "ürün" },
    viewCart: { fa: "مشاهده سبد", en: "View cart", ar: "عرض السلة", tr: "Sepeti gör" },
    emptyCart: { fa: "سبد شما خالی است", en: "Your cart is empty", ar: "سلتك فارغة", tr: "Sepetiniz boş" },
    emptyCartHint: {
      fa: "از منو غذایی انتخاب کنید.",
      en: "Pick something from the menu.",
      ar: "اختر شيئاً من القائمة.",
      tr: "Menüden bir şey seçin.",
    },
    placeOrder: { fa: "ثبت سفارش", en: "Place order", ar: "إتمام الطلب", tr: "Sipariş ver" },
    total: { fa: "مجموع", en: "Total", ar: "المجموع", tr: "Toplam" },
    orders: { fa: "سفارش‌ها", en: "Orders", ar: "الطلبات", tr: "Siparişler" },
    ordersEmpty: {
      fa: "هنوز سفارشی ثبت نشده است.",
      en: "No orders placed yet.",
      ar: "لا توجد طلبات بعد.",
      tr: "Henüz sipariş yok.",
    },
    profile: { fa: "میز من", en: "My table", ar: "طاولتي", tr: "Masam" },
    profileHint: {
      fa: "اطلاعات میز و زبان نمایش.",
      en: "Table details and display language.",
      ar: "تفاصيل الطاولة ولغة العرض.",
      tr: "Masa bilgisi ve görüntü dili.",
    },
    language: { fa: "زبان", en: "Language", ar: "اللغة", tr: "Dil" },
    noResults: { fa: "غذایی پیدا نشد", en: "No dishes found", ar: "لا توجد أطباق", tr: "Yemek bulunamadı" },
    noResultsHint: {
      fa: "عبارت دیگری را امتحان کنید.",
      en: "Try a different search.",
      ar: "جرّب بحثاً آخر.",
      tr: "Farklı bir arama deneyin.",
    },
    off: { fa: "تخفیف", en: "off", ar: "خصم", tr: "indirim" },
    orderPlaced: { fa: "سفارش شما ثبت شد", en: "Order placed", ar: "تم إرسال طلبك", tr: "Siparişiniz alındı" },
    close: { fa: "بستن", en: "Close", ar: "إغلاق", tr: "Kapat" },
    remove: { fa: "حذف", en: "Remove", ar: "إزالة", tr: "Kaldır" },
  };

  const localeOf = (lang) =>
    lang === "fa" ? "fa-IR" : lang === "ar" ? "ar" : lang === "tr" ? "tr-TR" : "en-US";

  const I18n = {
    lang: localStorage.getItem("menu.lang") || "fa",
    LANGS,
    dirOf,
    get dir() {
      return dirOf(I18n.lang);
    },
    setLang(l) {
      I18n.lang = l;
      localStorage.setItem("menu.lang", l);
      I18n.apply();
      document.dispatchEvent(new CustomEvent("langchange"));
    },
    apply() {
      document.documentElement.lang = I18n.lang;
      document.documentElement.dir = I18n.dir;
    },
    tr: (k) => (dict[k] ? dict[k][I18n.lang] : k),
    loc: (l) => (l ? l[I18n.lang] : ""),
    num: (n) => new Intl.NumberFormat(localeOf(I18n.lang)).format(n),
    price: (n) => `${I18n.num(n)} ${dict.toman[I18n.lang]}`,
  };

  window.I18n = I18n;
})();
