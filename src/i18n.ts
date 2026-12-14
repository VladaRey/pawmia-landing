export type Lang = 'uk' | 'en';

export const locales: Record<Lang, { htmlLang: string; ogLocale: string; path: string }> = {
  uk: { htmlLang: 'uk', ogLocale: 'uk_UA', path: '/' },
  en: { htmlLang: 'en', ogLocale: 'en_US', path: '/en/' },
};

/** Path of the same page in the other language. `page` is '' for home, 'privacy', 'support'. */
export function localePath(lang: Lang, page = ''): string {
  const base = locales[lang].path;
  return page ? `${base}${page}/` : base;
}

const uk = {
  meta: {
    title: 'Pawmia — перший рік цуценяти без паніки',
    description:
      'Застосунок для власників цуценят: журнал, ветпаспорт з нагадуваннями, підказка, що робити, коли щось не так, і звіт для ветеринара. Для iPhone.',
  },
  nav: { download: 'Завантажити', langSwitch: 'EN', langSwitchLabel: 'English version', how: 'Як це працює', features: 'Можливості', faq: 'Питання' },
  hero: {
    eyebrow: '23:40. Мія не їсть уже другий прийом.',
    title: 'Щось не так із цуценям? Ви знатимете, що робити далі',
    lead: 'Pawmia допоможе зафіксувати, що відбувається, зорієнтуватися в терміновості та показати лікарю всю історію. А в спокійні дні — тримає порядок у журналі й щепленнях.',
    cta: 'Завантажити в App Store',
    note: 'Для iPhone · українською та англійською',
    step1: 'Крок 1 · Що ви бачите?',
    chips: ['Не їсть', 'Млявість', 'Блювання', 'Діарея', 'Інше'],
    step2: 'Крок 2 · Наскільки це терміново',
    levels: ['Спостерігати й записувати', 'Звернутися до ветеринара сьогодні', 'Негайно в клініку'],
    howLink: 'Як це працює',
    screenTitle: 'Щось не так',
    notifTime: 'зараз',
    report: 'Звіт для лікаря готовий',
    disclaimer: 'Приклад екрана. Pawmia не ставить діагнозів і не замінює ветеринара.',
  },
  pains: {
    title: 'Знайомо?',
    items: [
      { tag: 'На прийомі', text: '«Коли була остання обробка від паразитів?» — і тиша.' },
      { tag: 'Ветпаспорт', text: '«Наступне щеплення через тиждень чи вже минуло?»' },
      { tag: 'Удома', text: '«Ти її вже годував? А таблетку дав?»' },
    ],
  },
  how: {
    title: 'Як це працює',
    steps: [
      { title: 'Записуєте за секунди', text: 'Їжа, вага, прогулянки, симптоми, нові знайомства — короткими записами.' },
      { title: 'Pawmia нагадує й підказує', text: 'Щеплення та обробки не загубляться. Коли тривожно — спокійні кроки, що зробити далі.' },
      { title: 'Показуєте лікарю звіт', text: 'Уся історія на одному екрані або в PDF — без «здається, тиждень тому».' },
    ],
  },
  features: {
    title: 'Усе для першого року — в одному застосунку',
    items: [
      { icon: 'journal', title: 'Журнал', text: 'Харчування, вага, прогулянки, соціалізація й симптоми в одній стрічці.' },
      { icon: 'alert', title: 'Щось не так', text: 'Допомагає зорієнтуватися, наскільки це терміново, і що записати для лікаря.' },
      { icon: 'report', title: 'Звіт для ветеринара', text: 'Покажіть лікарю все за хвилину — на телефоні або в PDF.' },
      { icon: 'passport', title: 'Ветпаспорт', text: 'Щеплення й обробки з нагадуваннями. Жодного пропущеного терміну.' },
    ],
    disclaimer: 'Pawmia не ставить діагнозів і не замінює консультацію ветеринара. У невідкладних випадках — одразу до клініки.',
  },
  report: {
    title: 'Покажіть лікарю все за хвилину',
    text: 'Звіт збирає симптоми, харчування, вагу, щеплення та обробки за потрібний період. Відкрийте на телефоні або надішліть PDF.',
    cardTitle: 'Звіт · Мія',
    period: 'останні 30 днів',
    rows: [
      ['Симптоми', '2 записи'],
      ['Харчування', 'сухий корм, 3 рази на день'],
      ['Вага', 'динаміка за місяць'],
      ['Щеплення', 'дати й препарати'],
      ['Обробки від паразитів', 'дати й препарати'],
    ],
    format: 'PDF · 1 сторінка',
    note: 'Приклад звіту',
  },
  story: {
    eyebrow: 'Чому Pawmia',
    title: "Я зробила Pawmia, коли в мене з'явилася вівчарка Мія",
    text: 'Перші тижні з цуценям — це сотні питань і жодного місця, де все записано. Я розробниця, тож зробила застосунок, якого бракувало мені самій: щоб уночі не гуглити, а вдень нічого не забувати.',
    photoAlt: 'Мія — цуценя німецької вівчарки',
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
    title: 'Перший рік цуценяти — спокійно',
    text: 'Завантажте Pawmia й почніть історію свого цуценяти вже сьогодні.',
  },
  footer: {
    rights: 'Pawmia',
    privacy: 'Політика конфіденційності',
    support: 'Підтримка',
    disclaimer: 'Pawmia не замінює консультацію ветеринара.',
  },
  sticky: 'Для iPhone',
};

