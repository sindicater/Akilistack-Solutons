// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/Editor.svelte'
import idea from '../scenes/software/idea.svelte'
import build from '../scenes/software/build.svelte'
import mobile from '../scenes/software/mobile.svelte'
import desktop from '../scenes/software/desktop.svelte'
import launch from '../scenes/software/launch.svelte'

const logo = (name) => `/tool-logos/${name}.svg`

export default {
  opening,
  scenes: { idea, build, mobile, desktop, launch },
  chapters: [
    {
      id: 'idea', c: '#ffcf6b', card: '#8a5a0a', cues: ['pop', 'marker', 'scan', 'data', 'chime'], icon: 'fa-lightbulb', name: 'The idea',
      line: 'A conversation, and an empty board.',
      done: 'Everyone can see the same idea now.',
      cards: [
        { name: 'Conversation', icon: 'fa-comments', kind: 'Listening', desc: 'You explain how the work gets done. We ask questions.' },
        { name: 'Sketches', icon: 'fa-pencil', kind: 'Drawing it', desc: 'Rough screens are quick to draw and easy to change.' },
        { name: 'Prototype', icon: 'fa-mobile-screen-button', kind: 'Trying it', desc: 'Something you can tap before anything is built.' },
        { name: 'Git', logo: logo('git'), kind: 'Version control', desc: 'Keeps every version, so any change can be undone.' }
      ]
    },
    {
      id: 'build', c: '#a6e36b', card: '#5b3fa0', cues: ['thud', 'gears', 'crane', 'pop', 'chime'], icon: 'fa-window-maximize', name: 'Web pipeline',
      line: 'We build it from the bottom up.',
      done: 'It stands, it runs, and the button works.',
      cards: [
        { name: 'PostgreSQL', logo: logo('postgresql'), kind: 'The foundation', desc: 'Stores your data safely underneath everything else.' },
        { name: 'Python', logo: logo('python'), kind: 'The engine', desc: 'Does the work behind the screen: rules, reports, automation.' },
        { name: 'Svelte', logo: logo('svelte'), kind: 'The front', desc: 'The part people see. This website uses it too.' },
        { name: 'JavaScript', logo: logo('javascript'), kind: 'The controls', desc: 'Makes buttons and forms answer straight away.' }
      ]
    },
    {
      id: 'mobile', c: '#8fd0ff', card: '#0f5a94', cues: ['scan', 'boot', 'tick', 'ding', 'chime'], icon: 'fa-mobile-screen-button', name: 'Mobile pipeline',
      line: 'Your customers are on their phones. So we go there.',
      done: 'Tested, published and in everybody’s pocket.',
      cards: [
        { name: 'Flutter', logo: logo('flutter'), kind: 'One code, two phones', desc: 'Written once, it runs on Android and on iPhone.' },
        { name: 'Kotlin', logo: logo('kotlin'), kind: 'Native Android', desc: 'For apps that lean on the camera, location or fingerprint.' },
        { name: 'Device testing', icon: 'fa-mobile-screen', kind: 'Real phones', desc: 'Tried on small, old and slow phones, not only new ones.' },
        { name: 'App stores', icon: 'fa-cloud-arrow-up', kind: 'Release', desc: 'We prepare the listing and publish it for you.' }
      ]
    },
    {
      id: 'desktop', c: '#ffb37a', card: '#97400c', cues: ['boot', 'disk', 'printer', 'up', 'chime'], icon: 'fa-desktop', name: 'Desktop pipeline',
      line: 'Some work belongs on a proper computer.',
      done: 'Installed, working offline and kept up to date.',
      cards: [
        { name: 'PyQt', logo: logo('qt'), kind: 'The window', desc: 'Python applications with real menus, tables and shortcuts.' },
        { name: 'SQLite', logo: logo('sqlite'), kind: 'Works offline', desc: 'Work is saved on the computer, even when the internet is down.' },
        { name: 'Installer', icon: 'fa-compact-disc', kind: 'Packing', desc: 'One file to open. No technician needed on every desk.' },
        { name: 'Updates', icon: 'fa-rotate', kind: 'Staying current', desc: 'New versions arrive without anyone reinstalling.' }
      ]
    },
    {
      id: 'launch', c: '#ff9ccb', card: '#93306a', cues: ['scan', 'crane', 'lights', 'steam', 'rocket'], icon: 'fa-rocket', name: 'The launch',
      line: 'Tested, packed and standing on the pad.',
      done: 'Three, two, one. You are live.',
      cards: [
        { name: 'Testing', icon: 'fa-list-check', kind: 'Final checks', desc: 'We try to break it before your users do.' },
        { name: 'Docker', logo: logo('docker'), kind: 'Packing', desc: 'Everything it needs in one box that runs the same anywhere.' },
        { name: 'Linux', logo: logo('linux'), kind: 'The launch pad', desc: 'Runs your platform on servers you control.' },
        { name: 'Node.js', logo: logo('nodejs'), kind: 'Live connections', desc: 'Keeps real-time services and integrations running.' }
      ]
    }
  ]
}
