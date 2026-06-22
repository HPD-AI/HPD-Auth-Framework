import { defineConfig } from 'vitepress'

const link = (text, path) => ({ text, link: path })
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : '/'

const sidebar = [
  {
    text: 'Start',
    collapsed: false,
    items: [
      link('HPD Auth', '/'),
      link('Introduction', '/Getting Started/00 Introduction'),
      link('Installation', '/Getting Started/01 Installation'),
      link('Quick Start', '/Getting Started/02 Quick Start'),
      link('Configuration Reference', '/Getting Started/03 Configuration Reference')
    ]
  },
  {
    text: 'Core Concepts',
    collapsed: false,
    items: [
      link('Authentication', '/Core Concepts/01 Authentication'),
      link('Sessions', '/Core Concepts/02 Sessions'),
      link('User Model', '/Core Concepts/03 User Model'),
      link('Events', '/Core Concepts/04 Events')
    ]
  },
  {
    text: 'API Reference',
    collapsed: true,
    items: [
      link('Overview', '/API Reference/00 Overview'),
      link('Auth', '/API Reference/01 Auth'),
      link('Sessions', '/API Reference/02 Sessions'),
      link('Two Factor', '/API Reference/03 TwoFactor'),
      link('Passkeys', '/API Reference/04 Passkeys'),
      link('OAuth', '/API Reference/05 OAuth'),
      link('Admin', '/API Reference/06 Admin')
    ]
  },
  {
    text: 'Security',
    collapsed: true,
    items: [
      link('Session Revocation', '/Security/01 Session Revocation'),
      link('Metadata', '/Security/02 Metadata'),
      link('Password Policy', '/Security/03 Password Policy'),
      link('Responsible Disclosure', '/Security/04 Responsible Disclosure')
    ]
  },
  {
    text: 'Guides',
    collapsed: true,
    items: [
      link('Send Emails', '/Guides/01 Send Emails'),
      link('Send SMS', '/Guides/02 Send SMS'),
      link('Auth Events', '/Guides/03 Auth Events'),
      link('Protect Endpoints', '/Guides/04 Protect Endpoints'),
      link('Multi-Tenancy', '/Guides/06 Multi-Tenancy')
    ]
  },
  {
    text: 'Packages',
    collapsed: true,
    items: [
      link('Overview', '/Packages/00 Overview'),
      link('HPD.Auth', '/Packages/01 HPD.Auth'),
      link('Authentication', '/Packages/02 Authentication'),
      link('Two Factor', '/Packages/03 TwoFactor'),
      link('OAuth', '/Packages/04 OAuth'),
      link('Admin', '/Packages/05 Admin'),
      link('Authorization', '/Packages/06 Authorization'),
      link('Audit', '/Packages/07 Audit')
    ]
  }
]

export default defineConfig({
  title: 'HPD Auth',
  description: 'Embedded auth for .NET applications, from login to admin operations.',
  base,
  srcDir: '.',
  outDir: './.site-dist',
  cacheDir: './.site-cache',
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: 'HPD Auth',

    nav: [
      link('Get Started', '/Getting Started/02 Quick Start'),
      {
        text: 'Learn',
        items: [
          link('Authentication', '/Core Concepts/01 Authentication'),
          link('Sessions', '/Core Concepts/02 Sessions'),
          link('Events', '/Core Concepts/04 Events'),
          link('Security', '/Security/01 Session Revocation')
        ]
      },
      {
        text: 'APIs',
        items: [
          link('Auth API', '/API Reference/01 Auth'),
          link('Sessions API', '/API Reference/02 Sessions'),
          link('Admin API', '/API Reference/06 Admin')
        ]
      },
      link('Packages', '/Packages/00 Overview')
    ],

    sidebar,

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    search: {
      provider: 'local'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/HPD-AI/HPD-Auth-Framework' }
    ],

    footer: {
      message: 'Hosted-auth-service ergonomics, embedded in your .NET app.',
      copyright: 'Copyright © 2026 HPD AI'
    }
  },

  markdown: {
    theme: {
      light: 'github-light',
      dark: 'github-dark'
    },
    lineNumbers: true
  },

  head: [
    ['meta', { name: 'theme-color', content: '#0f766e' }],
    ['meta', { property: 'og:title', content: 'HPD Auth Framework' }],
    ['meta', {
      property: 'og:description',
      content: 'Embedded auth for .NET applications, from login to admin operations.'
    }]
  ]
})
