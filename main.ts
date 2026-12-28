f=require('node:fs'),n=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+n.slice(0,-2)+'out',f.readFileSync('/input/'+n).map(b=>b^32*((b|32)-97>>>0<26)))