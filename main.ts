f=require('fs')
n=f.readdirSync('/input')+''
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').replace(/\d+\n|([A-Z])\1*/g,(a,b)=>b?a.length+b:''))