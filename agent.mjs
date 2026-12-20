import * as Sentry from '@sentry/node';
import {readFileSync,writeFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import assert from 'node:assert/strict';
const model='Qwen3-0.6B', endpoint='http://127.0.0.1:18749/v1/chat/completions';
const cases=JSON.parse(readFileSync('cases.json','utf8'));
const traces=[], live=process.argv.includes('--send');
if(live && !process.env.SENTRY_DSN) throw Error('Set SENTRY_DSN for the test project first.');
const statuses=[];
Sentry.init({
 dsn:live?process.env.SENTRY_DSN:'https://local@example.invalid/1',environment:'synthetic',
 defaultIntegrations:false, sendDefaultPii:false, tracesSampleRate:1, serverName:'local-demo',
 transport(opts){
   const remote=live?Sentry.makeNodeTransport(opts):null;
   return {async send([header,items]){
     const allowed=items.filter(([h])=>['transaction','span'].includes(h.type));
     for(const [h,data] of allowed) traces.push(data);
     if(!allowed.length || !remote) return {statusCode:200};
     const res=await remote.send([header,allowed]); statuses.push(res.statusCode);return res;
   },async flush(t){return remote?remote.flush(t):true}}
 }
});
const history=[
 'QA: On desktop the original steps still reproduce after a reload.',
 'Developer: Is this open to a first-time contributor? I can provide a small patch.',
 'Triage: Keep this issue open for tracking until we finish testing in production.',
 'Bot: Please follow our contribution guide. Include reproduction steps and a test plan.'
];
function readIssue(index){
 const {expected,...issue}=JSON.parse(readFileSync('cases.json','utf8'))[index];
 return {...issue,history};
}
import gate from './routing.js';
async function classify(data, focused=false){
 const messages=focused?[{role:'user',content:data+'\nIs this job accepting proposals? Answer YES or NO.'}]:[
  {role:'system',content:'Triage a software job. Answer review only for a real cash reward of at least 200 USD still accepting new proposals. If demo money, already hired, selected or too small, answer skip. Latest maintainer note overrides older messages. Return one word: review or skip.'},
  {role:'user',content:data}
 ];
 const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
  model,messages,temperature:0,seed:42,max_tokens:6,cache_prompt:false,grammar:focused?'root ::= "YES" | "NO"':'root ::= "review" | "skip"'
 }),signal:AbortSignal.timeout(60000)});
 if(!res.ok)throw Error('Local inference failed: '+res.status);
 const {choices,usage}=await res.json();
 const raw=choices[0].message.content.trim();const decision=focused?({YES:"review",NO:"skip"})[raw]:raw;assert.ok(['review','skip'].includes(decision));
 return {decision,input:usage.prompt_tokens,output:usage.completion_tokens};
}
async function run(mode){
 const stats={tokens:0,correct:0,spans:[],ms:0};
 const name='still-open-'+mode;
 const start=performance.now();
 await Sentry.startSpan({op:'gen_ai.invoke_agent',name:'invoke_agent '+name,attributes:{
  'gen_ai.operation.name':'invoke_agent','gen_ai.agent.name':name,'gen_ai.provider.name':'llama.cpp','gen_ai.request.model':model
 }},async root=>{
   stats.trace=root.spanContext().traceId;
   for(let i=0;i<cases.length;i++){
    const id='T'+(i+1);
    const tick=performance.now();
    const {issue,rule}=await Sentry.startSpan({op:'gen_ai.execute_tool',name:'execute_tool read_issue',attributes:{
      'gen_ai.operation.name':'execute_tool','gen_ai.tool.name':'read_issue','case.id':id
    }},span=>{
     const issue=readIssue(i),rule=mode==='before'?null:gate(issue);
     span.setAttributes({'triage.route':rule??'model','issue.intake':issue.intake,'issue.usd':issue.usd});
     return {issue,rule};
    });
    stats.spans.push({name:id+' read_issue',ms:+(performance.now()-tick).toFixed(2),tokens:0});
    let decision=rule;
    if(!decision){
     const prompt=mode==='before'?JSON.stringify({...issue,signal:undefined,latest:issue.signal}):
       issue.signal;
     const t=performance.now();
     decision=await Sentry.startSpan({op:'gen_ai.chat',name:'chat '+model,attributes:{
       'gen_ai.operation.name':'chat','gen_ai.provider.name':'llama.cpp','gen_ai.request.model':model,'case.id':id
     }},async span=>{
       const {input,output,decision}=await classify(prompt,mode==='after');
       span.setAttributes({'gen_ai.usage.input_tokens':input,'gen_ai.usage.output_tokens':output,
         'gen_ai.usage.total_tokens':input+output,'gen_ai.response.model':model,'triage.decision':decision});
       stats.tokens+=input+output;
       stats.spans.push({name:id+' '+model,ms:Math.round(performance.now()-t),tokens:input+output,input,output});
       return decision;
     });
    }
    cases[i][mode]=decision;
    if(decision===cases[i].expected) stats.correct++;
   }
   root.setAttributes({'triage.correct':stats.correct,'triage.cases':cases.length,'triage.tokens':stats.tokens});
 });
 stats.ms=Math.round(performance.now()-start);
 return stats;
}
await classify('Warmup. This is a demo.');
const results={before:await Sentry.startNewTrace(()=>run('before')),after:await Sentry.startNewTrace(()=>run('after')),cases};
await Sentry.close(10000);
writeFileSync('envelopes.json',JSON.stringify(traces,null,2));
writeFileSync('results.js','window.RESULTS='+JSON.stringify(results,null,2)+';');
console.table(cases.map(({title,expected,before,after})=>({title,expected,before,after})));
console.table([results.before,results.after].map(({tokens,ms,correct,trace})=>({tokens,ms,correct,trace})));
console.log('SDK payloads:',traces.length,'Remote responses:',statuses);
assert(traces.length>0);
if(live)assert(statuses.length&&statuses.every(x=>x>=200&&x<300));
