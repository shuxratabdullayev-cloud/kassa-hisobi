const chartOfAccounts = [
    // 1000 - ASOSIY VOSITALAR
    { code: '0110', name: 'Yer' },
    { code: '0120', name: 'Binolar, inshootlar va o\'tkazgich qurilmalar' },
    { code: '0130', name: 'Mashinalar va asbob-uskunalar' },
    { code: '0140', name: 'Mebel va ofis jihozlari' },
    { code: '0150', name: 'Kompyuter jihozlari va hisoblash texnikasi' },
    { code: '0160', name: 'Transport vositalari' },

    // 1000 - MATERIALLAR
    { code: '1010', name: 'Xom ashyo va materiallar' },
    { code: '1020', name: 'Sotib olingan yarim tayyor mahsulotlar' },
    { code: '1030', name: 'Yoqilg\'i' },
    { code: '1040', name: 'Ehtiyot qismlar' },
    { code: '1050', name: 'Qurilish materiallari' },
    { code: '1090', name: 'Boshqa materiallar' },

    // 2000 - ASOSIY ISHLAB CHIQARISH
    { code: '2010', name: 'Asosiy ishlab chiqarish' },
    { code: '2310', name: 'Yordamchi ishlab chiqarish' },
    { code: '2810', name: 'Ombordagi tayyor mahsulotlar' },
    { code: '2910', name: 'Tovarlar' },

    // 4000 - OLINADIGAN HISOBVARAKLAR (DEBITORLAR)
    { code: '4010', name: 'Xaridorlar va buyurtmachilardan olinadigan schyotlar' },
    { code: '4110', name: 'Ajratilgan bo\'linmalaridan olinadigan schyotlar' },
    { code: '4210', name: 'Xodimlarga berilgan bo\'naklar (avanslar)' },
    { code: '4310', name: 'Mollarni yetkazib beruvchilar va pudratchilarga berilgan bo\'naklar' },
    { code: '4410', name: 'Byudjetga bo\'nak to\'lovlari' },
    { code: '4510', name: 'Maqsadli davlat jamg\'armalari bo\'yicha bo\'nak to\'lovlari' },
    { code: '4610', name: 'Ta\'sischilarning ustav kapitaliga ulushlari bo\'yicha qarzi' },
    { code: '4710', name: 'Xodimlar bilan boshqa operatsiyalar (qarzlar)' },
    { code: '4810', name: 'Turli debitorlar bilan hisob-kitoblar' },

    // 5000 - PUL MABLAG'LARI
    { code: '5010', name: 'Milliy valyutadagi pul mablag\'lari (Kassa)' },
    { code: '5020', name: 'Chet el valyutasidagi pul mablag\'lari (Kassa)' },
    { code: '5110', name: 'Hisob-kitob schyoti' },
    { code: '5210', name: 'Chet el valyutasidagi valyuta schyotlari' },
    { code: '5510', name: 'Akkreditivlar' },
    { code: '5530', name: 'Boshqa maxsus schyotlar' },
    { code: '5610', name: 'Pul ekvivalentlari (transfertlar)' },
    { code: '5710', name: 'Yo\'ldagi pul o\'tkazmalari' },

    // 6000 - JORIY MAJBURIYATLAR (KREDITORLAR)
    { code: '6010', name: 'Mollarni yetkazib beruvchilar va pudratchilarga to\'lanadigan schyotlar' },
    { code: '6110', name: 'Ajratilgan bo\'linmalarga to\'lanadigan schyotlar' },
    { code: '6210', name: 'Oldindan olingan to\'lovlar (avanslar)' },
    { code: '6310', name: 'Byudjetga to\'lovlar bo\'yicha qarz' },
    { code: '6410', name: 'Sug\'urta va pensiya jamg\'armasiga to\'lovlar bo\'yicha qarz' },
    { code: '6510', name: 'Mehnat haqi bo\'yicha xodimlar oldidagi qarz' },
    { code: '6610', name: 'Ta\'sischilarga to\'lanadigan dividendlar bo\'yicha qarz' },
    { code: '6710', name: 'Xodimlar bilan boshqa operatsiyalar bo\'yicha hisob-kitoblar' },
    { code: '6810', name: 'Qisqa muddatli bank kreditlari' },
    { code: '6910', name: 'Turli kreditorlar bilan hisob-kitoblar' },

    // 8000 - HUSUSIY KAPITAL
    { code: '8330', name: 'To\'langan ustav kapitali' },
    { code: '8710', name: 'Taqsimlanmagan foyda (Qoplanmagan zarar)' },

    // 9000 - DAROMADLAR VA XARAJATLAR
    { code: '9010', name: 'Mahsulotlarni sotishdan tushgan tushum' },
    { code: '9020', name: 'Tovarlarni sotishdan tushgan tushum' },
    { code: '9030', name: 'Xizmatlar ko\'rsatishdan tushgan tushum' },
    { code: '9110', name: 'Sotilgan mahsulotlarning tannarxi' },
    { code: '9410', name: 'Sotish xarajatlari' },
    { code: '9420', name: 'Ma\'muriy xarajatlar' },
    { code: '9430', name: 'Boshqa operatsion xarajatlar' },
    { code: '9540', name: 'Valyuta kurslari farqidan daromadlar' },
    { code: '9620', name: 'Valyuta kurslari farqidan zararlar' }
];
