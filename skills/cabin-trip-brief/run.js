async function run(input) {
  const {date,weather,budget,readings,tasks}=input||{}
  const day=d=>{
    if(!/^\d{4}-\d\d-\d\d$/.test(d)||new Date(d).toISOString().slice(0,10)!==d)throw Error('Invalid date')
    return d
  }
  function str(t,max=256){
    if(typeof t!=='string'||!t.trim()||t.length>max)throw Error('Check the trip details')
    return t.trim()
  }
  if(!Array.isArray(tasks)||tasks.length>100)throw Error('Check the task list')
  const out=['Trip · '+day(date),weather&&day(weather.date)===date?'Forecast · '+str(weather.source)+' · '+str(weather.summary):'No forecast for this date.',
    'Readings · '+(readings?str(readings,12000):'no data'),'Energy · '+(budget?str(budget,10000):'no energy estimate')]
  const items=new Set()
  for(const task of tasks){
    if(day(task.due)>date||task.done===true)continue
    out.push('To check · '+str(task.name))
    for(const t of task.tools??[])items.add(str(t))
  }
  out.push('Bring · '+([...items].join(', ')||'no list supplied'))
  return out.join('\n')
}
