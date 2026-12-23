// Words for each service page. Scenes live in src/scenes, colours in src/themes.css.
export const pages = {
  cybersecurity: {
    title: 'Someone is always trying the door.',
    lead: 'We test your systems the way an intruder would, close what we find, and keep watch afterwards.',
    cta: 'Get your systems checked',
    workTitle: 'What we look into',
    work: [
      ['fa-door-open', 'Ways in', 'Open ports, forgotten accounts, weak passwords and unpatched systems, found before somebody else finds them.'],
      ['fa-mask', 'Penetration testing', 'With your written permission, we attempt a real break-in and show you exactly how far we got.'],
      ['fa-tower-observation', 'Threat monitoring', 'Firewall and traffic analysis that picks out unusual behaviour while there is still time to act.'],
      ['fa-file-shield', 'Audits and fixes', 'A clear report ranked by risk, then hands-on help closing each gap.']
    ],
    deckTitle: 'The tools under the coat',
    deckIntro: 'One deck, split five ways. Follow him from the first look to the final lock, and turn a card to see each tool at work.',
    deckCta: 'Follow him in',
    note: 'We only ever test systems with the owner’s written permission.'
  },
  network: {
    title: 'See the fault before the phone rings.',
    lead: 'Live monitoring for switches, servers, firewalls and UPS units, with an alert the moment something drops. Try it: click any device to take it offline.',
    cta: 'Plan your network',
    workTitle: 'What goes on the drawing',
    work: [
      ['fa-diagram-project', 'Design and cabling plans', 'A network laid out for the building, the people and the growth you expect.'],
      ['fa-heart-pulse', 'Live monitoring', 'Every device checked around the clock, with its health on one screen.'],
      ['fa-bell', 'Instant alerts', 'The right person is told what failed and where, so the fix starts sooner.'],
      ['fa-plug-circle-bolt', 'Power and backup', 'UPS and server room health tracked along with the network itself.']
    ],
    deckTitle: 'What we wire it with',
    deckIntro: 'Follow our technician from the first cable to the worst night of the year. Each card changes the picture.',
    deckCta: 'Follow the cable'
  },
  'ict-service-management': {
    title: 'Every request gets an owner.',
    lead: 'Helpdesk, ticketing, SLAs, assets and knowledge in one platform, so nothing is lost in a corridor conversation. Ring the bell to log one.',
    cta: 'See it with your team',
    workTitle: 'What the desk takes care of',
    work: [
      ['fa-ticket', 'Requests and incidents', 'Logged once, assigned to a person, and visible until the job is done.'],
      ['fa-stopwatch', 'Service levels', 'Response targets that everyone can see, with warnings before a deadline passes.'],
      ['fa-laptop', 'Assets', 'What you own, where it is, who has it and when it was last repaired.'],
      ['fa-book-open', 'Knowledge', 'Fixes written down once, so the same question is not solved twice.']
    ],
    deckTitle: 'Inside the platform',
    deckIntro: 'One bad morning, from the first call to the lesson learned. Each card moves the story on.',
    deckCta: 'Follow a ticket'
  },
  workflows: {
    title: 'Pick a workflow.\nWe build it.',
    lead: 'All work moves in steps, from one person to the next. We turn those steps into one system, whether you treat patients, run a school or pay a thousand staff.',
    cta: 'Tell us your workflow',
    workTitle: 'What every workflow gets',
    work: [
      ['fa-route', 'Your steps, in your order', 'We follow the work with you first, then build the screens to match it.'],
      ['fa-people-arrows', 'Clean handovers', 'When one person finishes, the next is told. Nothing waits on a desk unseen.'],
      ['fa-user-lock', 'Access by role', 'People see what their job needs, and private details stay private.'],
      ['fa-clipboard-check', 'A record of everything', 'Every change carries a name and a time, ready for review.']
    ],
    deckTitle: 'Pick a workflow',
    deckIntro: 'Seven kinds of work, each in four steps. Choose the one closest to yours and watch it move.',
    deckCta: 'See all seven',
    note: 'Yours is not here? We build it around you.'
  },
  software: {
    title: 'You describe it.\nWe build it.',
    lead: 'Web, mobile and desktop applications, with the APIs that join them up, shaped around how your organisation really works.',
    cta: 'Describe your idea',
    workTitle: 'Three pipelines, one team',
    work: [
      ['fa-link', 'APIs and integrations', 'Clean, documented connections, so your apps and the software you already have finally share data.'],
      ['fa-robot', 'Automation', 'Repeated manual steps handed over to code, with a record of each run.']
    ],
    deckTitle: 'Watch it being built',
    deckIntro: 'From an empty whiteboard to lift-off, with a stop at web, mobile and desktop. Each card adds a part.',
    deckCta: 'Watch one being built'
  },
  'command-centre': {
    title: 'One room.\nThe whole picture.',
    lead: 'Evidence-based dashboards for planning, budgeting and governance, with a single command view of operations.',
    cta: 'Plan your command view',
    workTitle: 'What goes on the wall',
    work: [
      ['fa-display', 'Live operations', 'What is happening now, across every site and department.'],
      ['fa-chart-line', 'Trends', 'How this month compares, and where the numbers are heading.'],
      ['fa-coins', 'Planning and budgets', 'Evidence to back a decision on money, people or equipment.'],
      ['fa-scale-balanced', 'Governance reports', 'Consistent figures for management, boards and auditors.']
    ],
    deckTitle: 'Behind the screens',
    deckIntro: 'From scattered figures to a decision. Each card switches something on.',
    deckCta: 'Step into the room'
  }
}
