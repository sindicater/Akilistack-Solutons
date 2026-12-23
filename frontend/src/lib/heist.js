// The five chapters of the cybersecurity deck. Each has exactly four cards, and turning
// a card plays its part of the matching scene in src/scenes/heist (same order).
// `cues` are the sounds in sound.js: one per card, then one for when all four are out.
const logo = (name) => `/tool-logos/${name}.svg`

export const chapters = [
  {
    id: 'scout', c: '#ff6f5b', card: '#7a2018', cues: ['knock', 'sonar', 'camera', 'glass'], icon: 'fa-binoculars', name: 'Scouting',
    line: 'Before anyone breaks in, they stand outside and look.',
    done: 'Now he knows the doors, the staff and the weak window.',
    cards: [
      { name: 'Nmap', icon: 'fa-door-open', kind: 'Port scanning', desc: 'Finds every device on a network and the doors left open.' },
      { name: 'Amass', icon: 'fa-building', kind: 'Asset discovery', desc: 'Finds forgotten sites and servers still under your name.' },
      { name: 'theHarvester', icon: 'fa-address-book', kind: 'Public information', desc: 'Collects staff names and emails anyone can find online.' },
      { name: 'Nikto', icon: 'fa-window-restore', kind: 'Web server checks', desc: 'Spots outdated software and risky files on a website.' }
    ]
  },
  {
    id: 'pick', c: '#ff6f5b', card: '#7a2018', cues: ['pin', 'pin', 'pin', 'pin', 'unlock'], icon: 'fa-unlock-keyhole', name: 'Lock breaking',
    line: 'Every password is a lock. Each card lifts one pin.',
    done: 'It is open. The password was 1234.',
    cards: [
      { name: 'Hydra', icon: 'fa-dragon', kind: 'Login testing', desc: 'Tries long lists of passwords against a live login.' },
      { name: 'John the Ripper', icon: 'fa-user-secret', kind: 'Password cracking', desc: 'Works out weak passwords from a stolen password file.' },
      { name: 'Hashcat', icon: 'fa-microchip', kind: 'High-speed cracking', desc: 'Uses graphics cards to guess passwords at huge speed.' },
      { name: 'Aircrack-ng', icon: 'fa-wifi', kind: 'Wi-Fi testing', desc: 'Checks whether your Wi-Fi password can be broken.' }
    ]
  },
  {
    id: 'inside', c: '#ff6f5b', card: '#7a2018', cues: ['creak', 'keys', 'drawer', 'safe'], icon: 'fa-door-open', name: 'Getting inside',
    line: 'Through the door. How far can he get?',
    done: 'All the way to the safe. He takes nothing and leaves you a list.',
    cards: [
      { name: 'Metasploit', logo: logo('metasploit'), kind: 'Penetration testing', desc: 'Proves which weaknesses really let someone in.' },
      { name: 'Burp Suite', logo: logo('burpsuite'), kind: 'Web app testing', desc: 'Tests logins, forms and sessions on websites and APIs.' },
      { name: 'sqlmap', icon: 'fa-database', kind: 'Database testing', desc: 'Shows if a web form can be tricked into giving up records.' },
      { name: 'Kali Linux', logo: logo('kalilinux'), kind: 'Security platform', desc: 'The system testers run, with the whole toolkit on board.' }
    ]
  },
  {
    id: 'guard', c: '#5fd6a4', card: '#14573f', cues: ['bar', 'lock', 'bark', 'bigbark', 'run'], icon: 'fa-shield-dog', name: 'Defending',
    line: 'Same man, other side of the door. Now he locks it.',
    done: 'Barred, locked and guarded. The intruder has gone.',
    cards: [
      { name: 'pfSense', logo: logo('pfsense'), kind: 'Firewall', desc: 'Bars the door: decides what may enter or leave.' },
      { name: 'Fail2ban', icon: 'fa-ban', kind: 'Login protection', desc: 'Locks out an address after too many wrong passwords.' },
      { name: 'Suricata', icon: 'fa-dog', kind: 'Intrusion detection', desc: 'The first guard dog. Barks when traffic looks like an attack.' },
      { name: 'Wazuh', icon: 'fa-tower-observation', kind: 'Security monitoring', desc: 'The second dog. Watches every computer from one place.' }
    ]
  },
  {
    id: 'trail', c: '#5fd6a4', card: '#14573f', cues: ['steps', 'disk', 'ghost', 'stamp', 'cage'], icon: 'fa-shoe-prints', name: 'Tracking',
    line: 'If somebody did get in, they left tracks.',
    done: 'Found. You know who, how and when.',
    cards: [
      { name: 'Wireshark', logo: logo('wireshark'), kind: 'Traffic analysis', desc: 'Follows the footprints left in network traffic.' },
      { name: 'Autopsy', icon: 'fa-hard-drive', kind: 'Disk forensics', desc: 'Recovers deleted files and activity from a disk.' },
      { name: 'Volatility', icon: 'fa-memory', kind: 'Memory forensics', desc: 'Shows what was running in a computer’s memory.' },
      { name: 'YARA', icon: 'fa-fingerprint', kind: 'Malware matching', desc: 'Compares files with the patterns of known malware.' }
    ]
  }
]
