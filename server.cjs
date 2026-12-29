const http = require("node:http")
const fs = require("node:fs")
const path = require("node:path")
const types = {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',svg:'image/svg+xml',ttf:'font/ttf',webp:'image/webp',txt:'text/plain'}
const server=http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html'
 const ext=file.split('.').pop()
 if(!/^(?:(?:art|lib)\/)?[\w-][\w.-]*$/.test(file)||!Object.hasOwn(types,ext))return res.writeHead(404).end()
 fs.readFile(path.join(__dirname,file),(err,bytes)=>{
  if(err)return res.writeHead(404).end('Missing file')
  res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-cache'})
  res.end(bytes)
 })
})
let port=Number(process.env.PORT||3000)
server.on('error',e=>{
 if(e.code==='EADDRINUSE'&&port<3015)return server.listen(++port,'localhost')
 throw e
})
server.on('listening',()=>console.log('Open http://localhost:'+server.address().port+'  (Ctrl+C to stop)'))
server.listen(port,'localhost')
