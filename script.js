
// ======================================
// МОНГОЛЫН ХОВОРДСОН АМЬТДЫН ВЭБСАЙТ
// НИЙТ 115 АМЬТАН
// ======================================

// ======================================
// 1. КИРИЛЛ → МОНГОЛ БИЧГИЙН ТОЛЬ
// ======================================

const animalDictionary = {
  // Хөхтөн
  "мазаалай": "ᠮᠠᠵᠠᠭᠠᠯᠠᠢ",
  "баавгай": "ᠪᠠᠭᠠᠪᠠᠭᠠᠢ",
  "цоохор": "ᠴᠣᠬᠣᠷ",
  "ирвэс": "ᠢᠷᠪᠢᠰ",
  "хавтгай": "ᠬᠠᠪᠲᠠᠭᠠᠢ",
  "тэмээ": "ᠲᠡᠮᠡᠭᠡ",
  "тахь": "ᠲᠠᠬᠢ",
  "хулан": "ᠬᠤᠯᠠᠨ",
  "монгол": "ᠮᠣᠩᠭᠣᠯ",
  "бөхөн": "ᠪᠥᠬᠥᠩ",
  "хар": "ᠬᠠᠷ᠎ᠠ",
  "сүүлт": "ᠰᠡᠭᠦᠯᠳᠦ",
  "зээр": "ᠵᠡᠭᠡᠷ᠎ᠡ",
  "аргаль": "ᠠᠷᠭᠠᠯᠢ",
  "хонь": "ᠬᠣᠨᠢ",
  "янгир": "ᠶᠠᠩᠭᠢᠷ",
  "ямаа": "ᠢᠮᠠᠭ ᠡ",
  "баданга": "ᠪᠠᠳᠠᠩᠭ ᠡ",
  "хүдэр": "ᠬᠦᠳᠡᠷ",
  "хандгай": "ᠬᠠᠨᠳᠠᠭᠠᠢ",
  "буга": "ᠪᠣᠭᠣ",
  "цаа": "ᠴᠠ",
  "бор": "ᠪᠣᠷᠣ",
  "гөрөөс": "ᠭᠥᠷᠥᠭᠡᠰᠦ",
  "зэрлэг": "ᠵᠡᠷᠯᠢᠭ",
  "гахай": "ᠭᠠᠬᠠᠢ",
  "шивэр": "ᠰᠢᠪᠤᠷ",
  "халиу": "ᠬᠠᠯᠢᠭᠤ",
  "булга": "ᠪᠤᠯᠤᠭ᠎ᠠ",
  "нохой": "ᠨᠣᠬᠠᠢ",
  "зээх": "ᠵᠢᠭᠡᠭᠡ",
  "хярс": "ᠬᠢᠷᠰᠡ",
  "мануул": "ᠮᠠᠨᠠᠭᠣᠯ",
  "мий": "ᠮᠢᠢ",
  "шилүүс": "ᠰᠢᠯᠢᠭᠦᠰᠣ",
  "өмхий": "ᠥᠮᠦᠭᠡᠢ",
  "хүрэн": "ᠬᠦᠷᠡᠩ",
  "эрээн": "ᠡᠷᠢᠶᠡᠨ",
  "азийн": "ᠠᠽᠢᠶ᠎ᠠ",
  "минж": "ᠮᠢᠨᠵᠢ",
  "говийн": "ᠭᠣᠪᠢ",
  "алагдаага": "ᠠᠯᠠᠭᠳᠠᠭ᠎ᠠ",
  "өөхөн": "ᠥᠭᠡᠭᠦᠨ",
  "атигдаахай": "ᠠᠳᠤᠭᠳᠠᠬᠠᠢ",
  "козловын": "ᠺᠣᠽᠯᠣᠸ",
  "урт": "ᠤᠷᠲᠤ",
  "чихт": "ᠴᠢᠬᠢᠳᠦ",
  "зараа": "ᠵᠠᠷᠠᠭ᠎ᠠ",
  "дагуурын": "ᠳᠠᠭᠤᠷ",
  "алтайн": "ᠠᠯᠲᠠᠢ",
  "сохор": "ᠰᠣᠬᠣᠷ",
  "номин": "ᠨᠣᠮᠤᠨ",
  "аварга": "ᠠᠪᠤᠷᠭᠤ",
  "зурамхай": "ᠵᠢᠷᠤᠮᠬᠠᠢ",

  // Шувуу
  "цэн": "ᠴᠡᠩ",
  "тогоруу": "ᠲᠣᠭᠤᠷᠤᠤ",
  "цагаан": "ᠴᠠᠭᠠᠨ",
  "өвөгт": "ᠥᠪᠦᠭᠡᠲᠦ",
  "гангар": "ᠭᠠᠩᠭᠠᠷ",
  "хун": "ᠬᠤᠨ",
  "хуруут": "ᠬᠤᠷᠤᠭᠤᠲᠤ",
  "гунгар": "ᠭᠤᠩᠭᠠᠷ",
  "хээрийн": "ᠬᠡᠭᠡᠷ᠎ᠡ",
  "галуу": "ᠭᠠᠯᠠᠭᠤ",
  "хошуу": "ᠬᠣᠰᠢᠭᠤᠳᠤ",
  "борцгор": "ᠪᠣᠷᠴᠠᠭᠠᠷ",
  "хотон": "ᠬᠤᠳᠠᠨ",
  "өрөвтас": "ᠥᠷᠪᠢᠳᠠᠰ",
  "халбаган": "ᠬᠠᠯᠪᠠᠭᠠᠨ",
  "хошуут": "ᠬᠣᠰᠢᠭᠤᠳᠤ",
  "дэглий": "ᠳᠡᠭᠡᠯᠡᠢ",
  "цасны": "ᠴᠠᠰᠤᠨ",
  "усны": "ᠤᠰᠤᠨ",
  "нөмрөг": "ᠨᠦᠮᠦᠷᠭᠡ",
  "бүргэд": "ᠪᠦᠷᠭᠦᠳ",
  "цармын": "ᠴᠠᠷᠠᠮ",
  "хан": "ᠬᠠᠨ",
  "тарважи": "ᠲᠠᠷᠪᠠᠵᠢ",
  "идлэг": "ᠢᠳᠡᠯᠭᠦ",
  "шонхор": "ᠱᠣᠩᠬᠣᠷ",
  "эгэл": "ᠡᠭᠡᠯ",
  "зээрд": "ᠵᠡᠭᠡᠷᠳᠡ",
  "тас": "ᠲᠠᠰ",
  "ёл": "ᠶᠣᠯᠤ",
  "элэгт": "ᠢᠯᠭᠡᠳᠤ",
  "явлаг": "ᠶᠠᠪᠠᠯᠠᠭ",
  "сар": "ᠰᠠᠷ",
  "загасч": "ᠵᠢᠭᠠᠰᠤᠴᠢ",
  "жороо": "ᠵᠢᠷᠤᠭ᠎ᠠ",
  "тоодог": "ᠲᠣᠳᠣᠭ",
  "хойлог": "ᠬᠣᠶᠢᠯᠣᠭ",
  "гургуул": "ᠭᠤᠷᠭᠤᠤᠯ",
  "сойр": "ᠰᠣᠶᠢᠷ",
  "ятуу": "ᠢᠲᠠᠭᠤ",
  "хадны": "ᠬᠠᠳᠠᠨ",
  "реликтийн": "ᠷᠧᠯᠢᠺᠲ",
  "цахлай": "ᠴᠠᠬᠤᠯᠠᠢ",
  "итэлгэн": "ᠢᠳᠡᠯᠭᠡᠨ",
  "улаан": "ᠤᠯᠠᠭᠠᠨ",
  "цууциль": "ᠴᠣᠣᠴᠠᠯᠢ",
  "том": "ᠲᠣᠮᠣ",
  "алтан": "ᠠᠯᠲᠠᠨ",
  "хөгчүү": "ᠬᠥᠭᠡᠴᠦᠬᠦᠦ",
  "тэнгисийн": "ᠲᠡᠩᠭᠢᠰ",
  "хараацай": "ᠬᠡᠷᠢᠶᠠᠴᠠᠢ",
  "бага": "ᠪᠠᠭ᠎ᠠ",
  "ууль": "ᠣᠭᠣᠯᠢ",
  "шар": "ᠰᠢᠷ᠎ᠠ",
  "шувуу": "ᠰᠢᠪᠠᠭᠤ",
  "бороохой": "ᠪᠣᠷᠣᠣᠬᠠᠢ",
  "тоншуул": "ᠲᠣᠩᠰᠢᠭᠤᠯ",
  "гурван": "ᠭᠤᠷᠪᠠᠨ",
  "сахалт": "ᠰᠠᠬᠠᠯᠲᠤ",
  "төнхүү": "ᠲᠥᠩᠬᠦᠦ",
  "дорнын": "ᠳᠣᠷᠣᠨ᠎ᠠ",
  "болжмор": "ᠪᠣᠯᠵᠣᠮᠣᠷ",
  "зэгсний": "ᠵᠡᠭᠡᠰᠦ",
  "хөөндэй": "ᠬᠥᠭᠡᠡᠳᠡᠢ",
  "гургалдай": "ᠭᠣᠷᠭᠣᠣᠯᠳᠠᠢ",
  "цэнхэр": "ᠴᠡᠩᠬᠡᠷ",
  "хонин": "ᠬᠣᠨᠢᠨ",
  "ногоон": "ᠨᠣᠭᠣᠭᠠᠨ",
  "тоть": "ᠲᠣᠲᠢ",
  "хөх": "ᠬᠥᠬᠡ",
  "бух": "ᠪᠤᠬ᠎ᠠ",
  "толгойт": "ᠳᠣᠯᠣᠭᠠᠠᠳᠤ",
  "хөмрөг": "ᠬᠥᠮᠥᠷᠭᠡ",
  "январ": "ᠶᠠᠨᠸᠠᠷ",
  "намгийн": "ᠨᠠᠮᠤᠭ",
  "загийн": "ᠵᠠᠭ",
  "далавчит": "ᠳᠠᠯᠠᠪᠴᠢᠲᠤ",
  "хацарт": "ᠬᠠᠴᠠᠷᠲᠤ",
  "гялаан": "ᠭᠢᠯᠤᠭᠠᠨ",
  "лууны": "ᠯᠣᠣᠨ",

  // Мөлхөгч, загас
  "тэмээн": "ᠲᠡᠮᠡᠭᠡᠨ",
  "сүүл": "ᠰᠡᠭᠦᠯ",
  "могой": "ᠮᠣᠭᠠᠢ",
  "махир": "ᠮᠠᠬᠢᠷ",
  "гүрвэл": "ᠭᠦᠷᠪᠡᠯ",
  "толбот": "ᠲᠣᠯᠪᠣᠲᠤ",
  "нарийн": "ᠨᠠᠷᠢᠨ",
  "сибирийн": "ᠰᠢᠪᠢᠷ",
  "мэлхий": "ᠮᠡᠨᠡᠬᠡᠢ",
  "дорнодын": "ᠳᠣᠷᠣᠨᠠᠳᠤ",
  "гүлмэр": "ᠭᠦᠯᠮᠡᠷ",
  "тул": "ᠲᠤᠯᠤ",
  "хилэм": "ᠬᠢᠯᠢᠮ᠎ᠡ",
  "сугас": "ᠰᠤᠭᠤᠰᠤ",
  "амарын": "ᠠᠮᠣᠷ",
  "зэвэг": "ᠵᠢᠪᠡᠭᠡ",
  "хадар": "ᠬᠡᠳᠡᠷ᠎ᠡ",
  "цулбуурт": "ᠴᠤᠯᠪᠤᠭᠤᠷᠲᠤ",

  // Өөрөө нэмсэн
  "хөөрхөн": "ᠬᠦᠭᠡᠷᠦᠬᠦᠨ"
};

