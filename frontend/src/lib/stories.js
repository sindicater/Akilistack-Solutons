// The card chapters on every service page. Each chapter has four cards; turning a card plays its
// part of the drawing with the same position in src/scenes. `cues` are sounds from sound.js:
// one per card, then one for when all four are out. `c` tints the page, `card` the card backs.
import { chapters as heist } from './heist.js'
import scout from '../scenes/heist/scout.svelte'
import pick from '../scenes/heist/pick.svelte'
import inside from '../scenes/heist/inside.svelte'
import guard from '../scenes/heist/guard.svelte'
import trail from '../scenes/heist/trail.svelte'
import wire from '../scenes/network/wire.svelte'
import watch from '../scenes/network/watch.svelte'
import storm from '../scenes/network/storm.svelte'
import call from '../scenes/ict/call.svelte'
import fix from '../scenes/ict/fix.svelte'
import learn from '../scenes/ict/learn.svelte'
import health from '../scenes/workflows/health.svelte'
import engineering from '../scenes/workflows/engineering.svelte'
import school from '../scenes/workflows/school.svelte'
import buying from '../scenes/workflows/buying.svelte'
import delivery from '../scenes/workflows/delivery.svelte'
import idea from '../scenes/software/idea.svelte'
import build from '../scenes/software/build.svelte'
import mobile from '../scenes/software/mobile.svelte'
import desktop from '../scenes/software/desktop.svelte'
import launch from '../scenes/software/launch.svelte'
import gather from '../scenes/command/gather.svelte'
import live from '../scenes/command/live.svelte'
import decide from '../scenes/command/decide.svelte'

const logo = (name) => `/tool-logos/${name}.svg`

