// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/ScreenWall.svelte'
import gather from '../scenes/command/gather.svelte'
import live from '../scenes/command/live.svelte'
import decide from '../scenes/command/decide.svelte'

const logo = (name) => `/tool-logos/${name}.svg`

export default {
  opening,
  scenes: { gather, live, decide },
  chapters: [
    {
      id: 'gather', c: '#4fd6e8', card: '#0d6474', cues: ['data', 'paper', 'gears', 'thud', 'chime'], icon: 'fa-filter', name: 'Collecting',
      line: 'Four places, four ways of counting. Which number is right?',
      done: 'One clean set of figures that everybody can trust.',
      cards: [
        { name: 'APIs', icon: 'fa-plug', kind: 'Connections', desc: 'Each system sends its figures without anyone retyping them.' },
        { name: 'Spreadsheets', icon: 'fa-file-excel', kind: 'Imports', desc: 'The sheets people already keep are welcome too.' },
        { name: 'Python', logo: logo('python'), kind: 'Cleaning', desc: 'Fixes duplicates, gaps and dates that do not match.' },
        { name: 'PostgreSQL', logo: logo('postgresql'), kind: 'Data store', desc: 'Keeps the figures behind every report in one place.' }
      ]
    },
    {
      id: 'live', c: '#ffc04d', card: '#8a5a0a', cues: ['boot', 'marker', 'alarm', 'sonar', 'chime'], icon: 'fa-tower-observation', name: 'Watching live',
      line: 'The room is dark. One by one, the screens come on.',
      done: 'Seen, sent and solved, all from one room.',
      cards: [
        { name: 'Command view', icon: 'fa-map-location-dot', kind: 'Operations', desc: 'Every site on one map, as things stand now.' },
        { name: 'Grafana', logo: logo('grafana'), kind: 'Live dashboards', desc: 'Charts that move while you are looking at them.' },
        { name: 'Alerts', icon: 'fa-triangle-exclamation', kind: 'Early warning', desc: 'The screen points to the one place that needs you.' },
        { name: 'Drill-down', icon: 'fa-magnifying-glass-chart', kind: 'The detail', desc: 'Open a site to see what is really going on there.' }
      ]
    },
    {
      id: 'decide', c: '#8ff0b4', card: '#146a4a', cues: ['marker', 'data', 'coins', 'paper', 'clap'], icon: 'fa-gavel', name: 'Deciding',
      line: 'The board meets at ten, and somebody will ask why.',
      done: 'The answer is on the table. Approved.',
      cards: [
        { name: 'Planning reports', icon: 'fa-chart-column', kind: 'Evidence', desc: 'Figures to support staffing and procurement.' },
        { name: 'Trends', icon: 'fa-chart-line', kind: 'Looking ahead', desc: 'Shows where the numbers are heading, not only where they are.' },
        { name: 'Budgets', icon: 'fa-coins', kind: 'Money', desc: 'Sets what was planned beside what was spent.' },
        { name: 'Excel & PDF', icon: 'fa-file-pdf', kind: 'Sharing', desc: 'Everyone leaves with the same pages in hand.' }
      ]
    }
  ]
}
