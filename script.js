const animalsData = [
    // Хуудас 1-3: Хөхтөн амьтад
    { id: 1, cyrillic: "Мазаалай баавгай", latin: "Ursus arctos gobiensis", mongolian: "ᠮᠠᠵᠠᠭᠠᠯᠠᠢ ᠪᠡᠭᠡᠪᠡᠭᠡᠢ" },
    { id: 2, cyrillic: "Цоохор ирвэс", latin: "Uncia uncia", mongolian: "ᠴᠣᠬᠣᠷ ᠢᠷᠪᠢᠰ" },
    { id: 3, cyrillic: "Хавтгай тэмээ", latin: "Camelus ferus", mongolian: "ᠬᠠᠪᠲᠠᠭᠠᠢ ᠲᠡᠮᠡᠩ" },
    { id: 4, cyrillic: "Тахь", latin: "Equus ferus przewalskii", mongolian: "ᠳᠡᢈᠢ" },
    { id: 5, cyrillic: "Хулан", latin: "Equus hemionus", mongolian: "ᠬᠤᠯᠠᠨ" },
    { id: 6, cyrillic: "Монгол бөхөн", latin: "Saiga tatarica mongolica", mongolian: " ᠮᠣᠩᠭᠣᠯ ᠪᠥᢉᠦᠩ" },
    { id: 7, cyrillic: "Хар сүүлт зээр", latin: "Gazella subgutturosa", mongolian: "ᠬᠠᠷ᠎ᠠ ᠰᠡᢉᠦᠯᠳᠦ ᠵᠡᢉᠡᠷ᠎ᠡ" },
    { id: 8, cyrillic: "Аргаль хонь", latin: "Ovis ammon", mongolian: "ᠠᠷᠭᠠᠯᠢ ᠬᠣᠨᠢ" },
    { id: 9, cyrillic: "Янгир ямаа", latin: "Capra sibirica", mongolian: "ᠶᠡᠨᢉᢉᠢᠷ ᠢᠮᠠᠭ᠎ᠠ" },
    { id: 10, cyrillic: "Баданга хүдэр", latin: "Moschus moschiferus", mongolian: "ᠪᠠᠳᠠᠨᢉᠭ᠎ᠠ ᢈᠦᠳᠡᠷ" },
    { id: 11, cyrillic: "Хандгай", latin: "Alces alces", mongolian: "ᠬᠠᠨᠳᠠᠭᠠᠢ" },
    { id: 12, cyrillic: "Буга", latin: "Cervus elaphus", mongolian: "ᠪᠤᠭᠤ" },
    { id: 13, cyrillic: "Цаа буга", latin: "Rangifer tarandus", mongolian: "ᠴᠠ ᠪᠤᠭᠤ" },
    { id: 14, cyrillic: "Бор гөрөөс", latin: "Capreolus pygargus", mongolian: "ᠪᠣᠷᠣᢉᠦᠷᠣᢉᠡᠰᠦ" },
    { id: 15, cyrillic: "Зэрлэг гахай", latin: "Sus scrofa", mongolian: "ᠵᠡᠷᠯᠢᢉ ᠭᠠᠬᠠᠢ" },
    { id: 16, cyrillic: "Шивэр халиу", latin: "Lutra lutra", mongolian: "ᠰᠢᠪᠤᠷ ᠬᠠᠯᠢᠭᠤ" },
    { id: 17, cyrillic: "Булга", latin: "Martes zibellina", mongolian: "ᠪᠤᠯᠠᠭ᠎ᠠ" },
    { id: 18, cyrillic: "Нохой зээх", latin: "Gulo gulo", mongolian: "ᠨᠣᠬᠠᠢ ᠵᠢᢉᠡᢉᠡ" },
    { id: 19, cyrillic: "Хярс", latin: "Vulpes corsac", mongolian: "ᢈᠢᠷᠰᠡ" },
    { id: 20, cyrillic: "Мануул мий", latin: "Otocolobus manul", mongolian: "ᠮᠠᠨᠠᠭᠣᠯ ᠮᠢᠢ" },
    { id: 21, cyrillic: "Шилүүс", latin: "Lynx lynx", mongolian: "ᠰᠢᠯᠢᢉᠦᠰᠣ" },
    { id: 22, cyrillic: "Өмхий хүрэн", latin: "Mustela eversmanii", mongolian: "ᠦᠮᠦᢉᠡᠢ ᢈᠦᠷᠡᢉ" },
    { id: 23, cyrillic: "Эрээн хүрэн", latin: "Vormela peregusna", mongolian: "ᠡᠷᠢᠶᠡᠨ ᢉᠦᠷᠢᠨ" },
    { id: 24, cyrillic: "Азийн минж", latin: "Castor fiber birulai", mongolian: "ᠠᠽᠢ ᠢ᠋ᠢᠨ ᠮᠢᠨᠵᠢ" },
    { id: 25, cyrillic: "Говийн алагдаага", latin: "Allactaga bullata", mongolian: "ᠭᠣᠪᠢ ᠶᠢᠨ ᠠᠯᠠᠭᠳᠠᠭ᠎ᠠ" },
    { id: 26, cyrillic: "Өөхөн сүүлт атигдаахай", latin: "Salpingotus crassicauda", mongolian: "ᠦᢉᠡᢉᠦᠨ ᠰᠡᢉᠦᠯᠳᠦ ᠠᠳᠤᠭᠳᠠᠬᠠᠢ" },
    { id: 27, cyrillic: "Козловын атигдаахай", latin: "Salpingotus kozlovi", mongolian: "ᠺᠣᠽᠯᠣᠸ ᠢ᠋ᠢᠨ ᠠᠳᠤᠭᠳᠠᠬᠠᠢ" },
    { id: 28, cyrillic: "Урт чихт зараа", latin: "Hemiechinus auritus", mongolian: "ᠤᠷᠲᠤ ᠴᠢᢈᠢᠳᠦ ᠵᠠᠷᠠᠭ᠎ᠠ" },
    { id: 29, cyrillic: "Дагуурын зараа", latin: "Mesechinus dauuricus", mongolian: "ᠳᠠᠭᠤᠷ ᠤ᠋ᠨ ᠵᠠᠷᠠᠭ᠎ᠠ" },
    { id: 30, cyrillic: "Алтайн сохор номин", latin: "Talpa altaica", mongolian: "ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠰᠣᠬᠣᠷ ᠨᠣᠮᠤᠨ" },
    { id: 31, cyrillic: "Аварга сохор номин / Зурамхай", latin: "Myospalax psilurus", mongolian: "ᠠᠪᠤᠷᠭᠤ ᠰᠣᠬᠣᠷ ᠨᠣᠮᠤᠨ / ᠵᠢᠷᠤᠮᠬᠠᠢ" },

    // Хуудас 4-9: Шувууд
    { id: 32, cyrillic: "Цэн тогоруу", latin: "Grus vipio", mongolian: "ᠴᠡᠩ ᠲᠣᠭᠣᠷᠤᠤ" },
    { id: 33, cyrillic: "Хар тогоруу", latin: "Grus monachus", mongolian: "ᠬᠠᠷ᠎ᠠ ᠲᠣᠭᠣᠷᠤᠤ" },
    { id: 34, cyrillic: "Цагаан тогоруу", latin: "Leucogeranus leucogeranus", mongolian: "ᠴᠠᠭᠠᠨ ᠲᠣᠭᠣᠷᠤᠤ" },
    { id: 35, cyrillic: "Өвөгт тогоруу", latin: "Anthropoides virgo", mongolian: "ᠥᠪᠦᠭᠡᠲᠦ ᠲᠣᠭᠣᠷᠤᠤ" },
    { id: 36, cyrillic: "Гангар хун", latin: "Cygnus cygnus", mongolian: "ᠭᠠᠩᠭᠠᠷ ᠬᠤᠨ" },
    { id: 37, cyrillic: "Хуруут хун", latin: "Cygnus olor", mongolian: "ᠬᠤᠷᠤᠭᠤᠲᠤ ᠬᠤᠨ" },
    { id: 38, cyrillic: "Гунгар хун", latin: "Cygnus columbianus", mongolian: "ᠭᠤᠩᠭᠠᠷ ᠬᠤᠨ" },
    { id: 39, cyrillic: "Хээрийн галуу", latin: "Anser indicus", mongolian: "ᢈᠡᢉᠡᠷ᠎ᠡ ᠶᠢᠨ ᠭᠠᠯᠠᠭᠤ" },
    { id: 40, cyrillic: "Хошуу галуу", latin: "Anser cygnoides", mongolian: "ᠬᠣᠰᠢᠭᠤᠳᠤ ᠭᠠᠯᠠᠭᠤ" },
    { id: 41, cyrillic: "Борцгор хотон", latin: "Pelecanus crispus", mongolian: "ᠪᠣᠷᠴᠠᠭᠠᠷ ᠬᠤᠠᠨ" },
    { id: 42, cyrillic: "Хар өрөвтас", latin: "Ciconia nigra", mongolian: "ᠬᠠᠷ᠎ᠠ ᠦᠷᠪᠢᠳᠠᠰ" },
    { id: 43, cyrillic: "Цагаан өрөвтас", latin: "Ciconia boyciana", mongolian: "ᠴᠠᠭᠠᠨ ᠦᠷᠪᠢᠳᠠᠰ" },
    { id: 44, cyrillic: "Халбаган хошуут", latin: "Platalea leucorodia", mongolian: "ᠬᠠᠯᠪᠠᠭᠠᠨ ᠬᠣᠰᠢᠭᠤᠳᠤ" },
    { id: 45, cyrillic: "Цагаан дэглий", latin: "Ardea alba", mongolian: "ᠴᠠᠭᠠᠨ ᠳᠡᢉᠡᠯᠡᠢ" },
    { id: 46, cyrillic: "Цасны дэглий", latin: "Egretta eulophotes", mongolian: "ᠴᠠᠰᠤᠨ ᠤ᠋ ᠳᠡᢉᠡᠯᠡᠢ" },
    { id: 47, cyrillic: "Усны нөмрөг бүргэд", latin: "Haliaeetus leucoryphus", mongolian: "ᠣᠳᠣᠨ ᠤ᠋ ᠨᠦᠮᠦᠷᢉᠡ ᠪᠦᠷᢉᠦᠳ" },
    { id: 48, cyrillic: "Цагаан сүүлт нөмрөг бүргэд", latin: "Haliaeetus albicilla", mongolian: "ᠴᠠᠭᠠᠨ ᠰᠡᢉᠦᠯᠳᠦ ᠨᠦᠮᠦᠷᢉᠡ ᠪᠦᠷᢉᠦᠳ" },
    { id: 49, cyrillic: "Цармын бүргэд", latin: "Aquila chrysaetos", mongolian: "ᠴᠠᠷᠠᠮ ᠤ᠋ᠨ ᠪᠦᠷᢉᠦᠳ" },
    { id: 50, cyrillic: "Хан бүргэд", latin: "Aquila heliaca", mongolian: "ᠬᠠᠨ ᠪᠦᠷᢉᠦᠳ" },
    { id: 51, cyrillic: "Тарважи бүргэд", latin: "Aquila nipalensis", mongolian: "ᠲᠠᠷᠪᠠᠵᠢ ᠪᠦᠷᢉᠡᠳ" },
    { id: 52, cyrillic: "Бор бүргэд", latin: "Clanga clanga", mongolian: "ᠪᠣᠷᠣ ᠪᠦᠷᢉᠡᠳ" },
    { id: 53, cyrillic: "Идлэг шонхор", latin: "Falco cherrug", mongolian: "ᠢᠳᠡᠯᢉᠦ ᠱᠣᠨᢉᠬᠣᠷ" },
    { id: 54, cyrillic: "Цагаан шонхор", latin: "Falco rusticolus", mongolian: "ᠴᠠᠭᠠᠨ ᠱᠣᠨᢉᠬᠤᠷ" },
    { id: 55, cyrillic: "Эгэл шонхор", latin: "Falco peregrinus", mongolian: "ᠡᢉᠡᠯ ᠱᠣᠨᢉᠬᠣᠷ" },
    { id: 56, cyrillic: "Зээрд шонхор", latin: "Falco naumanni", mongolian: "ᠵᠡᢉᠡᠷᠳᠡ ᠱᠣᠨᢉᠬᠤᠷ" },
    { id: 57, cyrillic: "Тас", latin: "Aegypius monachus", mongolian: "ᠲᠠᠰ" },
    { id: 58, cyrillic: "Ёл", latin: "Gypaetus barbatus", mongolian: "ᠶᠣᠯᠤ" },
    { id: 59, cyrillic: "Цагаан элэгт бүргэд / Явлаг сар", latin: "Circaetus gallicus", mongolian: "ᠴᠠᠭᠠᠨ ᠢᠯᢉᠡᠳᠤ ᠪᠦᠷᢉᠦᠳ / ᠶᠠᠪᠠᠯᠠᠭ ᠰᠠᠷ" },
    { id: 60, cyrillic: "Загасч явлаг", latin: "Pandion haliaetus", mongolian: "ᠵᠢᠭᠠᠰᠤᠴᠢ ᠶᠠᠪᠠᠯᠠᠭ" },
    { id: 61, cyrillic: "Жороо тоодог", latin: "Chlamydotis macqueenii", mongolian: "ᠵᠢᠷᠤᠭ᠎ᠠ ᠳᠤᠳᠤᠭ" },
    { id: 62, cyrillic: "Тоодог", latin: "Otis tarda", mongolian: "ᠳᠣᠳᠣᠭ" },
    { id: 63, cyrillic: "Алтайн хойлог", latin: "Tetraogallus altaicus", mongolian: "ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠬᠣᠶᠢᠯᠣᠭ" },
    { id: 64, cyrillic: "Гургуул", latin: "Phasianus colchicus", mongolian: "ᠭᠤᠷᠭᠤᠤᠯ" },
    { id: 65, cyrillic: "Сойр", latin: "Tetrao urogallus", mongolian: "ᠰᠣᠶᠢᠷ" },
    { id: 66, cyrillic: "Ятуу", latin: "Lagopus lagopus", mongolian: "ᠢᠲᠠᠭᠤ" },
    { id: 67, cyrillic: "Хадны ятуу", latin: "Lagopus muta", mongolian: "ᠬᠠᠳᠠᠨ ᠤ᠋ ᠢᠳᠠᠭᠤ" },
    { id: 68, cyrillic: "Реликтийн цахлай", latin: "Ichthyaetus relictus", mongolian: "ᠷᠧᠯᠢᠺᠲ ᠢ᠋ᠢᠨ ᠴᠠᠬᠣᠯᠠᠢ" },
    { id: 69, cyrillic: "Итэлгэн цахлай", latin: "Ichthyaetus ichthyaetus", mongolian: "ᠢᠳᠡᠯᢉᠡᠨ ᠴᠠᠬᠤᠯᠠᠢ" },
    { id: 70, cyrillic: "Улаан хошуут цахлай", latin: "Larus brunnicephalus", mongolian: "ᠤᠯᠠᠭᠠᠨ ᠬᠣᠰᠢᠭᠤᠲᠤ ᠴᠠᠬᠤᠯᠠᠢ" },
    { id: 71, cyrillic: "Азийн цууциль", latin: "Limnodromus semipalmatus", mongolian: "ᠠᠽᠢ ᠶᠢᠨ ᠴᠣᠣᠴᠠᠯᠢ" },
    { id: 72, cyrillic: "Том цууциль", latin: "Numenius arquata", mongolian: "ᠲᠣᠮᠣ ᠴᠣᠣᠴᠠᠯᠢ" },
    { id: 73, cyrillic: "Алтан цууциль", latin: "Numenius madagascariensis", mongolian: "ᠠᠯᠲᠠᠨ ᠴᠣᠣᠴᠠᠯᠢ" },
    { id: 74, cyrillic: "Эгэл хөгчүү", latin: "Tringa totanus", mongolian: "ᠡᢉᠡᠯ ᢈᠦᢉᠡᠴᠦᢈᠦᠦ" },
    { id: 75, cyrillic: "Тэнгисийн хөгчүү", latin: "Charadrius alexandrinus", mongolian: "ᠳᠡᠨᢉᢉᠢᠰ ᠤ᠋ᠨ ᢈᠦᢉᠠᠴᠦᢉᠦᠦ" },
    { id: 76, cyrillic: "Хээрийн хөгчүү", latin: "Charadrius veredus", mongolian: "ᢈᠡᢉᠡᠷ ᠤ᠋ᠨ ᢈᠦᢉᠡᠴᠤᢉᠦᠦ" },
    { id: 77, cyrillic: "Усны хараацай", latin: "Sterna hirundo", mongolian: "ᠤᠰᠤᠨ ᠤ᠋ ᠬᠡᠷᠢᠶᠠᠴᠠᠢ" },
    { id: 78, cyrillic: "Бага ууль", latin: "Athene noctua", mongolian: "ᠪᠠᠭ᠎ᠠ ᠣᠭᠣᠯᠢ" },
    { id: 79, cyrillic: "Шар шувуу", latin: "Bubo bubo", mongolian: "ᠰᠢᠷ᠎ᠠ ᠰᠢᠪᠠᠭᠤ" },
    { id: 80, cyrillic: "Цагаан ууль", latin: "Bubo scandiacus", mongolian: "ᠴᠠᠭᠠᠨ ᠣᠭᠣᠯᠢ" },
    { id: 81, cyrillic: "Урт сүүлт ууль", latin: "Strix uralensis", mongolian: "ᠤᠷᠲᠤ ᠰᠡᢉᠦᠯᠳᠤ ᠣᠭᠣᠯᠢ" },
    { id: 82, cyrillic: "Бороохой ууль", latin: "Strix nebulosa", mongolian: "ᠪᠣᠷᠣᠣᠬᠠᠢ ᠣᠭᠣᠯᠢ" },
    { id: 83, cyrillic: "Хар тоншуул", latin: "Dryocopus martius", mongolian: "ᠬᠠᠷ᠎ᠠ ᠳᠣᠨᢉᠰᠢᠭᠤᠯ" },
    { id: 84, cyrillic: "Гурван хуруут тоншуул", latin: "Picoides tridactylus", mongolian: "ᠭᠤᠷᠪᠠᠨ ᠬᠣᠷᠣᠭᠣᠳᠣ ᠲᠣᠩᠰᠢᠭᠤᠯ" },
    { id: 85, cyrillic: "Сахалт төнхүү", latin: "Panurus biarmicus", mongolian: "ᠰᠠᠬᠠᠯᠲᠤ ᠲᠥᠩᠬᠦᠦ" },
    { id: 86, cyrillic: "Дорнын хулан жороо", latin: "Podoces hendersoni", mongolian: "ᠳᠣᠷᠣᠨ᠎ᠠ ᠶᠢᠨ ᠬᠤᠯᠠᠨ ᠵᠢᠷᠤᠭ᠎ᠠ" },
    { id: 87, cyrillic: "Монгол болжмор", latin: "Melanocorypha mongolica", mongolian: "ᠮᠣᠩᠭᠣᠯ ᠪᠣᠯᠵᠣᠮᠣᠷ" },
    { id: 88, cyrillic: "Зэгсний хөөндэй", latin: "Acrocephalus tangorum", mongolian: "ᠵᠡᢉᠡᠰᠦ ᢈᠦᢉᠡᠡᠳᠡᠢ" },
    { id: 89, cyrillic: "Алтан гургалдай", latin: "Luscinia sibilans", mongolian: "ᠠᠯᠲᠠᠨ ᠭᠣᠷᠭᠣᠣᠯᠳᠠᠢ" },
    { id: 90, cyrillic: "Цэнхэр хөөндэй", latin: "Monticola solitarius", mongolian: "ᠴᠡᠨᢉᢈᠡᠷ ᢈᠦᢉᠡᠡᠳᠡᠢ" },
    { id: 91, cyrillic: "Хонин тоодог", latin: "Tetrax tetrax", mongolian: "ᠬᠣᠨᠢᠨ ᠳᠣᠳᠣᠭ" },
    { id: 92, cyrillic: "Ногоон тоть / Ногоон хөх бух", latin: "Parus cyanus", mongolian: "ᠨᠣᠭᠣᠭᠠᠨ ᠲᠣᠲᠢ / ᠨᠣᠭᠣᠭᠠᠨ ᢈᠦᢈᠡ ᠪᠤᠬ᠎ᠠ" },
    { id: 93, cyrillic: "Хүрэн толгойт хөмрөг", latin: "Emberiza bruniceps", mongolian: "ᢈᠦᠷᠢᠨ ᠳᠣᠯᠣᠭᠠᠠᠳᠤ ᢈᠦᠮᠦᠷᠩ" },
    { id: 94, cyrillic: "Январ хөмрөг", latin: "Emberiza aureola", mongolian: "ᠶᠠᠨᠸᠠᠷ ᢈᠦᠮᠦᠷᠩ" },
    { id: 95, cyrillic: "Намгийн хөмрөг", latin: "Emberiza pallasi", mongolian: "ᠨᠠᠮᠤᠭ ᠤ᠋ᠨ ᢈᠦᠮᠣᠷᠩ" },
    { id: 96, cyrillic: "Говийн бор шувуу", latin: "Passer ammodendri", mongolian: "ᠭᠣᠪᠢ ᠶᠢᠨ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ" },
    { id: 97, cyrillic: "Загийн бор шувуу", latin: "Passer simplex", mongolian: "ᠵᠠᠭ ᠤ᠋ᠨ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ" },
    { id: 98, cyrillic: "Цагаан далавчит бор шувуу", latin: "Montifringilla nivalis", mongolian: "ᠴᠠᠭᠠᠨ ᠳᠠᠯᠠᠪᠴᠢᠲᠤ ᠪᠣᠷᠣ ᠰᠢᠪᠠᠭᠤ" },
    { id: 99, cyrillic: "Улаан хацарт өрөвтас", latin: "Nipponia nippon", mongolian: "ᠤᠯᠠᠭᠠᠨ ᠬᠠᠴᠠᠷᠲᠤ ᠦᠷᠪᠢᠳᠠᠰ" },
    { id: 100, cyrillic: "Гялаан өрөвтас", latin: "Ciconia ciconia", mongolian: "ᢉᠢᠯᠤᠭᠠᠨ ᠦᠷᠪᠢᠳᠠᠰ" },
    { id: 101, cyrillic: "Хөх дэглий", latin: "Ardea cinerea", mongolian: "ᢈᠦᢉᠡ ᠳᠡᢉᠡᠯᠡᠢ" },
    { id: 102, cyrillic: "Лууны шонхор", latin: "Falco columbarius", mongolian: "ᠯᠣᠣᠨ ᠤ᠋ ᠱᠣᠨᢉᠬᠣᠷ" },

    // Хуудас 10: Мөлхөгч болон хоёр нутагтан
    { id: 103, cyrillic: "Тэмээн сүүл могой", latin: "Eryx tataricus", mongolian: "ᠳᠡᠮᠡᢉᠡᠨ ᠰᠡᢉᠦᠯ ᠮᠣᠭᠠᠢ" },
    { id: 104, cyrillic: "Говийн махир хуруут гүрвэл", latin: "Alsophylax pipiens", mongolian: "ᠭᠣᠪᠢ ᠶᠢᠨ ᠮᠠᢈᠢᠷ ᠬᠤᠷᠤᠭᠤᠲᠤ ᢉᠦᠷᠪᠡᠯ" },
    { id: 105, cyrillic: "Толбот гүрвэл / Могой гүрвэл", latin: "Eremias argus", mongolian: "ᠲᠣᠯᠪᠣᠲᠤ ᢉᠦᠷᠪᠡᠯ / ᠮᠣᠭᠠᠢ ᢉᠦᠷᠪᠡᠯ" },
    { id: 106, cyrillic: "Нарийн могой", latin: "Elaphe dione", mongolian: "ᠨᠠᠷᠢᠨ ᠮᠣᠭᠠᠢ" },
    { id: 107, cyrillic: "Сибирийн мэлхий", latin: "Rana amurensis", mongolian: "ᠰᠢᠪᠢᠷᠤ᠋ᠨ ᠮᠡᠨᠡᢈᠡᠢ" },
    { id: 108, cyrillic: "Дорнодын мэлхий / Шивэр гүлмэр", latin: "Salamandrella keyserlingii", mongolian: "ᠳᠣᠷᠣᠨᠠᠳᠤ ᠶᠢᠨ ᠮᠡᠨᠡᢈᠡᠢ / ᠰᠢᠪᠡᠷ ᢉᠦᠯᠮᠡᠷ" },

    // Хуудас 11: Загаснууд
    { id: 109, cyrillic: "Тул", latin: "Hucho taimen", mongolian: "ᠲᠤᠯᠤ" },
    { id: 110, cyrillic: "Сибирийн хилэм", latin: "Acipenser baerii", mongolian: "ᠰᠢᠪᠢᠷ ᠤ᠋ᠨ ᢈᠢᠯᠢᠮ᠎ᠡ" },
    { id: 111, cyrillic: "Алтайн сугас", latin: "Oreoleuciscus potanini", mongolian: "ᠠᠯᠲᠠᠢ ᠶᠢᠨ ᠰᠤᠭᠤᠰᠤ" },
    { id: 112, cyrillic: "Амарын хилэм", latin: "Acipenser schrenckii", mongolian: "ᠠᠮᠣᠷ ᠤ᠋ᠨ ᢈᠢᠯᠢᠮ᠎ᠡ" },
    { id: 113, cyrillic: "Зэвэг", latin: "Brachymystax lenok", mongolian: "ᠵᠢᠪᠡᢉᠡ" },
    { id: 114, cyrillic: "Цагаан хадар", latin: "Thymallus arcticus", mongolian: "ᠴᠠᠭᠠᠨ ᠬᠡᠳᠡᠷ᠎ᠡ" },
    { id: 115, cyrillic: "Амарын цулбуурт", latin: "Silurus asotus", mongolian: "ᠠᠮᠣᠷ ᠤ᠋ᠨ ᠴᠤᠯᠪᠤᠭᠤᠷᠲᠤ" }
];

