async function run(input){
 function check(ok){if(!ok)throw Error('Check the input against example.json')}
 function str(v){check(typeof v==='string'&&v.trim()&&v.length<=500&&!/[\r\n]/.test(v));return v.trim()}
 function num(v){check(Number.isFinite(v)&&v>=0&&v<=1e12);return v}
 function list(v){check(Array.isArray(v)&&v.length>0&&v.length<=1000);return v}
 function unique(v){check(new Set(v).size===v.length);return v}
 function date(v){check(/^\d{4}-\d{2}-\d{2}$/.test(str(v))&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v);return v}
 function lines(v){return v.join('\n')}
 check(input&&typeof input==='object'&&!Array.isArray(input)&&JSON.stringify(input).length<=60000)
 const compute=({days})=>{
 unique(list(days).map(x=>date(x.date)))
 let pv=0,use=0
 const missing=[]
 for(const x of days){
  check(x.unit==='kWh')
  if(x.generated==null||x.used==null){missing.push(x.date);continue}
  pv+=num(x.generated);use+=num(x.used)
 }
 const n=days.length-missing.length
 return lines(['Complete days · '+n+'/'+days.length,n?'Generated '+pv.toFixed(2)+' kWh · consumption '+use.toFixed(2)+' kWh · balance '+(pv-use).toFixed(2)+' kWh':'No complete pairs of readings','Incomplete records · '+(missing.join(', ')||'none')])
}
 const out=compute(input)
 check(typeof out==='string'&&out.length>0&&out.length<=60000)
 return out
}
