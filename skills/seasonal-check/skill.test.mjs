import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const sample=JSON.parse(read('example.json'))
const execute=data=>vm.runInNewContext(read('run.js')+';run(data)',{data},{timeout:1000,codeGeneration:{strings:false,wasm:false}})
test('seasonal-check · example and contract',async()=>{
 const manifest=JSON.parse(read('runtime.json'))
 assert.equal(manifest.id,'seasonal-check')
 assert.deepEqual(manifest.capabilities,[])
 const out=await execute(sample)
 assert.ok(out.includes("Cabin inspection"),out)
 assert.equal(await execute(sample),out)
})
test('seasonal-check · missing or inconsistent data',async()=>{
 for(const bad of [null,{},[],{"today":"2026-02-31","tasks":[{"name":"Cabin inspection","due":"2026-01-12","last":"2025-12-01"}]}])await assert.rejects(execute(bad))
})
