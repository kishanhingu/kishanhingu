<script setup>
import { computed } from 'vue'
import aboutImg from '~/assets/images/about-img.webp'

// Dynamic experience calculation starting from Jan 1st, 2026
const experience = computed(() => {
  const startDate = new Date('2026-01-01')
  const currentDate = new Date()

  const yearsDiff = currentDate.getFullYear() - startDate.getFullYear()
  const monthsDiff = currentDate.getMonth() - startDate.getMonth()

  // Calculate total months of experience
  let totalMonths = yearsDiff * 12 + monthsDiff

  // Adjust if current day is before start day (to count full months)
  if (currentDate.getDate() < startDate.getDate()) {
    totalMonths--
  }

  if (totalMonths < 12) {
    return {
      value: `${totalMonths}+`,
      label: totalMonths === 1 ? 'Month Experience' : 'Months Experience'
    }
  } else {
    const expYears = Math.floor(totalMonths / 12)
    const remainingMonths = totalMonths % 12
    if (remainingMonths === 0) {
      return {
        value: `${expYears}+`,
        label: expYears === 1 ? 'Year Experience' : 'Years Experience'
      }
    } else {
      const decimalYears = (totalMonths / 12).toFixed(1)
      const displayYears = decimalYears.endsWith('.0') ? parseInt(decimalYears) : decimalYears
      return {
        value: `${displayYears}+`,
        label: 'Years Experience'
      }
    }
  }
})
</script>

