<script setup>
import { ref, onMounted } from 'vue'

const isMounted = ref(false)

onMounted(() => {
  setTimeout(() => {
    isMounted.value = true
  }, 100)
})

const { experiences } = useExperience()
</script>

<template>
  <section id="experience" class="relative bg-black px-6 py-20 md:py-28 overflow-hidden border-t border-white/5">
    <!-- Background Grid Blueprint Overlay -->
    <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.08] lg:opacity-[0.15] overflow-hidden">
      <div class="absolute inset-0"
        style="background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px); background-size: 48px 48px;">
      </div>
    </div>

    <!-- Glowing Accent Radial Gradients -->
    <div
      class="absolute top-[25%] right-[15%] w-72 h-72 md:w-128 md:h-128 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[25%] left-[15%] w-72 h-72 md:w-128 md:h-128 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-6xl mx-auto">
      <!-- Section Header -->
      <div class="flex flex-col items-center text-center mb-16 md:mb-24">
        <span class="font-logo text-xs sm:text-sm tracking-wider uppercase text-brand-cyan mb-3">
          // EXPERIENCE
        </span>
        <h2 class="text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          Professional Journey
        </h2>
        <p class="text-base sm:text-lg text-neutral-400 max-w-2xl font-light">
          My path in crafting reliable web experiences, from backend schemas to frontend modules.
        </p>
      </div>

      <!-- Timeline Container -->
      <div class="relative mt-12 md:mt-20 max-w-5xl mx-auto">
        <!-- Middle Vertical Line (Desktop: Center, Mobile: Left) -->
        <div 
          class="absolute top-0 bottom-0 left-4 md:left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-brand-cyan via-brand-purple to-neutral-900 transition-all duration-[1500ms] ease-out origin-top"
          :style="{ transform: isMounted ? 'scaleY(1) translateX(-50%)' : 'scaleY(0) translateX(-50%)' }"
        ></div>

        <!-- Experience Items -->
        <div class="space-y-12 md:space-y-24">
          <div 
            v-for="(exp, index) in experiences" 
            :key="index"
            :class="[
              'relative flex flex-col md:flex-row items-start md:items-center transition-all duration-1000',
              isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            ]"
            :style="{ transitionDelay: `${index * 200}ms` }"
          >
            <!-- Timeline Dot (Desktop: Center, Mobile: Left) -->
            <div 
              class="absolute left-4 md:left-1/2 -translate-x-1/2 top-8 z-20 flex items-center justify-center"
            >
              <!-- Glowing Pulsing Ring -->
              <span class="absolute inline-flex h-6 w-6 rounded-full animate-ping opacity-75" :class="exp.pulseColor"></span>
              
              <!-- Core Inner Circle -->
              <div 
                class="relative h-4.5 w-4.5 rounded-full border-2 border-black z-30 transition-transform duration-300 group-hover:scale-125"
                :class="[exp.dotBg, exp.dotBorder]"
              ></div>
            </div>

            <!-- Card Content (Desktop: Alternating sides, Mobile: Left offset) -->
            <div 
              :class="[
                'w-[calc(100%-2.5rem)] md:w-[calc(50%-36px)] ml-10 md:ml-0 px-5 py-4 sm:px-6 sm:py-5 bg-[#0b0b0d]/90 border border-white/10 rounded-2xl transition-all duration-300 hover:scale-[1.01] hover:-translate-y-1 group relative z-10',
                exp.glowClass,
                index % 2 === 0 ? 'md:mr-auto md:text-left' : 'md:ml-auto md:text-left'
              ]"
            >
              <!-- Card Header -->
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <span class="font-logo text-xs text-brand-cyan font-bold tracking-wider uppercase">
                  [ {{ exp.period }} ]
                </span>
                <span class="text-neutral-400 font-logo text-sm font-semibold sm:text-base sm:text-right">
                  {{ exp.company }}
                </span>
              </div>

              <!-- Role Title -->
              <h3 class="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors duration-300">
                {{ exp.role }}
              </h3>

              <!-- Details Checklist -->
              <ul class="space-y-2 text-neutral-300 text-sm sm:text-[15px] font-light leading-relaxed mb-4">
                <li v-for="(detail, dIndex) in exp.details" :key="dIndex" class="flex items-start gap-2.5">
                  <svg 
                    class="w-4 h-4 shrink-0 mt-0.5" 
                    :class="exp.color === 'cyan' ? 'text-brand-cyan' : 'text-brand-purple'"
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor" 
                    stroke-width="2"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{{ detail }}</span>
                </li>
              </ul>

              <!-- Technologies Used -->
              <div class="flex flex-wrap gap-2 border-t border-white/5 pt-3">
                <span 
                  v-for="techItem in exp.tech" 
                  :key="techItem"
                  class="font-logo text-[10px] sm:text-xs text-neutral-300 bg-white/[0.04] px-2.5 py-1 rounded-full group-hover:bg-white/[0.07] border border-white/5 transition-colors duration-300"
                >
                  {{ techItem }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Scoped styles if any, but utility classes are fully capable */
</style>
