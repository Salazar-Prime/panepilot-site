import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/manrope'
import '@fontsource/fragment-mono'
import './styles.css'

const demoProjects = {
  atlas: {
    location: 'Local machine',
    title: 'Atlas API',
    response:
      'The token rotation is ready. Should I also migrate the two legacy refresh-token records?',
    placeholder: 'Reply to Codex…',
  },
  launchpad: {
    location: 'Local machine',
    title: 'Launchpad',
    response:
      'The responsive navigation is complete and all viewport checks now pass.',
    placeholder: 'Send a follow-up…',
  },
  signals: {
    location: 'SSH · gpu-lab',
    title: 'Signals',
    response:
      'Running the evaluation suite across the remaining three model snapshots…',
    placeholder: 'Claude is working…',
  },
}

const signalStates = {
  'needs-input': {
    title: 'Nothing disappears quietly.',
    copy:
      'Questions stay amber until you answer or a structured provider event proves execution continued.',
  },
  running: {
    title: 'Working means a turn is active.',
    copy:
      'Provider events show when an agent is generating or using tools—not merely when its terminal exists.',
  },
  'response-ready': {
    title: 'Finished answers stay visible.',
    copy:
      'A blue signal marks a response that is ready to review without pretending the entire terminal has completed.',
  },
  idle: {
    title: 'Open is not the same as busy.',
    copy:
      'A ready Codex or Claude session stays neutral until the next prompt starts a real turn.',
  },
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

const menuToggle = document.querySelector('[data-menu-toggle]')
const menu = document.querySelector('[data-menu]')

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!expanded))
  menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation')
  menu?.classList.toggle('is-open', !expanded)
})

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', 'Open navigation')
    menu?.classList.remove('is-open')
  })
})

document.querySelectorAll('[data-demo-project]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = demoProjects[button.dataset.demoProject]

    document.querySelectorAll('[data-demo-project]').forEach((projectButton) => {
      const isSelected = projectButton === button
      projectButton.classList.toggle('is-active', isSelected)
      projectButton.setAttribute('aria-pressed', String(isSelected))
    })

    document.querySelector('[data-demo-location]').textContent = project.location
    document.querySelector('[data-demo-title]').textContent = project.title
    document.querySelector('[data-demo-response]').textContent = project.response
    document.querySelector('[data-demo-placeholder]').textContent = project.placeholder
  })
})

document.querySelectorAll('[data-signal]').forEach((button) => {
  button.addEventListener('click', () => {
    const signal = button.dataset.signal
    const content = signalStates[signal]

    document.querySelectorAll('[data-signal]').forEach((signalButton) => {
      const isSelected = signalButton === button
      signalButton.classList.toggle('is-active', isSelected)
      signalButton.setAttribute('aria-selected', String(isSelected))
    })

    document.querySelector('[data-signal-code]').textContent = signal
    document.querySelector('[data-signal-title]').textContent = content.title
    document.querySelector('[data-signal-copy]').textContent = content.copy
  })
})

const header = document.querySelector('[data-header]')
const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 16)
}

window.addEventListener('scroll', updateHeader, { passive: true })
updateHeader()

if (reduceMotion) {
  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('is-visible')
  })
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    },
    { threshold: 0.12 },
  )

  document.querySelectorAll('.reveal').forEach((element) => {
    observer.observe(element)
  })
}

document.querySelector('[data-year]').textContent = new Date().getFullYear()