<template>
  <section id="about" class="relative bg-black px-6 py-20 md:py-28 overflow-hidden border-t border-white/5">
    <!-- Background Blueprint Overlay -->
    <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.1] lg:opacity-[0.22] overflow-hidden">
      <!-- Grid Background -->
      <div class="absolute inset-0"
        style="background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px); background-size: 48px 48px;">
      </div>
    </div>

    <!-- Glowing Accent Radial Gradients (Behind content, low-opacity neon glow) -->
    <div
      class="absolute top-[20%] right-[10%] w-72 h-72 md:w-128 md:h-128 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[20%] left-[10%] w-72 h-72 md:w-128 md:h-128 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-6xl mx-auto">

      <!-- Section Header -->
      <div class="flex flex-col items-center text-center mb-16 md:mb-20">
        <!-- Subtitle -->
        <span class="font-logo text-xs sm:text-sm tracking-wider uppercase text-brand-cyan mb-3">
          // ABOUT
        </span>
        <!-- Main Title -->
        <h2 class="text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          Building Web Apps That Scale
        </h2>
        <!-- Description -->
        <p class="text-base sm:text-lg text-neutral-400 max-w-2xl font-light">
          Not just code — production-ready systems that deliver.
        </p>
      </div>

      <!-- Two-Column Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

        <!-- Row 1 Left: Image Card (stretches to match Row 1 Right height) -->
        <div class="lg:col-span-6 w-full lg:h-full">
          <div
            class="relative w-full h-full min-h-[260px] sm:min-h-[320px] rounded-2xl border border-white/10 overflow-hidden shadow-[0_0_30px_rgba(0,188,212,0.15)] group transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(0,188,212,0.25)]">
            <img :src="aboutImg" alt="Code Editor Mockup"
              class="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>

        <!-- Row 1 Right: Bio Paragraphs + Stats Grid (grouped together) -->
        <div class="lg:col-span-6 flex flex-col justify-between lg:h-full">
          <!-- Bio Paragraphs -->
          <div class="text-neutral-400 font-light text-base leading-relaxed space-y-6">
            <p>
              I'm Kishan Hingu, a full-stack web developer specializing in Vue.js and Laravel. I focus on creating
              high-performance, responsive frontends combined with robust, secure, and scalable backend architectures.
            </p>
            <p>
              My passion lies in bridging the gap between design and functionality. I believe a great web application
              isn't just about beautiful pixels—it's also about speed, security, and a system architecture that scales
              effortlessly.
            </p>
            <p>
              I have been building frontend applications using Nuxt and Vue, creating developer tools, and writing
              about Vue.js and Laravel development.
            </p>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-2 gap-4 mt-8 lg:mt-6">
            <!-- Card 1 -->
            <div
              class="flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-brand-cyan/20 transition-all duration-300 group">
              <span
                class="text-2xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors duration-300">{{
                experience.value }}</span>
              <span class="text-[10px] sm:text-xs text-neutral-500 font-mono tracking-wide uppercase text-center px-1">{{ experience.label
                }}</span>
            </div>
            <!-- Card 2 -->
            <div
              class="flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-brand-cyan/20 transition-all duration-300 group">
              <span
                class="text-2xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors duration-300">1</span>
              <span class="text-[10px] sm:text-xs text-neutral-500 font-mono tracking-wide uppercase text-center px-1">Project Ongoing</span>
            </div>
            <!-- Card 3 -->
            <div
              class="flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-brand-cyan/20 transition-all duration-300 group">
              <span
                class="text-2xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors duration-300">1</span>
              <span class="text-[10px] sm:text-xs text-neutral-500 font-mono tracking-wide uppercase text-center px-1">Laravel & Nuxt</span>
            </div>
            <!-- Card 4 -->
            <div
              class="flex flex-col items-center justify-center p-3.5 sm:p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-brand-cyan/20 transition-all duration-300 group">
              <span
                class="text-2xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors duration-300">∞</span>
              <span class="text-[10px] sm:text-xs text-neutral-500 font-mono tracking-wide uppercase text-center px-1">Bugs Squashed</span>
            </div>
          </div>
        </div>

        <!-- Row 2 Left: Terminal Mockup -->
        <div class="lg:col-span-6 w-full flex flex-col items-start">
          <!-- whoami Badge -->
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#161b22] border border-[#30363d] text-white font-mono text-xs mb-3 shadow-sm select-none">
            <span class="text-brand-cyan font-bold">&gt;</span>
            <span class="font-bold tracking-wide">whoami</span>
          </div>

          <!-- Code Editor Container -->
          <div class="w-full max-w-lg bg-[#0d1117] border border-[#30363d] rounded-xl p-4 sm:p-5 font-mono text-left shadow-2xl relative overflow-hidden">
            <div class="space-y-1 text-[11px] sm:text-xs leading-normal sm:leading-relaxed text-[#c9d1d9]">
              <div>
                <span class="text-[#ff7b72]">const</span>
                <span class="text-[#c9d1d9]"> kishan </span>
                <span class="text-[#ff7b72]">=</span>
                <span class="text-[#c9d1d9]"> {</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">role</span><span class="text-[#c9d1d9]">: </span>
                <span class="text-[#a5d6ff]">"Full Stack Web Developer"</span><span class="text-[#c9d1d9]">,</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">experience</span><span class="text-[#c9d1d9]">: </span>
                <span class="text-[#a5d6ff]">"{{ experience.value }} {{ experience.label.toLowerCase().replace(' experience', '') }}"</span><span class="text-[#c9d1d9]">,</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">location</span><span class="text-[#c9d1d9]">: </span>
                <span class="text-[#a5d6ff]">"Gujarat, India"</span><span class="text-[#c9d1d9]">,</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">education</span><span class="text-[#c9d1d9]">: {</span>
                <div class="pl-4 mt-0.5">
                  <span class="text-[#79c0ff]">bachelors</span><span class="text-[#c9d1d9]">: </span>
                  <span class="text-[#a5d6ff]">"B.com - Veer Narmad South Gujarat University"</span>
                </div>
                <span class="text-[#c9d1d9]">},</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">currentFocus</span><span class="text-[#c9d1d9]">: </span>
                <span class="text-[#a5d6ff]">"Nuxt.js • Laravel • Full-Stack Web Development"</span><span class="text-[#c9d1d9]">,</span>
              </div>
              
              <div class="pl-4">
                <span class="text-[#79c0ff]">github</span><span class="text-[#c9d1d9]">: </span>
                <a href="https://github.com/kishanhingu" target="_blank" rel="noopener noreferrer" class="text-[#a5d6ff] hover:underline hover:text-[#58a6ff]">"https://github.com/kishanhingu"</a><span class="text-[#c9d1d9]">,</span>
              </div>

              <div class="pl-4">
                <span class="text-[#79c0ff]">linkedin</span><span class="text-[#c9d1d9]">: </span>
                <a href="https://www.linkedin.com/in/kishan-hingu-36a147329/" target="_blank" rel="noopener noreferrer" class="text-[#a5d6ff] hover:underline hover:text-[#58a6ff]">"https://www.linkedin.com/in/kishan-hingu-36a147329/"</a>
              </div>

              <div>
                <span class="text-[#c9d1d9]">};</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Row 2 Right: Empty spacer for alignment on desktop -->
        <div class="hidden lg:block lg:col-span-6"></div>

      </div>

    </div>
  </section>
</template>
