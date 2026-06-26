<script setup>
import Hero from '~/components/home/Hero.vue'
import About from '~/components/home/About.vue'
import Skills from '~/components/home/Skills.vue'
import Projects from '~/components/home/Projects.vue'
import Experience from '~/components/home/Experience.vue'
import Contact from '~/components/home/Contact.vue'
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
