import type { Dict } from './en'

// Russian dictionary — must satisfy the same shape as `en`.
export const ru: Dict = {
  hud: {
    clockLabel: 'UTC+3',
    themeAria: 'Сменить цветовую тему',
    langAria: 'Переключить язык',
  },
  sections: ['Главная', 'Проекты', 'Манифест', 'Арсенал', 'Связь'],
  hero: {
    kicker: 'Веб и CLI разработчик',
    name: 'OKAMI',
    serifLine: 'острые инструменты, спокойный интерфейс.',
    bio: 'Я Оками, 16 лет. Пишу веб-интерфейсы и консольные утилиты на CachyOS — маленькие, быстрые, точные инструменты, которые не мешают работать.',
    portraitAlt: 'Портрет Оками',
    portraitTag: 'CachyOS · 16 лет',
    terminal: {
      title: 'okami-sh',
      presets: [
        { cmd: 'neofetch', label: 'neofetch' },
        { cmd: 'whoami', label: 'whoami' },
        { cmd: 'ls ./projects', label: 'ls ./projects' },
        { cmd: 'cat manifesto.txt', label: 'cat manifesto.txt' },
        { cmd: 'clear', label: 'clear' },
      ],
      hint: 'введите команду…',
      unknown: 'okami-sh: команда не найдена: {cmd}',
      outputs: {
        neofetch: [
          'okami@homepage',
          '──────────────',
          'OS       CachyOS x86_64',
          'Age      16 лет',
          'Shell    okami-sh',
          'Editor   Neovim',
          'Stack    TypeScript · Rust · Python',
          'Uptime   4 года кода',
        ],
        whoami: [
          'Оками — 16 лет, веб и CLI разработчик.',
          'Делаю острые инструменты и спокойные интерфейсы на CachyOS.',
        ],
        ls: ['Okami-Notes/', 'GithubGraph/', 'ColorExtract/', 'AnyPlay/'],
        cat: [
          'Программы должны быть острыми инструментами: одно лезвие, без шума.',
          'Терминал — не рудимент, а самый быстрый интерфейс в истории.',
          'Производительность — это фича. Раздутость — это баг.',
        ],
      },
    },
  },
  showcase: {
    kicker: '01 · Проекты',
    title: 'Что я делаю',
    projectsLabel: 'Проекты',
    projects: [
      {
        name: 'Okami-Notes',
        url: 'https://github.com/Okami-Notes',
        stack: 'TypeScript',
        desc: 'Быстрые заметки с навигацией от клавиатуры и нулевым трением между мыслью и записью.',
      },
      {
        name: 'GithubGraph',
        url: 'https://github.com/OkamiCoder/GithubGraph',
        stack: 'Vue',
        desc: 'Визуализация графика контрибуций: анимированные SVG-сплайны и мгновенные подсказки.',
      },
      {
        name: 'ColorExtract',
        url: 'https://github.com/OkamiCoder/ColorExtract',
        stack: 'Python',
        desc: 'Достаёт доминирующие палитры из любого изображения и печатает их в hex, RGB или ANSI.',
      },
      {
        name: 'AnyPlay',
        url: 'https://github.com/OkamiCoder/AnyPlay',
        stack: 'TypeScript',
        desc: 'Проигрывает что угодно где угодно — одна команда, без споров о форматах и кодеках.',
      },
    ],
    demos: {
      notes: {
        title: 'Okami-Notes — демо',
        hint: 'табы · чекбоксы · живой акцент',
        tabs: ['входящие', 'активные', 'архив'],
        items: [
          ['Сократить startup-скрипт', 'Синхронизировать dotfiles', 'Ответить в ветке TG'],
          ['Зарелизить парсер цветов', 'Переписать индекс на Rust', 'Замерить сборку'],
          ['Старый список дел', 'Устаревшие конфиги', 'Архив 2024'],
        ],
        accentLabel: 'акцент:',
      },
      graph: {
        title: 'GithubGraph — демо',
        hint: '14-дневный сплайн · отрисовка · ховер',
        unit: 'коммитов',
        day: 'день',
      },
      color: {
        title: 'ColorExtract — демо',
        hint: 'выбор hex · рандом · RGB + ANSI',
        random: 'рандом',
        ansiLine: 'escape-последовательность',
        ansiSample: ' ANSI 24-битный цвет текста ',
      },
      audio: {
        title: 'AnyPlay — демо',
        hint: 'Web Audio · эмбиент · реактивные бары',
        play: '▶ включить эмбиент',
        stop: '■ стоп',
      },
    },
  },
  manifesto: {
    kicker: '02 · Манифест',
    text: 'Программы должны быть острым инструментом: одно лезвие, без шума. Я пишу маленькие программы, которые уважают ваше время, ваш процессор и ваше внимание. Терминал — не рудимент, а самый быстрый интерфейс в истории, и веб заслуживает той же дисциплины: лёгкие страницы, честная разметка, движение, которое что-то значит.',
    pillars: [
      { kanji: '網', label: 'WEB', text: 'Лёгкие страницы, честная разметка, осмысленное движение.' },
      { kanji: '端', label: 'CLI', text: 'Терминал — самый быстрый интерфейс. Я делаю его острее.' },
      { kanji: '速', label: 'SYSTEMS', text: 'Производительность — фича. Каждая миллисекунда старта оспорима.' },
    ],
  },
  arsenal: {
    kicker: '03 · Арсенал',
    title: 'Инструменты ремесла',
    groups: [
      {
        name: 'Языки',
        note: 'Ежедневные. Всё, что я выпускаю, начинается в одном из них.',
        tags: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Bash', 'SQL'],
      },
      {
        name: 'Web и UI',
        note: 'Интерфейсы, которые остаются лёгкими: семантика, CSS-переменные, сдержанное движение.',
        tags: ['React', 'Vue', 'Vite', 'SASS', 'GSAP', 'Lenis', 'HTML5', 'CSS3'],
      },
      {
        name: 'CLI и автоматизация',
        note: 'Делаю дважды — пишу скрипт. Делаю трижды — делаю команду.',
        tags: ['Neovim', 'git', 'gh', 'cron', 'systemd', 'make', 'ripgrep', 'fzf'],
      },
      {
        name: 'Окружение',
        note: 'CachyOS на железе, всё остальное — в контейнерах. Настройка и есть продукт.',
        tags: ['CachyOS', 'Arch Linux', 'zsh', 'tmux', 'Docker', 'GitHub Actions'],
      },
    ],
  },
  connect: {
    kicker: '04 · Связь',
    title: 'Открыть сессию.',
    copyCmd: 'ssh okami@t.me',
    copied: '[ СКОПИРОВАНО В БУФЕР ]',
    copyAria: 'Скопировать контакт Telegram',
    socials: [
      { label: 'github.com/OkamiCoder', url: 'https://github.com/OkamiCoder' },
      { label: 't.me/OkamiFreak', url: 'https://t.me/OkamiFreak' },
    ],
    note: 'Обычно на связи 14:00–02:00 UTC+3.',
  },
  footer: {
    built: 'сделано на react + gsap, без трекеров',
    rights: '© 2026 Оками',
  },
}
