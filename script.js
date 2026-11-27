const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];$('#year').textContent=new Date().getFullYear();$('#menu').onclick=()=>$('#links').classList.toggle('open');$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));window.onscroll=()=>{let m=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(m?scrollY/m*100:0)+'%'};
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.remove('active'));$$('.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#'+b.dataset.tab).classList.add('active')});
const initial=$('#code').value;let py=null;async function boot(){try{py=await loadPyodide();$('#pyStatus').textContent='● PYTHON READY';$('#output').textContent='Python runtime ready. Press Run Python to execute the example.'}catch(e){$('#pyStatus').textContent='● RUNTIME UNAVAILABLE';$('#output').textContent='Could not load Python. Check your internet connection and refresh.'}}boot();$('#reset').onclick=()=>$('#code').value=initial;$('#run').onclick=async()=>{if(!py){$('#output').textContent='Python is loading or unavailable. Refresh and try again.';return}$('#output').textContent='';try{py.setStdout({batched:s=>$('#output').textContent+=s+'\n'});await py.runPythonAsync($('#code').value);if(!$('#output').textContent.trim())$('#output').textContent='Executed successfully (no printed output).'}catch(e){$('#output').textContent=String(e)}};
const info={trigger:['NODE 01 · TRIGGER','Manual Trigger','Starts the sample workflow when a user runs it. In a real n8n workflow, this could be replaced with a scheduled trigger, webhook or connected business application.','Input → Sample financial records'],clean:['NODE 02 · TRANSFORMATION','Normalize Data','Standardises incoming record fields, checks missing values and converts numeric strings into numbers. This helps downstream calculations use consistent data.','Raw records → Clean, structured records'],calc:['NODE 03 · ANALYSIS','Calculate Metrics','Calculates simple financial indicators from the cleaned records. A production workflow could add validation rules, exception handling and reconciliation checks.','Revenue total · Expense total · Margin'],report:['NODE 04 · OUTPUT','Prepare Summary','Formats calculated metrics into a readable summary for review. A live workflow could send results to an approved destination after access controls.','Output → Review-ready summary']};$$('.node').forEach(b=>b.onclick=()=>{$$('.node').forEach(n=>n.classList.remove('selected'));b.classList.add('selected');let d=info[b.dataset.node];$('#nodeDetail').innerHTML=`<small>${d[0]}</small><h3>${d[1]}</h3><p>${d[2]}</p><code>${d[3]}</code><a href="sample-finance-workflow.json" download>Download sample workflow JSON ↗</a>`});
// Five-year FCFF DCF model, EV-to-equity bridge and dynamic sensitivity analysis.
const exampleFCFF=[33.35,37.50,41.65,45.85,50.00];
const dcfMoney=n=>'₹'+Number(n).toLocaleString('en-IN',{minimumFractionDigits:1,maximumFractionDigits:1})+' cr';
const dcfNumber=n=>Number(n).toLocaleString('en-IN',{minimumFractionDigits:1,maximumFractionDigits:1});
function readFCFF(){return [1,2,3,4,5].map(i=>Number($('#fcff'+i).value));}
function calcDCF(fcfs,wacc,g){
  if(fcfs.length!==5||!fcfs.every(Number.isFinite)||!Number.isFinite(wacc)||!Number.isFinite(g)||wacc<=g)return null;
  const discountFactors=fcfs.map((_,i)=>1/Math.pow(1+wacc,i+1));
  const pvs=fcfs.map((cf,i)=>cf*discountFactors[i]);
  const pvExplicit=pvs.reduce((sum,value)=>sum+value,0);
  const terminalValue=fcfs[4]*(1+g)/(wacc-g);
  const pvTerminal=terminalValue*discountFactors[4];
  return {pvs,discountFactors,pvExplicit,terminalValue,pvTerminal,ev:pvExplicit+pvTerminal};
}
function renderSensitivity(fcfs,currentWacc,currentG){
  const waccOffsets=[-4,-3,-2,-1,0,1,2,3,4];
  const growthOffsets=[-3,-2,-1,0,1,2,3];
  const waccs=waccOffsets.map(x=>Math.max(0.01,currentWacc+x/100));
  const growths=growthOffsets.map(x=>Math.max(0,currentG+x/100));
  let html='<thead><tr><th>WACC ↓ / Growth →</th>'+growths.map(g=>`<th>${(g*100).toFixed(1)}%</th>`).join('')+'</tr></thead><tbody>';
  waccs.forEach(w=>{
    html+=`<tr><th>${(w*100).toFixed(1)}%</th>`;
    growths.forEach(g=>{
      const r=calcDCF(fcfs,w,g);
      const current=Math.abs(w-currentWacc)<0.000001&&Math.abs(g-currentG)<0.000001;
      html+=`<td class="${current?'current':''}">${r?dcfNumber(r.ev):'—'}</td>`;
    });
    html+='</tr>';
  });
  $('#sensitivityMatrix').innerHTML=html+'</tbody>';
}
function updateDCF(){
  const fcfs=readFCFF(),w=Number($('#wacc').value)/100,g=Number($('#growth').value)/100;
  const cash=Number($('#cash').value),nonOp=Number($('#nonOp').value),debt=Number($('#debt').value),shares=Number($('#shares').value);
  $('#waccV').textContent=(w*100).toFixed(1)+'%';$('#growthV').textContent=(g*100).toFixed(1)+'%';
  const error=$('#dcfError');
  const otherInputs=[cash,nonOp,debt,shares];
  if(fcfs.some(v=>!Number.isFinite(v))||otherInputs.some(v=>!Number.isFinite(v))||shares<0){
    error.textContent='Please enter valid numeric values. Shares outstanding cannot be negative.';$('#ev').innerHTML='Check inputs';return;
  }
  if(w<=g){
    error.textContent='Invalid assumptions: WACC must be greater than terminal growth.';
    ['ev','pv1','tvValue','pv2','bridgeEV','bridgeCash','bridgeNonOp','bridgeDebt','equityValue'].forEach(id=>$('#'+id).textContent='—');
    $('#perShare').textContent='—';$('#cashflowRows').innerHTML='';renderSensitivity(fcfs,w,g);return;
  }
  const r=calcDCF(fcfs,w,g),equity=r.ev+cash+nonOp-debt;
  error.textContent='';
  $('#ev').innerHTML=dcfMoney(r.ev).replace(' cr','')+' <i>cr</i>';
  $('#pv1').textContent=dcfMoney(r.pvExplicit);$('#tvValue').textContent=dcfMoney(r.terminalValue);$('#pv2').textContent=dcfMoney(r.pvTerminal);
  const total=Math.abs(r.ev)||1;
  $('#explicitShare').style.width=Math.max(0,r.pvExplicit/total*100)+'%';
  $('#terminalShare').style.width=Math.max(0,r.pvTerminal/total*100)+'%';
  $('#bridgeEV').textContent=dcfMoney(r.ev);$('#bridgeCash').textContent=dcfMoney(cash);$('#bridgeNonOp').textContent=dcfMoney(nonOp);$('#bridgeDebt').textContent='('+dcfMoney(debt)+')';$('#equityValue').textContent=dcfMoney(equity);
  $('#perShare').textContent=shares>0?'₹'+(equity/shares).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}):'Enter shares';
  $('#cashflowRows').innerHTML=fcfs.map((cf,i)=>`<tr><td>Year ${i+1}</td><td>${dcfMoney(cf)}</td><td>${r.discountFactors[i].toFixed(4)}</td><td>${dcfMoney(r.pvs[i])}</td></tr>`).join('')+`<tr class="total-row"><td><b>Total PV of explicit period</b></td><td>—</td><td>—</td><td><b>${dcfMoney(r.pvExplicit)}</b></td></tr>`;
  renderSensitivity(fcfs,w,g);
}
$('#resetDCF').addEventListener('click',()=>{
  exampleFCFF.forEach((v,i)=>$('#fcff'+(i+1)).value=v);
  $('#wacc').value=16;$('#growth').value=6;$('#cash').value=0;$('#nonOp').value=0;$('#debt').value=0;$('#shares').value=0;updateDCF();
});
[1,2,3,4,5].forEach(i=>$('#fcff'+i).addEventListener('input',updateDCF));
['#wacc','#growth','#cash','#nonOp','#debt','#shares'].forEach(id=>$(id).addEventListener('input',updateDCF));
updateDCF();
