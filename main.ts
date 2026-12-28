f=require('fs'),n=f.readdirSync('/input')[0],d=f.readFileSync('/input/'+n)
f.writeFileSync('/output/'+n.slice(0,~1)+'out',d.map(b=>b^32*((b|32)-97>>>0<26)))