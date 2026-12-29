import {readFileSync,writeFileSync,existsSync,unlinkSync} from 'node:fs'
const projects=JSON.parse(readFileSync('projects.json','utf8'))
const github='https://github.com/Suriyakumar-ck',linkedin='https://www.linkedin.com/in/suriya-ck17/'

const arrow='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 10h15m-6-6 6 6-6 6"/></svg>'
const logo='<a class="logo" href="index.html" aria-label="Suriya CK home"><img src="mark.svg" width="50" height="42" alt="">CK</a>'
const nav={index:'Home',work:'Projects',about:'About',experience:'Experience'}
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slugs=new Set()
for(const p of projects){
 if(!/^[a-z0-9-]+$/.test(p.slug)||slugs.has(p.slug))throw Error('Check project slug')
 slugs.add(p.slug)
 for(const k in p)p[k]=escape(p[k])
}
const files=[]
function page(id,title,body,description='Power BI development, administration and SQL projects by Suriya CK in Coimbatore, India.'){
 const active=id.startsWith('project-')?'work':id
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${description}"><title>${title} | Suriya CK</title><link rel="preload" as="font" href="Anton.ttf" type="font/ttf" crossorigin><link rel="icon" href="mark.svg"><link rel="stylesheet" href="site.css"><script defer src="site.js"></script></head><body class="${active}"><a class="skip" href="#main">Skip to content</a>
<header>${logo}<nav id="nav">${Object.entries(nav).map(([key,name])=>'<a '+(active===key?'aria-current="page" ':'')+'href="'+key+'.html">'+name+'</a>').join('')}</nav><a class="contact" href="contact.html">Let’s talk ${arrow}</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></header>
<main id="main">${body}</main>
<footer>${logo}<div><a href="${github}">GitHub ↗</a><a href="${linkedin}">LinkedIn ↗</a><a href="contact.html">Contact</a></div></footer></body></html>`
 files.push(id+'.html');writeFileSync(id+'.html',html)
}
function illustration(p){
 if(['factory','query'].includes(p.art))return '<div class="cover"><img src="'+(p.art==='factory'?'factory':'desk')+'.webp" alt="" loading="lazy"></div>'
 const data={factory:['#112652','#98edda'],query:['#cbe6ff','#12419d'],shop:['#571e32','#ffd8a6'],food:['#274630','#ffd782'],house:['#f2ddbb','#744021']}
 const [bg,fg]=data[p.art]||data.house
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const shapes={
 factory:repeat(30,i=>'<path d="M-20 '+(220+i*5)+' C150 '+(190-i*6)+' 180 '+(390+i*2)+' 350 '+(170+i*4)+' S540 '+(40+i*8)+' 700 '+(98+i*3)+'" />'),
 query:repeat(5,i=>'<g transform="translate(0 '+i*36+')"><path fill="'+bg+'" d="M188 115 v24 a132 43 0 0 0 264 0v-24"/><ellipse fill="'+bg+'" cx="320" cy="115" rx="132" ry="43"/><circle cx="408" cy="159" r="3" fill="currentColor"/></g>'),
 shop:repeat(36,i=>'<ellipse transform="rotate('+10*i+' 320 200)" cx="320" cy="126" rx="35" ry="95"/>'),
 food:repeat(20,i=>'<ellipse transform="rotate('+18*i+' 320 200)" cx="320" cy="130" rx="60" ry="84"/>')+'<circle cx="320" cy="200" r="175"/><circle cx="320" cy="200" r="181"/>',
 house:repeat(16,i=>'<path transform="translate('+i*12+' '+(-i*4)+')" d="M105 348V190L220 104 335 190V348Z"/>')}
 return '<div class="cover" style="background:'+bg+';color:'+fg+'"><svg viewBox="0 0 640 400" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">'+(shapes[p.art]||shapes.house)+'</svg></div>'
}
function cards(items){return '<div class="cards">'+items.map(p=>`<a class="project" data-kind="${p.category}" href="project-${p.slug}.html">${illustration(p)}<div class="metadata">${p.category} · ${p.status}</div><h3>${p.title} ${arrow}</h3><p>${p.tools}</p></a>`).join('')+'</div>'}
const scenes=[
 ['city','Suriya','CK','Power BI Developer &amp; Administrator','Five years in business intelligence, from factory-floor reporting to enterprise Power BI operations.','View projects','work.html','Rooftop'],
 ['factory','Factory','floor','Manufacturing Intelligence','Explore a fictional production line. See how rejected units change the gap between the plan and the output.','Explore the lab','project-manufacturing.html','Factory'],
 ['desk','After','hours','Life beyond Power BI','I build websites, experiment with AI and unwind with anime, Valorant and a little time in the kitchen.','More about me','about.html','Studio']
]
if(!slugs.has('manufacturing'))scenes.splice(1,1)
page('index','Power BI Developer & Administrator',`<div class="stage" aria-label="Portfolio highlights">
${scenes.map(([bg,a,b,role,intro,cta,url,name],i)=>`<section class="scene ${bg}" ${i?'inert':''} aria-label="${name}"><img class="plate" src="${bg}.webp" fetchpriority="${i?'low':'high'}" alt=""><div class="copy"><div class="line"><i></i> ${i===0?'Coimbatore, India':i===1&&bg==='factory'?'Case study in progress':'Off the clock'}</div><h${i?2:1}>${a} <em>${b}</em></h${i?2:1}><strong>${role}</strong><p>${intro}</p><a class="primary" href="${url}">${cta} ${arrow}</a></div></section>`).join('')}
<div class="embers" aria-hidden="true"></div>
<div class="director"><a href="#selected" class="down">↓ &nbsp; Scroll to explore</a>
<div class="reel"><span aria-live="polite" id="current">01</span><div class="ticks">${scenes.map((s,i)=>'<button aria-label="Show '+s[7]+'" aria-pressed="'+(i===0)+'"></button>').join('')}</div>0${scenes.length}<button id="prev" aria-label="Previous scene">${arrow}</button><button id="next" aria-label="Next scene">${arrow}</button></div></div></div>
<section id="selected" class="selected"><div class="heading"><h2>Selected work</h2><a href="work.html">All projects ${arrow}</a></div>${cards(projects.slice(0,2))}</section>
<section class="strip"><h2>Behind the dashboards</h2><p>At Capgemini, I led a Power BI team. We handled reporting incidents, workspace access, gateways and capacity allocation.</p><a href="experience.html">Explore my experience ${arrow}</a></section>`)

const head=(title,intro)=>'<div class="intro"><h1>'+title+'<span>.</span></h1><p>'+intro+'</p></div>'
page('work','Projects',head('Projects','Analytics labs and websites I’ve built. The labs use fictional data so you can explore the calculations without exposing company records.')+'<div class="filters">'+['All',...new Set(projects.map(p=>p.category))].map(n=>'<button aria-pressed="'+(n==='All')+'" data-filter="'+n+'">'+n+'</button>').join('')+'</div>'+cards(projects))
function demo(p){
 if(!['sql','manufacturing'].includes(p.slug))return ''
 const sql=p.slug==='sql'
 return `<section class="demo"><h2>${sql?'Which orders count?':'Did we hit the target?'}</h2><p>Interactive example · Synthetic data</p><label>${sql?'Order status':'Production line'} <select id="sample" data-sql="${sql}">${sql?'<option>Delivered</option><option>Pending</option><option>Cancelled</option><option>All</option>':'<option value="0">Both lines</option><option value="1">Line A</option><option value="2">Line B</option>'}</select></label>${sql?'<table><thead><tr><th>Status</th><th>Amount</th></tr></thead><tbody id="orders"></tbody></table><pre id="code"></pre>':'<div class="track"><div id="bar"></div></div><p id="math"></p>'}<output id="result" aria-live="polite"></output></section>`
}
for(const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 page('project-'+p.slug,p.title,`<a class="back" href="work.html">← All projects</a><div class="detail"><div><div class="metadata">${p.category} · ${p.status}</div><h1>${p.title}</h1><p>${p.intro}</p><strong>${p.tools}</strong></div>${illustration(p)}</div><article><h2>Project notes</h2><p>${p.body}</p><p>${p.note}</p>${demo(p)}${p.url?'<a class="primary" href="'+github+'/'+p.url+'">View repository ↗</a>':''}</article>${projects.length>1?'<a class="next" href="project-'+next.slug+'.html">Next project · '+next.title+' '+arrow+'</a>':''}`,p.intro)
}
page('about','About',head('About me','I’m Suriya, a business intelligence professional from Coimbatore. I like figuring out why a number changed and making sure the next person can check it too.')+`<div class="cinema"><img src="desk.webp" alt="Illustrated workspace above a city at night"></div><article><h2>From the factory to the service desk</h2><p>I started with sales and operations reports at an acoustics manufacturer. At Capgemini I saw the other side of reporting. A dashboard can be perfectly designed and still be useless if the gateway is down or the right person can’t open it.</p><p>That experience shaped how I work. I think about data preparation, access, ownership and refreshes alongside the report itself.</p><a href="experience.html">See my experience ${arrow}</a><h2>Away from the dashboard</h2><p>I watch anime, play Valorant and spend time in the kitchen. Cooking has even made its way into my web work, through a <a href="project-kitchen.html">South Indian party menu</a>.</p><p>I’m also experimenting with AI and learning how Microsoft Fabric and Azure fit into Power BI workflows.</p></article>`.replace(/<a href="project-kitchen.html">([^<]+)<\/a>/,slugs.has('kitchen')?'$&':'$1'))
page('experience','Experience',head('Experience','Five years and counting across reporting, platform administration and team leadership.').replace('Five years and counting','Over five years')+[
['2025 – 2026','POPE Professional Acoustics','Consulting · Coimbatore','Built weekly and monthly performance reports, tracked revenue and product performance, and automated dashboard refreshes using the Power BI gateway.'],
['2022 – 2025','Capgemini','Associate Consultant · Chennai','Led a Power BI support team, investigated incidents and wrote procedures for resolving them within service agreements. Managed workspaces, gateways, access and capacity allocation. Used Power BI REST APIs to identify data sources for a SQL Server to Azure migration.'],
['2019 – 2021','POPE Professional Acoustics','Analyst · Coimbatore','Prepared SQL and Excel data, built KPI dashboards and supported testing, documentation and report deployment in Power BI Service.'],
['Toolkit','Development & administration','Power BI Desktop and Service · SQL · DAX · Power Query','I use gateways, REST APIs and ServiceNow for platform operations. My current learning includes Fabric, Azure and AI.'],
['Education','B.Tech, Computer Science and Engineering','Amrita School of Engineering · 2019','Certified Business Analyst using Power BI · Edureka, 2022']
].map(([a,b,c,d])=>`<section class="row"><strong>${a}</strong><div><h2>${b}</h2><b>${c}</b><p>${d}</p></div></section>`).join(''))
page('contact','Contact',head('Let’s talk','I’m based in Coimbatore and interested in Power BI development and administration roles in Bengaluru and Coimbatore.')+`<div class="actions"><a class="primary" id="profile" href="${linkedin}">Contact me on LinkedIn ↗</a><a href="${github}">GitHub ↗</a></div><div class="reach"><button id="copy" aria-live="polite">Copy LinkedIn link</button></div>`)
if(existsSync('generated.json'))for(const old of JSON.parse(readFileSync('generated.json')))if(/^project-[a-z0-9-]+\.html$/.test(old)&&!files.includes(old)&&existsSync(old)&&readFileSync(old,'utf8').includes('id="main"'))unlinkSync(old)
writeFileSync('generated.json',JSON.stringify(files))
