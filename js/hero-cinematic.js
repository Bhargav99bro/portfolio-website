// The plate, atmosphere and unwarped portrait have independent depth.
document.addEventListener('DOMContentLoaded',()=>{
  const $=s=>document.querySelector(s), hero=$('#hero'), anchor=$('#heroFullBodyCharacter'),subject=$('.arrival08')
  const nav=$('#tacticalHeader'), skip=$('#skip06'), replay=$('#replay06')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const type=['#v3HeroPretitle','#v3BrushShell','#v3HeroUnderline','#v3HeroTechnical','#v3HeroSupport','#heroCtaWrapper']
  let tl,done=false
  const portrait=$('#heroFullBodyCharacter picture'),scan=$('.scan07'),field=$('.field07'),beam=$('.beam07')
  const contour=[[3.97, 40.33, 56.93], [6.97, 38.87, 58.69], [9.96, 40.23, 55.47], [12.96, 41.7, 54.1], [15.95, 40.62, 51.95], [18.95, 35.25, 58.4], [21.94, 30.08, 63.48], [24.93, 26.27, 65.43], [27.93, 24.61, 66.31], [30.92, 23.73, 66.21], [33.92, 22.36, 68.36], [36.91, 22.17, 68.46], [39.91, 23.24, 68.75], [42.84, 25.68, 67.58], [45.83, 28.52, 66.8], [48.83, 29.59, 67.38], [51.82, 27.83, 65.82], [54.82, 29.2, 64.75], [57.81, 31.64, 65.72], [60.81, 31.15, 65.92], [63.8, 30.76, 66.6], [66.8, 32.32, 66.5], [69.79, 32.03, 66.7], [72.79, 31.05, 62.7], [75.78, 30.37, 62.01], [78.78, 30.66, 62.5], [81.77, 29.39, 62.3], [84.7, 30.37, 62.01], [87.7, 31.25, 61.52], [90.69, 31.54, 61.91], [93.68, 30.96, 65.04], [96.68, 29.39, 70.31]]
  scan.hidden=true
  const sparks=contour.flatMap(([v,left,right],i)=>[left,right].map((x,k)=>{
    const dot=document.createElement('i')
    dot.style.cssText='left:'+x+'%;top:'+v+'%;width:'+(1+i%3)+'px'
    scan.append(dot)
    return {dot,v,x:(k?1:-1)*(12+(i*13+k*7)%41),y:(i*7+k*3)%25-12}
  }))
  function converge(timeline){
    for(const {dot,v,x,y} of sparks){
      const t=.93+v*.0118
      timeline.fromTo(dot,{x,y,opacity:0},{x:0,y:0,opacity:.95,duration:.21,ease:'power2.in'},t-.18)
        .to(dot,{opacity:0,duration:.13},t+.03)
    }
  }
  const gallery=$('#exhibits'),text=hero.querySelectorAll('.editorial-top-block,.editorial-bottom-block'),room=$('.room06'),trail=$('.lightTrail07')
  const move=$('.move08'),lens=$('.zoom08'),shadow=$('#shadow06'),space=$('#space08')
  let h=0,x=0,y=0,zoom=1,previous=-1
  const clamp=n=>Math.min(1,Math.max(0,n))
  const ease=n=>{n=clamp(n);return n*n*(3-2*n)}
  const portraitLayout=matchMedia('(max-width:768px)')
  const title=$('.brush-title-svg')
  const desktopBox=title.getAttribute('viewBox')
  function fitTitle(){
    // Retain the authored SVG layers. Fit their actual advance on narrow screens.
    const advance=title.querySelector('text').getComputedTextLength()
    title.setAttribute('viewBox',portraitLayout.matches && advance ? '-16 0 '+(advance+32)+' 160' : desktopBox)
  }
  portraitLayout.addEventListener('change',fitTitle)
  document.fonts.ready.then(fitTitle)
  fitTitle()
  function measure(){
    hero.classList.toggle('stage08',!motion.matches)
    const r=anchor.getBoundingClientRect()
    h=hero.offsetHeight
    space.style.height=motion.matches?'0px':h+'px'
    x=hero.clientWidth/2-r.left-r.width*(portraitLayout.matches?474/1024:.477)
    y=hero.clientHeight*(portraitLayout.matches ? .47 : .5)-r.top-r.height/2
    zoom=Math.min(3.65,2.05*h/r.height)
    previous=-1
    update()
  }
  const dust13=$('.motes13'),rail13=$('#progress13')
  function update(){

    const p=motion.matches?0:clamp(scrollY/h)
    if(p===previous)return
    previous=p
    hero.classList.toggle("moving09",p>0 && p<.68)
    const center=ease(p/.36),push=ease((p-.36)/.32),fade=ease((p-.51)/.17),enter=ease((p-.735)/.25)
    const scale=1+(zoom-1)*push

    hero.style.opacity=1-fade
    hero.style.pointerEvents=p>.06?'none':''
    hero.style.visibility=fade===1?'hidden':''
    for(const block of text){
      block.style.opacity=1-ease(p/.235)
      block.style.translate=!p?'':portraitLayout.matches?'0 '+(block===text[0]?-1:1)*ease(p/.32)*18+'px':ease(p/.32)*6+'vw 0'
      block.style.visibility=p>.24?'hidden':''
    }
    move.style.transform='translate3d('+x*center+'px,'+y*center+'px,0)'
    lens.style.transform='scale('+scale+')'
    shadow.style.transform='scaleX('+(1-.25*push)+')'
    shadow.style.setProperty('--ground',1-ease(push*3))
    // Leave the entrance transform entirely to GSAP. The room moves only during departure.
    const drift=ease(p/.61)
    room.style.translate=portraitLayout.matches?'':drift?(-.28*drift)+'% 0':''

    dust13.style.opacity=.75*Math.sin(Math.PI*drift)
    dust13.style.transform='translate3d('+drift*34+'px,'+drift*(-54)+'px,0)'
    room.style.opacity=1-ease((p-.29)/.32)
    trail.style.opacity=.55*Math.sin(Math.PI*center*.82)*(1-push)
    trail.style.translate=x*(center-1)+'px 0'
    gallery.style.opacity=motion.matches?1:enter
    gallery.style.translate=motion.matches||enter===1?'':'0 '+(1-enter)*45+'px'
    const dark=ease((p-.42)/.18)*(1-enter)
    nav.style.visibility=dark===1?'hidden':''
    nav.style.setProperty('--dim07',1-dark);rail13.style.opacity=1-dark
    replay.style.visibility=scrollY>45?'hidden':'visible'
  }
  // The browser owns the viewport anchor. Sample native scroll once, before paint.
  addEventListener('scroll',()=>{if(scrollY>4)settle();update()},{passive:true})
  motion.addEventListener('change',measure)
  const geometry=new ResizeObserver(measure)
  geometry.observe(hero)
  geometry.observe(anchor)
  document.fonts.ready.then(measure)
  measure()

  function finish(){
    done=true
    scan.hidden=true
    portrait.style.removeProperty('clip-path');portrait.style.removeProperty('opacity')
    document.documentElement.classList.remove('waiting06')
    hero.inert=nav.inert=false;rail13.style.visibility=''
    skip.hidden=true
    replay.hidden=motion.matches||!window.gsap
    subject.style.removeProperty('clip-path')
    subject.style.removeProperty('transform')
  }
  function settle(){
    if(done)return
    if(tl)tl.progress(1,true).pause()
    finish()
  }
  function play(){
    if(motion.matches||!window.gsap)return finish()
    tl?.kill()
    done=false
    skip.hidden=false
    replay.hidden=true
    hero.inert=nav.inert=true;rail13.style.visibility='hidden'
    scan.hidden=false
    const target=anchor.getBoundingClientRect(),portal=$('.light06').getBoundingClientRect()
    const dx=(portal.left+portal.width/2-target.left-target.width/2)*.28
    gsap.set([subject,nav,...type,'.pulse06','.flash06','.stone06','.grade06','.aperture06','#shadow06','.spill'],{opacity:0})
    tl=gsap.timeline({defaults:{ease:'power3.out'},onComplete:finish})
    tl.fromTo('.pulse06',{scale:.025},{opacity:1,scale:.23,duration:.29},.08)
      .to('.pulse06',{scale:1.6,duration:.74,ease:'power2.inOut'},.29)
      .to('.grade06',{opacity:1,duration:.57},.26)
      .to('.stone06',{opacity:1,duration:1.05,ease:'sine.inOut'},.22)
      .fromTo('.room06',{scale:1},{scale:1.067,duration:1.2,ease:'power2.inOut'},.12)
      .to('.room06',{scale:1,duration:1.6},1.32)
      .fromTo('.aperture06',{rotation:-24,scale:.06},{opacity:.85,rotation:0,scale:1,duration:.64,stagger:.065,ease:'power2.inOut'},.44)
      .fromTo('.flash06',{scaleX:.04},{scaleX:1,opacity:.88,duration:.21},.87)
      .to('.flash06',{scaleX:1.6,opacity:0,duration:.57},1.08)
      .to('.aperture06',{opacity:0,duration:.62},1.14)
      .to('.pulse06',{opacity:0,duration:1},1.07)
      .fromTo(subject,{x:dx,scale:.91,opacity:1},{scale:1,x:0,duration:1.57},.87)
      .fromTo(portrait,{clipPath:'inset(0 0 100% 0)',opacity:.48},{clipPath:'inset(0 0 0% 0)',opacity:.9,ease:'none',duration:1.18},.93)
      .fromTo(field,{clipPath:'inset(0 0 100% 0)',opacity:1},{clipPath:'inset(0 0 0% 0)',ease:'none',duration:1.18},.93)
      .fromTo(beam,{yPercent:0,opacity:0},{opacity:1,duration:.08},.9)
      .to(beam,{yPercent:100,duration:1.18,ease:'none'},.93)
      .fromTo('.charge07',{yPercent:0},{yPercent:100,duration:1.18,ease:'none'},.93)
      .fromTo('.lines07',{y:0},{y:24,duration:1.45,ease:'none'},.92)
      .to(beam,{opacity:0,duration:.13},2.06)
      .to(field,{opacity:0,duration:.32},2.11)
      .to(portrait,{opacity:1,duration:.19,clearProps:'clipPath,opacity'},2.1)
      .to('.spill',{opacity:.85,duration:.35},1.11)
      .to('.spill',{opacity:.26,duration:1.1},1.46)
      .to('#shadow06',{opacity:1,duration:.45},1.98)
      .fromTo(type[0],{x:-9},{x:0,opacity:1,duration:.33},2.36)
      .fromTo(type[1],{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',opacity:1,duration:.52},2.46)
      .set(type[2],{opacity:1},2.76)
      .fromTo('#v3HeroUnderline path',{strokeDashoffset:740},{strokeDashoffset:0,duration:.44,stagger:.05},2.76)
      .fromTo(type.slice(3),{y:10},{opacity:1,y:0,duration:.39,stagger:.135},2.97)
      .to(nav,{opacity:1,duration:.32},3.33)
    converge(tl)
    tl.render(.0001)
    document.documentElement.classList.remove('waiting06')
  }
  window.__bhargavCinematic={getIntroTimeline:()=>tl,isIntroCompleted:()=>done,skipIntro:settle}
  new IntersectionObserver(([e])=>{
    replay.style.visibility=e.isIntersecting&&scrollY<50?'visible':'hidden'
  },{threshold:.22}).observe(hero)
  skip.onclick=settle
  replay.onclick=()=>{window.scrollTo({top:0,behavior:'instant'});play();if(!done)skip.focus({preventScroll:true})}
  addEventListener('keydown',e=>{if(e.key==='Escape')settle()})

  motion.addEventListener('change',()=>{settle();replay.hidden=motion.matches||!window.gsap})
  const image=$('#fullbodyCharacterImg')
  function recover(){
    if(image.dataset.recovered)return
    image.dataset.recovered='yes'
    image.parentNode.querySelector('source')?.remove()
    image.src=image.getAttribute('src')
  }
  image.addEventListener('error',recover)
  if(image.complete&&!image.naturalWidth)recover()
  if(motion.matches||performance.getEntriesByType("navigation")[0]?.type==="back_forward"||location.hash||scrollY>4||!window.gsap)return finish()
  skip.hidden=false
  const wait=setTimeout(settle,2400)
  Promise.all([image,$('.stone06')].map(img=>img.decode())).then(()=>{
    clearTimeout(wait)
    if(!done)play()
  }).catch(settle)
})

document.addEventListener('DOMContentLoaded',()=>{
  const gallery=document.querySelector('.gallery07')
  const rail=gallery.querySelector('.ring07'), panels=[...rail.querySelectorAll('.panel07')]
  const pills=[...gallery.querySelectorAll('.morph-pill')], announce=gallery.querySelector('.announce07')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0,position=0,animation,drag,block=false
  const count=panels.length,angle=360/count,wrap=i=>(i%count+count)%count
  // Use the same angular step for the glass mounts and the rotation controller.
  // At rest, the active mount exactly cancels the rail and its glass has no tilt.
  panels.forEach((card,i)=>card.parentElement.style.setProperty('--angle',i*angle+'deg'))
  function render(value,settled=false){
    position=settled?Math.round(value):value
    const step=settled?wrap(position):position
    const arc=settled||reduced.matches?0:Math.sin(Math.PI*(position%1))
    rail.style.transform='translateZ(calc(-1 * var(--radius) - '+(arc*arc*5)+'px)) rotateY('+(-angle*step)+'deg)'
    panels.forEach((card,i)=>{
      const straight=settled&&i===step
      const delta=(i-position)*angle*Math.PI/180,face=Math.cos(delta)
      card.style.transform=straight?'none':'rotateY('+(-49*Math.sin(delta))+'deg)'
      card.style.opacity=straight?1:Math.max(0,Math.min(1,.39+face*.64))
    })
  }
  const terminal=document.querySelector('.terminal11')
  const toggle=terminal.querySelector('#toggle11'),readout=terminal.querySelector('#readout11')
  const setPanel=open=>{
    terminal.classList.toggle('expanded11',open)
    readout.inert=!open
    toggle.setAttribute('aria-expanded',String(open))
    toggle.title=(open?'Close':'Open')+' Exhibit Systems'
    toggle.setAttribute('aria-label',toggle.title)
    if(!open&&readout.contains(document.activeElement))toggle.focus({preventScroll:true})
  }
  const desktopDock=matchMedia('(min-width:1025px)')
  let restoreTimer
  function restoreToggle(){
    clearTimeout(restoreTimer)
    toggle.classList.remove('retracting')
  }
  function retract(){
    if(!readout.inert)setPanel(false)
    toggle.classList.add('retracting')
    clearTimeout(restoreTimer)
    restoreTimer=setTimeout(restoreToggle,160)
  }
  // The panel follows document scrolling, independent of chapter visibility.
  document.addEventListener('scroll',retract,{passive:true})
  toggle.addEventListener('focus',restoreToggle)
  toggle.onclick=()=>setPanel(readout.inert)
  terminal.querySelector('#dismiss11').onclick=()=>setPanel(false)
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!readout.inert)setPanel(false)})
  function syncTerminal(card){
    const text=q=>card.querySelector(q).textContent.trim().replace(/\s+/g,' ')
    terminal.querySelector('small').textContent='EXHIBIT '+text('.meta07 b')+' / '+String(count).padStart(2,'0')
    terminal.querySelector('h3').textContent=text('h3')
    terminal.querySelector('p').textContent=text('.cinematic-project-desc')
    terminal.querySelector('strong').textContent=text('.meta07 span')
    terminal.querySelector('.stack11').textContent=[...card.querySelectorAll('.cap-pill')].map(el=>el.textContent.trim()).join(' · ')
    const detail=card.querySelector('.meta07 a'), shortcut=terminal.querySelector('.study11')
    shortcut.href=detail.href
    shortcut.textContent=detail.textContent
    terminal.dataset.project=card.id
  }
  const railHeader=document.getElementById('tacticalHeader')
  // Only the tactical rail changes mode at the exhibition boundary.
  let exhibiting=false
  function syncRail(){
    railHeader.classList.toggle('cinema11',exhibiting||!desktopDock.matches)
  }
  desktopDock.addEventListener('change',syncRail)
  syncRail()
  new IntersectionObserver(([entry])=>{
    exhibiting=entry.intersectionRatio>=.15
    syncRail()
  },{threshold:.15}).observe(document.getElementById('exhibits'))
  terminal.querySelectorAll('[data-shift]').forEach(el=>{
    el.onclick=()=>select(index+Number(el.dataset.shift))
  })

  function select(target,immediate=false){
    index=target
    animation?.kill()
    const active=wrap(index)
    pills.forEach((btn,i)=>{
      btn.classList.toggle('active',i===active)
      btn.setAttribute('aria-pressed',String(i===active))
      panels[i].inert=i!==active
      panels[i].classList.toggle('front07',i===active)
    })
    syncTerminal(panels[active])
    announce.textContent=(active+1)+' of '+count+' · '+panels[active].querySelector('h3').textContent
    if(immediate||reduced.matches||!window.gsap)return render(target,true)
    const frame={at:position}
    animation=gsap.to(frame,{at:target,duration:.68,ease:'power3.inOut',onUpdate:()=>render(frame.at),onComplete:()=>render(target,true)})
  }
  pills.forEach((b,i)=>b.onclick=()=>{const delta=wrap(i-index);select(index+(delta>count/2?delta-count:delta))})
  gallery.querySelector('.next07').onclick=()=>select(index+1)
  gallery.querySelector('.prev07').onclick=()=>select(index-1)
  gallery.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
    e.preventDefault()
    if(e.target.closest('.panel07'))gallery.focus({preventScroll:true})
    select(index+(e.key==='ArrowRight'?1:-1))
  })
  // Treat a horizontal trackpad gesture as one step, leaving vertical page scroll alone.
  let wheelAmount=0,lastWheel=-Infinity,wheelStepped=false
  gallery.addEventListener('wheel',e=>{
    if(e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||!e.deltaX)return
    e.preventDefault()
    if(e.timeStamp-lastWheel>280){wheelAmount=0;wheelStepped=false}
    lastWheel=e.timeStamp
    if(wheelStepped)return
    wheelAmount+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?gallery.clientWidth:1)
    if(Math.abs(wheelAmount)>=36){
      wheelStepped=true
      select(index+Math.sign(wheelAmount))
    }
  },{passive:false})
  const pad=gallery.querySelector('.depth07')
  pad.addEventListener('dragstart',e=>e.preventDefault())
  pad.addEventListener('pointerdown',e=>{
    block=false
    if(!e.isPrimary||e.button!==0||e.target.closest('a,button'))return
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,w:rail.clientWidth,base:position}
  })
  pad.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!block){
      if(Math.abs(dx)+Math.abs(dy)<8)return
      if(Math.abs(dy)>Math.abs(dx)){drag=null;return}
      block=true
      animation?.kill()
      pad.setPointerCapture(e.pointerId)
    }
    if(!reduced.matches)render(drag.base-Math.max(-1,Math.min(1,dx/drag.w*1.45)))
  })
  function end(e){
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(block)select(index+(e.type==='pointerup'&&Math.abs(dx)>Math.min(54,.14*drag.w)?-Math.sign(dx):0))
    drag=null
  }
  pad.addEventListener('pointerup',end)
  pad.addEventListener('pointercancel',end)
  pad.addEventListener('lostpointercapture',e=>{if(e.target===pad)end(e)})
  pad.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();block=false}},true)
  reduced.addEventListener('change',()=>select(index,true))
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)select(index,true)}).observe(gallery)
  select(0,true)

    const copyCinematicBtn = document.getElementById('copy-email-cinematic');
    const copyCinematicText = document.getElementById('copy-email-cinematic-text');
    if (copyCinematicBtn) {
      copyCinematicBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText('bhargavpes9880@gmail.com');
          if (copyCinematicText) copyCinematicText.textContent = 'Copied!';
          copyCinematicBtn.style.background = 'rgba(16, 185, 129, 0.35)';
          setTimeout(() => {
            if (copyCinematicText) copyCinematicText.textContent = 'Copy';
            copyCinematicBtn.style.background = '';
          }, 2200);
        } catch (err) {
          console.warn('Clipboard write error:', err);
        }
      });
    }

    // ==========================================================================

});
