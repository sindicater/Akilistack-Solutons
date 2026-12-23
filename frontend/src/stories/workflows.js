// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/FlowBoard.svelte'
import engineering from '../scenes/workflows/engineering.svelte'
import health from '../scenes/workflows/health.svelte'
import school from '../scenes/workflows/school.svelte'
import buying from '../scenes/workflows/buying.svelte'
import delivery from '../scenes/workflows/delivery.svelte'
import hr from '../scenes/workflows/hr.svelte'
import finance from '../scenes/workflows/finance.svelte'

const chapters = [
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
  },
  {
    id: 'hr', c: '#ffb0c4', card: '#a02a55', cues: ['paper', 'pop', 'stamp', 'coins', 'clap'], icon: 'fa-people-group', name: 'HR',
    line: 'Somebody good has applied. Let us not lose the letter.',
    done: 'Hired, signed and paid, on one staff record.',
    cards: [
      { name: 'Application', icon: 'fa-file-lines', kind: 'Applicant', desc: 'Every application lands in one list. None is lost in an inbox.' },
      { name: 'Interview', icon: 'fa-comments', kind: 'HR team', desc: 'The panel scores in one place, so the choice is easy to explain.' },
      { name: 'Contract', icon: 'fa-file-signature', kind: 'HR manager', desc: 'Signed once. The staff file and the staff number open by themselves.' },
      { name: 'First pay', icon: 'fa-money-bill-wave', kind: 'Payroll', desc: 'Days worked and leave are already counted, so pay is right the first time.' }
    ]
  },
  {
    id: 'finance', c: '#a9c0d6', card: '#2f4a66', cues: ['printer', 'marker', 'coins', 'ding', 'chime'], icon: 'fa-coins', name: 'Finance',
    line: 'The month is ending and the books must agree.',
    done: 'Checked, paid and balanced. Nobody stayed late.',
    cards: [
      { name: 'Invoice', icon: 'fa-file-invoice-dollar', kind: 'Supplier', desc: 'Each bill is recorded once, with its date and the person who owns it.' },
      { name: 'Matching', icon: 'fa-list-check', kind: 'Accounts', desc: 'Order, delivery and bill are compared. If they differ, it stops here.' },
      { name: 'Payment', icon: 'fa-money-bill-transfer', kind: 'Finance manager', desc: 'Approved by the right person, paid, and posted to the ledger.' },
      { name: 'Report', icon: 'fa-chart-line', kind: 'Director', desc: 'The month closes on time, and the figures are ready to read.' }
    ]
  }
]

// The opening scene shows the same workflows as the decks below it.
export default {
  opening,
  openingProps: { flows: chapters },
  scenes: { engineering, health, school, buying, delivery, hr, finance },
  chapters
}
