// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/Blueprint.svelte'
import wire from '../scenes/network/wire.svelte'
import watch from '../scenes/network/watch.svelte'
import storm from '../scenes/network/storm.svelte'

const logo = (name) => `/tool-logos/${name}.svg`

export default {
  opening,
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
}
