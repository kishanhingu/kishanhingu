<script setup>
import { ref, onMounted } from 'vue'
import { sendContactEmail } from '~/services/email'

const isMounted = ref(false)

onMounted(() => {
  setTimeout(() => {
    isMounted.value = true
  }, 100)
})

// Form state
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

// Form validation and feedback states
const errors = ref({})
const isSubmitting = ref(false)
const isSubmitted = ref(false)

const validateEmail = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return re.test(email)
}

const handleSubmit = async () => {
  errors.value = {}
  
  if (!form.value.name.trim()) {
    errors.value.name = 'Name is required'
  }
  if (!form.value.email.trim()) {
    errors.value.email = 'Email is required'
  } else if (!validateEmail(form.value.email)) {
    errors.value.email = 'Please enter a valid email address'
  }
  if (!form.value.message.trim()) {
    errors.value.message = 'Message is required'
  }

  // If no errors, process form submission via EmailJS service
  if (Object.keys(errors.value).length === 0) {
    isSubmitting.value = true
    
    try {
      await sendContactEmail(
        form.value.name,
        form.value.email,
        form.value.subject,
        form.value.message
      )

      isSubmitted.value = true
      // Reset form
      form.value = {
        name: '',
        email: '',
        subject: '',
        message: ''
      }
    } catch (err) {
      console.error('EmailJS error:', err)
      if (err.message && err.message.includes('keys are missing')) {
        errors.value.submit = 'Form submission is temporarily unavailable (configuration missing). Please contact direct email instead.'
      } else {
        errors.value.submit = 'Failed to transmit message. Please verify your internet connection or email directly.'
      }
    } finally {
      isSubmitting.value = false
    }
  }
}

const handleReset = () => {
  isSubmitted.value = false
}
</script>