// ======================================
// 2. 115 АМЬТНЫ МЭДЭЭЛЭЛ
// ======================================

const animals = [
  // ХӨХТӨН (1–31)
  {id:1,category:"mammal",name:"Мазаалай баавгай",latin:"Ursus arctos gobiensis",mongolian:"ᠮᠠᠵᠠᠭᠠᠯᠠᠢ ᠪᠠᠭᠠᠪᠠᠭᠠᠢ"},
  {id:2,category:"mammal",name:"Цоохор ирвэс",latin:"Uncia uncia",mongolian:"ᠴᠣᠬᠣᠷ ᠢᠷᠪᠢᠰ"},
  {id:3,category:"mammal",name:"Алтайн сохор номин",latin:"Talpa altaica",mongolian:"ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠰᠣᠬᠣᠷ ᠨᠣᠮᠤᠨ"},
  {id:4,category:"mammal",name:"Аварга сохор номин / Зурамхай",latin:"Myospalax psilurus",mongolian:"ᠠᠪᠤᠷᠭᠤ ᠰᠣᠬᠣᠷ ᠨᠣᠮᠤᠨ / ᠵᠢᠷᠤᠮᠬᠠᠢ"},
  {id:5,category:"mammal",name:"Хулан",latin:"Equus hemionus",mongolian:"ᠬᠤᠯᠠᠨ"},
  {id:6,category:"mammal",name:"Монгол бөхөн",latin:"Saiga tatarica mongolica",mongolian:"ᠮᠣᠩᠭᠣᠯ ᠪᠥᢉᠦᠩ"},
  {id:7,category:"mammal",name:"Хар сүүлт зээр",latin:"Gazella subgutturosa",mongolian:"ᠬᠠᠷ᠎ᠠ ᠰᠡᢉᠦᠯᠳᠦ ᠵᠡᢉᠡᠷ᠎ᠡ"},
  {id:8,category:"mammal",name:"Аргаль хонь",latin:"Ovis ammon",mongolian:"ᠠᠷᠭᠠᠯᠢ ᠬᠣᠨᠢ"},
  {id:9,category:"mammal",name:"Янгир ямаа",latin:"Capra sibirica",mongolian:"ᠶᠡᠨᢉᢉᠢᠷ ᠢᠮᠠᠭ᠎ᠠ"},
  {id:10,category:"mammal",name:"Баданга хүдэр",latin:"Moschus moschiferus",mongolian:"ᠪᠠᠳᠠᠨᢉᠭ᠎ᠠ ᠬᠦᠳᠡᠷ"},
  {id:11,category:"mammal",name:"Хандгай",latin:"Alces alces",mongolian:"ᠬᠠᠨᠳᠠᠭᠠᠢ"},
  {id:12,category:"mammal",name:"Буга",latin:"Cervus elaphus",mongolian:"ᠪᠤᠭᠤ"},
  {id:13,category:"mammal",name:"Цаа буга",latin:"Rangifer tarandus",mongolian:"ᠴᠠ ᠪᠤᠭᠤ"},
  {id:14,category:"mammal",name:"Бор гөрөөс",latin:"Capreolus pygargus",mongolian:"ᠪᠣᠷᠣ ᢉᠦᠷᠣᢉᠡᠰᠦ"},
  {id:15,category:"mammal",name:"Зэрлэг гахай",latin:"Sus scrofa",mongolian:"ᠵᠡᠷᠯᠢᠭ ᠭᠠᠬᠠᠢ"},
  {id:16,category:"mammal",name:"Шивэр халиу",latin:"Lutra lutra",mongolian:"ᠰᠢᠪᠤᠷ ᠬᠠᠯᠢᠭᠤ"},
  {id:17,category:"mammal",name:"Булга",latin:"Martes zibellina",mongolian:"ᠪᠤᠯᠤᠭ᠎ᠠ"},
  {id:18,category:"mammal",name:"Нохой зээх",latin:"Gulo gulo",mongolian:"ᠨᠣᠬᠠᠢ ᠵᠢᠭᠡᠭᠡ"},
  {id:19,category:"mammal",name:"Хярс",latin:"Vulpes corsac",mongolian:"ᠬᠢᠷᠰᠡ"},
  {id:20,category:"mammal",name:"Мануул мий",latin:"Otocolobus manul",mongolian:"ᠮᠠᠨᠠᠭᠣᠯ ᠮᠢᠢ"},
  {id:21,category:"mammal",name:"Шилүүс",latin:"Lynx lynx",mongolian:"ᠰᠢᠯᠢᢉᠦᠰᠣ"},
  {id:22,category:"mammal",name:"Өмхий хүрэн",latin:"Mustela eversmanii",mongolian:"ᠦᠮᠦᢉᠡᠢ ᠬᠦᠷᠡᠩ"},
  {id:23,category:"mammal",name:"Эрээн хүрэн",latin:"Vormela peregusna",mongolian:"ᠡᠷᠢᠶᠡᠨ ᠬᠦᠷᠡᠩ"},
  {id:24,category:"mammal",name:"Азийн минж",latin:"Castor fiber birulai",mongolian:"ᠠᠽᠢ ᠢ᠋ᠢᠨ ᠮᠢᠨᠵᠢ"},
  {id:25,category:"mammal",name:"Говийн алагдаага",latin:"Allactaga bullata",mongolian:"ᠭᠣᠪᠢ ᠶᠢᠨ ᠠᠯᠠᠭᠳᠠᠭ᠎ᠠ"},
  {id:26,category:"mammal",name:"Өөхөн сүүлт атигдаахай",latin:"Salpingotus crassicauda",mongolian:"ᠦᢉᠡᢉᠦᠨ ᠰᠡᢉᠦᠯᠳᠦ ᠠᠳᠤᠭᠳᠠᠬᠠᠢ"},
  {id:27,category:"mammal",name:"Козловын атигдаахай",latin:"Salpingotus kozlovi",mongolian:"ᠺᠣᠽᠯᠣᠸ ᠢ᠋ᠢᠨ ᠠᠳᠤᠭᠳᠠᠬᠠᠢ"},
  {id:28,category:"mammal",name:"Урт чихт зараа",latin:"Hemiechinus auritus",mongolian:"ᠤᠷᠲᠤ ᠴᠢᠬᠢᠳᠦ ᠵᠠᠷᠠᠭ᠎ᠠ"},
  {id:29,category:"mammal",name:"Дагуурын зараа",latin:"Mesechinus dauuricus",mongolian:"ᠳᠠᠭᠤᠷ ᠤ᠋ᠨ ᠵᠠᠷᠠᠭ᠎ᠠ"},
  {id:30,category:"mammal",name:"Хавтгай тэмээ",latin:"Camelus ferus",mongolian:"ᠬᠠᠪᠲᠠᠭᠠᠢ ᠲᠡᠮᠡᠭᠡ"},
  {id:31,category:"mammal",name:"Тахь",latin:"Equus ferus przewalskii",mongolian:"ᠲᠠᠬᠢ"},

  // ШУВУУ (32–102)
  {id:32,category:"bird",name:"Цэн тогоруу",latin:"Grus vipio",mongolian:"ᠴᠡᠩ ᠲᠣᠭᠣᠷᠤᠤ"},
  {id:33,category:"bird",name:"Хар тогоруу",latin:"Grus monachus",mongolian:"ᠬᠠᠷ᠎ᠠ ᠲᠣᠭᠣᠷᠤᠤ"},
  {id:34,category:"bird",name:"Цагаан тогоруу",latin:"Leucogeranus leucogeranus",mongolian:"ᠴᠠᠭᠠᠨ ᠲᠣᠭᠣᠷᠤᠤ"},
  {id:35,category:"bird",name:"Өвөгт тогоруу",latin:"Anthropoides virgo",mongolian:"ᠥᠪᠦᠭᠡᠲᠦ ᠲᠣᠭᠣᠷᠤᠤ"},
  {id:36,category:"bird",name:"Гангар хун",latin:"Cygnus cygnus",mongolian:"ᠭᠠᠩᠭᠠᠷ ᠬᠤᠨ"},
  {id:37,category:"bird",name:"Хуруут хун",latin:"Cygnus olor",mongolian:"ᠬᠤᠷᠤᠭᠤᠲᠤ ᠬᠤᠨ"},
  {id:38,category:"bird",name:"Гунгар хун",latin:"Cygnus columbianus",mongolian:"ᠭᠤᠩᠭᠠᠷ ᠬᠤᠨ"},
  {id:39,category:"bird",name:"Хээрийн галуу",latin:"Anser indicus",mongolian:"ᠬᠡᠭᠡᠷ᠎ᠡ ᠶᠢᠨ ᠭᠠᠯᠠᠭᠤ"},
  {id:40,category:"bird",name:"Хошуу галуу",latin:"Anser cygnoides",mongolian:"ᠬᠣᠰᠢᠭᠤᠳᠤ ᠭᠠᠯᠠᠭᠤ"},
  {id:41,category:"bird",name:"Борцгор хотон",latin:"Pelecanus crispus",mongolian:"ᠪᠣᠷᠴᠠᠭᠠᠷ ᠬᠤᠳᠠᠨ"},
  {id:42,category:"bird",name:"Хар өрөвтас",latin:"Ciconia nigra",mongolian:"ᠬᠠᠷ᠎ᠠ ᠦᠷᠪᠢᠳᠠᠰ"},
  {id:43,category:"bird",name:"Цагаан өрөвтас",latin:"Ciconia boyciana",mongolian:"ᠴᠠᠭᠠᠨ ᠦᠷᠪᠢᠳᠠᠰ"},
  {id:44,category:"bird",name:"Халбаган хошуут",latin:"Platalea leucorodia",mongolian:"ᠬᠠᠯᠪᠠᠭᠠᠨ ᠬᠣᠰᠢᠭᠤᠳᠤ"},
  {id:45,category:"bird",name:"Цагаан дэглий",latin:"Ardea alba",mongolian:"ᠴᠠᠭᠠᠨ ᠳᠡᢉᠡᠯᠡᠢ"},
  {id:46,category:"bird",name:"Цасны дэглий",latin:"Egretta eulophotes",mongolian:"ᠴᠠᠰᠤᠨ ᠤ᠋ ᠳᠡᢉᠡᠯᠡᠢ"},
  {id:47,category:"bird",name:"Усны нөмрөг бүргэд",latin:"Haliaeetus leucoryphus",mongolian:"ᠤᠰᠤᠨ ᠤ᠋ ᠨᠦᠮᠦᠷᠭᠡ ᠪᠦᠷᢉᠦᠳ"},
  {id:48,category:"bird",name:"Цагаан сүүлт нөмрөг бүргэд",latin:"Haliaeetus albicilla",mongolian:"ᠴᠠᠭᠠᠨ ᠰᠡᢉᠦᠯᠳᠦ ᠨᠦᠮᠦᠷᠭᠡ ᠪᠦᠷᢉᠦᠳ"},
  {id:49,category:"bird",name:"Цармын бүргэд",latin:"Aquila chrysaetos",mongolian:"ᠴᠠᠷᠠᠮ ᠤ᠋ᠨ ᠪᠦᠷᢉᠦᠳ"},
  {id:50,category:"bird",name:"Хан бүргэд",latin:"Aquila heliaca",mongolian:"ᠬᠠᠨ ᠪᠦᠷᢉᠦᠳ"},
  {id:51,category:"bird",name:"Тарважи бүргэд",latin:"Aquila nipalensis",mongolian:"ᠲᠠᠷᠪᠠᠵᠢ ᠪᠦᠷᢉᠡᠳ"},
  {id:52,category:"bird",name:"Бор бүргэд",latin:"Clanga clanga",mongolian:"ᠪᠣᠷᠣ ᠪᠦᠷᢉᠡᠳ"},
  {id:53,category:"bird",name:"Идлэг шонхор",latin:"Falco cherrug",mongolian:"ᠢᠳᠡᠯᢉᠦ ᠱᠣᠨᢉᠬᠣᠷ"},
  {id:54,category:"bird",name:"Цагаан шонхор",latin:"Falco rusticolus",mongolian:"ᠴᠠᠭᠠᠨ ᠱᠣᠨᢉᠬᠤᠷ"},
  {id:55,category:"bird",name:"Эгэл шонхор",latin:"Falco peregrinus",mongolian:"ᠡᢉᠡᠯ ᠱᠣᠨᢉᠬᠤᠷ"},
  {id:56,category:"bird",name:"Зээрд шонхор",latin:"Falco naumanni",mongolian:"ᠵᠡᢉᠡᠷᠳᠡ ᠱᠣᠨᢉᠬᠤᠷ"},
  {id:57,category:"bird",name:"Тас",latin:"Aegypius monachus",mongolian:"ᠲᠠᠰ"},
  {id:58,category:"bird",name:"Ёл",latin:"Gypaetus barbatus",mongolian:"ᠶᠣᠯᠤ"},
  {id:59,category:"bird",name:"Цагаан элэгт бүргэд / Явлаг сар",latin:"Circaetus gallicus",mongolian:"ᠴᠠᠭᠠᠨ ᠢᠯᢉᠡᠳᠤ ᠪᠦᠷᢉᠦᠳ / ᠶᠠᠪᠠᠯᠠᠭ ᠰᠠᠷ"},
  {id:60,category:"bird",name:"Загасч явлаг",latin:"Pandion haliaetus",mongolian:"ᠵᠢᠭᠠᠰᠤᠴᠢ ᠶᠠᠪᠠᠯᠠᠭ"},
  {id:61,category:"bird",name:"Жороо тоодог",latin:"Chlamydotis macqueenii",mongolian:"ᠵᠢᠷᠤᠭ᠎ᠠ ᠳᠤᠳᠤᠭ"},
  {id:62,category:"bird",name:"Тоодог",latin:"Otis tarda",mongolian:"ᠳᠣᠳᠣᠭ"},
  {id:63,category:"bird",name:"Алтайн хойлог",latin:"Tetraogallus altaicus",mongolian:"ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠬᠣᠶᠢᠯᠣᠭ"},
  {id:64,category:"bird",name:"Гургуул",latin:"Phasianus colchicus",mongolian:"ᠭᠤᠷᠭᠤᠤᠯ"},
  {id:65,category:"bird",name:"Сойр",latin:"Tetrao urogallus",mongolian:"ᠰᠣᠶᠢᠷ"},
  {id:66,category:"bird",name:"Ятуу",latin:"Lagopus lagopus",mongolian:"ᠢᠲᠠᠭᠤ"},
  {id:67,category:"bird",name:"Хадны ятуу",latin:"Lagopus muta",mongolian:"ᠬᠠᠳᠠᠨ ᠤ᠋ ᠢᠳᠠᠭᠤ"},
  {id:68,category:"bird",name:"Реликтийн цахлай",latin:"Ichthyaetus relictus",mongolian:"ᠷᠧᠯᠢᠺᠲ ᠢ᠋ᠢᠨ ᠴᠠᠬᠣᠯᠠᠢ"},
  {id:69,category:"bird",name:"Итэлгэн цахлай",latin:"Ichthyaetus ichthyaetus",mongolian:"ᠢᠳᠡᠯᢉᠡᠨ ᠴᠠᠬᠤᠯᠠᠢ"},
  {id:70,category:"bird",name:"Улаан хошуут цахлай",latin:"Larus brunnicephalus",mongolian:"ᠤᠯᠠᠭᠠᠨ ᠬᠣᠰᠢᠭᠤᲢᠤ ᠴᠠᠬᠤᠯᠠᠢ"},
  {id:71,category:"bird",name:"Азийн цууциль",latin:"Limnodromus semipalmatus",mongolian:"ᠠᠽᠢ ᠶᠢᠨ ᠴᠣᠣᠴᠠᠯᠢ"},
  {id:72,category:"bird",name:"Том цууциль",latin:"Numenius arquata",mongolian:"ᠲᠣᠮᠣ ᠴᠣᠣᠴᠠᠯᠢ"},
  {id:73,category:"bird",name:"Алтан цууциль",latin:"Numenius madagascariensis",mongolian:"ᠠᠯᠲᠠᠨ ᠴᠣᠣᠴᠠᠯᠢ"},
  {id:74,category:"bird",name:"Эгэл хөгчүү",latin:"Tringa totanus",mongolian:"ᠡᢉᠡᠯ ᢈᠦᢉᠡᠴᠦᢈᠦᠦ"},
  {id:75,category:"bird",name:"Тэнгисийн хөгчүү",latin:"Charadrius alexandrinus",mongolian:"ᠳᠡᠨᢉᢉᠢᠰ ᠤ᠋ᠨ ᠬᠥᠭᠡᠴᠦᠬᠦᠦ "},
{id:76,category:"bird",name:"Хээрийн хөгчүү",latin:"Charadrius veredus",mongolian:"ᠬᠡᠭᠡᠷ᠎ᠡ ᠶᠢᠨ ᠬᠥᠭᠡᠴᠦᠬᠦᠦ"},
  {id:77,category:"bird",name:"Усны хараацай",latin:"Sterna hirundo",mongolian:"ᠤᠰᠤᠨ ᠤ᠋ ᠬᠡᠷᠢᠶᠠᠴᠠᠢ"},
  {id:78,category:"bird",name:"Бага ууль",latin:"Athene noctua",mongolian:"ᠪᠠᠭ᠎ᠠ ᠣᠭᠣᠯᠢ"},
  {id:79,category:"bird",name:"Шар шувуу",latin:"Bubo bubo",mongolian:"ᠰᠢᠷ᠎ᠠ ᠰᠢᠪᠠᠭᠤ"},
  {id:80,category:"bird",name:"Цагаан ууль",latin:"Bubo scandiacus",mongolian:"ᠴᠠᠭᠠᠨ ᠣᠭᠣᠯᠢ"},
  {id:81,category:"bird",name:"Урт сүүлт ууль",latin:"Strix uralensis",mongolian:"ᠤᠷᠲᠤ ᠰᠡᢉᠦᠯᠳᠤ ᠣᠭᠣᠯᠢ"},
  {id:82,category:"bird",name:"Бороохой ууль",latin:"Strix nebulosa",mongolian:"ᠪᠣᠷᠣᠣᠬᠠᠢ ᠣᠭᠣᠯᠢ"},
  {id:83,category:"bird",name:"Хар тоншуул",latin:"Dryocopus martius",mongolian:"ᠬᠠᠷ᠎ᠠ ᠳᠣᠨᢉᠰᠢᠭᠤᠯ"},
  {id:84,category:"bird",name:"Гурван хуруут тоншуул",latin:"Picoides tridactylus",mongolian:"ᠭᠤᠷᠪᠠᠨ ᠬᠣᠷᠣᠭᠣᠳᠣ ᠲᠣᠩᠰᠢᠭᠤᠯ"},
  {id:85,category:"bird",name:"Сахалт төнхүү",latin:"Panurus biarmicus",mongolian:"ᠰᠠᠬᠠᠯᠲᠤ ᠲᠥᠩᠬᠦᠦ"},
  {id:86,category:"bird",name:"Дорнын хулан жороо",latin:"Podoces hendersoni",mongolian:"ᠳᠣᠷᠣᠨ᠎ᠠ ᠶᠢᠨ ᠬᠤᠯᠠᠨ ᠵᠢᠷᠤᠭ᠎ᠠ"},
  {id:87,category:"bird",name:"Монгол болжмор",latin:"Melanocorypha mongolica",mongolian:"ᠮᠣᠩᠭᠣᠯ ᠪᠣᠯᠵᠣᠮᠣᠷ"},
  {id:88,category:"bird",name:"Зэгсний хөөндэй",latin:"Acrocephalus tangorum",mongolian:"ᠵᠡᢉᠡᠰᠦ ᠢᠨ ᠬᠥᠭᠡᠡᠳᠡᠢ"},
  {id:89,category:"bird",name:"Алтан гургалдай",latin:"Luscinia sibilans",mongolian:"ᠠᠯᠲᠠᠨ ᠭᠣᠷᠭᠣᠣᠯᠳᠠᠢ"},
{id:90,category:"bird",name:"Цэнхэр хөөндэй",latin:"Monticola solitarius",mongolian:"ᠴᠡᠨᢉᢈᠡᠷ ᠬᠥᠭᠡᠡᠳᠡᠢ"},
  {id:91,category:"bird",name:"Хонин тоодог",latin:"Tetrax tetrax",mongolian:"ᠬᠣᠨᠢᠨ ᠳᠣᠳᠣᠭ"},
  {id:92,category:"bird",name:"Ногоон тоть / Ногоон хөх бух",latin:"Parus cyanus",mongolian:"ᠨᠣᠭᠣᠭᠠᠨ ᠲᠣᠲᠢ / ᠨᠣᠭᠣᠭᠠᠨ ᠬᠥᠬᠡ ᠪᠤᠬ᠎ᠠ"},
  {id:93,category:"bird",name:"Хүрэн толгойт хөмрөг",latin:"Emberiza bruniceps",mongolian:" ᠳᠣᠯᠣᠭᠠᠠᠳᠤ ᢈᠦᠮᠦᠷᠩ"},
  {id:94,category:"bird",name:"Январ хөмрөг",latin:"Emberiza aureola",mongolian:"ᠶᠠᠨᠸᠠᠷ ᠬᠥᠮᠥᠷᠭᠡ"},
  {id:95,category:"bird",name:"Намгийн хөмрөг",latin:"Emberiza pallasi",mongolian:"ᠨᠠᠮᠤᠭ ᠤ᠋ᠨ ᠬᠥᠮᠥᠷᠭᠡ"},
  {id:96,category:"bird",name:"Говийн бор шувуу",latin:"Passer ammodendri",mongolian:"ᠭᠣᠪᠢ ᠶᠢᠨ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ"},
  {id:97,category:"bird",name:"Загийн бор шувуу",latin:"Passer simplex",mongolian:"ᠵᠠᠭ ᠤ᠋ᠨ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ"},
  {id:98,category:"bird",name:"Цагаан далавчит бор шувуу",latin:"Montifringilla nivalis",mongolian:"ᠴᠠᠭᠠᠨ ᠳᠠᠯᠠᠪᠴᠢᠲᠤ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ"},
  {id:99,category:"bird",name:"Улаан хацарт өрөвтас",latin:"Nipponia nippon",mongolian:"ᠤᠯᠠᠭᠠᠨ ᠬᠠᠴᠠᠷᠲᠤ ᠦᠷᠪᠢᠳᠠᠰ"},
  {id:100,category:"bird",name:"Гялаан өрөвтас",latin:"Ciconia ciconia",mongolian:"ᢉᠢᠯᠤᠭᠠᠨ ᠦᠷᠪᠢᠳᠠᠰ"},
  {id:101,category:"bird",name:"Хөх дэглий",latin:"Ardea cinerea",mongolian:"ᢈᠦᢉᠡ ᠳᠡᢉᠡᠯᠡᠢ"},
  {id:102,category:"bird",name:"Лууны шонхор",latin:"Falco columbarius",mongolian:"ᠯᠣᠣᠨ ᠤ᠋ ᠱᠣᠨᢉᠬᠣᠷ"},

  // МӨЛХӨГЧ, ХОЁР НУТАГТАН (103–108)
  {id:103,category:"reptile",name:"Тэмээн сүүл могой",latin:"Eryx tataricus",mongolian:"ᠳᠡᠮᠡᢉᠡᠨ ᠰᠡᢉᠦᠯ ᠮᠣᠭᠠᠢ"},
  {id:104,category:"reptile",name:"Говийн махир хуруут гүрвэл",latin:"Alsophylax pipiens",mongolian:"ᠭᠣᠪᠢ ᠶᠢᠨ ᠮᠠᢈᠢᠷ ᠬᠤᠷᠤᠭᠤᠲᠤ ᢉᠦᠷᠪᠡᠯ"},
  {id:105,category:"reptile",name:"Толбот гүрвэл / Могой гүрвэл",latin:"Eremias argus",mongolian:"ᠲᠣᠯᠪᠤᠲᠤ ᢉᠦᠷᠪᠡᠯ / ᠮᠣᠭᠠᠢ ᢉᠦᠷᠪᠡᠯ"},
  {id:106,category:"reptile",name:"Нарийн могой",latin:"Elaphe dione",mongolian:"ᠨᠠᠷᠢᠨ ᠮᠣᠭᠠᠢ"},
  {id:107,category:"reptile",name:"Сибирийн мэлхий",latin:"Rana amurensis",mongolian:"ᠰᠢᠪᠢᠷ ᠤ᠋ᠨ ᠮᠡᠨᠡᠬᠡᠢ"},
  {id:108,category:"reptile",name:"Дорнодын мэлхий / Шивэр гүлмэр",latin:"Salamandrella keyserlingii",mongolian:"ᠳᠣᠷᠣᠨᠠᠳᠤ ᠶᠢᠨ ᠮᠡᠨᠡᠬᠡᠢ / ᠰᠢᠪᠡᠷ ᢉᠦᠯᠮᠡᠷ"},

  // ЗАГАС (109–115)
  {id:109,category:"fish",name:"Тул",latin:"Hucho taimen",mongolian:"ᠲᠤᠯᠤ"},
  {id:110,category:"fish",name:"Сибирийн хилэм",latin:"Acipenser baerii",mongolian:"ᠰᠢᠪᠢᠷ ᠤ᠋ᠨ ᠬᠢᠯᠢᠮ᠎ᠡ"},
  {id:111,category:"fish",name:"Алтайн сугас",latin:"Oreoleuciscus potanini",mongolian:"ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠰᠤᠭᠤᠰᠤ"},
  {id:112,category:"fish",name:"Амарын хилэм",latin:"Acipenser schrenckii",mongolian:"ᠠᠮᠣᠷ ᠤ᠋ᠨ ᠬᠢᠯᠢᠮ᠎ᠡ"},
  {id:113,category:"fish",name:"Зэвэг",latin:"Brachymystax lenok",mongolian:"ᠵᠢᠪᠡᠭᠡ"},
  {id:114,category:"fish",name:"Цагаан хадар",latin:"Thymallus arcticus",mongolian:"ᠴᠠᠭᠠᠨ ᠬᠠᠳᠠᠷ᠎ᠡ"},
  {id:115,category:"fish",name:"Амарын цулбуурт",latin:"Silurus asotus",mongolian:"ᠠᠮᠣᠷ ᠤ᠋ᠨ ᠴᠤᠯᠪᠤᠭᠤᠷᠲᠤ"}
];

