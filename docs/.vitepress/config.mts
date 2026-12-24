import { defineConfig } from 'vitepress'

const systemDesignSidebar = [
  {
    text: 'System Design',
    items: [
      { text: 'Overview', link: '/system-design-hub' },
      { text: 'Scalability', link: '/system-design/scalability' },
      { text: 'Reliability', link: '/system-design/reliability' },
      { text: 'Consistent Hashing', link: '/system-design/consistent-hashing' },
      { text: 'Availability', link: '/system-design/availability' },
      { text: 'Single Point of Failure', link: '/system-design/single-point-of-failure' },
      { text: 'Latency vs Throughput vs Bandwidth', link: '/system-design/latency-vs-throughput-vs-bandwidth' },
      { text: 'CAP Theorem', link: '/system-design/cap-theorem' }
    ]
  }
]

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "My Learning Hub",
  description: "A personal knowledge base documenting my learnings in OOPs, DSA, system design, and more",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ],

    sidebar: {
      '/fundamentals': [
        {
          text: 'Fundamentals',
          items: [
            { text: 'Overview', link: '/fundamentals' },
            { text: 'Time & Space Complexity', link: '/time-and-space-complexity' },
            { text: 'OOPs', link: '/oops' },
            { text: 'Operating System', link: '/operating_system' }
          ]
        }
      ],
      '/time-and-space-complexity': [
        {
          text: 'Fundamentals',
          items: [
            { text: 'Overview', link: '/fundamentals' },
            { text: 'Time & Space Complexity', link: '/time-and-space-complexity' },
            { text: 'OOPs', link: '/oops' },
            { text: 'Operating System', link: '/operating_system' }
          ]
        }
      ],
      '/oops': [
        {
          text: 'Fundamentals',
          items: [
            { text: 'Overview', link: '/fundamentals' },
            { text: 'Time & Space Complexity', link: '/time-and-space-complexity' },
            { text: 'OOPs', link: '/oops' },
            { text: 'Operating System', link: '/operating_system' }
          ]
        }
      ],
      '/operating_system': [
        {
          text: 'Fundamentals',
          items: [
            { text: 'Overview', link: '/fundamentals' },
            { text: 'Time & Space Complexity', link: '/time-and-space-complexity' },
            { text: 'OOPs', link: '/oops' },
            { text: 'Operating System', link: '/operating_system' }
          ]
        }
      ],
      '/system-design-hub': systemDesignSidebar,
      '/system-design/': systemDesignSidebar,
      '/system_design': systemDesignSidebar
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
