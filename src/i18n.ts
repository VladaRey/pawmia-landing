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
    title: 'Pawmia — ветпаспорт, журнал здоров’я і звіт для ветеринара',
    description:
      'Застосунок для власників собак: підготовка до цуценяти, журнал здоров’я, план годування, ветпаспорт із нагадуваннями і звіт для ветеринара. Для iPhone.',
  },
  nav: {
    label: 'Розділи сторінки',
    download: 'Завантажити',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    langSwitchLabel: 'English version',
    how: 'Як це працює',
    features: 'Можливості',
    faq: 'Питання',
  },
  hero: {
    title: 'Усе про здоров’я собаки в одному застосунку.',
    lead: 'Pawmia зберігає ветпаспорт, журнал і план годування, нагадує про щеплення й обробки. А коли щось не так, за 2 хвилини збирає звіт для ветеринара.',
    cta: 'Завантажити в App Store',
    secondary: 'Що вміє Pawmia',
    note: 'Для iPhone · українською та англійською · Android згодом',
    screenAlt: 'Головний екран Pawmia: вага, вік і щеплення собаки, найближчі обробки та годування на сьогодні',
  },
  features: {
    title: 'Від підготовки до приїзду — і на все життя собаки',
    items: [
      {
        id: 'prep',
        title: 'Підготовка до цуценяти',
        text: 'Ще чекаєте на цуценя? Вкажіть дату приїзду, і Pawmia складе план: що зробити зараз, за тиждень і за день.',
        points: ['Список покупок і перевірка дому на безпечність', 'Питання заводчику з місцем для відповідей', 'Поради на перші 48 годин удома'],
        screens: [{ name: 'prep', alt: 'Екран підготовки: дні до приїзду, справи на тиждень, покупки, безпечний дім і питання заводчику' }],
      },
      {
        id: 'journal',
        title: 'Журнал здоров’я',
        text: 'Записуйте те, що спитає лікар: вагу, їжу, туалет, сон, поведінку, ліки. Можна додати фото й нотатку.',
        points: ['Окрема коротка форма для кожного типу запису', 'Фільтри «Здоров’я», «Їжа», «Поведінка» і пошук за датою', 'Видно, як змінилася вага'],
        screens: [{ name: 'journal', alt: 'Журнал: записи про туалет, їжу, вагу й соціалізацію за днями' }],
      },
      {
        id: 'feeding',
        title: 'План годування',
        text: 'Внесіть денну норму з упаковки корму, і Pawmia поділить її на прийоми. З’їдене відмічаєте одним дотиком.',
        points: ['Поступовий перехід на новий корм за 7 або 10 днів', 'Підказка звірити норму, коли змінилася вага', 'Нагадування про годування, якщо вони потрібні'],
        screens: [{ name: 'feeding', alt: 'План годування: денна норма, три прийоми та перехід на новий корм' }],
      },
      {
        id: 'passport',
        title: 'Ветпаспорт із нагадуваннями',
        text: 'Щеплення, обробки від глистів, бліх і кліщів, ліки та візити до лікаря. Видно, що вже зроблено і що далі.',
        points: ['Нагадування про наступне щеплення й обробку', 'Аналізи, виписки та фото паперового паспорта', 'Екран «Показати лікарю» з головним на прийомі'],
        screens: [{ name: 'passport', alt: 'Ветпаспорт: зроблені й заплановані щеплення, обробки від паразитів' }],
      },
      {
        id: 'report',
        title: '«Щось не так?» — звіт для ветеринара',
        text: 'Позначте, що помітили і відколи це триває. Pawmia додасть вагу, щеплення й записи з журналу та збере один звіт.',
        points: ['Обов’язкове лише одне питання, решта за бажанням', 'Звіт можна надіслати лікарю у PDF', 'Ознаки, з якими треба одразу в клініку, — на першому екрані'],
        screens: [
          { name: 'report', alt: 'Звіт для ветеринара: симптоми, апетит, активність і графік ваги за 4 тижні' },
          { name: 'symptom', alt: 'Вибір симптому: травлення, апетит, шкіра, рух, поведінка, дихання' },
        ],
      },
    ],
  },
  extras: {
    title: 'Також варто знати',
    items: [
      { title: 'Можна без акаунта', text: 'Почніть одразу. Дані будуть на телефоні, а акаунт створите, коли захочете.' },
      { title: 'Працює без інтернету', text: 'Записи журналу збережуться на телефоні й надішлються, коли з’явиться зв’язок.' },
      { title: 'Ваша клініка поруч', text: 'Збережіть телефон і чат свого лікаря, щоб не шукати їх у поспіху.' },
      { title: 'Дві мови', text: 'Застосунок і звіт для лікаря доступні українською та англійською.' },
    ],
  },
  disclaimer: 'Pawmia не ставить діагнозів і не замінює ветеринара. У невідкладних випадках одразу їдьте до клініки.',
  how: {
    title: 'Як це працює',
    steps: [
      { title: 'Створіть профіль', text: 'Цуценя вже вдома чи ще в дорозі — Pawmia почне з того, що потрібно зараз.' },
      { title: 'Додавайте записи', text: 'Внесіть щеплення, які вже є, а вагу, їжу й зміни в поведінці записуйте, коли є що.' },
      { title: 'Покажіть лікарю', text: 'Відкрийте головне на екрані під час прийому або надішліть PDF заздалегідь.' },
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
      { q: 'Скільки коштує?', a: 'Перша версія безкоштовна, без підписок.' },
      { q: 'Коли буде Android?', a: 'Після запуску на iOS. Залиште email нижче — повідомимо, щойно версія для Android буде готова.' },
      { q: 'Де зберігаються мої дані?', a: 'Без акаунта — лише на вашому телефоні. З акаунтом — на захищених серверах у ЄС, тож історія не зникне разом із телефоном. Видалити акаунт і всі дані можна в застосунку.' },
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
    title: 'Pawmia — vet passport, health journal and vet report for your dog',
    description:
      'An app for dog owners: puppy preparation, health journal, feeding plan, vet passport with reminders and a report for your vet. For iPhone.',
  },
  nav: {
    label: 'Page sections',
    download: 'Download',
    langSwitch: 'Українська',
    langSwitchShort: 'УКР',
    langSwitchLabel: 'Українська версія',
    how: 'How it works',
    features: 'Features',
    faq: 'FAQ',
  },
  hero: {
    title: "Your dog's health, all in one app.",
    lead: 'Pawmia keeps the vet passport, journal and feeding plan, and reminds you about vaccinations and treatments. When something is wrong, it builds a report for your vet in 2 minutes.',
    cta: 'Download on the App Store',
    secondary: 'What Pawmia does',
    note: 'For iPhone · in English and Ukrainian · Android later',
    screenAlt: "Pawmia home screen: the dog's weight, age and vaccinations, upcoming treatments and today's meals",
  },
  features: {
    title: 'From getting ready for a puppy to the rest of its life',
    items: [
      {
        id: 'prep',
        title: 'Getting ready for a puppy',
        text: 'Still waiting for your puppy? Enter the arrival date and Pawmia makes a plan: what to do now, a week before and the day before.',
        points: ['A shopping list and a home safety check', 'Questions for the breeder, with room for the answers', 'Advice for the first 48 hours at home'],
        screens: [{ name: 'prep', alt: "Preparation screen: days to arrival, this week's tasks, shopping, safe home and questions for the breeder" }],
      },
      {
        id: 'journal',
        title: 'Health journal',
        text: 'Write down what a vet will ask about: weight, food, potty, sleep, behaviour, medication. Add a photo or a note if you like.',
        points: ['A short form made for each type of entry', 'Health, Food and Behaviour filters, and a calendar', 'See how the weight has changed'],
        screens: [{ name: 'journal', alt: 'Journal: potty, food, weight and socialisation entries by day' }],
      },
      {
        id: 'feeding',
        title: 'Feeding plan',
        text: 'Enter the daily amount from the food package and Pawmia splits it into meals. Mark each meal with one tap.',
        points: ['A gradual switch to a new food over 7 or 10 days', 'A prompt to check the amount when the weight changes', 'Meal reminders, if you want them'],
        screens: [{ name: 'feeding', alt: 'Feeding plan: daily amount, three meals and the switch to a new food' }],
      },
      {
        id: 'passport',
        title: 'Vet passport with reminders',
        text: 'Vaccinations, worm, flea and tick treatments, medication and vet visits. See what is done and what comes next.',
        points: ['Reminders about the next vaccination or treatment', 'Test results, vet records and photos of the paper passport', 'A “Show the vet” screen with the essentials for the visit'],
        screens: [{ name: 'passport', alt: 'Vet passport: completed and planned vaccinations, parasite treatments' }],
      },
      {
        id: 'report',
        title: '“Something wrong?” — a report for your vet',
        text: 'Mark what you noticed and since when. Pawmia adds weight, vaccinations and journal entries and puts it all in one report.',
        points: ['Only one question is required, the rest is up to you', 'Send the report to your vet as a PDF', 'Signs that need a clinic right away are on the first screen'],
        screens: [
          { name: 'report', alt: 'Report for the vet: symptoms, appetite, activity and a 4-week weight chart' },
          { name: 'symptom', alt: 'Choosing a symptom: digestion, appetite, skin, movement, behaviour, breathing' },
        ],
      },
    ],
  },
  extras: {
    title: 'Also good to know',
    items: [
      { title: 'No account needed', text: 'Start right away. Your data stays on the phone, and you can create an account whenever you like.' },
      { title: 'Works offline', text: 'Journal entries are saved on the phone and sent when you are back online.' },
      { title: 'Your clinic at hand', text: "Save your vet's phone and chat so you don't have to look for them in a hurry." },
      { title: 'Two languages', text: 'The app and the vet report are available in English and Ukrainian.' },
    ],
  },
  disclaimer: 'Pawmia does not diagnose and does not replace a vet. In an emergency, go to a clinic right away.',
  how: {
    title: 'How it works',
    steps: [
      { title: 'Create a profile', text: 'Whether your puppy is home or still on the way, Pawmia starts with what you need now.' },
      { title: 'Add entries', text: 'Enter the vaccinations you already have, then log weight, food and behaviour changes when there is something to note.' },
      { title: 'Show your vet', text: 'Open the essentials on the screen during the visit, or send a PDF in advance.' },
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
      { q: 'How much does it cost?', a: 'The first version is free, with no subscription.' },
      { q: 'When is Android coming?', a: 'After the iOS launch. Leave your email below and we will let you know when the Android version is ready.' },
      { q: 'Where is my data stored?', a: 'Without an account, only on your phone. With an account, on secure servers in the EU, so the history survives a lost phone. You can delete your account and all data in the app.' },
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
