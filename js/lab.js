(() => {
 const $=id=>document.getElementById(id)
 const buttons=[...document.querySelectorAll('.modes10 button')]
 const pages=[...document.querySelectorAll('.bench10>div')]
 function choose(i){
   buttons.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
   pages.forEach((page,j)=>page.hidden=i!==j)
 }
 buttons.forEach((button,i)=>button.onclick=()=>choose(i))
 choose(({1:1,2:0,3:2,4:3})[new URLSearchParams(location.search).get('experiment')]??0)
 const values=[7,4,8,2,4,1],steps=[{a:values.slice(),info:'Start'}]
 for(let end=values.length-1;end>0;end--){
   for(let j=0;j<end;j++){
     const left=values[j],right=values[j+1]
     if(left>right)[values[j],values[j+1]]=[right,left]
     steps.push({j,a:values.slice(),info:(left>right?'Swap ':'Keep ')+left+' and '+right})
   }
 }
 let step=0
 function draw(){
   const {a,j,info}=steps[step]
   $('bars10').replaceChildren(...a.map((value,k)=>{
     const bar=document.createElement('span')
     bar.textContent=value
     bar.style.height=(value*10+14)+'%'
     bar.classList.toggle('pair10',k===j||k===j+1)
     return bar
   }))
   $('step10').textContent=info+'  ·  '+a.join('  ')+(step===steps.length-1?'  ·  Sorted':'')
   $('advance10').disabled=step===steps.length-1
 }
 $('advance10').onclick=()=>{step++;draw()}
 $('reset10').onclick=()=>{step=0;draw()}
 draw()
 const source=$('source10')
 source.oninput=()=>{
   const s=source.value,count=token=>s.split(token).length-1
   const data=[count('\n')+1,count('for')+count('while'),count('print('),count('def '),['a','b','x','y','temp'].filter(v=>s.includes(v+' =')).length]
   $('features10').textContent=['Lines','Loops','Prints','Functions','Flagged names'].map((k,i)=>k+' '+data[i]).join('  ·  ')
 }
 source.oninput()
 $('cycle10').onchange=()=>{
   const edges=[1,2,$('cycle10').checked?0:null],seen=new Set()
   let i=0
   while(i!==null&&!seen.has(i)){seen.add(i);i=edges[i]}
   $('edge10').style.visibility=i===null?'hidden':'visible'
   $('result10').textContent=i===null?'No cycle. The path ends at store.':'Cycle found. api → service → store → api'
 }
 $('cycle10').onchange()
 const csv=$('csv10'), validation=$('validation10')
 const header='event_id,day,kind,amount_inr'
 const samples={
   clean:[header,'ORD-01,2026-12-02,order,1500.00','ORD-02,2026-12-02,order,650.00','RET-01,2026-12-02,return,250.00'],
   broken:[header,'ORD-03,2026-12-03,order,750.00','ORD-03,2026-12-03,order,250.00','RET-02,2026-12-03,return,-50.00']
 }
 function loadSample(name){
   csv.value=samples[name].join('\n')
   validation.textContent=name==='clean'?'Clean sample loaded. Select Validate batch.':'Broken sample loaded. Select Validate batch.'
 }
 $('clean10').onclick=()=>loadSample('clean')
 $('broken10').onclick=()=>loadSample('broken')
 $('validate10').onclick=()=>{
   const rows=csv.value.split('\n').slice(1), seen=new Set(), issues=[]
   let netPaise=0
   rows.forEach((row,i)=>{
     const [id,,kind,amount]=row.split(',')
     const line=i+2
     if(seen.has(id))issues.push('Line '+line+': duplicate event ID ('+id+').')
     seen.add(id)
     if(!/^\d+\.\d{2}$/.test(amount)||Number(amount)<=0)issues.push('Line '+line+': amount must be positive with two decimal places.')
     else netPaise+=(kind==='return'?-1:1)*Number(amount.replace('.',''))
   })
   validation.textContent=issues.length?'Rejected · No rows would be published. '+issues.join(' '):'Accepted · '+rows.length+' events would be published. Net value: ₹'+(netPaise/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})+'.'
 }
 loadSample('clean')
})()
