<script>
  // A sleeve along `d`, with a hand at its end. The faint edge keeps an arm visible against the body.
  export let d
  export let hand
  export let sleeve
  export let skin = '#7a4a2e'
  export let line = '#00000038'
</script>

<path {d} fill="none" stroke={line} stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
<path {d} fill="none" stroke={sleeve} stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
<circle cx={hand[0]} cy={hand[1]} r="10.500" fill={skin} stroke={line} stroke-width="2" />
