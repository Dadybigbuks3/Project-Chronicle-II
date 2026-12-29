const fs=require('node:fs'), path=require('node:path');process.chdir(__dirname)
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n'), save=(p,v)=>fs.writeFileSync('dist/'+p,v)
fs.mkdirSync('dist',{recursive:true})
const rules=['edition','history','strategy','audit','decades','sitter','life','living','world','story'].map(k=>read(k+'.js')).join('\n').replace('__ACTORS__',()=>read('figures.json')).replace('__TIMELINE__',()=>JSON.stringify(read('chronology.txt')))
const version=require('node:crypto').createHash('sha256').update(rules).digest('hex').slice(0,20)
const engine='function Chronicle(){\n"use strict";\nconst BUILD="'+version+'";\n'+rules+'\n}\n'
new Function(engine+'return Chronicle()')()
save('engine.mjs',engine+'export default Chronicle();\n')
if(fs.existsSync('app.js')){
 const code=[engine,'(()=>{"use strict";const C=Chronicle();',read('local.js'),read('reviewer.js'),read('press.js'),read('album.js'),read('world-ui.js'),read('app.js').replace('/*POWERS*/',()=>read('powers.js')).replace('/*BANK*/',()=>read('bank.js').replace('__CARDS__',()=>read('cards.json'))).replace('__ATLAS__','data:image/webp;base64,'+fs.readFileSync('portraits.webp').toString('base64')),'\n})();'].join('\n')
 new Function(code)
 const html='<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>'+read('style.css')+read('era.css')+read('press.css')+read('album.css')+read('powers.css')+'</style>'+read('view.html')+'<script>'+code.replaceAll('</script','<\\/script')+'</script>'
 save('html.txt',html)
 save('lists.txt','ai = {import:ai-text-plugin}\ngenerateImage = {import:text-to-image-plugin}\n\n$meta\n  title = Project Chronicle II · The Last Witness\n  description = A living alternate history beginning in Landsberg, November 1923.\n\noutput\n  The Last Witness\n')
 let standalone=html
 const bankDir=['../portraits/images','../../portraits/images','../source/portraits/images','portraits/images'].find(p=>fs.existsSync(p))
 if(bankDir){
 const cached=Object.fromEntries(JSON.parse(read('cards.json')).filter(c=>c.photo).map(c=>[c.id,'data:image/webp;base64,'+fs.readFileSync(bankDir+'/'+c.id+'.webp').toString('base64')]))
 standalone=standalone.replace("const cardURL=x=>rawBank+x.id+'.webp';",()=> 'const offlineBank='+JSON.stringify(cached)+';const cardURL=x=>offlineBank[x.id];')
 }
 save('play.html','<!doctype html><html lang="en"><meta charset="utf-8"><title>The Last Witness · Chronicle II</title>'+standalone+'</html>')
}
if(fs.existsSync('service.js'))save('worker.mjs',read('auth.js')+'\n'+engine+'\nconst C=Chronicle();\n'+read('service.js')+'\n'+read('album-service.js'))

