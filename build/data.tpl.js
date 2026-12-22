/* Dashad Group · agent portal data. Units come from the developer's price lists (build/make_units.py → build_data.py); texts are edited here. */
window.CC = {
  updated: '__UPDATED__',
  /* Google Apps Script web-app URL (see backend/SETUP.md). */
  api: '',
  company: {
    name: 'Dashad Group',
    tag: 'Застройщик Северного Кипра · Trust, Invest, Win',
    phones: [['+90 533 828 80 28', 'офис продаж'], ['+90 533 828 38 28', 'Burcu Ölmez, директор по продажам'], ['+90 533 828 47 28', 'Amir Beheshti, международный отдел']],
    emails: ['info@dashadgroup.com'],
    address: 'Gazimağusa–Karpaz Anayolu, Йени Богазичи, Северный Кипр',
    site: 'https://dashad.co',
    drive: ''
  },

  /* Payment presets. Sources: the payment-plan PDFs on the Dashad Drive (Selaron, Richmond Park).
     dep — deposit in £, depPct — deposit in % of the price, pd — the developer's discount for the plan in %, rent — rental guarantee [% a year, years]. */
  plans: [
    {id:'s1', n:'План 1 · 35% + до и после ключей', t:'Депозит 5% и ещё 30% в течение месяца · 35% платежами до передачи ключей (декабрь 2027) · 30% платежами 20 месяцев после ключей',
     p:{depPct:5, down:35, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:35, after:20}},
    {id:'s2', n:'План 2 · 65% до ключей, скидка 5%', t:'Скидка 5% · депозит 5% и ещё 30% в течение месяца · 65% платежами до передачи ключей (декабрь 2027)',
     p:{pd:5, depPct:5, down:35, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:65, after:0}},
    {id:'s3', n:'План 3 · 50% + 20% + 30% после, скидка 5%', t:'Скидка 5% · депозит 5% и ещё 45% в течение месяца · 20% платежами до ключей · 30% платежами 12 месяцев после ключей',
     p:{pd:5, depPct:5, down:50, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:20, after:12}},
    {id:'s4', n:'План 4 · аренда 7% на 3 года', t:'Гарантия аренды 7% в год на 3 года · депозит 5% и ещё 35% в течение месяца · 60% платежами до передачи ключей',
     p:{depPct:5, down:40, downN:1, downIn:1, n:0, every:1, keys:1, keysShare:60, after:0}, rent:[7, 3]},
    {id:'s5', n:'План 5 · 100%, скидка 12,5%', t:'Скидка 12,5% при полной оплате · гарантия аренды 7% в год на 4 года',
     p:{pd:12.5, depPct:5, down:100, downIn:0, n:0, every:1, keys:0, after:0}, rent:[7, 4]},
    {id:'r1', n:'70% + 12 месяцев, скидка 10%', t:'Скидка 10% · депозит 5% и ещё 65% в течение месяца · 30% равными платежами 12 месяцев',
     p:{pd:10, depPct:5, down:70, downN:1, downIn:1, n:12, every:1, keys:0, after:0}},
    {id:'r2', n:'100% · аренда 6% на 2 года', t:'Полная оплата · гарантия аренды 6% в год на 2 года',
     p:{depPct:5, down:100, downIn:0, n:0, every:1, keys:0, after:0}, rent:[6, 2]},
    {id:'cash', n:'100% оплата', t:'Депозит 5%, остаток в течение месяца',
     p:{depPct:5, down:100, downIn:1, n:0, every:1, keys:0, after:0}},
    {id:'own', n:'Своя рассрочка', t:'Любой первый взнос, срок и периодичность — после согласования с застройщиком',
     p:{depPct:5, down:50, downIn:1, n:18, every:1, keys:0, after:0}}
  ],

  /* Costs on top of the price (Northern Cyprus purchase costs; amounts are estimates to confirm with the lawyer). */
  extras: [
    {id:'vat', n:'НДС (VAT)', pct:5, when:'до передачи ключей', only:['sel', 'rp']},
    {id:'stamp', n:'Гербовый сбор (stamp duty)', pct:0.5, when:'в течение 21 дня после подписания договора'},
    {id:'title', n:'Переоформление титула (title deed)', pct:4, pct2:5.5, until:'05.01.2027', when:'при переоформлении титула, по ставке на эту дату'},
    {id:'lawyer', n:'Юрист', gbp:2000, when:'до подписания договора'}
  ],

  projects: [
  {
    id:'sel', name:'Selaron Residence', sub:'Квартиры и лофты у пляжа', place:'Long Beach, Искеле', short:'Selaron',
    status:'Сдача: декабрь 2027', keys:'2027-12', priceDate:'14.11.2026', plans:['s1', 's2', 's3', 's4', 's5', 'own'],
    hero:'sel-hero', logo:'sel',
    lead:'48 квартир в двух блоках в 500 метрах от песчаного пляжа Long Beach: студии и квартиры с садом у бассейна и лофты-триплексы со своей крышей-террасой.',
    about:[
      'Selaron Residence стоит в районе Long Beach, в 500 метрах от песчаного пляжа и в 50 метрах от леса Long Beach. 48 квартир в двух блоках, A и B.',
      'На цокольном этаже — студии и квартиры 1+1 и 2+1 с садом у бассейна. Выше — лофты-триплексы 1+1, 2+1 и 3+1 с лестницей на собственную крышу-террасу с видом на море.',
      'В комплексе крытый и открытый бассейны, SPA, фитнес, кафе и детский клуб. Сдача ключей — декабрь 2027.'
    ],
    facts:[['48','квартир в 2 блоках'],['500 м','до песчаного пляжа'],['Декабрь 2027','сдача ключей'],['до 12,5%','скидка при 100% оплате']],
    amen:['Крытый и открытый бассейны','Детские бассейны','SPA-центр','Джакузи на крышах лофтов','Фитнес-зал','Кафе и рестораны на территории','Детский клуб и площадка','Шаттл до пляжа','Охрана 24/7','Парковка'],
    inv:[['Гарантия аренды 7%','на 3 или 4 года по планам 4 и 5'],['Скидка до 12,5%','при полной оплате'],['Рассрочка после ключей','30% платежами 20 месяцев после сдачи'],['Лофты с крышей','своя терраса на крыше до 66 м² с видом на море']],
    loc:[['Пляж Long Beach', 2], ['Банк и банкоматы', 2], ['АЗС и супермаркеты', 3], ['Античный город Саламис', 5], ['Колледж и школы', 5], ['Центр Фамагусты', 7], ['Аэропорт Эрджан', 40]],
    gallery:['sel-hero','sel-pool','sel-gate','sel-roof','sel-loft','sel-living','sel-kitchen','sel-bed','sel-indoor','sel-spa','sel-cafe','sel-aerial','sel-top','sel-street'],
    masterplan:'sel-loc', mapNote:'Расположение комплекса в районе Long Beach.',
    folder:'https://drive.google.com/drive/folders/1iN7W5sc0jJt2rJ-lcWmHYXtji2VqWg--',
    docs:[['Брошюра (RU)','https://drive.google.com/file/d/1MIQFRyYu3cAYA_F-I8nzMWnKKrz-8Q5m/view'],['Брошюра (EN)','https://drive.google.com/file/d/1dbfUS6O0mp5BX4k1zD6tdBKqrMHc5RcH/view'],['Прайс-лист','https://drive.google.com/file/d/1K1iXDf7aI_Dvr4bVLuk3nefyjq-j0NTV/view'],['Планы оплаты','https://drive.google.com/file/d/1pUuIQoqk3QIr4AokmyFDaLQWzIxwkUw9/view'],['Планировки (PDF)','https://drive.google.com/file/d/16oMZZ2ldVUO_EQEGk0EyYA8v8k2qt7kn/view'],['Планировки 2D и 3D','https://drive.google.com/drive/folders/11r-YwTD2DhZHhGGHF6ZHkryKHWd2u2PJ'],['Рендеры фасадов','https://drive.google.com/drive/folders/1iN7W5sc0jJt2rJ-lcWmHYXtji2VqWg--'],['Рендеры инфраструктуры','https://drive.google.com/drive/folders/13Pn-FsdJGQZGOD1OheJ_qj8QmqEKS28U'],['Интерьеры лофтов','https://drive.google.com/drive/folders/1vWvEPpxldXiAnduPwX3fDQgHBaP2MBXE'],['Интерьеры квартир','https://drive.google.com/drive/folders/1H23dcT8SSHf4BnctZiUidOr2xcVyxQjh'],['Видео проекта','https://drive.google.com/drive/folders/1-1LtXUR638RxfHMcLznerlkh2Am5s7m8'],['Видео локации','https://drive.google.com/file/d/1niHrgEIMahV7RDcU574sFYXhzXdHuo05/view'],['Ход строительства','https://drive.google.com/drive/folders/16ipFPGITtcNWTSKOVoATvEEBk3VDxls0']],
    types:[
      {id:'st', name:'Студия с садом', cat:'Студия, цокольный этаж с садом', blocks:'Блоки A и B',
       desc:'Студия 57 м²: 36 м² внутри и 18 м² сада с террасой у бассейна.',
       feat:['57 м² общая, 36 м² внутри','Сад и терраса 18 м²','Выход к бассейну'],
       ext:['sel-pool','sel-gate','sel-street'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p36.jpg','Студия, планировка']]},
      {id:'g11', name:'Квартира 1+1 с садом', cat:'1+1, цокольный этаж с садом', blocks:'Блоки A и B',
       desc:'Квартира 1+1: всего 99 м², из них 58 м² внутри и 35 м² сада с террасой у бассейна.',
       feat:['99 м² общая, 58 м² внутри','Сад и терраса 35 м²','Отдельная спальня','Выход к бассейну'],
       ext:['sel-pool','sel-pool2','sel-gate'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p37.jpg','Квартира 1+1, планировка']]},
      {id:'g21', name:'Квартира 2+1 с садом', cat:'2+1, цокольный этаж с садом', blocks:'Блоки A и B',
       desc:'Квартира 2+1: всего 110 м², из них 73 м² внутри и 25 м² сада с террасой у бассейна.',
       feat:['110 м² общая, 73 м² внутри','Сад и терраса 25 м²','Две спальни'],
       ext:['sel-pool2','sel-pool','sel-street'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p38.jpg','Квартира 2+1, планировка']]},
      {id:'l11', name:'Лофт-триплекс 1+1', cat:'1+1, три уровня с террасой на крыше', blocks:'Блоки A и B',
       desc:'Лофт 1+1: всего 101 м², из них 68 м² на этаже и мезонине и своя терраса на крыше 30 м² с видом на море.',
       feat:['101 м² общая, 68 м² внутри','Терраса на крыше 30 м²','Мезонин'],
       ext:['sel-loft','sel-roof','sel-top'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p39.jpg','Лофт 1+1, планировка']]},
      {id:'l21', name:'Лофт-триплекс 2+1', cat:'2+1, три уровня с террасой на крыше', blocks:'Блоки A и B',
       desc:'Лофт 2+1: всего 163 м², из них 106 м² внутри, балкон 8 м² и своя терраса на крыше 42 м².',
       feat:['163 м² общая, 106 м² внутри','Терраса на крыше 42 м²','Балкон 8 м²','Две спальни'],
       ext:['sel-roof2','sel-loft','sel-top'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p40.jpg','Лофт 2+1, планировка']]},
      {id:'lp21', name:'Лофт Premium 2+1', cat:'2+1, три уровня с большой крышей', blocks:'Блоки A и B',
       desc:'Лофт Premium 2+1: всего 197 м², из них 132 м² внутри и терраса на крыше 65 м² с джакузи и видом на море.',
       feat:['197 м² общая, 132 м² внутри','Терраса на крыше 65 м²','Две спальни'],
       ext:['sel-roof','sel-roof2','sel-aerial'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p41.jpg','Лофт Premium 2+1, планировка']]},
      {id:'l31', name:'Лофт-триплекс 3+1', cat:'3+1, три уровня с террасой на крыше', blocks:'Блоки A и B',
       desc:'Лофт 3+1: всего 225 м², из них 125 м² внутри, балкон 20 м² и терраса на крыше 66 м².',
       feat:['225 м² общая, 125 м² внутри','Терраса на крыше 66 м²','Балкон 20 м²','Три спальни'],
       ext:['sel-hero','sel-roof','sel-top'], int:['sel-living','sel-kitchen','sel-bed'], plans:[['img/kp/sel-p42.jpg','Лофт 3+1, планировка']]}
    ],
    units:__SEL__
  },
  {
    id:'rp', name:'Richmond Park', sub:'Виллы с бассейнами', place:'Йени Богазичи, Фамагуста', short:'Richmond Park',
    status:'Готово к заселению', keys:'', priceDate:'13.08.2026', plans:['r1', 'r2', 'own'],
    hero:'rp-pool', logo:'', resale:true,
    lead:'Бутик-коллекция из 10 отдельных вилл в средиземноморском стиле: у каждой свой бассейн, сад и летняя кухня. Проект построен, ключи сразу.',
    about:[
      'Richmond Park — 10 отдельно стоящих вилл и один блок из 6 квартир в Йени Богазичи. Виллы спланированы так, что ни одна не смотрит на соседа.',
      'Дуплексы 3+1 и 4+1 и бунгало 3+1 с высокими потолками на участках 300–408 м². У каждой виллы бассейн, сад, летняя кухня, барбекю и парковка под перголой.',
      'До песчаных пляжей Йени Богазичи около километра, до Саламиса 3 минуты, до Фамагусты 5 минут. Гарантия застройщика 5 лет.'
    ],
    facts:[['10','отдельных вилл'],['Ключи сразу','проект построен'],['10%','скидка по плану 1'],['6% × 2 года','гарантия аренды при 100% оплате']],
    amen:['Собственный бассейн 7×3 или 8×4 м','Сад и ландшафтный дизайн','Летняя кухня и барбекю','Камин в саду','Парковка под перголой','Кухня с островом','VRF-кондиционирование','Гарантия 5 лет'],
    inv:[['Ключи сразу','можно сдавать в аренду с первого месяца'],['Скидка 10%','по плану 70% + 12 месяцев'],['Гарантия аренды 6%','на 2 года при 100% оплате'],['Приватность','виллы не смотрят друг на друга']],
    loc:[['АЗС, магазины, рестораны', 2], ['Пляжи Йени Богазичи', 2], ['Колледж и школы', 3], ['Античный город Саламис', 3], ['Центр Фамагусты', 5], ['Аэропорт Эрджан', 40]],
    gallery:['rp-pool','rp-hero','rp-reflect','rp-sunset','rp-aerial','rp-aerial2','rp-dining','rp-living','rp-bed','rp-bung','rp-path','rp-night','rp-site'],
    masterplan:'rp-site', mapNote:'Участок комплекса.',
    folder:'https://drive.google.com/drive/folders/1E5qM5w6_LdycVyHRUYenqMWOkkH4Qpfk',
    docs:[['Брошюра (RU)','https://drive.google.com/file/d/1cGp88Tx-wVJydoZ2CnjwkR-GTVV5BPpH/view'],['Брошюра (EN)','https://drive.google.com/file/d/1MFRdgIQ89RIkF86vh3m5ckwlqteGSwto/view'],['Прайс-лист','https://drive.google.com/file/d/1SQ0mzh3NcDGtBLMG4EbVvWJ9dH-Ogb5m/view'],['Планы оплаты','https://drive.google.com/file/d/1cAgKTCD2k_RERj2ATDXrWwV4JjmNtL61/view'],['Генплан','https://drive.google.com/file/d/118Pa3ICP9c4reeKyYE3PZOFAxoWmvfdO/view'],['Планировки 2D и 3D','https://drive.google.com/drive/folders/1i5QWPUGats-Z-DmUiuYd4Nc7DwZuwyWo'],['Реальные фото','https://drive.google.com/drive/folders/1E5qM5w6_LdycVyHRUYenqMWOkkH4Qpfk'],['Видео','https://drive.google.com/drive/folders/1ziETa_DMaUCx4gP_AaAgqanVSi8k6rP1'],['Видео локации','https://drive.google.com/file/d/14FiUraAvO1zhFev9cyHOCpi1E0RqXJyK/view']],
    types:[
      {id:'a', name:'Вилла 4+1 Type A', cat:'Дуплекс 4+1 с бассейном', blocks:'Виллы 3, 5, 6',
       desc:'Отдельная вилла-дуплекс 4+1: 293 м², из них 240 м² закрытых, частично крытый балкон 34 м², участок около 400 м², свой бассейн 8×4 м.',
       feat:['293 м² общая','Участок около 400 м²','Свой бассейн','Парковка под перголой'],
       ext:['rp-pool','rp-reflect','rp-sunset'], int:['rp-living','rp-kitchen','rp-bed','rp-dining'], plans:[['img/kp/rp-p31.jpg','Type A, первый этаж'],['img/kp/rp-p32.jpg','Type A, второй этаж']]},
      {id:'b', name:'Бунгало 3+1 Type B', cat:'Одноэтажная вилла 3+1 с бассейном', blocks:'Виллы 4, 7, 8',
       desc:'Одноэтажная вилла 3+1 с высокими потолками: 200 м², из них 165 м² закрытых, балкон 15 м², участок около 400 м², свой бассейн.',
       feat:['200 м² общая','Высокие потолки','Участок около 400 м²','Свой бассейн'],
       ext:['rp-bung','rp-path','rp-night'], int:['rp-living2','rp-kitchen','rp-bed'], plans:[['img/kp/rp-p42.jpg','Type B, планировка']]},
      {id:'c', name:'Вилла 3+1 Type C', cat:'Дуплекс 3+1 с бассейном', blocks:'Виллы 1, 2, 9, 10',
       desc:'Отдельная вилла-дуплекс 3+1: 216–220 м², частично крытый балкон 14 м², участок 300 м², свой бассейн 7×3 м.',
       feat:['219 м² общая','Участок 300 м²','Свой бассейн','Летняя кухня'],
       ext:['rp-hero','rp-villa','rp-aerial'], int:['rp-living','rp-dining','rp-bed'], plans:[['img/kp/rp-p56.jpg','Type C, первый этаж'],['img/kp/rp-p57.jpg','Type C, второй этаж']]}
    ],
    units:__RP__
  },
  {
    id:'gl', name:'Golden Life Residence', sub:'Бутик-дом в центре Фамагусты', place:'Центр Фамагусты', short:'Golden Life',
    status:'Сдан в декабре 2020', keys:'', priceDate:'', plans:['cash', 'own'],
    hero:'gl-ext', logo:'', resale:true,
    lead:'Сданный бутик-дом с мраморной отделкой: 12 квартир 2+1 и 2 пентхауса, по три квартиры на этаже. Рядом университеты, спрос на аренду круглый год.',
    about:[
      'Golden Life Residence — бутик-дом Dashad Group в центре Фамагусты, сданный в конце 2020 года. 12 квартир 2+1 около 95 м² и 2 пентхауса, всего по три квартиры на этаже.',
      'Натуральный мрамор в квартирах и лобби, панорамные окна, композитный фасад, лифт KONE и своё парковочное место у каждой квартиры.',
      'Наличие и цену уточняйте в отделе продаж Dashad Group и впишите цену в калькулятор вручную.'
    ],
    facts:[['14','квартир: 12 × 2+1 и 2 пентхауса'],['95 м²','квартира 2+1'],['3 на этаже','тишина и приватность'],['5 минут','пешком до университетов']],
    amen:['Лобби из мрамора','Лифт KONE','Резервный генератор','Натуральный мрамор в квартирах','Окна в пол','Автоматические ворота','Своё парковочное место','Видеонаблюдение'],
    inv:[['Готовое жильё','можно заселяться и сдавать сразу'],['Университеты рядом','стабильный спрос на аренду'],['Центр города','магазины, больница и кафе в 2–4 минутах']],
    loc:[['Супермаркеты и магазины', 2], ['Больница, школа, детсад', 3], ['Кафе и рестораны', 4], ['Университеты', 5], ['Аэропорт Эрджан', 45]],
    gallery:['gl-ext','gl-aerial','gl-street','gl-entry','gl-lobby','gl-marble','gl-living','gl-living2','gl-terrace','gl-lift'],
    folder:'https://drive.google.com/drive/folders/1-8Bdknv8jqeSCSN9E-hmHliRlZZqc1OC',
    docs:[['Реальные фото','https://drive.google.com/drive/folders/1-8Bdknv8jqeSCSN9E-hmHliRlZZqc1OC'],['Шоу-квартира','https://drive.google.com/drive/folders/1-G-oeQLqaJUtQMHLRcHB3qxQTKVYN8_4'],['Видео фасада','https://drive.google.com/file/d/1iCSfkxdEyjm6Q51udI7TCV4DUXPyybXB/view'],['Видео квартиры 2+1','https://drive.google.com/file/d/1uK_b9YXHQgytbgQHnGbrw-SX-tHw2pCp/view'],['Видео пентхауса','https://drive.google.com/file/d/1IlxZCQYc8fNniRBPIhU9sGrMGkV3eWMX/view'],['Страница проекта на dashad.co','https://dashad.co/ru/golden-life-severnyi-kipr/']],
    types:[
      {id:'a21', name:'Квартира 2+1', cat:'2+1 с мраморной отделкой', blocks:'Этажи 1–4',
       desc:'Квартира 2+1 около 95 м² с натуральным мрамором, окнами в пол и своим парковочным местом.',
       feat:['Около 95 м²','Две спальни','Мраморная отделка','Своё парковочное место'],
       ext:['gl-ext','gl-street','gl-entry'], int:[], real:['gl-living','gl-living2','gl-marble','gl-lobby'], realNote:'Квартира и лобби сегодня', plans:[]},
      {id:'ph', name:'Пентхаус', cat:'Пентхаус с террасой', blocks:'Последний этаж',
       desc:'Пентхаус на последнем этаже с большой террасой. Площадь и цену уточняйте в отделе продаж.',
       feat:['Терраса','Последний этаж','Мраморная отделка'],
       ext:['gl-ext','gl-aerial','gl-street'], int:[], real:['gl-terrace','gl-living2','gl-marble'], realNote:'Пентхаус сегодня', plans:[]}
    ],
    units:__GL__
  }
  ]
};
