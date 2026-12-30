import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const run=x=>vm.runInNewContext(read('run.js')+';run(x)',{x},{timeout:2000})
test('input errors are explicit',async()=>{for(const x of [null,{},[],{readings:[]}])await assert.rejects(run(x))})
test('efficiency, reserve, independent variants, missing charge',async()=>{
 const report=await run(sample)
 for(const n of ['2.70','2.90','3.50','-0.20','-0.80'])assert.ok(report.includes(n+' kWh'))
 assert.doesNotMatch(await run({...sample,fresh:false}),/balance without solar/)
 await assert.rejects(run({...sample,efficiency:1.4}))
})
