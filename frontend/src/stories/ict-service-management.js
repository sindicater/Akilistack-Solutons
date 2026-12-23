// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/TicketBoard.svelte'
import call from '../scenes/ict/call.svelte'
import fix from '../scenes/ict/fix.svelte'
import learn from '../scenes/ict/learn.svelte'

export default {
  opening,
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
}