// ======================================
// 3. HTML ЭЛЕМЕНТҮҮД
// ======================================

const animalList = document.getElementById("animalList");
const searchInput = document.getElementById("searchInput");
const resultOutput = document.getElementById("resultOutput");
const showingCount = document.getElementById("showingCount");
const totalCount = document.getElementById("totalCount");
const modal = document.getElementById("animalModal");

let activeCategory = "all";

const categoryNames = {
  mammal: "Хөхтөн амьтан",
  bird: "Шувуу",
  reptile: "Мөлхөгч / Хоёр нутагтан",
  fish: "Загас"
};

// ======================================
// 4. КИРИЛЛ ҮГИЙГ МОНГОЛ БИЧИГТ ХӨРВҮҮЛЭХ
// ======================================

function convertToMongolian(text) {
  return text
    .toLocaleLowerCase("mn")
    .split(/\s+/)
    .map(word => {
      const cleanWord = word.replace(/[.,!?;:]/g, "");

      return animalDictionary[cleanWord] || word;
    })
    .join(" ");
}

// ======================================
// 5. АМЬТДЫН КАРТ ҮҮСГЭХ
// ======================================

function renderAnimals() {
  animalList.innerHTML = "";

  animals.forEach(animal => {
    const card = document.createElement("article");

    card.className = "animal-card";

    card.innerHTML = `
      <div class="animal-id">
        ${animal.id}
      </div>

      <div class="animal-cyrillic">
        ${animal.name}
      </div>

      <div class="animal-latin">
        ${animal.latin}
      </div>

      <div class="animal-mongolian">
        ${animal.mongolian}
      </div>
    `;

    card.addEventListener("click", () => {
      openAnimal(animal);
    });

    animalList.appendChild(card);
  });

  totalCount.textContent = animals.length;

  updateList();
}

