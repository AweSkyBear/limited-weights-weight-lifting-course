import { defineConfig, type DefaultTheme } from 'vitepress'
import { modules, reference, lessonPath } from './course'

// For GitHub Pages project sites set DOCS_BASE=/<repo-name>/ (the deploy workflow does this automatically).
const base = process.env.DOCS_BASE || '/'
const courseRepo = process.env.COURSE_REPO || 'https://github.com/YOUR-USER/minimal-weights-course'

const sidebar: DefaultTheme.SidebarItem[] = [
  {
    text: '🧭 Your progress',
    link: '/progress',
  },
  ...modules.map((m) => ({
    text: `${m.id} · ${m.title}`,
    collapsed: m.id !== '00',
    items: m.lessons.map((l) => ({
      text: l.slug === 'session' ? `🏋️ ${l.title}` : l.title,
      link: lessonPath(m, l),
    })),
  })),
  {
    text: `📚 ${reference.title}`,
    collapsed: true,
    items: reference.pages.map((p) => ({
      text: p.title,
      link: p.slug === 'index' ? reference.base : reference.base + p.slug,
    })),
  },
]

export default defineConfig({
  title: 'Minimal Weights',
  description: 'Build muscle and strength fast with a 2 × 10 kg dumbbell set — a free, practical course.',
  base,
  cleanUrls: true,
  lang: 'en-US',
  srcExclude: ['**/SPEC.md', '**/README.md'],
  lastUpdated: false,
  // Set IGNORE_DEAD_LINKS=1 for partial builds while authoring.
  ignoreDeadLinks: process.env.IGNORE_DEAD_LINKS ? true : false,
  head: [['link', { rel: 'icon', href: `${base}favicon.svg` }]],
  markdown: {
    lineNumbers: false,
  },
  themeConfig: {
    logo: '/favicon.svg',
    nav: [
      { text: 'Start', link: '/start/' },
      { text: 'Modules', link: '/progress' },
      { text: '12-Week Program', link: '/modules/08-capstone/' },
      { text: 'Reference', link: '/reference/' },
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    socialLinks: [{ icon: 'github', link: courseRepo }],
    footer: {
      message:
        'Free & open course. Educational content, not medical advice — check with a professional if you have injuries or health conditions.',
    },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
} as any)
