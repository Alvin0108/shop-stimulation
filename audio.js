// Small original cues, synthesized on demand. Audio starts only after a user gesture.
(()=>{
 const button=document.querySelector('#sound'),Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio){button.disabled=true;button.textContent='Sound unavailable';return}
 let context,muted=true,lastWok=0,nextBeat=0,beat=0
 function note(frequency,at,length,volume,type='sine'){
  const oscillator=context.createOscillator(),gain=context.createGain()
  oscillator.type=type;oscillator.frequency.setValueAtTime(frequency,at)
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.012)
  gain.gain.exponentialRampToValueAtTime(.0001,at+length)
  oscillator.connect(gain).connect(context.destination);oscillator.start(at);oscillator.stop(at+length+.02)
 }
 button.onclick=()=>{
  context??=new Audio();muted=!muted
  if(!muted)context.resume();else context.suspend()
  button.textContent=muted?'🔇 Sound off':'🔊 Sound on';button.setAttribute('aria-pressed',String(!muted))
 }
 window.playGameSound=kind=>{
  if(muted||!context||document.hidden)return
  const t=context.currentTime
  if(kind==='cash'){note(880,t,.14,.045);note(1320,t+.075,.25,.035)}
  if(kind==='wok'&&t-lastWok>.8){lastWok=t;note(180,t,.08,.02,'sawtooth');note(300,t+.06,.12,.015,'triangle')}
  if(kind==='fever')for(const [i,f] of [392,494,587,784].entries())note(f,t+i*.11,.32,.035,'triangle')
 }
 // A small original pulse follows an active Fever and stops when its timer ends.
 setInterval(()=>{
  if(muted||!context||document.hidden||typeof g==='undefined'||g.fever<=0){nextBeat=0;beat=0;return}
  if(context.currentTime<nextBeat)return
  const tones=[392,494,587,659,587,494,440,523],t=context.currentTime+.02
  note(tones[beat%tones.length],t,.22,.018,'triangle')
  if(beat%2===0)note(196,t,.12,.013,'sine')
  beat++;nextBeat=t+.3
 },120)
})()
