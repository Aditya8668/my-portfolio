const fs=require('fs'), sharp=require('sharp')
const a=fs.readFileSync('reference.tmp','utf8').split('\n')
const page=fs.readFileSync('app/page.tsx','utf8')
const projects=JSON.parse(require('typescript').transpile(page.slice(page.indexOf('const projects'),page.indexOf('const doors'))).split('= ')[1].trim().slice(0,-1).replace(/(\w+): /g,'"$1": '))
