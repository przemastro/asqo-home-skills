import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const run=x=>vm.runInNewContext(read('run.js')+';run(x)',{x},{timeout:2000})
test('input errors are explicit',async()=>{for(const x of [null,{},[],{readings:[]}])await assert.rejects(run(x))})
test('stale & current observations',async()=>{
 const report=await run(sample)
 assert.match(report,/70 % · stale/)
 assert.match(report,/-4 °C$/)
 await assert.rejects(run({...sample,asOf:'2025-01-01T00:00:00Z'}))
 assert.match(await run({...sample,readings:[]}),/unknown/)
})
