import { writable } from 'svelte/store'

// Single source for contact details: change them here and every section updates.
export const contact = {
  email: 'akilistack254@gmail.com',
  phone: '+254 714 067 461',
  tel: 'tel:+254714067461',
  whatsapp: 'https://wa.me/254714067461',
  location: 'Nairobi, Kenya'
}

// Add the company's own profile URLs to show these icons in the footer.
export const socials = [
  { label: 'LinkedIn', icon: 'fa-linkedin-in', href: '' },
  { label: 'X', icon: 'fa-x-twitter', href: '' }
].filter((s) => s.href)

// The deck to open on a service page, set by a button higher up the page.
export const chosen = writable(null)

// Topic preselected in the contact form when a visitor clicks through from a service.
export const topic = writable('')

export const services = [
  { icon: 'fa-headset', title: 'ICT Service Management', slug: 'ict-service-management', brief: 'One helpdesk for every request, asset and deadline.', short: 'ICT support', desc: 'Helpdesk, ticketing, SLAs, asset and knowledge management — one platform that keeps your whole organisation supported.' },
  { icon: 'fa-shield-halved', title: 'Cybersecurity', slug: 'cybersecurity', brief: 'Monitoring, firewalls and audits that keep your data safe.', short: 'Cybersecurity', desc: 'Threat monitoring, firewall and traffic analysis, security operations and audits that keep your systems and data safe.' },
  { icon: 'fa-diagram-project', title: 'Workflows/ERPs', slug: 'workflows', brief: 'Hospital, school, HR or finance: your work, in one system.', short: 'Workflows/ERPs', desc: 'Health, engineering, schools, purchasing, deliveries, HR or finance: pick your kind of work and see the system we would build around it.' },
  { icon: 'fa-network-wired', title: 'Network & Infrastructure', slug: 'network', brief: 'Switches, servers and power, watched live with instant alerts.', short: 'Network', desc: 'Live monitoring of switches, servers, firewalls and UPS, with instant alerts and infrastructure health dashboards.' },
  { icon: 'fa-code', title: 'Software Development', slug: 'software', brief: 'Web, mobile and desktop apps, delivered fast and built to grow.', short: 'Software', desc: 'Web, mobile and desktop applications, and the APIs behind them — ready-made, plug-and-play products delivered fast and built to scale.' },
  { icon: 'fa-chart-line', title: 'Reports & Command Centre', slug: 'command-centre', brief: 'Your whole operation, on one screen.', short: 'Command centre', desc: 'Evidence-based dashboards for planning, budgeting and governance, with a single command view of operations.' }
]

export const whyUs = [
  { icon: 'fa-box-open', title: 'Ready-made & plug-and-play', desc: 'A finished product you can see working before you commit.' },
  { icon: 'fa-lock', title: 'Security-first by design', desc: 'Data protection is part of the design, not added afterwards.' },
  { icon: 'fa-location-dot', title: 'Local Nairobi support', desc: 'People nearby who know your environment and respond fast.' },
  { icon: 'fa-gauge-high', title: 'Live in weeks, not years', desc: 'Most platforms are live across an organisation in about six weeks.' }
]

export const stats = [
  { value: '12+', label: 'Integrated modules' },
  { value: '6 wks', label: 'To full go-live' },
  { value: '24/7', label: 'Monitoring & support' },
  { value: '100%', label: 'Organisation-wide licence' }
]

export const faqs = [
  { q: 'Can we see the system before we commit?', a: 'Yes. Our products are ready-made, so we show you a working system first. You decide after you have seen it, not before.' },
  { q: 'How long does it take to go live?', a: 'Most platforms are fully live across an organisation in about six weeks. For a custom build, we agree the timeline with you at the design stage.' },
  { q: 'Where is our data hosted?', a: 'On your own infrastructure, under your control.' },
  { q: 'Do you charge per user?', a: 'No. You get one organisation-wide licence with no per-user fees, so everyone who needs the system can use it.' },
  { q: 'What if we need something that does not exist yet?', a: 'We build it. We design custom systems, integrations, dashboards and automations around the way your organisation works.' },
  { q: 'What happens after launch?', a: 'We train your team, then stay on with ongoing support and maintenance.' }
]
