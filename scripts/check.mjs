import { readFile } from 'node:fs/promises'

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8')
const css = await readFile(new URL('../src/styles.css', import.meta.url), 'utf8')
const script = await readFile(new URL('../src/main.js', import.meta.url), 'utf8')

const checks = [
  ['page has one h1', (html.match(/<h1\b/g) ?? []).length === 1],
  ['page has a main landmark', /<main\b/.test(html)],
  ['page has a skip link', /class="skip-link"/.test(html)],
  ['images have alternatives', !/<img\b(?![^>]*\balt=)/.test(html)],
  ['buttons declare a type', !/<button\b(?![^>]*\btype=)/.test(html)],
  ['external links are protected', !/target="_blank"(?![^>]*rel="noreferrer")/.test(html)],
  ['mobile breakpoint exists', /@media \(max-width: 520px\)/.test(css)],
  ['reduced motion is respected', /prefers-reduced-motion: reduce/.test(css)],
  ['interactive demo data exists', /const demoProjects =/.test(script)],
  ['signal state data exists', /const signalStates =/.test(script)],
]

const failures = checks.filter(([, passed]) => !passed)

for (const [label, passed] of checks) {
  console.log(`${passed ? '✓' : '✗'} ${label}`)
}

if (failures.length > 0) {
  process.exitCode = 1
}
