<script setup>
import { ref } from 'vue'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}
</script>

<template>
  <header class="fixed top-0 left-0 z-50 w-full bg-black/10 border-b border-white/5 backdrop-blur-md transition-all duration-300">
    <div class="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-2 group focus:outline-none">
        <span class="font-logo text-base font-semibold tracking-wide select-none bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-cyan bg-clip-text text-transparent transition-opacity duration-300 group-hover:opacity-80">
          Kishan Hingu
        </span>
      </a>

      <!-- Desktop Navigation Links -->
      <nav class="hidden md:flex items-center gap-8">
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          class="text-sm font-medium text-text-muted hover:text-text-active transition-all duration-200 focus:outline-none focus-visible:text-text-active"
        >
          {{ item.name }}
        </a>
      </nav>

      <!-- Mobile Menu Button -->
      <button
        @click="toggleMobileMenu"
        class="md:hidden relative w-8 h-8 text-text-muted hover:text-text-active focus:outline-none"
        aria-label="Toggle navigation menu"
      >
        <!-- Top line -->
        <span
          class="absolute left-[6px] w-5 h-0.5 bg-current rounded transition-all duration-300"
          :class="{ 'top-[15px] rotate-45': isMobileMenuOpen, 'top-[10px]': !isMobileMenuOpen }"
        ></span>
        <!-- Middle line -->
        <span
          class="absolute left-[6px] top-[15px] w-5 h-0.5 bg-current rounded transition-all duration-300"
          :class="{ 'opacity-0 scale-0': isMobileMenuOpen }"
        ></span>
        <!-- Bottom line -->
        <span
          class="absolute left-[6px] w-5 h-0.5 bg-current rounded transition-all duration-300"
          :class="{ 'top-[15px] -rotate-45': isMobileMenuOpen, 'top-[20px]': !isMobileMenuOpen }"
        ></span>
      </button>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMobileMenuOpen"
        class="md:hidden w-full absolute top-16 left-0 bg-[#0c0c0e]/95 backdrop-blur-lg border-b border-white/5 px-6 py-6 flex flex-col gap-5 shadow-2xl"
      >
        <a
          v-for="item in navItems"
          :key="item.name"
          :href="item.href"
          @click="isMobileMenuOpen = false"
          class="text-base font-medium text-text-muted hover:text-text-active transition-all duration-200 py-1"
        >
          {{ item.name }}
        </a>
      </div>
    </transition>
  </header>
</template>
