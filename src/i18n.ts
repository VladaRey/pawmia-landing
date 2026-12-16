export type Lang = 'uk' | 'en';

export const locales: Record<Lang, { htmlLang: string; ogLocale: string; path: string }> = {
  uk: { htmlLang: 'uk', ogLocale: 'uk_UA', path: '/' },
  en: { htmlLang: 'en', ogLocale: 'en_US', path: '/en/' },
};

/** Site base path without the trailing slash: '' on the real domain, '/pawmia-landing' on GitHub Pages. */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** A file in public/, with the base path in front. */
export const asset = (file: string) => `${BASE}/${file.replace(/^\//, '')}`;

/** Path of the same page in the other language. `page` is '' for home, 'privacy', 'support'. */
export function localePath(lang: Lang, page = ''): string {
  const base = BASE + locales[lang].path;
  return page ? `${base}${page}/` : base;
}

const uk = {
  meta: {
    title: 'Pawmia — перший рік цуценяти в одному місці',
    description:
      'Застосунок для власників цуценят: щоденник, ветпаспорт з нагадуваннями, записи «щось не так» і звіт для ветеринара. Для iPhone.',
  },
  nav: {
    download: 'Завантажити',
    langSwitch: 'EN',
    langSwitchLabel: 'English version',
    how: 'Як це працює',
    features: 'Можливості',
    faq: 'Питання',
  },
  /** Small typographic columns at the top of the page */
  top: {
    tagline: ['Компаньйон першого року', 'Для власників цуценят'],
    modules: ['Щоденник', 'Ветпаспорт', 'Звіт для ветеринара'],
    platform: ['iOS · 2026', 'Українська / English'],
  },
  hero: {
    title: 'Перший рік цуценяти — в одному місці.',
    lead: 'Щеплення, вага, сон, соціалізація і все, що варто показати ветеринару. Історія собаки лишається з вами й тоді, коли цуценя виросте.',
    cta: 'Завантажити в App Store',
    secondary: 'Подивитися екрани',
    note: 'Для iPhone · українською та англійською · Android згодом',
    screenAria: 'Приклад головного екрана Pawmia',
    dog: 'Мія',
    dogInfo: '14 тижнів · німецька вівчарка',
    today: 'Сьогодні',
    feeding: 'Годування',
    walk: 'Прогулянка',
    walkWho: 'мама · 12:30',
    reminder: 'Нагадування',
    reminderText: 'Наступне щеплення через 3 дні',
    weight: 'Вага',
    weightText: '9,4 кг · +0,6 за тиждень',
  },
  /** The second row of typographic columns, under the hero */
  divider: [
    ['Екрани', 'Що ви побачите'],
    ['Щоденник', 'Ветпаспорт'],
    ['Щось не так?', 'Звіт для ветеринара'],
    ['Для всієї родини', 'Назавжди'],
  ],
  screens: {
    items: [
      { title: 'Щоденник', text: 'Сон, їжа, прогулянки й перші команди — кілька дотиків на день.' },
      { title: 'Ветпаспорт', text: 'Щеплення й обробки з нагадуваннями. Паперовий паспорт можна лишити вдома.' },
      { title: 'Звіт для лікаря', text: 'Зведена історія з датами — за одну кнопку, прямо в клініці.' },
    ],
    caption: 'Приклади екранів',
    journal: {
      title: 'Щоденник',
      entries: [
        ['08:00', 'Годування', 'сухий корм'],
        ['10:15', 'Прогулянка', '25 хв'],
        ['13:00', 'Сон', '1 год 40 хв'],
        ['15:30', 'Соціалізація', 'знайомство з котом'],
        ['18:00', 'Вага', '9,4 кг'],
      ],
    },
    passport: {
      title: 'Ветпаспорт',
      vaccines: 'Щеплення',
      treatments: 'Обробки',
      done: 'зроблено',
      soon: 'через 3 дні',
      vaccineRows: [
        ['Комплексне', '12.10'],
        ['Сказ', '09.11'],
      ],
      revaccination: 'Ревакцинація',
      treatmentRows: [
        ['Від бліх і кліщів', '01.12'],
        ['Від гельмінтів', '15.12'],
      ],
    },
    report: {
      title: 'Звіт · Мія',
      period: 'останні 30 днів',
      rows: [
        ['Симптоми', '2 записи'],
        ['Харчування', '3 рази на день'],
        ['Вага', 'динаміка'],
        ['Щеплення', 'дати'],
        ['Обробки', 'дати'],
      ],
      share: 'Поділитися PDF',
    },
  },
  breeds: {
    title: 'Для будь-якої породи',
    aside: 'і для метисів теж',
    names: {
      shepherd: 'вівчарка',
      dachshund: 'такса',
      frenchie: 'француз',
      corgi: 'коргі',
      husky: 'хаскі',
      pug: 'мопс',
      beagle: 'бігль',
      mutt: 'метис',
    },
  },
  list: {
    title: 'Усе, що всередині',
    rows: [
      ['Щоденник', 'Сон, їжа, прогулянки, команди', 'щодня'],
      ['Ветпаспорт', 'Щеплення, обробки, документи', 'завжди з собою'],
      ['Нагадування', 'Наступне щеплення чи обробка', 'вчасно'],
      ['Щось не так?', 'Що сталося, коли, фото й відео', 'до візиту'],
      ['Звіт для лікаря', 'Зведена історія за одну кнопку', 'у клініці'],
      ['Родина', 'Один профіль на всіх, хто доглядає', 'разом'],
    ],
    sections: 'розділів',
    disclaimer: 'Pawmia не ставить діагнозів і не замінює консультацію ветеринара. У невідкладних випадках — одразу до клініки.',
  },
  statement: 'Цуценя виросте. Його історія — лікування, щеплення, перші кроки — залишиться.',
  how: {
    title: 'Як це працює',
    aside: '3 кроки',
    steps: [
      { title: 'Створіть профіль', text: "Ім'я, порода, дата народження. Додайте щеплення, які вже є." },
      { title: 'Записуйте день', text: 'Короткі нотатки, фото, вага. Запросіть родину вести профіль разом.' },
      { title: 'Покажіть лікарю', text: 'Звіт і ветпаспорт відкриваються за секунду — навіть у черзі в клініці.' },
    ],
  },
  story: {
    eyebrow: 'Чому Pawmia',
    title: "Я зробила Pawmia, коли в мене з'явилася вівчарка Мія",
    text: 'Перші тижні з цуценям — це сотні питань і жодного місця, де все записано. Я розробниця, тож зробила застосунок, якого бракувало мені самій: щоб уночі не гуглити, а вдень нічого не забувати.',
  },
  faq: {
    title: 'Питання',
    items: [
      { q: 'Це заміна ветеринара?', a: 'Ні. Pawmia допомагає зорієнтуватися та підготуватися до розмови з лікарем, але не ставить діагнозів. У невідкладних випадках звертайтеся до клініки одразу.' },
      { q: 'Скільки коштує?', a: 'TODO: умови — безкоштовно / підписка / що входить.' },
      { q: 'Коли буде Android?', a: 'Після запуску на iOS. Залиште email нижче — повідомимо, щойно версія для Android буде готова.' },
      { q: 'Де зберігаються мої дані?', a: 'TODO: де і як зберігаються дані, як їх експортувати або видалити. Детальніше — у політиці конфіденційності.' },
      { q: 'Що буде, коли цуценя виросте?', a: 'Уся історія — щеплення, лікування, соціалізація — залишається з вами на все життя собаки.' },
      { q: 'Якими мовами працює застосунок?', a: 'Українською та англійською.' },
    ],
  },
  android: {
    title: 'Чекаєте на Android?',
    text: 'Залиште email — напишемо один раз, коли вийде версія для Android.',
    label: 'Ваш email',
    placeholder: 'ваш@email.com',
    button: 'Повідомити мене',
    consent: 'Натискаючи кнопку, ви погоджуєтеся з',
    privacyLink: 'політикою конфіденційності',
    sending: 'Надсилаємо…',
    success: 'Дякуємо! Напишемо, щойно Android-версія буде готова.',
    error: 'Не вдалося надіслати. Спробуйте ще раз трохи згодом.',
    invalid: 'Перевірте, будь ласка, email.',
  },
  final: {
    title: 'Почніть вести історію з першого дня.',
    note: 'Для iPhone · Android згодом',
  },
  footer: {
    rights: 'Pawmia',
    city: 'Львів, Україна',
    privacy: 'Політика конфіденційності',
    support: 'Підтримка',
    disclaimer: 'Pawmia не замінює консультацію ветеринара.',
  },
  sticky: 'Для iPhone',
};

