(() => {
  const block = document.querySelector('.core09')
  if (!block) return
  const buttons = [...block.querySelectorAll('button')]
  const paths = [...block.querySelectorAll('path')]
  const output = block.querySelector('output')
  function select(i) {
    buttons.forEach((button, j) => button.setAttribute('aria-pressed', String(i===j)))
    paths.forEach((path,j)=>path.classList.toggle('hot09',i===0 || i===j+1))
    output.querySelector('strong').textContent = buttons[i].textContent
    output.querySelector('span').textContent = buttons[i].dataset.note
  }
  buttons.forEach((button,i)=>{
    button.addEventListener('click',()=>select(i))
    button.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return
      event.preventDefault()
      const next=(i+buttons.length+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1))%buttons.length
      buttons[next].focus()
      select(next)
    })
  })
  select(0)
  // Native sticky positioning provides the hold. No scroll interception or easing lag.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const svg=block.querySelector('svg')
  let visible=false,exposed=false,running=false
  svg.pauseAnimations()
  function flow(){
    const next=visible&&exposed&&!reduced.matches&&!document.hidden
    if(next===running)return
    running=next
    if(next)svg.unpauseAnimations()
    else svg.pauseAnimations()
    svg.classList.toggle('flowing11',next)
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;flow()}).observe(svg)
  document.addEventListener('visibilitychange',flow)
  const scenes=[...document.querySelectorAll('.scene11')].map(el=>{
    const run=document.createElement('div')
    run.className='run11'
    el.append(run)
    const all=q=>[...el.querySelectorAll(q)]
    return {el,run,inside:el.querySelector('.inside11'),last:null,
      title:el.querySelector('#aboutTitle'),ray:el.querySelector('.ray13'),plate:el.querySelector('.plate13'),
      vertical:el.id==='passage5', leaves:all('.leaf11'),
      seal:el.querySelector('.seal11'),liner:el.querySelector('.liner11'),seam:el.querySelector('.seam11'),
      node:el.querySelector('.map09 button'),paths:all('.map09 path'),
      copy:all('.map09 button:not(:first-of-type),.core09>div+div,.dossier-grid>div')}
  })
  const curve=n=>{n=Math.max(0,Math.min(1,n));return n*n*(3-2*n)}
  // Chapter boundaries are measured only when the existing layout observer fires.
  const meter=document.getElementById('progress13')
  const names=['Awakening','The Exhibition','The Intelligence Core','The Engineering Archive','Beyond the Systems','Open Channel']
  const chapters=['hero','exhibits','passage3','passage4','passage5','passage6'].map(id=>document.getElementById(id))
  const ticks=[...meter.querySelectorAll('i')]
  let limits=[],current=-1
  function measureChapters(){
    limits=chapters.map((el,i)=>i?el.getBoundingClientRect().top+scrollY-innerHeight*(i===1?.22:.49):0)
  }
  function trackChapter(y){
    let n=0
    while(n<limits.length-1&&y>=limits[n+1])n++
    if(n===current)return
    current=n
    meter.setAttribute('aria-valuenow',n+1)
    meter.setAttribute('aria-valuetext',(n+1)+' of 6 · '+names[n])
    meter.firstElementChild.textContent='0'+(n+1)
    ticks.forEach((tick,i)=>tick.className=i===n?'now13':i<n?'past13':'')
  }

  function render11(){
    const y=scrollY
    trackChapter(y)
    for(const s of scenes){
      const t=reduced.matches?1:Math.min(1,Math.max(0,(y-s.start)/s.distance))
      if(s.last===t)continue
      const moving=t>0&&t<1
      if(s.last===null||moving!==(s.last>0&&s.last<1))s.el.classList.toggle('inMotion11',moving)
      s.last=t
      const opening=curve((t-.24)/.70)
      const seal=1-curve((t-.24)/.19),node=curve((t-.40)/.31),copy=curve((t-.57)/.32)
      const shift=s.vertical?'translate3d(0,'+(-102*opening)+'%,0)':'translate3d('+(-101*opening)+'%,0,0)'
      for(const leaf of s.leaves)leaf.style.transform=shift
      s.seal.style.opacity=seal
      s.liner.style.opacity=1-curve((t-.31)/.32)
      s.seam.style.opacity=Math.sin(Math.PI*opening)
      s.inside.style.opacity=node
      s.ray.style.opacity=reduced.matches?0:.56*Math.sin(Math.PI*opening)
      s.ray.style.transform='translate3d('+(opening*24-12)+'%,0,0)'
      if(s.title)s.title.style.translate='0 '+(1-node)*9+'px'
      if(s.plate)s.plate.style.transform=reduced.matches?'none':'translate3d('+(opening*2-1)+'%,'+(opening*4-2)+'%,0)'

      for(const part of s.copy)part.style.opacity=copy
      if(s.vertical)s.copy[0].style.translate='0 '+12*(1-copy)+'px'
      if(s.node)s.node.style.scale=.88+.12*node
      for(const path of s.paths)path.style.strokeDashoffset=1-copy
      if(s.inside.inert!==(t<.79))s.inside.inert=t<.79
      if(s.el.id==='passage3'){exposed=t>.70;flow()}
    }
  }
  function measure11(){
    measureChapters()
    for(const s of scenes){
      s.start=s.el.getBoundingClientRect().top+scrollY
      s.distance=Math.max(1,s.run.offsetHeight)
      s.last=null
    }
    render11()
  }
  const sizes=new ResizeObserver(measure11)
  sizes.observe(document.querySelector('#canvas-main'))
  for(const s of scenes)sizes.observe(s.el)
  addEventListener('scroll',render11,{passive:true})
  reduced.addEventListener('change',()=>{measure11();flow()})
  document.fonts.ready.then(measure11)
  measure11()
  function anchor11(){
    const s=scenes.find(x=>'#'+x.inside.firstElementChild.id===location.hash)
    if(s&&!reduced.matches)scrollTo({top:s.start+s.distance,behavior:'instant'})
  }
  addEventListener('hashchange',anchor11)
  if(location.hash)addEventListener('load',anchor11,{once:true})

  const items=document.querySelectorAll('.track08,.work-record,.track08 h3,.track08 p')
  if (!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.classList.add('seen09')
      observer.unobserve(entry.target)
    }
  },{threshold:.12})
  items.forEach(el=>observer.observe(el))
})()