// ======================================
// 6. ХАЙЛТ БА АНГИЛАЛ
// ======================================

function updateList() {
  const query = searchInput.value
    .trim()
    .toLocaleLowerCase("mn");

  let visibleCount = 0;
  let firstMatch = "";

  const cards = animalList.querySelectorAll(".animal-card");

  cards.forEach((card, index) => {
    const animal = animals[index];

    const matchesCategory =
      activeCategory === "all" ||
      animal.category === activeCategory;

    const matchesSearch =
      animal.name.toLocaleLowerCase("mn").includes(query) ||
      animal.latin.toLowerCase().includes(query);

    const show = matchesCategory && matchesSearch;

    card.hidden = !show;

    if (show) {
      visibleCount++;

      if (!firstMatch) {
        firstMatch = animal.mongolian;
      }
    }
  });

  showingCount.textContent =
    `${visibleCount} / ${animals.length} амьтан харагдаж байна`;

  resultOutput.value = query ? firstMatch : "";

  let emptyState = document.getElementById("emptyState");

  if (visibleCount === 0) {
    if (!emptyState) {
      emptyState = document.createElement("div");
      emptyState.id = "emptyState";
      emptyState.className = "empty-state";
      emptyState.textContent =
        "Тохирох амьтан олдсонгүй. Өөр нэрээр хайж үзээрэй.";

      animalList.appendChild(emptyState);
    }
  } else if (emptyState) {
    emptyState.remove();
  }
}

