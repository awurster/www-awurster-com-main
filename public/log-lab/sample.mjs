// Fictional investigation only. Deterministic, no real organization, person or IP.
import {normalize,chronological} from './core.mjs?v=0.2.1';
export const SAMPLE_NAME='The unfamiliar session';
export const SAMPLE_START='2026-04-01', SAMPLE_END='2026-04-30';
const people=Array.from({length:24},(_,i)=>'analyst-'+String(i+1).padStart(2,'0')+'@northstar.example.invalid');
const svc='automation@northstar.example.invalid';
const watch=people[6], unusual='203.0.113.77';
const providers=[
 ['Okta',['user.session.start','user.authentication.sso','user.mfa.verify'],['Workspace','GitHub','Cloud Console']],
 ['Google Workspace',['login.success','drive.view','drive.edit','drive.download','calendar.view'],['Team handbook','Quarterly plan','Project brief']],
 ['GitHub',['repo.view','pull_request.review','repo.clone','workflow.run'],['demo/frontend','demo/platform','demo/docs']],
 ['GCP',['compute.instances.get','storage.objects.get','logging.entries.list'],['demo-sandbox','demo-builds','demo-logs']]
];
export function sampleEvents(){
 let seed=127039,rows=[];
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const pick=a=>a[Math.floor(rand()*a.length)];
 const put=(day,hour,minute,source,actor,event,target,outcome='SUCCESS',ip='192.0.2.41')=>{
   rows.push(normalize({time:new Date(Date.UTC(2026,3,day,hour,minute)).toISOString(),source,actor,event,target,outcome,ip}));
 };
 for(let day=1;day<=30;day++){
   const weekend=[0,6].includes(new Date(Date.UTC(2026,3,day)).getUTCDay());
   const n=(weekend?24:128)+Math.floor(rand()*(weekend?15:55));
   for(let i=0;i<n;i++){
     const v=rand(),[source,actions,targets]=providers[v<.41?0:v<.71?1:v<.88?2:3];
     const actor=source==='GCP'&&rand()<.52||source==='GitHub'&&rand()<.12?svc:pick(people);
     const hour=actor===svc?Math.floor(rand()*24):8+Math.floor(rand()*10);
     const ip='192.0.2.'+(actor===svc?90:10+people.indexOf(actor));
     const outcome=rand()<.035?'FAILURE':'SUCCESS';
     put(day,hour,Math.floor(rand()*60),source,actor,pick(actions),pick(targets),outcome,ip);
   }
 }
 // Benign-looking distraction: a short routine build backlog from a service identity.
 for(let i=0;i<34;i++)put(10,11, i,'GitHub',svc,'workflow.run','demo/ci','SUCCESS','192.0.2.90');
 // Fictional observations: suspicious session, related activity, then containment.
 // These are illustrative normalized event names, not an exact vendor export.
 for(let i=0;i<7;i++)put(22,21,5+i*3,'Okta',watch,'user.authentication.failure','Workspace','FAILURE',unusual);
 put(22,21,27,'Okta',watch,'user.session.start','Workspace','SUCCESS',unusual);
 put(22,21,31,'Okta',watch,'user.authentication.sso','Google Workspace','SUCCESS',unusual);
 for(let i=0;i<24;i++)put(22,21,32+i,'Google Workspace',watch,'drive.download','Demo project archive '+(i+1),'SUCCESS',unusual);
 put(22,22,1,'Okta',watch,'user.authentication.sso','GitHub','SUCCESS',unusual);
 for(let i=0;i<12;i++)put(22,22,4+i,'GitHub',watch,'repo.read','demo/restricted-project-'+(i+1),'SUCCESS',unusual);
 put(23,0,9,'GCP',watch,'storage.objects.list','demo-archive','SUCCESS',unusual);
 for(let i=0;i<9;i++)put(23,0,16+i,'GCP',watch,'storage.objects.get','demo-archive/object-'+(i+1),'SUCCESS',unusual);
 put(23,0,29,'GCP',watch,'resource.access','demo-sensitive-project','DENIED',unusual);
 put(23,8,42,'Okta',people[0],'user.session.revoke','analyst-07','SUCCESS','192.0.2.10');
 put(23,8,45,'Okta',people[0],'user.account.reset','analyst-07','SUCCESS','192.0.2.10');
 // No activity for the suspicious IP after containment.
 return chronological(rows);
}
