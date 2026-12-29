import {readFileSync, writeFileSync, existsSync, unlinkSync} from 'node:fs'
const projects=JSON.parse(readFileSync('projects.json','utf8'))
const github='https://github.com/Suriyakumar-ck', linkedin='https://www.linkedin.com/in/suriya-ck17/'
const files=[],slugs=new Set()
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
for(const p of projects){
 if(!/^[a-z0-9-]+$/.test(p.slug)||slugs.has(p.slug))throw Error('Use unique lower-case slugs')
 if(!/^[a-z0-9-]+$/.test(p.art)||!existsSync('art/'+p.art+'.webp'))throw Error('Missing project art for '+p.slug)
 if(p.url&&!/^[\w.-]+$/.test(p.url))throw Error('Supply the GitHub repo name')
 slugs.add(p.slug)
 for(const key in p)p[key]=clean(p[key])
}
const pad=i=>String(i).padStart(2,'0')
const icon='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="1.5" fill="none"><path d="M4 20 20 4M4 4h16v16"/></svg>'
const logo='<a class="brand" aria-label="Suriya CK, home" href="index.html"><img width="54" height="43" alt="" src="mark.svg"></a>'
const action=(href,txt)=>`<a class="more" href="${href}">${txt} ${icon}</a>`
const nav={work:'Work',about:'About',experience:'Experience'}
const links=`<a href="${linkedin}">LinkedIn ${icon}</a><a href="${github}">GitHub ${icon}</a>`
const cover=(p,load='lazy')=>`<img class="picture" style="view-transition-name:art-${p.slug}" src="art/${p.art}.webp" alt="" loading="${load}" width="960" height="620">`
const title=(a,b)=>`<h1>${a} <em>${b}</em></h1>`
const object=`<div class="object"><img class="poster" alt="" src="art/orbit.webp"><canvas aria-hidden="true"></canvas></div>`
const link=p=>'project-'+p.slug+'.html'
function page(id,name,body,description='Power BI development, enterprise administration and SQL by Suriya CK in Coimbatore, India.'){
 const current=id.startsWith('project-')?'work':id
 const out=`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><style>@view-transition{navigation:auto}</style><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0a0a0c"><meta name="description" content="${description}">
<title>${name} — Suriya CK</title>
<link rel="icon" href="mark.svg"><link rel="preload" href="art/Manrope.ttf" as="font" type="font/ttf" crossorigin><link rel="preload" href="art/Instrument.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="lib/lenis.css"><link rel="stylesheet" href="site.css">
<script defer src="lib/gsap.js"></script><script defer src="lib/ScrollTrigger.js"></script>
<script defer src="site.js"></script></head><body class="${id}">
<a href="#main" class="skip">Skip navigation</a>
<header>${logo}<nav id="nav" aria-label="Main">${Object.entries(nav).map(([k,v])=>`<a href="${k}.html" ${k===current?'aria-current="page"':''}>${v}</a>`).join('')}</nav>
<a class="hello" href="contact.html">Let's talk ${icon}</a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></header>
<main id="main">${body}</main>
<footer>${id==='contact'?'':`<a class="invitation" href="contact.html">Get in <em>touch</em> ${icon}</a>`}
<div class="baseline"><span>© Suriya CK</span>${links}<a class="top" href="#main">Back to top ↑</a></div></footer>
<div class="cursor" aria-hidden="true"></div><div class="veil"></div></body></html>`
 files.push(id+'.html');writeFileSync(id+'.html',out)
}
function feature(p,i){
 return `<a class="feature" href="${link(p)}" data-pointer="Open"><div class="field">${cover(p,'eager')}</div>
 <div class="caption"><div class="eyeline"><span>${pad(i+1)} / ${pad(Math.min(2,projects.length))}</span> ${p.status}</div>
 <h2>${p.title.split(' ').map((w,j,a)=>j===a.length-1?'<em>'+w+'</em>':w).join(' ')}</h2>
 <p>${p.tools}</p><span class="more">Explore project ${icon}</span></div></a>`
}
const opening=`<div class="journey"><div class="frame">
<div class="hero">
<div class="heroLabel"><span class="dot"></span> Coimbatore, India <time></time></div>
<h1 aria-label="Suriya CK"><span>Suriya</span> <em>CK</em></h1>
<div class="lower">
<div class="role">Power BI Developer<br><span>&amp; Administrator</span></div>
<a href="#selected" class="explore">Selected work <span>${icon}</span></a>
</div></div>
${object}
<div class="guidance"><button id="spin" aria-label="Pause ambient motion" title="Pause ambient motion"><span></span></button><button id="nudge" aria-label="Turn sculpture"><svg width="26" height="12" viewBox="0 0 26 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 1 1 6l5 5m14-10 5 5-5 5M1 6h24"/></svg> Drag to rotate</button></div>
<section class="story"><div class="eyeline">About my work</div>
<h2>From the factory floor to <em>Power BI.</em></h2>
<p>Over five years, I’ve built manufacturing reports and led a Power BI team at Capgemini. I work on the dashboards people see and the systems that keep them running.</p>
${action('experience.html','My experience')}</section>
<div class="portal">${projects.length?feature(projects[0],0):''}</div>
</div><div id="selected"></div></div>`
function tile(p,index){
 return `<a href="${link(p)}" data-pointer="View" class="tile" data-category="${p.category}"><div class="field">${cover(p,index<2?'eager':'lazy')}</div>
 <div class="label"><span>${p.category} &nbsp; / &nbsp; ${p.status}</span>${icon}</div><h3>${p.title}</h3><p>${p.tools}</p></a>`
}
page('index','Power BI Developer &amp; Administrator',opening+
 (projects.length>1?feature(projects[1],1):'')+
 `<section class="collection"><div class="heading"><h2>More <em>work</em></h2>${action('work.html','Project index')}</div><div class="grid">${projects.slice(2).map(tile).join('')}</div></section>
 <section class="beyond"><div><h2>Off the <em>clock.</em></h2><p>Anime, cooking, a round of Valorant and the occasional late night building something with AI.</p>${action('about.html','About me')}</div><div class="window"><img src="art/profile.webp" loading="lazy" alt="Illustrated night studio overlooking the city"></div></section>`)
