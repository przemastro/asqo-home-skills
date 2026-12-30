import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const run=x=>vm.runInNewContext(read('run.js')+';run(x)',{x},{timeout:2000})
test('input errors are explicit',async()=>{for(const x of [null,{},[],{readings:[]}])await assert.rejects(run(x))})
test('distinguish forecast from measured snow, show missing data',async()=>{
 const r=await run(sample)
 assert.match(r,/Snow expected/)
 assert.match(r,/Readings · no data/)
 assert.match(r,/flashlight/)
 assert.doesNotMatch(await run({...sample,date:'2026-01-01'}),/flashlight|Snow expected/)
})
