const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const types = {'.webp':'image/webp','.ttf':'font/ttf','.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml'}
const files = new Set([...require('./generated.json'), 'site.js', 'site.css', 'mark.svg','city.webp','factory.webp','desk.webp','Anton.ttf'])
const server = http.createServer((req,res)=>{
  const file = req.url.split('?')[0].slice(1) || 'index.html'
  if (!files.has(file)) return res.writeHead(404).end('Not found')
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err) return res.writeHead(404).end('File missing')
    res.writeHead(200,{'Content-Type':types[path.extname(file)]+'; charset=utf-8','Cache-Control':'no-store'})
    res.end(data)
  })
})
let port = Number(process.env.PORT || 3001)
server.on('error',e=>{
  if(e.code==='EADDRINUSE' && port<3010) return server.listen(++port,'localhost')
  console.error(e.message)
  process.exitCode=1
})
server.on('listening',()=>console.log('Open http://localhost:'+server.address().port+'  (Ctrl+C to stop)'))
server.listen(port,'localhost')