export type Dict = typeof uk;

const en: Dict = {
  meta: {
    title: "Pawmia — your puppy's first year, without the panic",
    description:
      "An app for new puppy owners: a daily journal, a vet passport with reminders, calm guidance when something seems wrong, and a report for your vet. For iPhone.",
  },
  nav: { download: 'Download', langSwitch: 'УКР', langSwitchLabel: 'Українська версія', how: 'How it works', features: 'Features', faq: 'FAQ' },
  hero: {
    eyebrow: "11:40 pm. Mia hasn't eaten for two meals.",
    title: "Something's off with your puppy? You'll know what to do next",
    lead: 'Pawmia helps you note what is happening, understand how urgent it is and show your vet the full history. On calm days it keeps the journal and vaccinations in order.',
    cta: 'Download on the App Store',
    note: 'For iPhone · in English and Ukrainian',
    step1: 'Step 1 · What do you see?',
    chips: ['Not eating', 'Lethargy', 'Vomiting', 'Diarrhea', 'Other'],
    step2: 'Step 2 · How urgent is it',
    levels: ['Watch and keep notes', 'See a vet today', 'Go to a clinic now'],
    howLink: 'How it works',
    screenTitle: "Something's off",
    notifTime: 'now',
    report: 'Report for your vet is ready',
    disclaimer: 'Example screen. Pawmia does not diagnose and does not replace a vet.',
  },
  pains: {
    title: 'Sound familiar?',
    items: [
      { tag: 'At the vet', text: '"When was the last flea and worm treatment?" — silence.' },
      { tag: 'Vaccinations', text: '"Is the next shot next week, or did we miss it?"' },
      { tag: 'At home', text: '"Did you feed her already? Did she get her pill?"' },
    ],
  },
  how: {
    title: 'How it works',
    steps: [
      { title: 'Log it in seconds', text: 'Food, weight, walks, symptoms, new friends — in short entries.' },
      { title: 'Pawmia reminds and guides', text: 'Vaccinations and treatments never slip. When you are worried — calm next steps.' },
      { title: 'Show your vet the report', text: 'The whole history on one screen or as a PDF — no more "about a week ago, I think".' },
    ],
  },
  features: {
    title: 'Everything for the first year, in one app',
    items: [
      { icon: 'journal', title: 'Journal', text: 'Meals, weight, walks, socialization and symptoms in one timeline.' },
      { icon: 'alert', title: "Something's off", text: 'Helps you judge how urgent it is and what to note for the vet.' },
      { icon: 'report', title: 'Vet report', text: 'Show your vet everything in a minute — on your phone or as a PDF.' },
      { icon: 'passport', title: 'Vet passport', text: 'Vaccinations and treatments with reminders. No missed dates.' },
    ],
    disclaimer: 'Pawmia does not diagnose and does not replace a consultation with a vet. In an emergency, go to a clinic right away.',
  },
  report: {
    title: 'Show your vet everything in a minute',
    text: 'The report gathers symptoms, food, weight, vaccinations and treatments for the period you choose. Open it on your phone or send a PDF.',
    cardTitle: 'Report · Mia',
    period: 'last 30 days',
    rows: [
      ['Symptoms', '2 entries'],
      ['Food', 'dry food, 3 times a day'],
      ['Weight', 'trend for the month'],
      ['Vaccinations', 'dates and products'],
      ['Parasite treatments', 'dates and products'],
    ],
    format: 'PDF · 1 page',
    note: 'Example report',
  },
  story: {
    eyebrow: 'Why Pawmia',
    title: 'I built Pawmia when my German Shepherd Mia came home',
    text: "The first weeks with a puppy bring hundreds of questions and no single place where everything is written down. I'm a developer, so I built the app I was missing: no more late-night googling, nothing forgotten during the day.",
    photoAlt: 'Mia, a German Shepherd puppy',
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
    title: "Your puppy's first year, calmly",
    text: "Download Pawmia and start your puppy's story today.",
  },
  footer: {
    rights: 'Pawmia',
    privacy: 'Privacy policy',
    support: 'Support',
    disclaimer: 'Pawmia does not replace a consultation with a vet.',
  },
  sticky: 'For iPhone',
};

export const dict: Record<Lang, Dict> = { uk, en };
