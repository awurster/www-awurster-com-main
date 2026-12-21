import {MAX_BYTES,matches,failed,exportRows,toCSV,chronological,sourceStats,dailyBins} from './core.mjs?v=0.2.1';
import {sampleEvents} from './sample.mjs?v=0.2.1';
const $=id=>document.getElementById(id);let events=[],filtered=[],page=0,worker=null,timeout=null,dateFilter=null,timelineRows=[];const PAGE=100;

function status(t,error=false){$('status').textContent=t;$('status').classList.toggle('error',error)}
function options(el,values){el.replaceChildren(new Option('All',''),...Array.from(new Set(values.filter(Boolean))).sort().slice(0,500).map(v=>new Option(v,v)))}
function setData(rows){events=chronological(rows);options($('actor'),rows.map(r=>r.actor));options($('outcome'),rows.map(r=>r.outcome));options($('source'),rows.map(r=>r.source||'Unknown'));dateFilter=null;$('case').hidden=true;$('search').value='';$('include').checked=false;for(const id of ['search','actor','outcome','source','clear'])$(id).disabled=rows.length===0;page=0;update();status(rows.length.toLocaleString()+' events loaded. Actor filters limited to 500; search any value.')}
function update(){const candidates=events.filter(r=>matches(r,$('search').value.trim(),$('actor').value,$('outcome').value,$('source').value));timelineRows=candidates;filtered=dateFilter?candidates.filter(r=>{const t=Date.parse(r.time);return t>=dateFilter.start&&t<dateFilter.end}):candidates;page=0;render()}
const fmt=n=>n.toLocaleString();
const short=t=>new Date(t).toISOString().slice(0,10);
function renderTimeline(){
 const timeline=$('timeline'),bins=dailyBins(timelineRows,events);timeline.replaceChildren();
 const peak=Math.max(1,...bins.map(b=>b.count));
 for(const b of bins){
   const bar=document.createElement('button');bar.type='button';bar.className='bucket-button';
   const label=short(b.start)+(b.end-b.start>86400000?' – '+short(b.end-86400000):'')+' · '+fmt(b.count)+' events · '+fmt(b.failures)+' failed';
   bar.title=label;bar.setAttribute('aria-label',label);bar.setAttribute('aria-pressed',String(dateFilter?.start===b.start));
   const inner=document.createElement('span');inner.className='bucket h'+(b.count?Math.max(1,Math.round(b.count/peak*20)):0);
   if(b.failures){const mark=document.createElement('span');mark.className='failure-segment h'+Math.max(1,Math.round(b.failures/peak*20));inner.append(mark)}
   bar.append(inner);bar.onclick=()=>{dateFilter=dateFilter?.start===b.start?null:b;const index=bins.indexOf(b);update();timeline.children[index]?.focus();};timeline.append(bar);
 }
 $('timeline-label').textContent=bins.length?short(bins[0].start)+' – '+short(bins.at(-1).end-86400000)+' UTC · '+fmt(timelineRows.filter(r=>r.time).length)+' dated events; '+fmt(timelineRows.filter(r=>!r.time).length)+' undated.':'No dated events.';
 $('date-clear').hidden=!dateFilter;$('date-clear').textContent=dateFilter?'Clear date: '+short(dateFilter.start):'Clear date';
}
function renderSources(){
 const list=$('source-stats');list.replaceChildren();
 const stats=sourceStats(filtered);
 if(!stats.length){const p=document.createElement('p');p.className='note';p.textContent='No matching events.';list.append(p);return}
 for(const s of stats){
   const row=document.createElement('div');row.className='source-row';
   const label=document.createElement('div');label.className='source-label';
   const name=document.createElement('span');name.textContent=s.source;
   const value=document.createElement('span');value.textContent=fmt(s.count)+' · '+s.percent.toFixed(1)+'%';
   label.append(name,value);
   const progress=document.createElement('progress');progress.max=100;progress.value=s.percent;progress.setAttribute('aria-label',s.source+' share');
   row.append(label,progress);list.append(row);
 }
}

