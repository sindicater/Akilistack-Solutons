// The five departments each workflow passes through on the belt.
// prop: what stands at the station (Prop.svelte). says: what the system records there.
// count: the stock before and after. gives: what is put on the file. takes: that is taken off again.
export default {
  engineering: { file: 'fa-clipboard-list', end: 'One job. Five teams, one record.', stops: [
    { name: 'Job desk', icon: 'fa-clipboard-list', prop: 'stamp', says: 'Job opened' },
    { name: 'Drawings', icon: 'fa-compass-drafting', prop: 'printer', says: 'Latest drawing' },
    { name: 'Stores', icon: 'fa-boxes-stacked', prop: 'shelf', says: 'Cement 80 → 79', count: [80, 79], gives: 'fa-box' },
    { name: 'Site', icon: 'fa-trowel-bricks', prop: 'crane', says: 'Work done', takes: true },
    { name: 'Sign-off', icon: 'fa-signature', prop: 'person', says: 'Approved' }
  ] },
  health: { file: 'fa-heart-pulse', end: 'One file. Typed once, seen by all.', stops: [
    { name: 'Reception', icon: 'fa-id-card', prop: 'stamp', says: 'File opened' },
    { name: 'Doctor', icon: 'fa-user-doctor', prop: 'person', doctor: true, says: 'Seen, test asked' },
    { name: 'Lab', icon: 'fa-flask', prop: 'flask', says: 'Result ready' },
    { name: 'Pharmacy', icon: 'fa-pills', prop: 'shelf', says: 'Stock 40 → 39', count: [40, 39], gives: 'fa-prescription-bottle-medical' },
    { name: 'Billing', icon: 'fa-receipt', prop: 'printer', says: 'Bill paid' }
  ] },
  school: { file: 'fa-graduation-cap', end: 'One learner. One record, start to end.', stops: [
    { name: 'Admission', icon: 'fa-id-badge', prop: 'stamp', says: 'Learner added' },
    { name: 'Timetable', icon: 'fa-calendar-days', prop: 'printer', says: 'Class given' },
    { name: 'Library', icon: 'fa-book', prop: 'shelf', says: 'Books 60 → 59', count: [60, 59], gives: 'fa-book' },
    { name: 'Class', icon: 'fa-chalkboard-user', prop: 'person', says: 'Marks entered' },
    { name: 'Parents', icon: 'fa-comment-sms', prop: 'phone', says: 'Report sent' }
  ] },
  buying: { file: 'fa-cart-shopping', end: 'One request. No paper chase.', stops: [
    { name: 'Request', icon: 'fa-hand', prop: 'person', says: 'Request made' },
    { name: 'Budget', icon: 'fa-scale-balanced', prop: 'screen', says: 'Money is there' },
    { name: 'Approval', icon: 'fa-stamp', prop: 'stamp', says: 'Approved' },
    { name: 'Stores', icon: 'fa-boxes-stacked', prop: 'shelf', says: 'Stock 12 → 13', count: [12, 13] },
    { name: 'Payment', icon: 'fa-receipt', prop: 'printer', says: 'Supplier paid' }
  ] },
  delivery: { file: 'fa-file-invoice', end: 'One order. The whole company knows.', stops: [
    { name: 'Sales', icon: 'fa-bell', prop: 'stamp', says: 'Order approved' },
    { name: 'Stores', icon: 'fa-boxes-stacked', prop: 'shelf', says: 'Stock 25 → 24', count: [25, 24], gives: 'fa-box' },
    { name: 'Finance', icon: 'fa-receipt', prop: 'printer', says: 'Invoice paid' },
    { name: 'Delivery', icon: 'fa-truck-fast', prop: 'truck', says: 'On the road', takes: true },
    { name: 'Manager', icon: 'fa-chart-simple', prop: 'screen', says: 'Sales went up' }
  ] },
  hr: { file: 'fa-user', end: 'One staff record, from CV to payday.', stops: [
    { name: 'Application', icon: 'fa-file-lines', prop: 'stamp', says: 'CV received' },
    { name: 'Interview', icon: 'fa-comments', prop: 'person', says: 'Chosen' },
    { name: 'Contract', icon: 'fa-file-signature', prop: 'printer', says: 'Signed' },
    { name: 'Attendance', icon: 'fa-user-clock', prop: 'screen', says: 'Days counted' },
    { name: 'Payroll', icon: 'fa-money-bill-wave', prop: 'phone', says: 'Salary sent' }
  ] },
  finance: { file: 'fa-coins', end: 'One ledger. Every shilling explained.', stops: [
    { name: 'Invoice', icon: 'fa-file-invoice-dollar', prop: 'stamp', says: 'Bill recorded' },
    { name: 'Matching', icon: 'fa-list-check', prop: 'screen', says: 'Matches the order' },
    { name: 'Approval', icon: 'fa-user-check', prop: 'person', says: 'Approved' },
    { name: 'Payment', icon: 'fa-money-bill-transfer', prop: 'phone', says: 'KSh 45,000 paid' },
    { name: 'Report', icon: 'fa-chart-line', prop: 'printer', says: 'Books balance' }
  ] }
}
