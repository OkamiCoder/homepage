// English dictionary — the shape of `en` is the contract every other
// language file must satisfy (see ru.ts).
export interface Dict {
  hud: {
    clockLabel: string
    themeAria: string
    langAria: string
  }
  sections: string[]
  hero: {
    kicker: string
    name: string
    serifLine: string
    bio: string
    portraitAlt: string
    portraitTag: string
    terminal: {
      title: string
      presets: { cmd: string; label: string }[]
      hint: string
      unknown: string
      outputs: {
        neofetch: string[]
        whoami: string[]
        ls: string[]
        cat: string[]
      }
    }
  }
  showcase: {
    kicker: string
    title: string
    projectsLabel: string
    projects: { name: string; url: string; stack: string; desc: string }[]
    demos: {
      notes: { title: string; hint: string; tabs: string[]; items: string[][]; accentLabel: string }
      graph: { title: string; hint: string; unit: string; day: string }
      color: { title: string; hint: string; random: string; ansiLine: string; ansiSample: string }
      audio: { title: string; hint: string; play: string; stop: string }
    }
  }
  manifesto: {
    kicker: string
    text: string
    pillars: { kanji: string; label: string; text: string }[]
  }
  arsenal: {
    kicker: string
    title: string
    groups: { name: string; note: string; tags: string[] }[]
  }
  connect: {
    kicker: string
    title: string
    copyCmd: string
    copied: string
    copyAria: string
    socials: { label: string; url: string }[]
    note: string
  }
  footer: { built: string; rights: string }
}