function render(){
 $('count').textContent=filtered.length.toLocaleString();$('actors').textContent=new Set(filtered.map(r=>r.actor).filter(Boolean)).size.toLocaleString();$('failures').textContent=filtered.filter(failed).length.toLocaleString();
 renderTimeline();renderSources();
 const tbody=$('rows');tbody.replaceChildren();for(const r of filtered.slice(page*PAGE,(page+1)*PAGE)){const tr=document.createElement('tr');for(const k of ['time','source','actor','event','outcome','ip']){const td=document.createElement('td');td.textContent=r[k]||'—';if(k==='outcome'&&failed(r))td.className='fail';tr.append(td)}const detail=document.createElement('td');if(r.source==='Okta'&&[r.actorType,r.actorId,r.device,r.ipChain,r.providerId,r.browser,r.os].some(Boolean)){const d=document.createElement('details'),summary=document.createElement('summary');summary.textContent=[r.source,r.target,r.device].filter(Boolean).join(' · ');d.append(summary);for(const [label,key] of [['Actor type','actorType'],['Actor ID','actorId'],['App/target','target'],['Device','device'],['OS','os'],['Browser','browser'],['Country','country'],['City','city'],['Reported IP chain','ipChain'],['Event ID','providerId']]){if(r[key]){const p=document.createElement('p');p.textContent=label+': '+r[key];d.append(p)}}detail.append(d)}else detail.textContent=r.target||'—';tr.append(detail);tbody.append(tr)}
 $('page').textContent=filtered.length?((page*PAGE+1)+'–'+Math.min(filtered.length,(page+1)*PAGE)+' of '+filtered.length.toLocaleString()):'0 events';$('prev').disabled=page===0;$('next').disabled=(page+1)*PAGE>=filtered.length;for(const id of ['csv','json','print'])$(id).disabled=!filtered.length;
}
function stop(){if(worker)worker.terminate();worker=null;clearTimeout(timeout)}
$('file').onchange=()=>{const file=$('file').files[0];$('file').value='';if(!file)return;const format=file.name.split('.').pop().toLowerCase();if(!['json','jsonl','ndjson','csv'].includes(format)||file.size>MAX_BYTES){status('Unsupported file or file exceeds 20 MB.',true);return;}stop();$('clear').disabled=false;status('Parsing file locally…');worker=new Worker('worker.mjs?v=0.2.1',{type:'module'});worker.onmessage=e=>{stop();if(e.data.error){status('Import rejected: '+e.data.error,true);$('clear').disabled=!events.length;}else setData(e.data.rows)};worker.onerror=()=>{stop();status('Import worker unavailable; run from local HTTP server.',true);$('clear').disabled=!events.length};timeout=setTimeout(()=>{stop();status('Import timed out; use a smaller file.',true);$('clear').disabled=!events.length},30000);worker.postMessage({file,format})}
$('sample').onclick=()=>{stop();setData(sampleEvents());$('case').hidden=false;status(fmt(events.length)+' fictional events loaded across 30 days.');};
$('date-clear').onclick=()=>{dateFilter=null;update()};
$('clear').onclick=()=>{stop();setData([]);status('All imported data cleared from the app. Downloaded files are not removed.')};
for(const id of ['search','actor','outcome','source'])$(id).addEventListener(id==='search'?'input':'change',update);
$('prev').onclick=()=>{page--;render()};$('next').onclick=()=>{page++;render()};
function download(name,mime,contents){const link=document.createElement('a'),url=URL.createObjectURL(new Blob([contents],{type:mime}));link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function approved(){return confirm('Export '+filtered.length+' matching rows to your device? Event text can contain sensitive data even when actor and IP are omitted.')}
$('csv').onclick=()=>{if(approved())download('loglab-events.csv','text/csv;charset=utf-8',toCSV(filtered,$('include').checked))};
$('json').onclick=()=>{if(approved())download('loglab-events.json','application/json',JSON.stringify({schemaVersion:1,projectType:'loglab',payload:{events:exportRows(filtered,$('include').checked)}},null,2))};
$('print').onclick=()=>{if(confirm('Print current page of '+Math.min(PAGE,filtered.length-page*PAGE)+' events, including visible actor and IP?'))window.print()};
render();
