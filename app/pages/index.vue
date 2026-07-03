<script setup>
import Hero from '~/components/home/Hero.vue'
import About from '~/components/home/About.vue'
import Skills from '~/components/home/Skills.vue'
import Projects from '~/components/home/Projects.vue'
import Experience from '~/components/home/Experience.vue'
import Contact from '~/components/home/Contact.vue'

useSeoMeta({
  // Core SEO Meta Tags
  title: 'Kishan Hingu — Full Stack Developer, Laravel & Nuxt.js',
  description: 'Kishan Hingu is a Full Stack Developer specializing in Laravel and Nuxt.js. I design high-performance web systems and responsive frontends. Explore my work.',
  keywords: 'Kishan Hingu, Full Stack Developer, Laravel Developer, Vue.js Developer, Nuxt.js Developer, PHP Developer, Web Developer Portfolio, Clavier Technologies',
  author: 'Kishan Hingu',

  // Open Graph (OG) / Facebook / LinkedIn / WhatsApp / Instagram Meta Tags
  ogType: 'website',
  ogUrl: 'https://kishan-hingu.vercel.app/',
  ogTitle: 'Kishan Hingu — Full Stack Developer, Laravel & Nuxt.js',
  ogDescription: 'Kishan Hingu is a Full Stack Developer specializing in Laravel and Nuxt.js. I design high-performance web systems and responsive frontends. Explore my work.',
  ogImage: 'https://kishan-hingu.vercel.app/images/og-image.png',
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Kishan Hingu Portfolio Live Preview',
  ogSiteName: 'Kishan Hingu Portfolio',

  // Twitter Card Meta Tags
  twitterCard: 'summary_large_image',
  twitterTitle: 'Kishan Hingu — Full Stack Developer, Laravel & Nuxt.js',
  twitterDescription: 'Kishan Hingu is a Full Stack Developer specializing in Laravel and Nuxt.js. I design high-performance web systems and responsive frontends. Explore my work.',
  twitterImage: 'https://kishan-hingu.vercel.app/images/og-image.png',
  twitterImageAlt: 'Kishan Hingu Portfolio Live Preview'
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://kishan-hingu.vercel.app/' }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebSite',
            '@id': 'https://kishan-hingu.vercel.app/#website',
            'url': 'https://kishan-hingu.vercel.app/',
            'name': 'Kishan Hingu Portfolio',
            'description': 'The official portfolio site of Kishan Hingu, a Full Stack Developer. Browse high-performance web applications built using Laravel and Nuxt.js. Explore my work.',
            'publisher': {
              '@id': 'https://kishan-hingu.vercel.app/#person'
            }
          },
          {
            '@type': 'Person',
            '@id': 'https://kishan-hingu.vercel.app/#person',
            'name': 'Kishan Hingu',
            'url': 'https://kishan-hingu.vercel.app/',
            'image': 'https://kishan-hingu.vercel.app/images/og-image.png',
            'sameAs': [
              'https://github.com/kishanhingu',
              'https://www.linkedin.com/in/kishan-hingu-36a147329/'
            ],
            'jobTitle': 'Full Stack Web Developer',
            'worksFor': {
              '@type': 'Organization',
              'name': 'Clavier Technologies'
            },
            'description': 'Kishan Hingu is a Full Stack Developer specializing in Laravel and Nuxt.js. I design high-performance web systems and responsive frontends. Explore my work.',
            'knowsAbout': [
              'Vue.js',
              'Nuxt.js',
              'Laravel',
              'PHP',
              'JavaScript',
              'TypeScript',
              'REST APIs',
              'SEO',
              'Search Indexing',
              'Web Development',
              'Tailwind CSS',
              'MySQL',
              'MongoDB',
              'Git'
            ],
            'hasOccupation': {
              '@type': 'Occupation',
              'name': 'Full Stack Web Developer',
              'occupationLocation': {
                '@type': 'City',
                'name': 'Gujarat, India'
              }
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://kishan-hingu.vercel.app/#about',
            'url': 'https://kishan-hingu.vercel.app/#about',
            'name': 'About — Kishan Hingu, Laravel & Nuxt.js Web Developer',
            'description': 'Meet Kishan Hingu, a software engineer specializing in frontend and backend systems. I build scalable architectures using Nuxt.js and Laravel. Learn about me.',
            'isPartOf': {
              '@id': 'https://kishan-hingu.vercel.app/#website'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://kishan-hingu.vercel.app/#projects',
            'url': 'https://kishan-hingu.vercel.app/#projects',
            'name': 'Projects — Kishan Hingu, Full Stack Web Applications',
            'description': 'Discover custom web applications built by Kishan Hingu, featuring StayEase and PortalCMS. I build API-driven frontend tools and CMS platforms. View my projects.',
            'isPartOf': {
              '@id': 'https://kishan-hingu.vercel.app/#website'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://kishan-hingu.vercel.app/#skills',
            'url': 'https://kishan-hingu.vercel.app/#skills',
            'name': 'Skills — Kishan Hingu, Laravel & Nuxt.js Tech Stack',
            'description': 'See web development skills of Kishan Hingu. I specialize in Vue.js interfaces, Laravel REST APIs, MySQL databases, and CSS frameworks. Check out my stack.',
            'isPartOf': {
              '@id': 'https://kishan-hingu.vercel.app/#website'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://kishan-hingu.vercel.app/#experience',
            'url': 'https://kishan-hingu.vercel.app/#experience',
            'name': 'Experience — Kishan Hingu, Full Stack Work Portfolio',
            'description': 'Review the professional experience of Kishan Hingu. As a Full Stack Developer at Clavier Technologies, I deploy custom web applications. See my career path.',
            'isPartOf': {
              '@id': 'https://kishan-hingu.vercel.app/#website'
            }
          },
          {
            '@type': 'WebPage',
            '@id': 'https://kishan-hingu.vercel.app/#contact',
            'url': 'https://kishan-hingu.vercel.app/#contact',
            'name': 'Contact — Kishan Hingu, Hire Full Stack Web Developer',
            'description': 'Contact Kishan Hingu for full stack web development opportunities. As a Laravel and Nuxt.js Developer, I build secure, scalable websites. Get in touch today.',
            'isPartOf': {
              '@id': 'https://kishan-hingu.vercel.app/#website'
            }
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <main class="flex-1 flex flex-col">
    <Hero />
    <About />
    <Projects />
    <Skills />
    <Experience />
    <Contact />
  </main>
</template>
