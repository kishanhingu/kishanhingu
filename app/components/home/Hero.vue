<script setup>
// Hero component logic
</script>

<template>
  <section
    class="relative min-h-dvh flex-1 flex flex-col justify-center items-center px-6 pt-24 pb-16 md:pt-28 md:pb-24 text-center overflow-hidden select-none bg-black">

    <!-- Background Blueprint Full-Stack/Laravel/Vue SVG Overlay -->
    <div class="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.1] lg:opacity-[0.22] overflow-hidden">
      <!-- Grid Background -->
      <div class="absolute inset-0"
        style="background-image: radial-gradient(rgba(255, 255, 255, 0.12) 1px, transparent 1px); background-size: 48px 48px;">
      </div>

      <!-- Left Column: Database ERD (next to heading) & Vue Reactivity (next to buttons) -->
      <div
        class="absolute left-[2%] sm:left-[4%] xl:left-[6%] top-[12%] bottom-[12%] flex flex-col justify-between text-white transition-all duration-300">
        <!-- Database Schema -->
        <div
          class="flex flex-col gap-2 scale-[0.55] sm:scale-[0.75] lg:scale-100 origin-left transition-all duration-300">
          <span class="font-mono text-[9px] uppercase tracking-wider opacity-30">Database Schema (ERD)</span>
          <svg width="240" height="130" viewBox="0 0 240 130" fill="none" stroke="currentColor" stroke-width="1">
            <!-- users table -->
            <rect x="0" y="10" width="95" height="70" rx="3" stroke-width="1.2" />
            <line x1="0" y1="26" x2="95" y2="26" />
            <text x="8" y="21" font-family="monospace" font-size="9.5" font-weight="bold" fill="currentColor"
              stroke="none">users</text>
            <text x="8" y="38" font-family="monospace" font-size="8" fill="currentColor" stroke="none">id [PK]</text>
            <text x="8" y="50" font-family="monospace" font-size="8" fill="currentColor" stroke="none">name</text>
            <text x="8" y="62" font-family="monospace" font-size="8" fill="currentColor" stroke="none">email [UQ]</text>

            <!-- posts table -->
            <rect x="145" y="25" width="95" height="70" rx="3" stroke-width="1.2" />
            <line x1="145" y1="41" x2="240" y2="41" />
            <text x="153" y="36" font-family="monospace" font-size="9.5" font-weight="bold" fill="currentColor"
              stroke="none">posts</text>
            <text x="153" y="53" font-family="monospace" font-size="8" fill="currentColor" stroke="none">id [PK]</text>
            <text x="153" y="65" font-family="monospace" font-size="8" fill="currentColor" stroke="none">user_id
              [FK]</text>
            <text x="153" y="77" font-family="monospace" font-size="8" fill="currentColor" stroke="none">title</text>

            <!-- Relationship line -->
            <path d="M 95 38 L 120 38 L 120 53 L 145 53" stroke-width="1" />
            <!-- Crow's foot -->
            <path d="M 139 49 L 145 53 L 139 57" />
            <!-- Single indicators on users -->
            <line x1="101" y1="33" x2="101" y2="43" />
            <line x1="105" y1="33" x2="105" y2="43" />
          </svg>
        </div>

        <!-- Vue.js Component -->
        <div
          class="flex flex-col gap-2 scale-[0.55] sm:scale-[0.75] lg:scale-100 origin-left transition-all duration-300">
          <span class="font-mono text-[9px] uppercase tracking-wider opacity-30">Vue.js Reactivity</span>
          <svg width="240" height="130" viewBox="0 0 240 130" fill="none" stroke="currentColor" stroke-width="1">
            <!-- Vue Logo in center -->
            <g transform="translate(100, 25) scale(0.55)">
              <path d="M 0 0 L 30 52 L 60 0 L 48 0 L 30 31.2 L 12 0 Z" fill="none" stroke-width="1.8" />
              <path d="M 12 0 L 30 31.2 L 48 0 L 38.5 0 L 30 15 L 21.5 0 Z" fill="none" stroke-width="1" />
            </g>
            <!-- Reactivity code details -->
            <rect x="0" y="75" width="100" height="24" rx="2" />
            <text x="6" y="89" font-family="monospace" font-size="8" fill="currentColor" stroke="none">const count =
              ref(0)</text>

            <rect x="145" y="75" width="95" height="24" rx="2" />
            <text x="151" y="89" font-family="monospace" font-size="8" fill="currentColor" stroke="none">computed(() =>
              ...)</text>

            <!-- Spacing arrow -->
            <path d="M 100 87 L 145 87" stroke-dasharray="2 2" />
            <path d="M 140 84 L 145 87 L 140 90" fill="currentColor" />

            <!-- Props and Events labels -->
            <text x="25" y="25" font-family="sans-serif" font-size="8" fill="currentColor" stroke="none">Props ↓</text>
            <text x="145" y="25" font-family="sans-serif" font-size="8" fill="currentColor" stroke="none">Events
              ↑</text>
          </svg>
        </div>
      </div>

      <!-- Right Column: Laravel Routing (next to heading) & API Request Cycle (next to buttons) -->
      <div
        class="absolute right-[2%] sm:right-[4%] xl:right-[6%] top-[12%] bottom-[12%] flex flex-col justify-between text-white transition-all duration-300">
        <!-- Laravel Pipeline -->
        <div
          class="flex flex-col gap-2 scale-[0.55] sm:scale-[0.75] lg:scale-100 origin-right transition-all duration-300">
          <span class="font-mono text-[9px] uppercase tracking-wider opacity-30">Laravel Routing (MVC)</span>
          <svg width="240" height="130" viewBox="0 0 240 130" fill="none" stroke="currentColor" stroke-width="1">
            <!-- Laravel Cube Logo -->
            <g transform="translate(195, 20) scale(0.55)">
              <path d="M 0 -24 L 20 -12 L 20 12 L 0 24 L -20 12 L -20 -12 Z" stroke-width="1.8" />
              <line x1="0" y1="-24" x2="0" y2="24" />
              <line x1="-20" y1="-12" x2="0" y2="0" />
              <line x1="20" y1="-12" x2="0" y2="0" />
            </g>

            <!-- Route block -->
            <rect x="0" y="5" width="135" height="32" rx="3" stroke-width="1.2" />
            <text x="8" y="18" font-family="monospace" font-size="8.5" font-weight="bold" fill="currentColor"
              stroke="none">routes/api.php</text>
            <text x="8" y="28" font-family="monospace" font-size="7.5" fill="currentColor"
              stroke="none">Route::get('/projects')</text>

            <!-- Controller block -->
            <rect x="0" y="65" width="135" height="32" rx="3" />
            <text x="8" y="78" font-family="monospace" font-size="8.5" font-weight="bold" fill="currentColor"
              stroke="none">ProjectController@index</text>
            <text x="8" y="88" font-family="monospace" font-size="7.5" fill="currentColor"
              stroke="none">Project::all()</text>

            <!-- Arrow -->
            <path d="M 67 37 L 67 65" />
            <path d="M 64 60 L 67 65 L 70 60" fill="currentColor" />
          </svg>
        </div>

        <!-- API Service Cycle -->
        <div
          class="flex flex-col gap-2 scale-[0.55] sm:scale-[0.75] lg:scale-100 origin-right transition-all duration-300">
          <span class="font-mono text-[9px] uppercase tracking-wider opacity-30">Client-Server API Cycle</span>
          <svg width="240" height="130" viewBox="0 0 240 130" fill="none" stroke="currentColor" stroke-width="1">
            <!-- Browser -->
            <rect x="0" y="20" width="75" height="50" rx="3" stroke-width="1.2" />
            <line x1="0" y1="34" x2="75" y2="34" />
            <circle cx="6" cy="27" r="1.5" fill="currentColor" />
            <circle cx="12" cy="27" r="1.5" fill="currentColor" />
            <text x="6" y="48" font-family="sans-serif" font-size="7" fill="currentColor" stroke="none">Vue
              Frontend</text>

            <!-- Server Rack -->
            <rect x="155" y="15" width="65" height="60" rx="3" stroke-width="1.2" />
            <rect x="161" y="23" width="53" height="9" rx="1" />
            <rect x="161" y="37" width="53" height="9" rx="1" />
            <rect x="161" y="51" width="53" height="9" rx="1" />
            <circle cx="166" cy="27" r="1" fill="emerald" />
            <circle cx="166" cy="41" r="1" fill="emerald" />
            <text x="158" y="83" font-family="sans-serif" font-size="7" fill="currentColor" stroke="none">Laravel
              Backend</text>

            <!-- Path lines -->
            <path d="M 75 35 L 155 35" />
            <path d="M 155 55 L 75 55" />

            <path d="M 150 32 L 155 35 L 150 38" fill="currentColor" />
            <path d="M 80 52 L 75 55 L 80 58" fill="currentColor" />

            <text x="83" y="28" font-family="monospace" font-size="6.5" fill="currentColor"
              stroke="none">axios.get()</text>
            <text x="83" y="49" font-family="monospace" font-size="6.5" fill="currentColor" stroke="none">JSON
              payload</text>
          </svg>
        </div>
      </div>

      <!-- Floating Tech Code Snippets -->
      <div class="absolute left-[25%] top-[14%] hidden md:block font-mono text-[10px] text-white/65">const data =
        ref([])</div>
      <div class="absolute right-[25%] top-[14%] hidden md:block font-mono text-[10px] text-white/65">return
        response()->json($data);</div>
      <div class="absolute left-[30%] bottom-[18%] hidden md:block font-mono text-[10px] text-white/65">npm run dev
      </div>
      <div class="absolute right-[30%] bottom-[18%] hidden md:block font-mono text-[10px] text-white/65">php artisan
        migrate</div>
    </div>

    <!-- Glowing Accent Radial Gradients (Behind content, low-opacity neon glow) -->
    <div
      class="absolute top-[25%] left-[20%] w-[350px] h-[350px] md:w-[650px] md:h-[650px] bg-brand-cyan/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none z-0">
    </div>
    <div
      class="absolute bottom-[25%] right-[20%] w-[350px] h-[350px] md:w-[650px] md:h-[650px] bg-brand-purple/10 rounded-full blur-[100px] md:blur-[130px] pointer-events-none z-0">
    </div>

    <!-- Content Container -->
    <div class="relative z-10 flex flex-col items-center max-w-4xl mx-auto">

      <!-- Availability Badge -->
      <div
        class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/10 cursor-default">
        <!-- Live status green dot -->
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span class="text-xs font-medium text-white/80 tracking-wide">Available for new projects</span>
      </div>

      <!-- Main Title -->
      <h1
        class="text-5xl sm:text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight text-white mt-8 leading-[1.05]">
        Kishan <span
          class="bg-gradient-to-r from-brand-cyan via-[#5ea2ff] to-brand-purple bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(0,188,212,0.2)]">Hingu</span>
      </h1>

      <!-- Handle -->
      <div class="mt-2">
        <span class="font-mono text-xs sm:text-sm tracking-wider uppercase text-neutral-400">
          Vue.js developer | Laravel developer | Full stack web developer
        </span>
      </div>

      <!-- Description -->
      <p class="text-base sm:text-lg md:text-xl text-neutral-400 max-w-3xl mt-8 leading-relaxed px-4 font-light">
        Building high-performance full-stack web applications with Vue.js and Laravel.<br class="hidden sm:inline" />
        Designing scalable backend systems and crafting clean, responsive user interfaces.
      </p>

      <!-- Action Row -->
      <div class="flex items-center justify-center gap-6 mt-10">

        <!-- View Projects Button -->
        <a href="#projects"
          class="font-medium text-sm px-4 py-2 rounded-xl bg-brand-cyan text-black hover:bg-[#00e5ff] hover:scale-[1.02] active:scale-95 transition-all duration-200">
          View Projects
        </a>

        <!-- Get in Touch Button -->
        <a href="#contact"
          class="font-medium text-sm px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] active:scale-95 transition-all duration-200">
          Get in Touch
        </a>

        <!-- GitHub Icon Link (Raw SVG, no background circle) -->
        <a href="https://github.com/kishanhingu" target="_blank" rel="noopener noreferrer"
          class="text-[#eaeaea] hover:text-white transition-colors duration-200 active:scale-95"
          aria-label="GitHub Profile">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </a>

        <!-- LinkedIn Icon Link (Raw SVG, no background circle) -->
        <a href="https://www.linkedin.com/in/kishan-hingu-36a147329/" target="_blank" rel="noopener noreferrer"
          class="text-[#eaeaea] hover:text-white transition-colors duration-200 active:scale-95"
          aria-label="LinkedIn Profile">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z" />
          </svg>
        </a>

      </div>

    </div>

    <!-- Scroll Down Indicator -->
    <div
      class="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10 cursor-pointer group">
      <span
        class="font-mono text-xs tracking-wider text-neutral-500 lowercase transition-colors duration-300 group-hover:text-brand-cyan select-none">scroll</span>
      <svg class="w-4 h-4 text-neutral-500 transition-colors duration-300 group-hover:text-brand-cyan animate-bounce"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>

  </section>
</template>
