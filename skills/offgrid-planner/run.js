async function run(input) {
  function number(n,max=1e6){
    if(!Number.isFinite(n)||n<0||n>max)throw Error('Invalid value')
    return n
  }
  const {variants,baseKWh,usableKWh,socPct,reservePct,efficiency,solarNetKWh}=input||{}
  if(!Array.isArray(variants)||!variants.length||variants.length>25)throw Error('Provide between 1 and 25 scenarios')
  number(baseKWh)
  const have=[usableKWh,socPct,reservePct,efficiency].every(n=>n!=null)&&input.fresh===true
  if(have&&(!number(usableKWh)||!number(efficiency,1)))throw Error('Check battery capacity and efficiency')
  const usable=have?usableKWh*Math.max(0,number(socPct,100)-number(reservePct,100))/100*efficiency:null
  const fmt=n=>n.toFixed(2)+' kWh'
  const report=[have?'Available battery energy above reserve after losses · '+fmt(usable):'Available energy is unknown. A recent reading or battery parameters are missing.']
  for(const {name,loads} of variants){
    if(typeof name!=='string'||!name.trim()||name.length>100||!Array.isArray(loads)||loads.length>100)throw Error('Invalid scenario')
    const total=loads.reduce((s,x)=>s+number(x.watts)*number(x.hours,8760)/1000,baseKWh)
    let line=name+' · consumption '+fmt(total)
    if(have)line+=' · balance without solar '+fmt(usable-total)+(solarNetKWh!=null?' · with forecast solar generation '+fmt(usable+number(solarNetKWh)-total):'')
    report.push(line)
  }
  report.push('These totals cover the entire stay. They exclude peak power and the timing of generation and consumption.')
  return report.join('\n')
}
