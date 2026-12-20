import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const results=JSON.parse(readFileSync('results.js','utf8').split('=')[1].slice(0,-1));
const spans=JSON.parse(readFileSync('envelopes.json')).flatMap(e=>e.items);
assert.equal(spans.length,22);
assert.notEqual(results.before.trace,results.after.trace);
for(const mode of ['before','after']){
 const run=results[mode], group=spans.filter(s=>s.trace_id===run.trace);
 const get=(s,k)=>s.attributes[k]?.value;
 const root=group.find(s=>get(s,'sentry.op')==='gen_ai.invoke_agent');
 const models=group.filter(s=>get(s,'sentry.op')==='gen_ai.chat');
 const tools=group.filter(s=>get(s,'sentry.op')==='gen_ai.execute_tool');
 assert.equal(tools.length,6);
 assert.equal(models.length,mode==='before'?6:2);
 assert.equal(get(root,'triage.correct'),results.cases.filter(c=>c.expected===c[mode]).length);
 assert.equal(run.tokens,models.reduce((sum,s)=>sum+get(s,'gen_ai.usage.input_tokens')+get(s,'gen_ai.usage.output_tokens'),0));
 for(const s of [...tools,...models]) assert.equal(s.parent_span_id,root.span_id);
 for(const [i,test] of results.cases.entries()){
   const match=s=>get(s,'case.id')==='T'+(i+1);
   const route=get(tools.find(match),'triage.route');
   const decision=route==='model'?get(models.find(match),'triage.decision'):route;
   assert.equal(test[mode],decision);
   if(mode==='after')assert.equal(test.expected,decision);
 }
 console.log(mode,'verified',group.length,'SDK spans,',run.tokens,'tokens and 6 decisions.');
}
import gate from './routing.js';
const open={usd:200,state:'open',funds:'cash',intake:'accepting'};
assert.equal(gate(open),'review');
assert.equal(gate({...open,usd:199}),'skip');
assert.equal(gate({...open,state:'closed'}),'skip');
assert.equal(gate({...open,intake:'unknown'}),null);
assert.equal(gate({...open,funds:'demo'}),'skip');
assert.equal(gate({...open,intake:'selected'}),'skip');
console.log('Routing checks passed.');