export type Dict = typeof uk;

const en: Dict = {
  meta: {
    title: "Pawmia — your puppy's first year in one place",
    description:
      'An app for new puppy owners: a daily journal, a vet passport with reminders, "something\'s off" notes and a report for your vet. For iPhone.',
  },
  nav: {
    download: 'Download',
    langSwitch: 'УКР',
    langSwitchLabel: 'Українська версія',
    how: 'How it works',
    features: 'Features',
    faq: 'FAQ',
  },
  top: {
    tagline: ['First-year companion', 'For new puppy owners'],
    modules: ['Journal', 'Vet passport', 'Vet report'],
    platform: ['iOS · 2026', 'English / Українська'],
  },
  hero: {
    title: "Your puppy's first year — in one place.",
    lead: "Vaccinations, weight, sleep, socialization and everything worth showing your vet. Your dog's history stays with you after the puppy grows up.",
    cta: 'Download on the App Store',
    secondary: 'See the screens',
    note: 'For iPhone · in English and Ukrainian · Android later',
    screenAria: 'Example of the Pawmia home screen',
    dog: 'Mia',
    dogInfo: '14 weeks · German Shepherd',
    today: 'Today',
    feeding: 'Breakfast',
    walk: 'Walk',
    walkWho: 'mom · 12:30',
    reminder: 'Reminder',
    reminderText: 'Next vaccination in 3 days',
    weight: 'Weight',
    weightText: '9.4 kg · +0.6 this week',
  },
  divider: [
    ['Screens', 'What you will see'],
    ['Journal', 'Vet passport'],
    ["Something's off?", 'Vet report'],
    ['For the whole family', 'For life'],
  ],
  screens: {
    items: [
      { title: 'Journal', text: 'Sleep, meals, walks and first commands — a few taps a day.' },
      { title: 'Vet passport', text: 'Vaccinations and treatments with reminders. Leave the paper passport at home.' },
      { title: 'Vet report', text: 'A dated summary of the history — one tap, right at the clinic.' },
    ],
    caption: 'Example screens',
    journal: {
      title: 'Journal',
      entries: [
        ['08:00', 'Breakfast', 'dry food'],
        ['10:15', 'Walk', '25 min'],
        ['13:00', 'Nap', '1 h 40 min'],
        ['15:30', 'Socialization', 'met a cat'],
        ['18:00', 'Weight', '9.4 kg'],
      ],
    },
    passport: {
      title: 'Vet passport',
      vaccines: 'Vaccinations',
      treatments: 'Treatments',
      done: 'done',
      soon: 'in 3 days',
      vaccineRows: [
        ['Combined', '12.10'],
        ['Rabies', '09.11'],
      ],
      revaccination: 'Booster',
      treatmentRows: [
        ['Fleas and ticks', '01.12'],
        ['Worms', '15.12'],
      ],
    },
    report: {
      title: 'Report · Mia',
      period: 'last 30 days',
      rows: [
        ['Symptoms', '2 entries'],
        ['Food', '3 times a day'],
        ['Weight', 'trend'],
        ['Vaccinations', 'dates'],
        ['Treatments', 'dates'],
      ],
      share: 'Share PDF',
    },
  },
  breeds: {
    title: 'For any breed',
    aside: 'and mixed breeds too',
    names: {
      shepherd: 'shepherd',
      dachshund: 'dachshund',
      frenchie: 'frenchie',
      corgi: 'corgi',
      husky: 'husky',
      pug: 'pug',
      beagle: 'beagle',
      mutt: 'mixed',
    },
  },
  list: {
    title: "Everything that's inside",
    rows: [
      ['Journal', 'Sleep, meals, walks, commands', 'daily'],
      ['Vet passport', 'Vaccinations, treatments, documents', 'always with you'],
      ['Reminders', 'The next vaccination or treatment', 'on time'],
      ["Something's off?", 'What happened, when, photos and video', 'before the visit'],
      ['Vet report', 'The whole history in one tap', 'at the clinic'],
      ['Family', 'One profile for everyone who helps', 'together'],
    ],
    sections: 'sections',
    disclaimer: 'Pawmia does not diagnose and does not replace a consultation with a vet. In an emergency, go to a clinic right away.',
  },
  statement: 'Your puppy will grow up. Its story — treatment, vaccinations, first steps — will stay.',
  how: {
    title: 'How it works',
    aside: '3 steps',
    steps: [
      { title: 'Create a profile', text: 'Name, breed, date of birth. Add the vaccinations your puppy already has.' },
      { title: 'Log the day', text: 'Short notes, photos, weight. Invite your family to keep the profile together.' },
      { title: 'Show your vet', text: 'The report and the vet passport open in a second — even in the clinic queue.' },
    ],
  },
  story: {
    eyebrow: 'Why Pawmia',
    title: 'I built Pawmia when my German Shepherd Mia came home',
    text: "The first weeks with a puppy bring hundreds of questions and no single place where everything is written down. I'm a developer, so I built the app I was missing: no more late-night googling, nothing forgotten during the day.",
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Does it replace a vet?', a: 'No. Pawmia helps you get your bearings and prepare for the conversation with your vet, but it does not diagnose. In an emergency, go to a clinic right away.' },
      { q: 'How much does it cost?', a: 'TODO: pricing — free / subscription / what is included.' },
      { q: 'When is Android coming?', a: 'After the iOS launch. Leave your email below and we will let you know when the Android version is ready.' },
      { q: 'Where is my data stored?', a: 'TODO: where and how data is stored, how to export or delete it. See the privacy policy for details.' },
      { q: 'What happens when my puppy grows up?', a: "The whole history — vaccinations, treatment, socialization — stays with you for your dog's whole life." },
      { q: 'Which languages does the app support?', a: 'English and Ukrainian.' },
    ],
  },
  android: {
    title: 'Waiting for Android?',
    text: 'Leave your email and we will write once, when the Android version is out.',
    label: 'Your email',
    placeholder: 'you@email.com',
    button: 'Notify me',
    consent: 'By clicking the button you agree to the',
    privacyLink: 'privacy policy',
    sending: 'Sending…',
    success: 'Thank you! We will write as soon as the Android version is ready.',
    error: 'Could not send. Please try again a bit later.',
    invalid: 'Please check your email.',
  },
  final: {
    title: 'Start keeping the story from day one.',
    note: 'For iPhone · Android later',
  },
  footer: {
    rights: 'Pawmia',
    city: 'Lviv, Ukraine',
    privacy: 'Privacy policy',
    support: 'Support',
    disclaimer: 'Pawmia does not replace a consultation with a vet.',
  },
  sticky: 'For iPhone',
};

export const dict: Record<Lang, Dict> = { uk, en };
