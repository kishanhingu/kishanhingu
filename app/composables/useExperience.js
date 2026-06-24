import { computed } from 'vue'

export const useExperience = () => {
  const experiences = [
    {
      role: 'Full Stack Web Developer',
      period: 'Jan 2026 - Present',
      company: 'Clavier Technologies',
      details: [
        'Developed responsive user interfaces using Vue.js and Nuxt.js.',
        'Built and maintained backend features using Laravel.',
        'Integrated and consumed REST APIs.',
        'Implemented search and filter functionalities.',
        'Performed SEO optimization and search indexing tasks.',
        'Worked with AI tools such as Claude for development assistance.'
      ],
      tech: ['Vue.js', 'Nuxt.js', 'Laravel', 'PHP', 'REST API', 'JavaScript', 'SEO', 'Search Indexing', 'UI Development', 'Search Filters', 'Claude AI'],
      color: 'cyan',
      glowClass: 'hover:border-brand-cyan/30 hover:shadow-[0_0_40px_rgba(0,188,212,0.12)]',
      dotBg: 'bg-brand-cyan',
      dotBorder: 'border-brand-cyan/50',
      pulseColor: 'bg-brand-cyan/30'
    }
  ]

  // Dynamic experience calculation starting from Jan 1st, 2026
  const totalExperience = computed(() => {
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

  return {
    experiences,
    totalExperience
  }
}
