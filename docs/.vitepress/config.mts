import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Learning Hub",
  description: "A personal knowledge base documenting my learnings in OOPs, DSA, system design, and more",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Examples', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: 'Core Concepts',
        items: [
          { text: 'OOPs', link: '/oops' },
          { text: 'Operating System', link: '/operating_system' },
          { text: 'Time & Space Complexity', link: '/time-and-space-complexity' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