page('work','Work',`<section class="inner">${title('Work','index')}<div class="filters">${['All',...new Set(projects.map(p=>p.category))].map((k,i)=>`<button data-filter="${k}" aria-pressed="${!i}">${k} <sup>${i?projects.filter(p=>p.category===k).length:projects.length}</sup></button>`).join('')}</div>
<div class="grid">${projects.map(tile).join('')}</div></section>`)
function demo(p){
 const studies={
 'hi-look':['In the jewellery case','Try the store’s price and availability filters with illustrative items and prices.',
 '<label>Budget <strong id="budget"></strong><input type="range" min="500" max="3000" step="100" value="1800" id="price"></label><label class="check"><input id="stock" type="checkbox" checked> In stock only</label><div id="products"></div>'],
 'kitchen':['Plan a party menu','Try a sample of the dish picker. No order is sent.',
 '<div class="menuChoices">'+['Ghee roast','Vegetable biryani','Medu vada','Paal payasam'].map(d=>'<button aria-pressed="false">'+d+'<span aria-hidden="true">+</span></button>').join('')+'</div>'],
 'property':['How much land?', 'A conversion tool for comparing plot sizes, built for this portfolio. One cent of land is 435.6 square feet.',
 '<label>Square feet <input id="area" inputmode="decimal" type="number" min="0" max="10000000" value="2400"></label>']
 }
 if(studies[p.slug]){
  const [heading,text,form]=studies[p.slug]
  return '<section class="demo"><div class="eyeline"><span class="dot"></span>Interface study</div><h2>'+heading+'</h2><p>'+text+'</p>'+form+'<output id="result" aria-live="polite"></output></section>'
 }
 if(!['sql','manufacturing'].includes(p.slug))return ''
 const sql=p.slug==='sql'
 return `<section class="demo">
 <div class="eyeline"><span class="dot"></span>Interactive sample · Synthetic data</div>
 <h2>${sql?'Which orders count?':'Did we hit the target?'}</h2>
 <label>${sql?'Order status':'Production line'} <select id="sample" data-sql="${sql}">${sql?'<option>Delivered</option><option>Pending</option><option>Cancelled</option><option>All</option>':'<option value="0">Both lines</option><option value="1">Line A</option><option value="2">Line B</option>'}</select></label>
 ${sql?'<table><thead><tr><th>Status</th><th>Amount</th></tr></thead><tbody id="orders"></tbody></table><pre id="code"></pre>':'<div class="track"><div id="bar"></div><div id="bad"></div></div><div class="legend"><span>Accepted</span><span>Rejected</span><span>Unbuilt</span></div><p id="math"></p>'}
 <output id="result" aria-live="polite"></output><p class="insight"></p></section>`
}
for(const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 page('project-'+p.slug,p.title,`<section class="inner case">
 <a class="back" href="work.html">← &nbsp; All work</a>
 <div class="eyeline">${p.category} · ${p.status}</div>
 <h1>${p.title}</h1>
 <div class="summary"><p>${p.intro}</p><span>${p.tools}</span></div>
 <div class="panorama">${cover(p,'eager')}</div>
 <div class="caseBody"><div><h2>Project <em>notes</em></h2>${p.url?action(github+'/'+p.url,'GitHub repository'):''}</div>
 <article><p>${p.body}</p><p>${p.note}</p>${demo(p)}</article></div>
 ${projects.length>1?'<a href="'+link(next)+'" class="next">Next project <strong>'+next.title+'</strong>'+icon+'</a>':''}</section>`,p.intro)
}
page('about','About',`<section class="inner">
${title('Hello, I’m','Suriya.')}<p class="lead">I work in business intelligence in Coimbatore. I like tracing a number back to its source and making the next person’s job a little easier.</p>
<div class="panorama"><img class="picture" src="art/profile.webp" alt="An illustrated workspace at night, with a white cat by the window."></div>
<div class="caseBody"><h2>How I <em>work</em></h2><article><p>I started in acoustics manufacturing, preparing sales and production data. At Capgemini I saw the other side of reporting. A dashboard can be beautifully designed and still be useless if the gateway is down or the right person can’t open it.</p>
<p>Now I think about data preparation, access, ownership and refreshes alongside the design of the report.</p>${action('experience.html','Experience')}</article></div>
<div class="caseBody"><h2>After <em>hours</em></h2><article><p>I follow anime, play Valorant and like to cook. The timing of an anime cut and the way a game responds to a click both influence how I build for the web.</p>
<p>I’m experimenting with AI and learning how Microsoft Fabric and Azure fit into my Power BI work.</p>${action('work.html','Explore my work')}</article></div></section>`)
const timeline=[
['2025 – 2026','POPE Professional Acoustics','Consulting · Coimbatore','I tracked revenue, product performance and operational efficiency in Power BI. I also automated existing dashboard refreshes using the Power BI gateway and prepared weekly and monthly performance reports.'],
['2022 – 2025','Capgemini','Associate Consultant · Chennai','I led a Power BI team, investigated incidents and wrote procedures for resolving them within service agreements. I managed workspaces, gateways, access and capacity allocation. I also used Power BI REST APIs to identify sources for a SQL Server to Azure migration.'],
['2019 – 2021','POPE Professional Acoustics','Analyst · Coimbatore','I prepared SQL and Excel data, built KPI dashboards and helped test, document and deploy reports in Power BI Service.'],
['Education','Amrita School of Engineering','B.Tech · Computer Science and Engineering · 2019','I also completed the Certified Business Analyst using Power BI course with Edureka in 2022.']]
page('experience','Experience',`<section class="inner career">${title('My','experience')}<p class="lead">5+ years in reporting, Power BI administration and team leadership.</p>
${timeline.map(([time,co,role,s])=>`<div class="entry"><span>${time}</span><div><h2>${co}</h2><strong>${role}</strong><p>${s}</p></div></div>`).join('')}
<div class="entry"><span>Toolkit</span><div><h2>Power BI Desktop &amp; Service</h2><p>SQL Server, DAX, Power Query, gateways, REST APIs, ServiceNow and Excel.</p></div></div>
</section>`)
page('contact','Contact',`<section class="inner contactBody"><div>${title('Let’s','talk.')}<p class="lead">I’m interested in Power BI development and administration roles in Bengaluru and Coimbatore.</p>
<div class="social">${links}</div><button id="copy">Copy LinkedIn address</button><span role="status" id="notice"></span></div>${object}</section>`)
if(existsSync('generated.json'))for(const old of JSON.parse(readFileSync('generated.json')))if(/^project-[a-z0-9-]+\.html$/.test(old)&&!files.includes(old)&&existsSync(old)&&readFileSync(old,'utf8').includes('id="main"'))unlinkSync(old)
writeFileSync('generated.json',JSON.stringify(files))
