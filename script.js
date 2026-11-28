const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];$('#year').textContent=new Date().getFullYear();$('#menu').onclick=()=>$('#links').classList.toggle('open');$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));window.onscroll=()=>{let m=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(m?scrollY/m*100:0)+'%'};
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.remove('active'));$$('.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#'+b.dataset.tab).classList.add('active')});
const initial=$('#code').value;let py=null;async function boot(){try{py=await loadPyodide();$('#pyStatus').textContent='● PYTHON READY';$('#output').textContent='Python runtime ready. Press Run Python to execute the example.'}catch(e){$('#pyStatus').textContent='● RUNTIME UNAVAILABLE';$('#output').textContent='Could not load Python. Check your internet connection and refresh.'}}boot();$('#reset').onclick=()=>$('#code').value=initial;$('#run').onclick=async()=>{if(!py){$('#output').textContent='Python is loading or unavailable. Refresh and try again.';return}$('#output').textContent='';try{py.setStdout({batched:s=>$('#output').textContent+=s+'\n'});await py.runPythonAsync($('#code').value);if(!$('#output').textContent.trim())$('#output').textContent='Executed successfully (no printed output).'}catch(e){$('#output').textContent=String(e)}};
const info={trigger:['NODE 01 · TRIGGER','Manual Trigger','Starts the sample workflow when a user runs it. In a real n8n workflow, this could be replaced with a scheduled trigger, webhook or connected business application.','Input → Sample financial records'],clean:['NODE 02 · TRANSFORMATION','Normalize Data','Standardises incoming record fields, checks missing values and converts numeric strings into numbers. This helps downstream calculations use consistent data.','Raw records → Clean, structured records'],calc:['NODE 03 · ANALYSIS','Calculate Metrics','Calculates simple financial indicators from the cleaned records. A production workflow could add validation rules, exception handling and reconciliation checks.','Revenue total · Expense total · Margin'],report:['NODE 04 · OUTPUT','Prepare Summary','Formats calculated metrics into a readable summary for review. A live workflow could send results to an approved destination after access controls.','Output → Review-ready summary']};$$('.node').forEach(b=>b.onclick=()=>{$$('.node').forEach(n=>n.classList.remove('selected'));b.classList.add('selected');let d=info[b.dataset.node];$('#nodeDetail').innerHTML=`<small>${d[0]}</small><h3>${d[1]}</h3><p>${d[2]}</p><code>${d[3]}</code><a href="sample-finance-workflow.json" download>Download sample workflow JSON ↗</a>`});
// Simplified high-growth DCF model with five intuitive assumptions.
const dcfMoney=n=>'₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:1,maximumFractionDigits:1})+' cr';
const dcfNumber=n=>Number(n).toLocaleString('en-IN',{minimumFractionDigits:1,maximumFractionDigits:1});
function calcSimpleDCF(year1FCFF,initialGrowth,years,terminalGrowth,wacc){
  if(![year1FCFF,initialGrowth,years,terminalGrowth,wacc].every(Number.isFinite)||wacc<=terminalGrowth)return null;
  const cashFlows=Array.from({length:years},(_,i)=>year1FCFF*Math.pow(1+initialGrowth,i));
  const pvs=cashFlows.map((cf,i)=>cf/Math.pow(1+wacc,i+1));
  const pvExplicit=pvs.reduce((sum,v)=>sum+v,0);
  const finalFCFF=cashFlows[cashFlows.length-1];
  const terminalValue=finalFCFF*(1+terminalGrowth)/(wacc-terminalGrowth);
  const pvTerminal=terminalValue/Math.pow(1+wacc,years);
  return {cashFlows,pvExplicit,pvTerminal,terminalValue,ev:pvExplicit+pvTerminal};
}
function updateDCF(){
  const fcff=Number($('#fcffStart').value),ig=Number($('#initialGrowth').value)/100;
  const years=Number($('#growthYears').value),tg=Number($('#terminalGrowth').value)/100,w=Number($('#wacc').value)/100;
  $('#fcffV').textContent=dcfMoney(fcff);
  $('#initialGrowthV').textContent=(ig*100).toFixed(1)+'%';
  $('#yearsV').textContent=years+' years';
  $('#terminalGrowthV').textContent=(tg*100).toFixed(1)+'%';
  $('#waccV').textContent=(w*100).toFixed(1)+'%';
  const result=calcSimpleDCF(fcff,ig,years,tg,w);
  if(!result){
    $('#ev').innerHTML='Check assumptions';
    $('#pv1').textContent='—';$('#pv2').textContent='—';
    $('#explicitShare').style.width='0%';$('#terminalShare').style.width='0%';
    $('#dcfError').textContent='WACC must be higher than the terminal growth rate. Increase WACC or reduce terminal growth.';
    return;
  }
  $('#dcfError').textContent='';
  $('#ev').innerHTML=dcfMoney(result.ev).replace(' cr','')+' <i>cr</i>';
  $('#pv1').textContent=dcfMoney(result.pvExplicit);
  $('#pv2').textContent=dcfMoney(result.pvTerminal);
  const total=Math.max(Math.abs(result.ev),0.000001);
  $('#explicitShare').style.width=Math.max(0,result.pvExplicit/total*100)+'%';
  $('#terminalShare').style.width=Math.max(0,result.pvTerminal/total*100)+'%';
}
$('#resetDCF').addEventListener('click',()=>{
  $('#fcffStart').value=50;$('#initialGrowth').value=15;$('#growthYears').value=5;
  $('#terminalGrowth').value=6;$('#wacc').value=16;updateDCF();
});
['#fcffStart','#initialGrowth','#growthYears','#terminalGrowth','#wacc'].forEach(id=>$(id).addEventListener('input',updateDCF));
updateDCF();


// Writing & Research filter: published articles vs independent unpublished drafts.
$$('[data-writing-filter]').forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.writingFilter;
  $$('[data-writing-filter]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-selected',String(active));});
  let visible=0;
  $$('.writing-card').forEach(card=>{const show=filter==='all'||card.dataset.writingType===filter;card.hidden=!show;if(show)visible++;});
  const labels={published:'selected publications',drafts:'independent drafts',all:'writing samples'};
  $('#writingCount').textContent=visible+' '+labels[filter];
}));
