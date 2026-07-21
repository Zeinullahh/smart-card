// i18n dictionaries for SMARTCARD.kz (RU / KZ).
// `ru` strings mirror the hardcoded copy in the section components verbatim.
// `kz` strings reuse the official Kazakh wording from https://smartcard.kz/kz
// where available, translated naturally otherwise.
//
// Notes for consumers:
// - `footer.copyright` contains a `{year}` placeholder — render as
//   `t.footer.copyright.replace("{year}", String(new Date().getFullYear()))`.
// - Brand names (SMARTCARD, BI GROUP, VILED, JUSAN, British American Tobacco),
//   card design names (Aurora, Echo, Meridian, Nexus, Prism, Volt) and
//   mailer@smartcard.kz stay in Latin and are identical in both languages.

export type Lang = "ru" | "kz";

export type Dictionary = {
  navbar: {
    links: {
      features: string;
      benefits: string;
      clients: string;
      products: string;
      gallery: string;
      contacts: string;
    };
    order: string;
    themeToLight: string;
    themeToDark: string;
    lightTheme: string;
    darkTheme: string;
    soundOn: string;
    soundOff: string;
    soundMuted: string;
    soundUnmuted: string;
    openMenu: string;
    langToggle: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    cardAltAurora: string;
    cardAltNexus: string;
    cardAltPrism: string;
  };
  whatItIs: {
    title: string;
    subtitle: string;
    items: {
      photo: string;
      phones: string;
      messengers: string;
      socials: string;
      activity: string;
      presentations: string;
      address: string;
    };
    features: {
      responsive: { title: string; description: string };
      instantShare: { title: string; description: string };
      stats: { title: string; description: string };
    };
    imageAlt: string;
  };
  benefits: {
    title: string;
    subtitle: string;
    items: {
      price: { title: string; description: string };
      noSubscription: { title: string; description: string };
      freeDelivery: { title: string; description: string };
      freeDesign: { title: string; description: string };
      security: { title: string; description: string };
    };
  };
  whyChooseUs: {
    title: string;
    paragraph1: string;
    paragraph2: string;
    partners: {
      biGroup: { name: string; note: string };
      viled: { name: string; note: string };
      jusan: { name: string; note: string };
      bat: { name: string; note: string };
    };
  };
  products: {
    title: string;
    subtitle: string;
    items: {
      sticker: { title: string; description: string };
      keychain: { title: string; description: string };
      nfcCard: { title: string; description: string };
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    cards: {
      aurora: { name: string; alt: string; caption: string };
      echo: { name: string; alt: string; caption: string };
      meridian: { name: string; alt: string; caption: string };
      nexus: { name: string; alt: string; caption: string };
      prism: { name: string; alt: string; caption: string };
      volt: { name: string; alt: string; caption: string };
    };
  };
  missionVision: {
    mission: { label: string; title: string; text: string };
    vision: { label: string; title: string; text: string };
  };
  closingCta: {
    title: string;
    text: string;
    namePlaceholder: string;
    contactPlaceholder: string;
    questionPlaceholder: string;
    submit: string;
  };
  footer: {
    tagline: string;
    contactsHeading: string;
    emailLabel: string;
    navHeading: string;
    links: {
      features: string;
      benefits: string;
      clients: string;
      contacts: string;
    };
    copyright: string;
  };
};

export const dictionaries: Record<Lang, Dictionary> = {
  ru: {
    navbar: {
      links: {
        features: "Возможности",
        benefits: "Преимущества",
        clients: "Клиенты",
        products: "Продукты",
        gallery: "Галерея",
        contacts: "Контакты",
      },
      order: "Заказать",
      themeToLight: "Переключить на светлую тему",
      themeToDark: "Переключить на тёмную тему",
      lightTheme: "Светлая тема",
      darkTheme: "Тёмная тема",
      soundOn: "Включить звук видео",
      soundOff: "Выключить звук видео",
      soundMuted: "Звук выключен",
      soundUnmuted: "Звук включён",
      openMenu: "Открыть меню",
      langToggle: "Выбор языка",
    },
    hero: {
      eyebrow: "Электронные визитки · NFC / QR · Казахстан",
      title: "Твоя визитка. Одно касание.",
      subtitle: "NFC и QR. Apple Wallet и Google Wallet.",
      cta: "Заказать",
      cardAltAurora: "Электронная визитка Aurora",
      cardAltNexus: "Электронная визитка Nexus",
      cardAltPrism: "Электронная визитка Prism",
    },
    whatItIs: {
      title: "Всё о вас на одной странице",
      subtitle: "Всё, чем вы делитесь, — на одной странице.",
      items: {
        photo: "Ваше фото",
        phones: "Номера телефонов",
        messengers: "Мессенджеры",
        socials: "Профили в соцсетях",
        activity: "Описание деятельности",
        presentations: "Презентации",
        address: "Адрес с QR-кодом и ссылкой",
      },
      features: {
        responsive: {
          title: "Работает на любом экране",
          description: "100% адаптивна под компьютер, планшет и телефон.",
        },
        instantShare: {
          title: "Мгновенный обмен",
          description: "Делитесь касанием, сканированием или ссылкой.",
        },
        stats: {
          title: "Статистика посещений",
          description: "Полная статистика посещений вашей страницы.",
        },
      },
      imageAlt: "Цифровой профиль SMARTCARD на телефоне",
    },
    benefits: {
      title: "Преимущества SMARTCARD",
      subtitle: "Премиальный сервис без премиальной цены.",
      items: {
        price: {
          title: "Гарантия лучшей цены",
          description:
            "Цена ниже любого аналога — за счёт собственной типографии.",
        },
        noSubscription: {
          title: "Без абонентской платы",
          description: "Оплатите один раз — пользуйтесь без ограничений.",
        },
        freeDelivery: {
          title: "Бесплатная доставка",
          description: "Доставим в любую точку страны за свой счёт.",
        },
        freeDesign: {
          title: "Бесплатный индивидуальный дизайн",
          description:
            "Макет карты и дизайн страницы согласуем с вами.",
        },
        security: {
          title: "Безопасность",
          description:
            "Данные надёжно хранятся в дата-центре Казахстана.",
        },
      },
    },
    whyChooseUs: {
      title: "Почему выбирают нас",
      paragraph1:
        "SMARTCARD — абсолютный лидер электронных визиток в Казахстане.",
      paragraph2:
        "Наши партнёры — ведущие компании Казахстана.",
      partners: {
        biGroup: {
          name: "BI Group",
          note: "Поставщик карт для строительного гиганта.",
        },
        viled: {
          name: "VILED",
          note: "Индивидуальный дизайн и система управления картами.",
        },
        jusan: {
          name: "JUSAN",
          note: "Индивидуальный дизайн для топ-менеджеров банка.",
        },
        bat: {
          name: "British American Tobacco",
          note: "Маркетинговая аналитика продаж устройств для нагревания табака.",
        },
      },
    },
    products: {
      title: "Наши продукты",
      subtitle: "Делитесь контактами — одним касанием.",
      items: {
        sticker: {
          title: "Умная наклейка",
          description:
            "NFC-наклейка превращает любую поверхность в точку контакта.",
        },
        keychain: {
          title: "Умный брелок",
          description:
            "NFC-брелок: ваши контакты всегда под рукой.",
        },
        nfcCard: {
          title: "NFC-визитка",
          description:
            "NFC и QR. Свой дизайн. Без подписки.",
        },
      },
    },
    gallery: {
      title: "Дизайн, который запоминается",
      subtitle:
        "Каждая карта создаётся под ваш бренд.",
      cards: {
        aurora: {
          name: "Aurora",
          alt: "Дизайн визитки Aurora",
          caption: "Чёрная классика с золотом — статус в каждой детали.",
        },
        echo: {
          name: "Echo",
          alt: "Дизайн визитки Echo",
          caption: "Графитовый минимализм — для тех, кто говорит по существу.",
        },
        nexus: {
          name: "Nexus",
          alt: "Дизайн визитки Nexus",
          caption: "Современный акцент для тех, кто живёт в digital.",
        },
        prism: {
          name: "Prism",
          alt: "Дизайн визитки Prism",
          caption: "Светлая карта, которая выделяется в любом кошельке.",
        },
        meridian: {
          name: "Meridian",
          alt: "Дизайн визитки Meridian",
          caption: "Точная геометрия и глубокие оттенки — стиль уверенного лидера.",
        },
        volt: {
          name: "Volt",
          alt: "Дизайн визитки Volt",
          caption:
            "Энергия и яркие акценты — визитка, которую невозможно не заметить.",
        },
      },
    },
    missionVision: {
      mission: {
        label: "Миссия",
        title: "Объединять людей с помощью сервиса SMARTCARD",
        text: "Делаем общение быстрее и проще.",
      },
      vision: {
        label: "Видение",
        title: "Быть ведущей технологической компанией в своей сфере",
        text: "Инновации, качество и доверие — в каждом продукте.",
      },
    },
    closingCta: {
      title: "Остались вопросы?",
      text: "Заполните форму — ответим за 5 минут. Или пишите: mailer@smartcard.kz.",
      namePlaceholder: "Ваше имя",
      contactPlaceholder: "Телефон или email",
      questionPlaceholder: "Ваш вопрос",
      submit: "Отправить",
    },
    footer: {
      tagline: "Электронные NFC и QR визитки в Казахстане.",
      contactsHeading: "Контакты",
      emailLabel: "Почта:",
      navHeading: "Навигация",
      links: {
        features: "Возможности",
        benefits: "Преимущества",
        clients: "Клиенты",
        contacts: "Контакты",
      },
      copyright: "© {year} SMARTCARD. Все права защищены.",
    },
  },
  kz: {
    navbar: {
      links: {
        features: "Мүмкіндіктер",
        benefits: "Артықшылықтар",
        clients: "Клиенттер",
        products: "Өнімдер",
        gallery: "Галерея",
        contacts: "Байланыстар",
      },
      order: "Тапсырыс беру",
      themeToLight: "Жарық темаға ауыстыру",
      themeToDark: "Қараңғы темаға ауыстыру",
      lightTheme: "Жарық тема",
      darkTheme: "Қараңғы тема",
      soundOn: "Видео дыбысын қосу",
      soundOff: "Видео дыбысын өшіру",
      soundMuted: "Дыбыс өшірулі",
      soundUnmuted: "Дыбыс қосулы",
      openMenu: "Мәзірді ашу",
      langToggle: "Тілді таңдау",
    },
    hero: {
      eyebrow: "Электронды визиткалар · NFC / QR · Қазақстан",
      title: "Визиткаңыз. Бір түрту.",
      subtitle: "NFC және QR. Apple Wallet пен Google Wallet.",
      cta: "Тапсырыс беру",
      cardAltAurora: "Aurora электронды визиткасы",
      cardAltNexus: "Nexus электронды визиткасы",
      cardAltPrism: "Prism электронды визиткасы",
    },
    whatItIs: {
      title: "Барлығы сіз туралы бір бетте",
      subtitle: "Бөлісетін барлық ақпарат — бір бетте.",
      items: {
        photo: "Сіздің фотосуретіңіз",
        phones: "Телефон нөмірлері",
        messengers: "Мессенджерлер",
        socials: "Әлеуметтік желілердегі профильдер",
        activity: "Қызмет сипаттамасы",
        presentations: "Презентациялар",
        address: "QR-коды және сілтемесі бар мекенжай",
      },
      features: {
        responsive: {
          title: "Кез келген экранда жұмыс істейді",
          description: "Компьютерге, планшетке және телефонға 100% бейімделген.",
        },
        instantShare: {
          title: "Лезде алмасу",
          description: "Түрту, сканерлеу немесе сілтеме арқылы бөлісіңіз.",
        },
        stats: {
          title: "Келушілер статистикасы",
          description: "Бетіңізге кірушілердің толық статистикасы.",
        },
      },
      imageAlt: "Телефондағы SMARTCARD цифрлық профилі",
    },
    benefits: {
      title: "SMARTCARD артықшылықтары",
      subtitle: "Премиум бағасыз премиум сервис.",
      items: {
        price: {
          title: "Үздік баға кепілдігі",
          description:
            "Баға нарықтағы кез келген баламадан төмен — өз баспаханамыз арқасында.",
        },
        noSubscription: {
          title: "Жазылым ақысы жоқ",
          description: "Бір рет төлеңіз — шектеусіз пайдаланыңыз.",
        },
        freeDelivery: {
          title: "Тегін жеткізу",
          description:
            "Елдің кез келген нүктесіне өз есебімізден жеткіземіз.",
        },
        freeDesign: {
          title: "Тегін жеке дизайн",
          description:
            "Карта макеті мен бет дизайнын сізбен келісеміз.",
        },
        security: {
          title: "Қауіпсіздік",
          description:
            "Деректер Қазақстандағы деректер орталығында сақталады.",
        },
      },
    },
    whyChooseUs: {
      title: "Неге бізді таңдайды",
      paragraph1:
        "SMARTCARD — Қазақстандағы электронды визиткалардың сөзсіз көшбасшысы.",
      paragraph2:
        "Серіктестеріміз — Қазақстанның жетекші компаниялары.",
      partners: {
        biGroup: {
          name: "BI GROUP",
          note: "Құрылыс алыбына карта жеткізушісі.",
        },
        viled: {
          name: "VILED",
          note: "Жеке дизайн және карталарды басқару жүйесі.",
        },
        jusan: {
          name: "JUSAN",
          note: "Банктің топ-менеджерлеріне арналған жеке дизайн.",
        },
        bat: {
          name: "British American Tobacco",
          note: "Темекі жылыту құрылғыларының сатылымына маркетингтік аналитика.",
        },
      },
    },
    products: {
      title: "Біздің өнімдер",
      subtitle: "Байланыспен бөлісу — бір түртуде.",
      items: {
        sticker: {
          title: "Смарт стикер",
          description:
            "NFC-стикер кез келген бетті байланыс нүктесіне айналдырады.",
        },
        keychain: {
          title: "Смарт брелок",
          description:
            "NFC-брелок: байланыстарыңыз әрқашан қолжетімді.",
        },
        nfcCard: {
          title: "NFC-визитка",
          description:
            "NFC және QR. Жеке дизайн. Жазылымсыз.",
        },
      },
    },
    gallery: {
      title: "Есте қалатын дизайн",
      subtitle:
        "Әр карта сіздің брендіңізге сай жасалады.",
      cards: {
        aurora: {
          name: "Aurora",
          alt: "Aurora визиткасының дизайны",
          caption: "Алтын детальдары бар қара классика — әр бөлшекте мәртебе.",
        },
        echo: {
          name: "Echo",
          alt: "Echo визиткасының дизайны",
          caption: "Графит минимализмі — мәні бойынша сөйлейтіндерге арналған.",
        },
        nexus: {
          name: "Nexus",
          alt: "Nexus визиткасының дизайны",
          caption: "Digital-дәуірде жүргендерге арналған заманауи акцент.",
        },
        prism: {
          name: "Prism",
          alt: "Prism визиткасының дизайны",
          caption: "Кез келген әмиянда бірден ерекшеленетін жарқын карта.",
        },
        meridian: {
          name: "Meridian",
          alt: "Meridian визиткасының дизайны",
          caption: "Дәл геометрия мен терең реңктер — сенімді көшбасшы стилі.",
        },
        volt: {
          name: "Volt",
          alt: "Volt визиткасының дизайны",
          caption: "Энергия мен жарқын акценттер — байқамай қою мүмкін емес визитка.",
        },
      },
    },
    missionVision: {
      mission: {
        label: "Миссия",
        title: "SMARTCARD қызметі арқылы адамдарды байланыстыру",
        text: "Қарым-қатынасты жылдам әрі жеңіл етеміз.",
      },
      vision: {
        label: "Визия",
        title: "Өз саласында жетекші технологиялық компания болу",
        text: "Инновация, сапа және сенім — әр өнімде.",
      },
    },
    closingCta: {
      title: "Сұрақтарыңыз бар ма?",
      text: "Форманы толтырыңыз — 5 минут ішінде жауап береміз. Немесе жазыңыз: mailer@smartcard.kz.",
      namePlaceholder: "Атыңыз",
      contactPlaceholder: "Телефон немесе email",
      questionPlaceholder: "Сұрағыңыз",
      submit: "Жіберу",
    },
    footer: {
      tagline: "Қазақстандағы электронды NFC және QR визиткалар.",
      contactsHeading: "Байланыстар",
      emailLabel: "Пошта:",
      navHeading: "Навигация",
      links: {
        features: "Мүмкіндіктер",
        benefits: "Артықшылықтар",
        clients: "Клиенттер",
        contacts: "Байланыстар",
      },
      copyright: "© {year} SMARTCARD. Барлық құқықтар қорғалған.",
    },
  },
};
