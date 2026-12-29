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
const timeline=[
['2025 – 2026','POPE Professional Acoustics','Consulting · Coimbatore','I tracked revenue, product performance and operational efficiency in Power BI. I also automated existing dashboard refreshes using the Power BI gateway and prepared weekly and monthly performance reports.'],
['2022 – 2025','Capgemini','Associate Consultant · Chennai','I led a Power BI team, investigated incidents and wrote procedures for resolving them within service agreements. I managed workspaces, gateways, access and capacity allocation. I also used Power BI REST APIs to identify sources for a SQL Server to Azure migration.'],
['2019 – 2021','POPE Professional Acoustics','Analyst · Coimbatore','I prepared SQL and Excel data, built KPI dashboards and helped test, document and deploy reports in Power BI Service.'],
['Education','Amrita School of Engineering','B.Tech · Computer Science and Engineering · 2019','I also completed the Certified Business Analyst using Power BI course with Edureka in 2022.']]

const logo='<svg viewBox="0 0 82 42" width="62" fill="currentColor" aria-hidden="true"><path d="M12 3H49L40 12H17L15 17H36L28 38H0L4 29H22L24 25H3Z"/><path fill="#63faff" d="M45 15L57 3H81L77 12H59L49 21L46 29H71L60 38H32Z"/></svg>'
const arrow='<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 19L19 5M5 5H19V19"/></svg>'
const action=(href,label)=>'<a class="action" href="'+href+'">'+label+arrow+'</a>'
const names={index:'Studio',work:'Projects',about:'About',experience:'Experience',contact:'Contact'}
function page(id,name,body){
 const home=id==='index',current=id.startsWith('project-')?'work':id
 files.push(id+'.html')
 writeFileSync(id+'.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
 <meta name="theme-color" content="#050d12"><title>${name} — Suriya CK</title>
 <meta name="description" content="Suriya CK, Power BI developer and administrator in Coimbatore. Explore analytics projects, interactive samples and web interfaces.">
 <link rel="icon" href="mark.svg"><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="lib/lenis.css">
 <script>document.documentElement.className='js'</script><script defer src="lib/gsap.js"></script><script defer src="lib/ScrollTrigger.js"></script><script type="module" src="site.js"></script></head>
 <body class="${home?'home':'inner'}" data-page="${id}">
 <header><a href="index.html" aria-label="Suriya CK home" class="brand">${logo}</a>
 <nav id="links">${Object.entries(names).slice(0,4).map(([key,label])=>'<a '+(current===key?'aria-current="page"':'')+' href="'+key+'.html">'+label+'</a>').join('')}</nav>
 <div class="tools">${home?'<button id="sound" title="Rain sound" aria-label="Rain sound" aria-pressed="false"><i></i><i></i><i></i><i></i><i></i></button>':''}${action('contact.html','Contact')}<button id="menu" aria-label="Menu" aria-controls="links" aria-expanded="false"></button></div></header>
 <main id="main">${body}</main>
 ${home?'':'<footer>'+action('index.html','Back to studio')+action(linkedin,'LinkedIn')+action(github,'GitHub')+'</footer>'}
 <div id="cut" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
 </body></html>`)
}
writeFileSync('mark.svg',logo.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"').replace('currentColor','white'))
const glyphs=[
'<circle cx="24" cy="15" r="9"/><path d="M7 43Q7 29 24 29T41 43Z"/>',
'<path d="M4 39V10H20L25 16H44V39Z M5 21H43"/>',
'<rect x="4" y="14" width="40" height="27" rx="3"/><path d="M16 14V7H32V14 M5 24Q24 32 43 24M24 25V32"/>']
function monitor(i,key){
 const lines=Array.from({length:17},(_,j)=>'<path d="M-10 '+(70+j*2)+' Q55 '+(10+j*6)+' 115 '+(65+j*2)+' T230 '+(55+j*3)+' T350 '+(70+j)+'"/>').join('')
 return `<a class="monitor ${key}" href="${key}.html"><div class="glass">
 <svg class="waves" viewBox="0 0 320 100" preserveAspectRatio="none" stroke="currentColor" stroke-width=".55" fill="none" aria-hidden="true">${lines}</svg>
 <small>0${i+1} /</small>${arrow}<svg aria-hidden="true" class="symbol" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">${glyphs[i]}</svg>
 <b>${names[key]}</b><i></i></div></a>`
}
const room=`
<div id="boot"><div>${logo}<div class="load"><i></i></div><span>STUDIO &nbsp; / &nbsp; <output>00%</output></span></div><button>Skip intro ↗</button></div>
<section id="trip"><div id="frame">
 <div id="lens"><div id="world">
 <img class="sky" alt="" src="art/loft.webp" fetchpriority="high">
 <canvas id="rain" aria-hidden="true"></canvas>
 <div class="headline"><h1 aria-label="Suriya CK">${[...'SURIYA CK'].map(c=>'<span>'+(c===' '?'&nbsp;':c)+'</span>').join('')}</h1>
 <p>Power BI Developer &amp; Administrator</p></div>
 ${monitor(0,'about')}${monitor(1,'work')}${monitor(2,'experience')}
 <div id="keys" aria-hidden="true">${'<i></i>'.repeat(70)}</div>
 <button id="turbo" title="Toggle turbo" aria-label="Turbo mode" aria-pressed="false"><i class="jet"></i><i class="jet"></i><img src="art/turbine.webp" alt=""><div class="rotor"><i></i></div><em>TURBO</em></button>
 <img id="pilot" src="art/pilot.webp" alt="">
 </div></div>
 <div class="hud"><span><i></i> Coimbatore &nbsp; <time></time></span><a href="work.html"><b>↓</b> Scroll to explore</a><button id="motion" aria-pressed="true">Motion on</button></div>
 <div class="warp" aria-hidden="true"></div>
 </div></section>`
const gallery=`<section class="archive"><div class="eyeline">02 &nbsp; / &nbsp; Selected work</div><h1>Projects</h1>
 <div class="filters">${['All',...new Set(projects.map(p=>p.category))].map(c=>'<button data-filter="'+c+'" aria-pressed="'+(c==='All')+'">'+c+'</button>').join('')}</div>
 <div class="grid">${projects.map((p,i)=>`<a class="tile" data-category="${p.category}" href="project-${p.slug}.html">
 <div class="photo"><img loading="lazy" src="art/${p.art}.webp" alt=""><small>${pad(i+1)} / ${p.status}</small></div>
 <h2>${p.title}${arrow}</h2><p>${p.tools}</p></a>`).join('')}</div>
 ${action('experience.html','See experience')}</section>`
page('index','Power BI Developer & Administrator',room+gallery.replaceAll('h1','h2'))
page('work','Projects',gallery)
page('about','About',`<section class="split"><article><div class="eyeline">01 &nbsp; / &nbsp; About me</div><h1>Suriya CK</h1>
<p class="lead">I build Power BI reports and look after the systems that keep them running.</p>
<p>At a speaker factory in Coimbatore, I worked with production and sales data. At Capgemini, I saw how quickly a useful dashboard loses its value when a gateway fails or a team can’t open it.</p>
<p>That’s why I work on both sides of a report, from the SQL behind a measure to who gets access and when the data refreshes.</p>
<h2>After hours</h2><p>I cook, play Valorant and watch anime. Lately I’ve been experimenting with AI and learning where Fabric and Azure fit into my BI work.</p>${action('experience.html','Experience')}</article><img src="art/profile.webp" alt="Illustration of a late evening at the desk"></section>`)
page('experience','Experience',`<section><div class="eyeline">03 &nbsp; / &nbsp; Career</div><h1>Experience</h1><p class="lead">5+ years in reporting, Power BI administration and team leadership.</p>
${timeline.map(([time,co,role,s])=>`<article class="entry"><small>${time}</small><div><h2>${co}</h2><strong>${role}</strong><p>${s}</p></div></article>`).join('')}
${action('contact.html','Get in touch')}</section>`)
page('contact','Contact',`<section class="contact"><div class="eyeline">Coimbatore &nbsp; / &nbsp; India</div><h1>Let’s talk</h1><p class="lead">I’m interested in Power BI development and administration roles in Bengaluru and Coimbatore.</p>${action(linkedin,'Message on LinkedIn')}${action(github,'GitHub')}</section>`)
for(const [i,p] of projects.entries()){
 const next=projects[(i+1)%projects.length]
 page('project-'+p.slug,p.title,`<section class="case"><a href="work.html" class="eyeline">← Projects &nbsp; / &nbsp; ${p.status}</a><h1>${p.title}</h1><p class="lead">${p.intro}</p><strong>${p.tools}</strong>
 <img class="panorama" src="art/${p.art}.webp" alt="">
 <small class="credit">Portfolio illustration</small><div class="detail"><article><h2>Project notes</h2><p>${p.body}</p><p>${p.note}</p>${p.url?action(github+'/'+p.url,'GitHub repository'):''}</article>${demo(p)}</div>
 ${action('project-'+next.slug+'.html','Next / '+next.title)}</section>`)
}
if(existsSync('generated.json'))for(const old of JSON.parse(readFileSync('generated.json')))if(/^project-[a-z0-9-]+\.html$/.test(old)&&!files.includes(old)&&existsSync(old)&&readFileSync(old,'utf8').includes('id="main"'))unlinkSync(old)
writeFileSync('generated.json',JSON.stringify(files))