// Хүснэгтийг ачаалах болон тоог гаргах
function initApp() {
    const tbody = document.getElementById('animalTableBody');
    document.getElementById('totalCount').innerText = animalsData.length;
    
    tbody.innerHTML = "";
    animalsData.forEach(item => {
        const row = `<tr>
            <td>${item.id}</td>
            <td><b>${item.cyrillic}</b></td>
            <td><em>${item.latin}</em></td>
            <td class="mongolian-font">${item.mongolian}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

// Хайлт болон хөрвүүлэгч функц
document.getElementById('cyrillicInput').addEventListener('input', function() {
    const query = this.value.trim().toLowerCase();
    const outputBox = document.getElementById('mongolianOutput');
    
    if (query === "") {
        outputBox.value = "";
        return;
    }

    const found = animalsData.find(item => item.cyrillic.toLowerCase().includes(query));
    
    if (found) {
        outputBox.value = found.mongolian;
    } else {
        outputBox.value = "Жагсаалтад олдсонгүй.";
    }
});

const themeBtn = document.getElementById('themeToggleBtn');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-pink-theme');
  const isDark = document.body.classList.contains('dark-pink-theme');
  themeBtn.textContent = isDark ? '☀️ Light Pink' : '🌙 Dark Pink';
});

window.onload = initApp;