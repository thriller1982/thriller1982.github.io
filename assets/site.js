document.documentElement.classList.add('js');
const byId=id=>document.getElementById(id);
if (byId('tree')) {
 const vs=[...document.querySelectorAll('.vertex')];
 function pick(i,focus){
  vs.forEach((v,j)=>{
   v.setAttribute('aria-pressed',String(i===j));
   v.setAttribute('tabindex',i===j?'0':'-1');
  });
  byId('score').textContent=vs[i].dataset.count;
  byId('which').textContent=i+1;
  if(focus)vs[i].focus({preventScroll:true});
 }
 vs.forEach((v,i)=>{
  v.addEventListener('click',()=>pick(i,true));
  v.addEventListener('keydown',e=>{
   const dx={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1,Home:-i,End:vs.length-i-1,Enter:0,' ':0}[e.key];
   if(typeof dx==='number'){e.preventDefault();pick((i+dx+vs.length)%vs.length,true)}
  });
 });
}
if(byId('search')){
 const rows=[...document.querySelectorAll('.list article')];
 const controls=['search','topic','kind'].map(byId);
 function filter(){
  const [s,t,k]=controls.map(x=>x.value.trim().toLowerCase());
  let n=0;
  for(const el of rows){
   const d=el.dataset;
   el.hidden=(!!t&&t!==d.topic)||(!!k&&k!==d.kind)||!s.split(/\s+/).every(w=>d.search.toLowerCase().includes(w));
   if(!el.hidden)n++;
  }
  byId('found').textContent=n?`${n} ${n===1?'record':'records'}`:'No matching records. Try another term or reset the filters.';
 }
 controls.forEach(el=>el.addEventListener('input',filter));
 byId('clear').addEventListener('click',()=>{controls.forEach(e=>e.value='');filter();controls[0].focus()});
 window.addEventListener('pageshow',filter);
 filter();
}