// Хайлтын талбар
searchInput.addEventListener("input", updateList);

// Ангиллын товчлуурууд
document.querySelectorAll(".tab-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.category;

    updateList();
  });
});

// ======================================
// 7. ҮНДЭСНИЙ БИЧИГ ХУУЛАХ
// ======================================

function copyText(text) {
  if (!text || !text.trim()) {
    alert("Хуулах текст алга байна!");
    return;
  }

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text)
      .then(() => {
        alert("Үндэсний бичгийг амжилттай хууллаа!");
      })
      .catch(() => {
        fallbackCopy(text);
      });
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");

  textarea.value = text;
  document.body.appendChild(textarea);

  textarea.select();

  const success = document.execCommand("copy");

  textarea.remove();

  alert(success
    ? "Үндэсний бичгийг хууллаа!"
    : "Хуулах боломжгүй байна."
  );
}

// Хайлтын үр дүн хуулах
document.getElementById("copyResult")
  .addEventListener("click", () => {
    copyText(resultOutput.value);
  });

// ======================================
// 8. ДЭЛГЭРЭНГҮЙ ЦОНХ
// ======================================

function openAnimal(animal) {
  document.getElementById("modalNumber").textContent =
    `№ ${String(animal.id).padStart(2, "0")}`;

  document.getElementById("modalName").textContent =
    animal.name;

  document.getElementById("modalLatin").textContent =
    animal.latin;

  document.getElementById("modalMongolian").textContent =
    animal.mongolian;

  document.getElementById("modalCategory").textContent =
    categoryNames[animal.category];

  modal.classList.add("open");

  modal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  document.getElementById("modalCopy").onclick = () => {
    copyText(animal.mongolian);
  };
}

// Цонх хаах
function closeModal() {
  modal.classList.remove("open");

  modal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]")
  .forEach(element => {
    element.addEventListener("click", closeModal);
  });

// Escape товч
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// ======================================
// 9. ВЕБСАЙТ АЖИЛЛУУЛАХ
// ======================================

renderAnimals();

// Мэдээллийн тоо шалгах
console.log("Нийт амьтан:", animals.length);
console.log("Үгийн сан:", Object.keys(animalDictionary).length);