<template>
  <section id="contact" class="relative bg-black px-6 pt-20 pb-8 md:pt-28 md:pb-12 overflow-hidden border-t border-white/5">
    <!-- Background Grid Blueprint Overlay -->
    <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.08] lg:opacity-[0.15] overflow-hidden">
      <div class="absolute inset-0"
        style="background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px); background-size: 48px 48px;">
      </div>
    </div>

    <!-- Glowing Accent Radial Gradients -->
    <div
      class="absolute top-[20%] left-[10%] w-72 h-72 md:w-128 md:h-128 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[20%] right-[10%] w-72 h-72 md:w-128 md:h-128 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 max-w-6xl mx-auto flex flex-col">
      
      <div>
        <!-- Section Header -->
        <div class="flex flex-col items-center text-center mb-12 md:mb-20">
          <span class="font-logo text-xs sm:text-sm tracking-wider uppercase text-brand-cyan mb-3">
            // CONTACT
          </span>
          <h2 class="text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Get In Touch
          </h2>
          <p class="text-base sm:text-lg text-neutral-400 max-w-2xl font-light">
            Have an exciting project, potential role, or just want to connect? Let's build something together.
          </p>
        </div>

        <!-- Contact Grid Layout -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:items-stretch items-start max-w-5xl mx-auto">
          
          <!-- Left Panel: Connection Info & Terminal Mockup -->
          <div 
            :class="[
              'lg:col-span-5 space-y-6 transition-all duration-1000 ease-out',
              isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            ]"
          >
            <!-- Connect Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <!-- Email Card -->
              <a 
                href="mailto:hingukishan66@gamil.com" 
                class="flex items-center gap-4 p-4 bg-[#0b0b0d]/90 border border-white/10 rounded-xl hover:border-brand-cyan/30 hover:shadow-[0_0_20px_rgba(0,188,212,0.06)] hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div class="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-brand-cyan group-hover:bg-brand-cyan/10 group-hover:border-brand-cyan/25 transition-all duration-300">
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <span class="block font-logo text-[10px] text-neutral-500 uppercase tracking-wider">Email Direct</span>
                  <span class="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">hingukishan66@gamil.com</span>
                </div>
              </a>

              <!-- LinkedIn Card -->
              <a 
                href="https://www.linkedin.com/in/kishan-hingu-36a147329/" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center gap-4 p-4 bg-[#0b0b0d]/90 border border-white/10 rounded-xl hover:border-brand-purple/30 hover:shadow-[0_0_20px_rgba(168,85,247,0.06)] hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div class="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-brand-purple group-hover:bg-brand-purple/10 group-hover:border-brand-purple/25 transition-all duration-300">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
                  </svg>
                </div>
                <div>
                  <span class="block font-logo text-[10px] text-neutral-500 uppercase tracking-wider">Professional Network</span>
                  <span class="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">LinkedIn Profile</span>
                </div>
              </a>

              <!-- GitHub Card -->
              <a 
                href="https://github.com/kishanhingu" 
                target="_blank" 
                rel="noopener noreferrer"
                class="flex items-center gap-4 p-4 bg-[#0b0b0d]/90 border border-white/10 rounded-xl hover:border-brand-cyan/30 hover:shadow-[0_0_20px_rgba(0,188,212,0.06)] hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div class="p-2.5 rounded-lg bg-white/[0.03] border border-white/5 text-brand-cyan group-hover:bg-brand-cyan/10 group-hover:border-brand-cyan/25 transition-all duration-300">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </div>
                <div>
                  <span class="block font-logo text-[10px] text-neutral-500 uppercase tracking-wider">Open Source</span>
                  <span class="text-sm font-medium text-neutral-200 group-hover:text-white transition-colors">GitHub Repos</span>
                </div>
              </a>
            </div>

            <!-- Terminal Mockup -->
            <div class="w-full bg-[#0d1117] border border-[#30363d] rounded-xl p-4 sm:p-5 font-mono text-left shadow-2xl relative overflow-hidden hidden sm:block">
              <div class="space-y-1.5 text-[11px] sm:text-xs leading-relaxed text-[#c9d1d9]">
                <div>
                  <span class="text-[#ff7b72]">const</span>
                  <span class="text-[#c9d1d9]"> contact </span>
                  <span class="text-[#ff7b72]">=</span>
                  <span class="text-[#c9d1d9]"> {</span>
                </div>
                
                <div class="pl-4">
                  <span class="text-[#79c0ff]">status</span><span class="text-[#c9d1d9]">: </span>
                  <span class="text-[#a5d6ff]">"open_for_opportunities"</span><span class="text-[#c9d1d9]">,</span>
                </div>
                
                <div class="pl-4">
                  <span class="text-[#79c0ff]">availability</span><span class="text-[#c9d1d9]">: </span>
                  <span class="text-[#a5d6ff]">"remote_or_hybrid"</span><span class="text-[#c9d1d9]">,</span>
                </div>
                
                <div class="pl-4">
                  <span class="text-[#79c0ff]">location</span><span class="text-[#c9d1d9]">: </span>
                  <span class="text-[#a5d6ff]">"Gujarat, India"</span><span class="text-[#c9d1d9]">,</span>
                </div>
                
                <div class="pl-4">
                  <span class="text-[#79c0ff]">preferredStack</span><span class="text-[#c9d1d9]">: </span>
                  <span class="text-[#c9d1d9]">[</span><span class="text-[#a5d6ff]">"Vue.js"</span><span class="text-[#c9d1d9]">, </span><span class="text-[#a5d6ff]">"Nuxt"</span><span class="text-[#c9d1d9]">, </span><span class="text-[#a5d6ff]">"Laravel"</span><span class="text-[#c9d1d9]">]</span>
                </div>

                <div>
                  <span class="text-[#c9d1d9]">};</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Panel: Contact Form Card -->
          <div 
            :class="[
              'lg:col-span-7 transition-all duration-1000 ease-out delay-200 lg:h-full',
              isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            ]"
          >
            <div class="bg-[#0b0b0d]/90 border border-white/10 rounded-2xl p-6 sm:p-8 relative overflow-hidden lg:h-full flex flex-col justify-between">
              
              <!-- Form Success State -->
              <transition 
                enter-active-class="transition duration-500 ease-out" 
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" 
                leave-active-class="transition duration-300 ease-in"
                leave-from-class="opacity-100 scale-100" 
                leave-to-class="opacity-0 scale-95"
                mode="out-in"
              >
                <div v-if="isSubmitted" class="flex flex-col items-center justify-center py-12 text-center flex-1 my-auto">
                  <!-- Animated Console Transmission Badge -->
                  <div class="w-16 h-16 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center mb-6 text-brand-cyan animate-pulse">
                    <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  
                  <h3 class="font-logo text-xl text-white font-bold tracking-tight mb-2">
                    Transmission Secure
                  </h3>
                  <p class="text-neutral-400 text-sm max-w-sm font-light leading-relaxed mb-8">
                    Message packet received and cached. I will get back to you shortly.
                  </p>
                  
                  <button 
                    @click="handleReset"
                    class="font-logo text-xs font-bold px-4 py-2 border border-brand-cyan/30 text-brand-cyan bg-brand-cyan/5 hover:bg-brand-cyan hover:text-black rounded-lg transition-all duration-300 uppercase tracking-wider"
                  >
                    [ Send Another Message ]
                  </button>
                </div>

                <!-- Main Form Body -->
                <form v-else @submit.prevent="handleSubmit" class="space-y-5 flex-1 flex flex-col justify-between">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <!-- Name Input -->
                    <div class="flex flex-col gap-1.5">
                      <label for="name" class="font-logo text-xs uppercase tracking-wider text-neutral-400 font-semibold">Name</label>
                      <input 
                        id="name" 
                        v-model="form.name" 
                        type="text" 
                        placeholder="John Doe"
                        class="w-full bg-white/[0.02] border rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-brand-cyan/50 focus:shadow-[0_0_20px_rgba(0,188,212,0.1)] focus:ring-0 transition-all duration-300"
                        :class="errors.name ? 'border-red-500/50' : 'border-white/10'"
                      />
                      <span v-if="errors.name" class="text-xs text-red-500 font-light mt-0.5">{{ errors.name }}</span>
                    </div>

                    <!-- Email Input -->
                    <div class="flex flex-col gap-1.5">
                      <label for="email" class="font-logo text-xs uppercase tracking-wider text-neutral-400 font-semibold">Email</label>
                      <input 
                        id="email" 
                        v-model="form.email" 
                        type="email" 
                        placeholder="johndoe@example.com"
                        class="w-full bg-white/[0.02] border rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-brand-cyan/50 focus:shadow-[0_0_20px_rgba(0,188,212,0.1)] focus:ring-0 transition-all duration-300"
                        :class="errors.email ? 'border-red-500/50' : 'border-white/10'"
                      />
                      <span v-if="errors.email" class="text-xs text-red-500 font-light mt-0.5">{{ errors.email }}</span>
                    </div>
                  </div>

                  <!-- Subject Input -->
                  <div class="flex flex-col gap-1.5">
                    <label for="subject" class="font-logo text-xs uppercase tracking-wider text-neutral-400 font-semibold">Subject (Optional)</label>
                    <input 
                      id="subject" 
                      v-model="form.subject" 
                      type="text" 
                      placeholder="Collaboration opportunity..."
                      class="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-brand-cyan/50 focus:shadow-[0_0_20px_rgba(0,188,212,0.1)] focus:ring-0 transition-all duration-300"
                    />
                  </div>

                  <!-- Message Textarea -->
                  <div class="flex flex-col gap-1.5 flex-1">
                    <label for="message" class="font-logo text-xs uppercase tracking-wider text-neutral-400 font-semibold">Message</label>
                    <textarea 
                      id="message" 
                      v-model="form.message" 
                      placeholder="Hi Kishan, let's talk about..."
                      class="w-full flex-1 bg-white/[0.02] border rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-brand-cyan/50 focus:shadow-[0_0_20px_rgba(0,188,212,0.1)] focus:ring-0 transition-all duration-300 resize-none min-h-[120px]"
                      :class="errors.message ? 'border-red-500/50' : 'border-white/10'"
                    ></textarea>
                    <span v-if="errors.message" class="text-xs text-red-500 font-light mt-0.5">{{ errors.message }}</span>
                  </div>

                  <!-- Submission Error Message -->
                  <div v-if="errors.submit" class="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-light leading-relaxed">
                    {{ errors.submit }}
                  </div>

                  <!-- Submit Button -->
                  <button 
                    type="submit" 
                    :disabled="isSubmitting"
                    class="w-full mt-4 flex items-center justify-center gap-2 font-medium text-sm px-5 py-3 rounded-xl bg-brand-cyan text-black hover:bg-[#00e5ff] hover:shadow-[0_0_25px_rgba(0,188,212,0.35)] disabled:opacity-50 disabled:hover:shadow-none hover:scale-[1.01] active:scale-95 transition-all duration-200"
                  >
                    <!-- Loading Spinner or Normal Icon -->
                    <svg v-if="isSubmitting" class="animate-spin h-5 w-5 text-black" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span v-if="isSubmitting">Transmitting Packet...</span>
                    <span v-else>Send Message</span>
                  </button>
                </form>
              </transition>

            </div>
          </div>

        </div>
      </div>

      <!-- Copyright Footer -->
      <div class="mt-12 md:mt-16 border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span class="text-xs text-neutral-600 font-light text-center sm:text-left">
          © 2026 Kishan Hingu. All rights reserved.
        </span>
        <div class="flex items-center gap-5">
          <a 
            href="https://github.com/kishanhingu" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="text-neutral-500 hover:text-white transition-colors duration-200 active:scale-95"
            aria-label="GitHub Profile"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a 
            href="https://www.linkedin.com/in/kishan-hingu-36a147329/" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="text-neutral-500 hover:text-white transition-colors duration-200 active:scale-95"
            aria-label="LinkedIn Profile"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
            </svg>
          </a>
        </div>
      </div>

    </div>
  </section>
</template>