export const en: Dict = {
  hud: {
    clockLabel: 'UTC+3',
    themeAria: 'Cycle color theme',
    langAria: 'Switch language',
  },
  sections: ['Hero', 'Showcase', 'Manifesto', 'Arsenal', 'Connect'],
  hero: {
    kicker: 'Web & CLI Developer',
    name: 'OKAMI',
    serifLine: 'sharp tools, quiet interface.',
    bio: 'I am Okami, 16. I build web interfaces and terminal utilities on CachyOS — small, fast, precise tools that stay out of your way.',
    portraitAlt: 'Portrait of Okami',
    portraitTag: 'CachyOS · 16 y.o.',
    terminal: {
      title: 'okami-sh',
      presets: [
        { cmd: 'neofetch', label: 'neofetch' },
        { cmd: 'whoami', label: 'whoami' },
        { cmd: 'ls ./projects', label: 'ls ./projects' },
        { cmd: 'cat manifesto.txt', label: 'cat manifesto.txt' },
        { cmd: 'clear', label: 'clear' },
      ],
      hint: 'type a command…',
      unknown: "okami-sh: command not found: {cmd}",
      outputs: {
        neofetch: [
          'okami@homepage',
          '──────────────',
          'OS       CachyOS x86_64',
          'Age      16',
          'Shell    okami-sh',
          'Editor   Neovim',
          'Stack    TypeScript · Rust · Python',
          'Uptime   4 years of code',
        ],
        whoami: [
          'Okami — 16, web & CLI developer.',
          'Building sharp tools and quiet interfaces on CachyOS.',
        ],
        ls: ['Okami-Notes/', 'GithubGraph/', 'ColorExtract/', 'AnyPlay/'],
        cat: [
          'Software should be sharp tools: one edge, no noise.',
          'The terminal is an interface, not a relic.',
          'Performance is a feature. Bloat is a bug.',
        ],
      },
    },
  },
  showcase: {
    kicker: '01 · Showcase',
    title: 'Things I build',
    projectsLabel: 'Projects',
    projects: [
      {
        name: 'Okami-Notes',
        url: 'https://github.com/Okami-Notes',
        stack: 'TypeScript',
        desc: 'Fast note-taking with keyboard-first navigation and zero friction between thought and capture.',
      },
      {
        name: 'GithubGraph',
        url: 'https://github.com/OkamiCoder/GithubGraph',
        stack: 'Vue',
        desc: 'Visualizes contribution graphs with animated SVG splines and instant hover detail.',
      },
      {
        name: 'ColorExtract',
        url: 'https://github.com/OkamiCoder/ColorExtract',
        stack: 'Python',
        desc: 'Pulls dominant palettes from any image and prints them as hex, RGB or ANSI codes.',
      },
      {
        name: 'AnyPlay',
        url: 'https://github.com/OkamiCoder/AnyPlay',
        stack: 'TypeScript',
        desc: 'Plays anything anywhere — one command, no format arguments, no codec debates.',
      },
    ],
    demos: {
      notes: {
        title: 'Okami-Notes — live demo',
        hint: 'tabs · checkboxes · live accent',
        tabs: ['inbox', 'active', 'archive'],
        items: [
          ['Trim startup script', 'Sync dotfiles', 'Answer TG thread'],
          ['Ship color parser', 'Rewrite index in Rust', 'Benchmark build'],
          ['Old todo list', 'Legacy configs', 'Archive 2024'],
        ],
        accentLabel: 'accent:',
      },
      graph: {
        title: 'GithubGraph — live demo',
        hint: '14-day spline · path draw · hover nodes',
        unit: 'commits',
        day: 'day',
      },
      color: {
        title: 'ColorExtract — live demo',
        hint: 'hex pick · randomize · RGB + ANSI',
        random: 'randomize',
        ansiLine: 'escape sequence',
        ansiSample: ' ANSI 24-bit foreground ',
      },
      audio: {
        title: 'AnyPlay — live demo',
        hint: 'Web Audio · ambient tone · reactive bars',
        play: '▶ play ambient',
        stop: '■ stop',
      },
    },
  },
  manifesto: {
    kicker: '02 · Manifesto',
    text: 'Software should be a sharp tool: one edge, no noise. I write small programs that respect your time, your CPU and your attention. The terminal is not a relic — it is the fastest interface ever built, and the web deserves the same discipline: light pages, honest markup, motion that means something.',
    pillars: [
      { kanji: '網', label: 'WEB', text: 'Light pages, honest markup, motion that means something.' },
      { kanji: '端', label: 'CLI', text: 'The terminal is the fastest interface ever built. I make it sharper.' },
      { kanji: '速', label: 'SYSTEMS', text: 'Performance is a feature. Every millisecond of startup is negotiable.' },
    ],
  },
  arsenal: {
    kicker: '03 · Arsenal',
    title: 'Tools of the trade',
    groups: [
      {
        name: 'Core Languages',
        note: 'Daily drivers. Everything I ship starts in one of these.',
        tags: ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Bash', 'SQL'],
      },
      {
        name: 'Web & UI',
        note: 'Interfaces that stay light: semantic markup, CSS variables, restrained motion.',
        tags: ['React', 'Vue', 'Vite', 'SASS', 'GSAP', 'Lenis', 'HTML5', 'CSS3'],
      },
      {
        name: 'CLI & Automation',
        note: 'If I do it twice, it becomes a script. If I do it thrice, it becomes a command.',
        tags: ['Neovim', 'git', 'gh', 'cron', 'systemd', 'make', 'ripgrep', 'fzf'],
      },
      {
        name: 'Environment',
        note: 'CachyOS on the metal, everything else in containers. The setup is the product.',
        tags: ['CachyOS', 'Arch Linux', 'zsh', 'tmux', 'Docker', 'GitHub Actions'],
      },
    ],
  },
  connect: {
    kicker: '04 · Connect',
    title: 'Open a session.',
    copyCmd: 'ssh okami@t.me',
    copied: '[ COPIED TO CLIPBOARD ]',
    copyAria: 'Copy Telegram contact',
    socials: [
      { label: 'github.com/OkamiCoder', url: 'https://github.com/OkamiCoder' },
      { label: 't.me/OkamiFreak', url: 'https://t.me/OkamiFreak' },
    ],
    note: 'Usually online 14:00–02:00 UTC+3.',
  },
  footer: {
    built: 'built with react + gsap, no trackers',
    rights: '© 2026 Okami',
  },
}
