<script setup>
import { ref, onMounted } from 'vue'

const isMounted = ref(false)

onMounted(() => {
  // Add a slight delay to trigger progress bar animations after component mounts
  setTimeout(() => {
    isMounted.value = true
  }, 150)
})

const skillCategories = [
  {
    title: 'Frontend Developer',
    icon: 'frontend',
    glowClass: 'hover:border-brand-cyan/30 hover:shadow-[0_0_40px_rgba(0,188,212,0.12)]',
    iconColor: 'text-brand-cyan',
    skills: [
      { name: 'Vue.js / Nuxt.js', level: 95 },
      { name: 'JavaScript (ES6+) / TypeScript', level: 90 },
      { name: 'Tailwind CSS / HTML5 / CSS3', level: 92 },
      { name: 'State Management (Vuex, pinia) / Vuelidate', level: 85 },
      { name: 'API Integration (Axios / Fetch)', level: 90 }
    ]
  },
  {
    title: 'Backend Developer',
    icon: 'backend',
    glowClass: 'hover:border-brand-purple/30 hover:shadow-[0_0_40px_rgba(168,85,247,0.12)]',
    iconColor: 'text-brand-purple',
    skills: [
      { name: 'PHP / Laravel', level: 75 },
      { name: 'RESTful API Development', level: 80 },
      { name: 'MySQL / MongoDB', level: 60 },
      { name: 'Error Handling & Debugging', level: 80 },
      { name: 'MVC Architecture', level: 75 }

    ]
  },
  {
    title: 'Tools & Workflow',
    icon: 'tools',
    glowClass: 'hover:border-brand-cyan/30 hover:shadow-[0_0_40px_rgba(0,188,212,0.12)]',
    iconColor: 'text-brand-cyan',
    skills: [
      { name: 'Git / GitHub Version Control', level: 80 },
      { name: 'Node.js & Express', level: 70 },
      { name: 'Postman & API Testing', level: 80 },
      { name: 'SEO & Web Performance', level: 85 },
      { name: 'Composer & npm Package Integration', level: 70  }
    ]
  }
]
</script>

<template>
  <section id="skills" class="relative bg-black px-6 py-20 md:py-28 overflow-hidden border-t border-white/5">
    <!-- Background Blueprint Overlay -->
    <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.08] lg:opacity-[0.15] overflow-hidden">
      <!-- Grid Background -->
      <div class="absolute inset-0"
        style="background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px); background-size: 48px 48px;">
      </div>
    </div>

    <!-- Glowing Accent Radial Gradients (Behind content, low-opacity neon glow) -->
    <div
      class="absolute top-[25%] left-[15%] w-72 h-72 md:w-128 md:h-128 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[25%] right-[15%] w-72 h-72 md:w-128 md:h-128 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-6xl mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center mb-16 md:mb-20">
        <!-- Subtitle -->
        <span class="font-logo text-xs sm:text-sm tracking-wider uppercase text-brand-cyan mb-3">
          // SKILLS & EXPERTISE
        </span>
        <!-- Main Title -->
        <h2 class="text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          Technical Proficiency
        </h2>
        <!-- Description -->
        <p class="text-base sm:text-lg text-neutral-400 max-w-2xl font-light">
          A breakdown of my technical stack and key capabilities across different roles.
        </p>
      </div>

      <!-- Skills Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        <div 
          v-for="category in skillCategories" 
          :key="category.title"
          :class="[
            'flex flex-col p-6 sm:p-8 bg-[#0b0b0d]/90 border border-white/10 rounded-2xl transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1 group',
            category.glowClass
          ]"
        >
          <!-- Card Header -->
          <div class="flex items-center gap-3.5 mb-8">
            <div class="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 group-hover:border-brand-cyan/20 transition-colors duration-300">
              <!-- Frontend Icon -->
              <svg v-if="category.icon === 'frontend'" :class="['w-6 h-6 shrink-0', category.iconColor]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
              </svg>
              <!-- Backend Icon -->
              <svg v-else-if="category.icon === 'backend'" :class="['w-6 h-6 shrink-0', category.iconColor]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3V7.5a3 3 0 013-3h13.5a3 3 0 013 3v3.75a3 3 0 01-3 3zm0 5.25h13.5m-13.5 0a3 3 0 01-3-3v-3.75a3 3 0 013-3h13.5a3 3 0 013 3v3.75a3 3 0 01-3 3z" />
              </svg>
              <!-- Full Stack Icon -->
              <svg v-else-if="category.icon === 'fullstack'" :class="['w-6 h-6 shrink-0', category.iconColor]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L12 7.5l5.571 2.25m0 0L21.75 12l-4.179 2.25m0 0l-5.571-3-5.571 3m11.142 0L12 16.5l-5.571-2.25" />
              </svg>
              <!-- Tools Icon -->
              <svg v-else-if="category.icon === 'tools'" :class="['w-6 h-6 shrink-0', category.iconColor]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white tracking-tight">
              {{ category.title }}
            </h3>
          </div>

          <!-- Skill Bars List -->
          <div class="space-y-6 flex-1">
            <div v-for="skill in category.skills" :key="skill.name" class="space-y-2.5">
              <div class="flex justify-between items-center text-sm">
                <span class="text-neutral-300 font-light group-hover:text-white transition-colors duration-300">
                  {{ skill.name }}
                </span>
                <span class="font-logo text-xs text-brand-cyan font-semibold">
                  {{ skill.level }}%
                </span>
              </div>
              <div class="relative h-2 w-full bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  class="h-full bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full transition-all duration-[1200ms] ease-out shadow-[0_0_8px_rgba(0,188,212,0.4)]"
                  :style="{ width: isMounted ? `${skill.level}%` : '0%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
