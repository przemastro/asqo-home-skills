async function run(input) {
  const {asOf, readings, maxHours = 24}=input||{}
  function time(d){
    if(typeof d!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)$/.test(d)||!Number.isFinite(Date.parse(d))
      ||new Date(d.slice(0,10)).toISOString().slice(0,10)!==d.slice(0,10))throw Error('Provide a timestamp with a time zone')
    return Date.parse(d)
  }
  const now=time(asOf)
  if(!Array.isArray(readings)||readings.length>1000||!Number.isFinite(maxHours)||maxHours<=0)throw Error('Check the reading count and age limit')
  const last=new Map()
  for(const {at,source,metric,value} of readings){
    const ts=time(at)
    const unit={soc:'%',pv:'W',load:'W',temperature:'°C',snow:'cm'}
    if(ts>now||typeof source!=='string'||!source.trim()||source.length>90||/[\r\n]/.test(source)
      ||!Object.hasOwn(unit,metric)||!Number.isFinite(value)||metric==='soc'&&value>100||metric!=='temperature'&&value<0)throw Error('Invalid reading')
    const key=metric+'@'+source,prev=last.get(key)
    if(prev?.ts===ts&&prev.value!==value)throw Error('Conflicting readings')
    if(!prev||prev.ts<ts)last.set(key,{ts,value,line:source+' · '+at+' · '+metric+' '+value+' '+unit[metric]+(now-ts>maxHours*3600000?' · stale':'')})
  }
  return [...last.values()].map(item=>item.line).join('\n')||'No readings. System status is unknown.'
}