export const stories = {
  cybersecurity: { chapters: heist, scenes: { scout, pick, inside, guard, trail } },

  network: {
    scenes: { wire, watch, storm },
    chapters: [
      {
        id: 'wire', c: '#ffd25e', card: '#1a4fae', cues: ['cable', 'data', 'bar', 'boot', 'chime'], icon: 'fa-screwdriver-wrench', name: 'Building it',
        line: 'An empty building. By the end of the day, everyone is connected.',
        done: 'Every floor is online, and the front door is guarded.',
        cards: [
          { name: 'Cabling', icon: 'fa-ethernet', kind: 'The foundation', desc: 'Runs a tidy line from the server room to every desk.' },
          { name: 'MikroTik', logo: logo('mikrotik'), kind: 'Routing & switching', desc: 'Sends traffic the right way and shares out the bandwidth.' },
          { name: 'pfSense', logo: logo('pfsense'), kind: 'Firewall & VPN', desc: 'Stands between the building and the internet.' },
          { name: 'Linux', logo: logo('linux'), kind: 'Servers', desc: 'A steady base for the services you depend on.' }
        ]
      },
      {
        id: 'watch', c: '#8ff0b4', card: '#146a4a', cues: ['data', 'gears', 'marker', 'alarm', 'chime'], icon: 'fa-eye', name: 'Watching it',
        line: 'Every device has a pulse. Somebody should be listening.',
        done: 'The hot switch is seen and cooled before anyone notices.',
        cards: [
          { name: 'SNMP', icon: 'fa-tower-broadcast', kind: 'Device protocol', desc: 'The common language devices use to report how they feel.' },
          { name: 'Prometheus', logo: logo('prometheus'), kind: 'Metrics', desc: 'Collects the readings, so trouble shows up early.' },
          { name: 'Grafana', logo: logo('grafana'), kind: 'Live dashboards', desc: 'Turns those readings into a picture you can follow.' },
          { name: 'Zabbix', icon: 'fa-bell', kind: 'Alerts', desc: 'Raises the alarm when a reading goes out of line.' }
        ]
      },
      {
        id: 'storm', c: '#ff9a8f', card: '#8e2a20', cues: ['boot', 'phone', 'sonar', 'data', 'chime'], icon: 'fa-cloud-bolt', name: 'Fixing it',
        line: 'A storm at night. The power goes, and a cable comes down.',
        done: 'Both offices stay connected while the cable is repaired.',
        cards: [
          { name: 'UPS', icon: 'fa-car-battery', kind: 'Backup power', desc: 'Batteries take over at once, so nothing switches off.' },
          { name: 'Phone alert', icon: 'fa-mobile-screen', kind: 'Notification', desc: 'Tells the right person what failed, and where.' },
          { name: 'Wireshark', logo: logo('wireshark'), kind: 'Troubleshooting', desc: 'Shows where a broken connection goes wrong.' },
          { name: 'Backup link', icon: 'fa-tower-cell', kind: 'Failover', desc: 'A second path carries the traffic until the first is mended.' }
        ]
      }
    ]
  },

  'ict-service-management': {
    scenes: { call, fix, learn },
    chapters: [
      {
        id: 'call', c: '#ff8a5c', card: '#c23a16', cues: ['phone', 'printer', 'stamp', 'steps', 'chime'], icon: 'fa-phone-volume', name: 'The call',
        line: 'It is 8:55. The laptop is smoking and the meeting is at 9.',
        done: 'Logged, ranked and on its way to a real person.',
        cards: [
          { name: 'Helpdesk', icon: 'fa-headset', kind: 'Support', desc: 'One place to ask for help, and somebody who answers.' },
          { name: 'Ticketing', icon: 'fa-ticket', kind: 'Requests', desc: 'Every problem gets a number, so none is forgotten.' },
          { name: 'Priority', icon: 'fa-fire', kind: 'What comes first', desc: 'Urgent work goes to the front of the queue.' },
          { name: 'Assignment', icon: 'fa-user-check', kind: 'Ownership', desc: 'One named person is responsible until it is fixed.' }
        ]
      },
      {
        id: 'fix', c: '#7fd6c4', card: '#17665b', cues: ['scan', 'paper', 'keys', 'tick', 'chime'], icon: 'fa-screwdriver-wrench', name: 'The fix',
        line: 'On the workbench: one very unhappy laptop.',
        done: 'Fixed on time. The laptop feels much better.',
        cards: [
          { name: 'Asset register', icon: 'fa-laptop', kind: 'Equipment', desc: 'Shows what it is, how old it is and who uses it.' },
          { name: 'Knowledge base', icon: 'fa-book-open', kind: 'Known answers', desc: 'Someone solved this before and wrote it down.' },
          { name: 'Remote support', icon: 'fa-computer-mouse', kind: 'Hands-on help', desc: 'Many faults can be fixed without leaving the desk.' },
          { name: 'SLA tracking', icon: 'fa-stopwatch', kind: 'Response times', desc: 'Keeps an eye on the promised time to fix.' }
        ]
      },
      {
        id: 'learn', c: '#8fb7ff', card: '#2450a0', cues: ['marker', 'buzzer', 'paper', 'coins', 'clap'], icon: 'fa-chart-column', name: 'The lesson',
        line: 'The same printer again? Time to look at the whole month.',
        done: 'Fewer faults next month, and a happier office.',
        cards: [
          { name: 'Service reports', icon: 'fa-chart-column', kind: 'Insight', desc: 'Shows the workload and how quickly it was handled.' },
          { name: 'Repeat faults', icon: 'fa-rotate', kind: 'Root causes', desc: 'Finds the one machine behind half of the calls.' },
          { name: 'Maintenance plan', icon: 'fa-calendar-check', kind: 'Prevention', desc: 'Books the service before the next breakdown.' },
          { name: 'Feedback', icon: 'fa-star', kind: 'How we did', desc: 'Asks the people we helped if it really helped.' }
        ]
      }
    ]
  },

  workflows: {
    scenes: { engineering, health, school, buying, delivery },
    chapters: [
      {
        id: 'engineering', c: '#ffc65c', card: '#8a5a0a', cues: ['paper', 'marker', 'crane', 'stamp', 'chime'], icon: 'fa-helmet-safety', name: 'Engineering',
        line: 'A river, a deadline and four teams that must agree.',
        done: 'Checked, signed and open. The first truck is across.',
        cards: [
          { name: 'Job request', icon: 'fa-clipboard-list', kind: 'Client brief', desc: 'The brief becomes a job with a number, a date and an owner.' },
          { name: 'Drawings', icon: 'fa-compass-drafting', kind: 'Design office', desc: 'Everyone builds from the newest drawing. Old ones are kept, but marked.' },
          { name: 'Site work', icon: 'fa-trowel-bricks', kind: 'On site', desc: 'Progress and photos come in from the site, on a phone.' },
          { name: 'Sign-off', icon: 'fa-signature', kind: 'Lead engineer', desc: 'Nothing opens until the right person has approved it.' }
        ]
      },
      {
        id: 'health', c: '#6fd3cf', card: '#0b6e74', cues: ['keys', 'ding', 'heart', 'paper', 'chime'], icon: 'fa-hospital-user', name: 'Healthcare',
        line: 'A patient walks in. The next few minutes should be simple.',
        done: 'Known, sorted and ready. The door to the ward is open.',
        cards: [
          { name: 'Registration', icon: 'fa-id-card', kind: 'Front desk', desc: 'Details are entered once and used everywhere after that.' },
          { name: 'Queue', icon: 'fa-users-line', kind: 'Waiting room', desc: 'Everyone can see whose turn it is.' },
          { name: 'Triage', icon: 'fa-heart-circle-exclamation', kind: 'Nurse', desc: 'Vital signs decide the order, so urgent cases do not wait.' },
          { name: 'Patient record', icon: 'fa-folder-open', kind: 'Doctor', desc: 'Allergies and past visits, open before the doctor sits down.' }
        ]
      },
      {
        id: 'school', c: '#8fc1ff', card: '#1f4f9c', cues: ['printer', 'bell', 'marker', 'phone', 'clap'], icon: 'fa-graduation-cap', name: 'School',
        line: 'First day of term, and everyone needs to be somewhere.',
        done: 'From first day to graduation, on one record.',
        cards: [
          { name: 'Admission', icon: 'fa-id-badge', kind: 'School office', desc: 'One form, and the learner has a place, a class and a number.' },
          { name: 'Timetable', icon: 'fa-calendar-days', kind: 'Head teacher', desc: 'Rooms, teachers and lessons that do not clash.' },
          { name: 'Marks', icon: 'fa-square-check', kind: 'Class teacher', desc: 'Marked once. Totals and averages add themselves up.' },
          { name: 'Report', icon: 'fa-comment-sms', kind: 'Parents', desc: 'Results reach home on a phone, not in a lost envelope.' }
        ]
      },
      {
        id: 'buying', c: '#c8b6ff', card: '#5b3fa0', cues: ['pop', 'coins', 'stamp', 'thud', 'chime'], icon: 'fa-cart-shopping', name: 'Purchasing',
        line: 'The old computer has given up. Can we buy another?',
        done: 'Asked, checked, approved and delivered. No paper chase.',
        cards: [
          { name: 'Request', icon: 'fa-hand', kind: 'Staff member', desc: 'Anyone can ask. The request goes straight to the right person.' },
          { name: 'Budget check', icon: 'fa-scale-balanced', kind: 'Finance', desc: 'The system knows what is left before anyone says yes.' },
          { name: 'Approval', icon: 'fa-stamp', kind: 'Manager', desc: 'One tap to approve, with a name and a time beside it.' },
          { name: 'Goods received', icon: 'fa-box-open', kind: 'Stores', desc: 'What arrived is matched to the order before the bill is paid.' }
        ]
      },
      {
        id: 'delivery', c: '#8fdc9f', card: '#22683a', cues: ['ding', 'thud', 'run', 'marker', 'chime'], icon: 'fa-truck-fast', name: 'Delivery',
        line: 'Somebody across town is waiting for a box.',
        done: 'Picked, packed, tracked and signed for.',
        cards: [
          { name: 'Order', icon: 'fa-bell', kind: 'Sales', desc: 'An order comes in and the stock is set aside at once.' },
          { name: 'Packing', icon: 'fa-box', kind: 'Warehouse', desc: 'The right item, from the right shelf, with a label on it.' },
          { name: 'Dispatch', icon: 'fa-route', kind: 'Driver', desc: 'The driver gets the route, and the office sees the van move.' },
          { name: 'Proof of delivery', icon: 'fa-signature', kind: 'Customer', desc: 'Signed on the driver’s phone and filed in seconds.' }
        ]
      }
    ]
  },

  software: {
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
  },

  'command-centre': {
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
}
