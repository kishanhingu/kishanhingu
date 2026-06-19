<script setup>
const projects = [
  {
    title: 'StayEase',
    description: 'A hotel booking platform featuring dynamic SEO optimization across continent, country, and region pages. Developed a scalable location-based architecture with automated meta title and description generation, canonical URL management, and SEO-friendly routing based on hotel inventory data. Implemented structured content strategies and server-side rendering to improve search engine visibility, organic traffic, and user discoverability across global destinations.',
    tech: ['Nuxt.js', 'Laravel API', 'Admin Panel', 'SEO Tasks', 'Google Search Index'],
    icon: 'hotel'
  },
  {
    title: 'PortalCMS',
    description: 'A full-stack web application featuring separate admin and frontend interfaces for content management and publishing. Developed API-driven workflows with REST API integrations, dynamic data management, and customizable content structures. Integrated third-party packages and external services while building scalable application features to ensure seamless content delivery, system reliability, and an enhanced user experience.',
    tech: ['Nuxt.js', 'Laravel', 'MongoDB', 'REST APIs', 'Third-Party Integrations'],
    icon: 'cms'
  },
  {
    title: 'KnowledgeBase',
    description: 'A knowledge management platform built to create, organize, and deliver structured documentation and informational content. Developed dynamic content modules, advanced search functionality, and category-based navigation to improve content accessibility. Implemented API-powered content delivery, version management, and scalable backend architecture to support efficient knowledge sharing and long-term maintainability.',
    tech: ['Nuxt.js', 'Laravel', 'MongoDB', 'REST APIs', 'Search Optimization'],
    icon: 'book'
  }
]
</script>

<template>
  <section id="projects" class="relative bg-black px-6 py-20 md:py-28 overflow-hidden border-t border-white/5">
    
    <!-- Glowing Accent Radial Gradients (Behind content, low-opacity neon glow) -->
    <div
      class="absolute top-[15%] left-[5%] w-72 h-72 md:w-128 md:h-128 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[15%] right-[5%] w-72 h-72 md:w-128 md:h-128 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-6xl mx-auto">

      <!-- Section Header -->
      <div class="flex flex-col items-center text-center mb-16 md:mb-20">
        <!-- Subtitle -->
        <span class="font-logo text-xs sm:text-sm tracking-wider uppercase text-brand-cyan mb-3">
          // PROJECTS
        </span>
        <!-- Main Title -->
        <h2 class="text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          What I've Built
        </h2>
        <!-- Description -->
        <p class="text-base sm:text-lg text-neutral-400 max-w-2xl font-light">
          A selection of full-stack projects and web applications.
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        <div 
          v-for="project in projects" 
          :key="project.title"
          class="flex flex-col justify-between p-6 sm:p-8 bg-[#0b0b0d]/90 border border-white/10 rounded-2xl hover:border-brand-cyan/30 hover:shadow-[0_0_40px_rgba(0,188,212,0.12)] transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1 group"
        >
          <div>
            <!-- Card Header (Icon & Title) -->
            <div class="flex items-center gap-3.5">
              <!-- StayEase Icon (Hotel) -->
              <svg v-if="project.icon === 'hotel'" class="w-6 h-6 text-brand-cyan shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
              </svg>
              
              <!-- PortalCMS Icon (Asymmetric Grid) -->
              <svg v-else-if="project.icon === 'cms'" class="w-6 h-6 text-brand-cyan shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <rect x="3" y="3" width="7" height="9" rx="1" />
                <rect x="14" y="3" width="7" height="5" rx="1" />
                <rect x="3" y="16" width="7" height="5" rx="1" />
                <rect x="14" y="12" width="7" height="9" rx="1" />
              </svg>
              
              <!-- KnowledgeBase Icon (Book) -->
              <svg v-else-if="project.icon === 'book'" class="w-6 h-6 text-brand-cyan shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>

              <h3 class="text-xl font-bold text-white tracking-tight">
                {{ project.title }}
              </h3>
            </div>

            <!-- Description -->
            <p class="text-neutral-400 font-light text-sm sm:text-[15px] leading-relaxed mt-5 mb-6">
              {{ project.description }}
            </p>
          </div>

          <!-- Tech Stack Tags -->
          <div class="flex flex-wrap gap-2 mt-auto">
            <span 
              v-for="techItem in project.tech" 
              :key="techItem"
              class="font-logo text-[11px] sm:text-xs text-neutral-300 bg-white/[0.05] px-3 py-1 rounded-full group-hover:bg-white/[0.08] transition-colors duration-300"
            >
              {{ techItem }}
            </span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
