const $=s=>document.querySelector(s)
const choose=(...t)=>t[lang], tr=t=>t[lang]
let lang=new URLSearchParams(location.search).get('lang')==='zh'?1:0, gen=0, test=0, shops=1
const icons={
arrow:'M5 12h14m-6-6 6 6-6 6',up:'M6 18 18 6M7 6h11v11',down:'M12 3v17m-7-7 7 7 7-7',
world:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2a17 17 0 0 1 0 20 17 17 0 0 1 0-20Z',
menu:'M3 8h18M3 16h18', close:'m5 5 14 14M19 5 5 19',plus:'M5 12h14M12 5v14',
wave:'M1 7q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 12q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0M1 17q2.75-3 5.5 0t5.5 0 5.5 0 5.5 0',
timer:'M20.5 13.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0ZM9.5 1.5h5M12 2v3m5.9 2.1 2.3-2.5M12 8.5v5l3.2 2',
drop:'M12 2C10 6 4.5 11 4.5 15a7.5 7.5 0 1 0 15 0C19.5 11 14 6 12 2ZM8 15q.3 2.6 3 3.3',
leaf:'M3 21q2-7 12-13M6 17C0 3 16 5 21 2c0 7-1 20-15 15ZM10 12l5 .4',
silent:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',audible:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8M19 5q7 7 0 14',pause:'M8 5v14M16 5v14',expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',play:'M7 4.8 19 12 7 19.2Z',back:'M12 21V4m-7 7 7-7 7 7'}
const icon=(n)=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`
const label=(num,title)=>`<div class="label"><b>${num}</b>${title}</div>`
const actions=(items,type,active)=>`<div class="choices">${items.map((name,i)=>`<button data-${type}="${i}" aria-pressed="${active===i}">${tr(name)}</button>`).join('')}</div>`
const disclosures=items=>items.map(([head,detail])=>`<details><summary>${tr(head)}${icon('plus')}</summary><p>${tr(detail)}</p></details>`).join('')
const navs=[['home','Overview','概览'],['technology','Technology','技术'],['evidence','Results','实验'],['business','Customers','服务对象'],['pilot','Pricing','定价询价'],['team','Team','团队']]
const illustration=(en,zh)=>`<small class="illustration">${choose(en,zh)}</small>`
const clips={
 crosslink:['assets/crosslink.mp4','assets/network.webp',5,'Calcium cross-linking','钙离子交联'],
 pouch:['assets/pouch.mp4','assets/pouch.webp',5,'Water pouch design','第一代袋体结构'],
 layers:['assets/layers.mp4','assets/layers.webp',5,'Gel-core concept','第二代分层设计'],
 cooler:['assets/cooler.mp4','assets/cooler.webp',5,'Cooling test plan','保冷试验计划'],
 fieldwork:['assets/fieldwork.mp4','assets/fieldwork.webp',20,'Behind the scenes','团队工作实拍'],
 mixing:['assets/mixing.mp4','assets/mixing.webp',10.8,'Mixing','配液'],
 seams:['assets/seams.mp4','assets/seams.webp',16.28,'Making a pouch','成袋'],
 filling:['assets/filling.mp4','assets/filling.webp',7.8,'Water filling','装水'],
 voices:['assets/voices.mp4','assets/voices.webp',81.6,'In our own words','学生原声']
}
const clockText=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
function clip(key){
 const [src,poster,seconds,...title]=clips[key]
 const voices=key==='voices',field=key==='fieldwork',long=voices||field
 const student=long||handsOn.some(([id])=>id===key)
 const caption=tr(title)
 const mediaUrl=url=>url.startsWith('assets/')?url+'?v=audio1':url
 return `<figure class="movie ${key}" data-film="${key}">
 <div class="movie-frame"><video width="${voices?800:960}" height="${voices?600:540}" playsinline preload="none" poster="${mediaUrl(poster)}" data-src="${mediaUrl(src)}" aria-label="${tr(title)}"></video>
 <button class="play-overlay" data-movie="start" aria-label="${choose('Play','播放')} · ${caption}">${icon('play')}</button>
 ${student?`<b class="real-tag">${choose('Team footage','团队实拍')}</b>`:''}</div>
 ${long?`<div class="live-line"><strong></strong><span></span></div>`:''}
 ${narration[key]?`<div class="narration-line">${tr(narration[key])}</div>`:''}
 <figcaption>
 ${long?`<input class="scrub" type="range" min="0" max="${seconds}" step="0.1" value="0" aria-label="${choose('Seek in ','调整进度 · ')}${tr(title)}">`:''}
 <span class="film-title">${long?`<time>0:00</time> / ${clockText(Math.round(seconds))}`:`${caption} · ${Math.round(seconds)} s`}</span>
 <button data-movie="sound" type="button"></button>
 <button data-movie="toggle" aria-label="${choose('Play','播放')}">${icon('play')}</button>
 <button data-movie="expand" aria-label="${choose('Full screen','全屏')}">${icon('expand')}</button>
 </figcaption></figure>`
}
const positions=new Map()
function stopClips(){
 document.querySelectorAll('.movie video').forEach(v=>{
  if(v.hasAttribute('src')&&v.readyState>0)positions.set(v.closest('figure').dataset.film,{time:v.ended?0:v.currentTime,muted:v.muted})
  v.pause()
 })
}
function startClips(){
 const load=v=>{if(!v.hasAttribute('src')){v.src=v.dataset.src;v.preload='metadata'}}
 function run(v){
  document.querySelectorAll('.movie video').forEach(other=>{if(other!==v)other.pause()})
  load(v)
  if(v.ended)v.currentTime=0
  v.play().catch(err=>{
   if(err.name!=='AbortError'&&v.isConnected){v.controls=true;v.closest('figure').querySelector('.play-overlay').hidden=true}
  })
 }
 document.querySelectorAll('.movie').forEach(figure=>{
  const key=figure.dataset.film,v=figure.querySelector('video'),play=figure.querySelector('[data-movie="toggle"]'),expand=figure.querySelector('[data-movie="expand"]')
  const sound=figure.querySelector('[data-movie="sound"]'),bar=figure.querySelector('.scrub'),stamp=figure.querySelector('time')
  const headline=figure.querySelector('.live-line strong'),copy=figure.querySelector('.live-line span')
  const overlay=figure.querySelector('[data-movie="start"]')
  const saved=positions.get(key)
  let jump=saved?.time||0,track
  v.muted=saved?.muted??false
  const restore=()=>{if(jump>0){v.currentTime=jump;jump=0}}
  v.addEventListener('loadedmetadata',restore)
  function sync(){
   const name=v.ended?choose('Replay','重播'):v.paused?choose('Play','播放'):choose('Pause','暂停')
   overlay.hidden=!v.paused
   overlay.setAttribute('aria-label',name+' · '+v.getAttribute('aria-label'))
   play.setAttribute('aria-label',name+' · '+v.getAttribute('aria-label'))
   play.title=name;play.innerHTML=icon(v.paused?'play':'pause')
   const quiet=v.muted||v.volume===0
   const action=quiet?choose('Unmute','打开声音'):choose('Mute','静音')
   const state=quiet?choose('Muted','已静音'):choose('Sound on','声音已开')
   sound.title=action
   sound.setAttribute('aria-label',action+' · '+v.getAttribute('aria-label'))
   sound.dataset.muted=String(quiet)
   sound.innerHTML=icon(quiet?'silent':'audible')+`<span>${state}</span>`
  }
  function update(){
   if(!bar)return
   const t=jump||v.currentTime
   bar.value=t;stamp.textContent=clockText(t)
   bar.style.setProperty('--progress',100*t/Number(bar.max)+'%')
   if(key==='voices'){
    const person=people.filter(p=>p.start<=t).at(-1)
    const [,en,zh]=speech.filter(a=>a[0]<=t).at(-1)
    headline.textContent=tr(memberNames[person.name])+' · '+person.title
    copy.textContent=choose(en,zh)
    document.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.person===person.name)))
   }else{
    const [,en,zh]=fieldNotes.filter(a=>a[0]<=t).at(-1)
    headline.textContent=choose('Behind the scenes','项目实拍')
    copy.textContent=choose(en,zh)
   }
  }
  function seek(t){
   load(v);jump=t
   if(v.readyState>0){v.currentTime=t;jump=0}
   update()
  }
  if(bar){
   bar.oninput=()=>seek(+bar.value)
   v.ontimeupdate=update;v.onseeking=update;update()
  }
  const cues=key==='voices'?speech:key==='fieldwork'?fieldNotes:narration[key]?[[0,...narration[key]]]:null
  if(cues&&window.VTTCue){
   track=v.addTextTrack('captions',choose('English','中文'),choose('en','zh'))
   cues.forEach(([t,en,zh],i)=>track.addCue(new VTTCue(t,cues[i+1]?.[0]??clips[key][2],choose(en,zh))))
   track.mode='hidden'
  }
  sound.onclick=()=>{
   if(v.volume===0){v.volume=1;v.muted=false}
   else v.muted=!v.muted
   sync()
  }
  v.onvolumechange=sync
  if(key==='voices'){
   document.querySelectorAll('[data-person]').forEach(b=>{
    b.onclick=()=>{
     seek(people.find(p=>b.dataset.person===p.name).start)
     run(v)
     if(matchMedia('(max-width: 920px)').matches)figure.scrollIntoView({block:'center'})
    }
   })
  }
  v.addEventListener('pause',sync);v.addEventListener('play',sync)
  v.addEventListener('ended',sync)
  overlay.onclick=()=>run(v)
  play.onclick=()=>v.paused?run(v):v.pause()
  v.onclick=()=>{if(!v.controls)play.click()}
  v.addEventListener('error',()=>{
   if(bar)stamp.textContent=choose('Error','加载失败')
   else figure.querySelector('.film-title').textContent=choose('Video unavailable','视频暂时无法加载')
  })
  if(!v.requestFullscreen&&!v.webkitEnterFullscreen)expand.hidden=true
  expand.onclick=()=>{load(v);if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.webkitEnterFullscreen?.());else v.webkitEnterFullscreen()}
  function fullscreen(enter){v.controls=enter;if(track)track.mode=enter?'showing':'hidden'}
  v.onfullscreenchange=()=>fullscreen(document.fullscreenElement===v)
  v.addEventListener('webkitbeginfullscreen',()=>fullscreen(true))
  v.addEventListener('webkitendfullscreen',()=>fullscreen(false))
  sync()
 })
}
function render(){
 stopClips()
 document.documentElement.lang=choose('en','zh-CN')
 $('#sections').innerHTML=navs.map(([id,...title])=>`<a href="#${id}">${tr(title)}</a>`).join('')
 $('#language').innerHTML=icon('world')+choose('中文','EN')
 $('#language').setAttribute('aria-label',choose('切换为中文','Switch to English'))
 $('.tools .brief').innerHTML=choose('Project brief','项目简述')+icon('up')
 $('#sections').append($('.tools .brief').cloneNode(true))
 $('#menu').innerHTML=icon('menu')
 $('#menu').setAttribute('aria-label',choose('Navigation','导航'))
 $('main').innerHTML=`
 <section class="hero">
 <div class="backdrop"></div>
 <div class="wrap intro">
 <div class="eyebrow">${icon('wave')}${choose('Conrad Challenge 2027','康莱德创新挑战赛 2027')}<i></i>${choose('Energy & Environment','能源与环境')}</div>
 <h1>Ocean-Gel</h1>
 <p>${choose('A seaweed-based ice pack<br> for fresh food delivery.','为生鲜配送设计的<br>海藻酸盐冰袋。')}</p>
 <div class="stages">
  <span><b>${choose('Gen 1','第一代')}</b>${choose('200 g water fill · Tested','装水 200 g · 已完成首轮对照')}</span>
  <span><b>${choose('Gen 2','第二代')}</b>${choose('500 g gel pack · In development','500 g 凝胶芯冰袋 · 研发中')}</span>
 </div>
 <div class="buttons"><a class="btn" href="#technology">${choose('Explore technology','探索技术')}${icon('down')}</a>
 <a class="film" href="#evidence"><span>${icon('arrow')}</span>${choose('View results','实验结果')}</a></div>
 </div>
 <button class="hot" data-open="pack" aria-label="${choose('About the 500 g design','了解 500 g 设计')}">${icon('plus')}</button>
 ${illustration('Design concept · Gen 2, 500 g','设计示意 · 第二代 500 g 凝胶芯')}
 </section>
 <section class="strip wrap">
 <div><span class="mini">${choose('Gen 1 · 200 g of water','第一代 · 装水 200 g')}</span><a href="#evidence">${choose('View test results','查看对照结果')}${icon('arrow')}</a></div>
 ${[['timer',tests[0].stat,tr(tests[0].unit),choose('Median time for load to reach 8 °C','载荷达 8 ℃ 中位用时')],['drop',tests[1].stat,tr(tests[1].unit),choose('Group leakage','水袋组渗漏量')],['leaf',tests[2].stat,tr(tests[2].unit),choose('Film dry mass loss · 8 weeks','袋壁干重损失 · 8 周')]].map(([ic,n,u,text],i)=>`<button data-stat="${i}">${icon(ic)}<span><strong>${n}<em>${u}</em></strong>${text}</span></button>`).join('')}
 </section>
 <section id="story" class="wrap split block">
 ${clip('fieldwork')}
 <div>${label('01',choose('The idea','项目缘起'))}
 <h2>${choose('What happens after delivery?','生鲜送到了，<br>冰袋怎么办？')}</h2>
 <p>${choose('We kept saving ice packs from grocery orders. Soon our freezers barely had room for food. Opening a pouch to separate the gel from the plastic felt like a lot to ask of every household.','每次收到生鲜，我们都把冰袋留着下次用。渐渐地，冰箱里连食物都放不下了。要每个家庭都把冰袋剪开，再分离凝胶和塑料袋，也很难做到。')}</p>
 <p>${choose('Could a shop keep packing fruit the same way and give customers a simpler way to handle the pack? We started with alginate, a material found in brown seaweed.','有没有办法让门店照常打包，也让收货人少一道拆袋的麻烦？我们从褐藻中的海藻酸盐开始尝试。')}</p>
 </div>
 </section>
 <section id="technology" class="wash block"><div class="wrap">
 ${label('02',choose('Technology','技术方案'))}
 <div class="mechanism">
 <div><h2>${choose('How we make alginate film','海藻酸盐如何成膜？')}</h2>
 <p>${choose('We spread a thin layer of alginate solution and let it dry. Calcium ions then link neighbouring chains in a salt bath, forming a network. Glycerol helps the film bend when we fold the edges.','先将海藻酸钠溶液刮成薄层并晾干，再放进钙盐浴。钙离子将相邻的分子链连成网络，甘油则让膜在折边时更柔韧。')}</p>
 <div class="recipe"><b>${choose('Film mixture · 1,000 g','基准成膜液 · 1,000 g')}</b>
 <div aria-hidden="true"></div><ul>${[['Water','水',900],['Glycerol','甘油',80],['Sodium alginate','海藻酸钠',20]].map(a=>`<li>${tr(a)} <strong>${a[2]} g</strong></li>`).join('')}</ul></div>
 </div>${clip('crosslink')}
 </div>
 <h2 class="two-title">${choose('One material, two designs','同一种材料，两代设计')}</h2>
 <div class="models">
 <article>${clip('pouch')}<h3>${choose('01   /   Water inside','01   /   袋里装水')}</h3><p>${choose('The first prototype uses alginate for the wall. We fold an 18 × 44 cm sheet in half, seal the sides and add 200 g of water.','第一代用海藻酸盐做袋壁。将 18 × 44 cm 的膜片对折，封好两侧，再装入 200 g 水。')}</p></article>
 <article>${clip('layers')}<h3>${choose('02   /   Gel inside','02   /   凝胶做芯')}</h3><p>${choose('The 500 g concept holds water in an alginate gel. The four layers illustrate their functions. We still need to test the order and choice of materials.','第二代 500 g 方案用海藻酸盐凝胶固定水分。四层模型按功能展示，层序和用材仍待验证。')}</p></article>
 </div>
 <div id="specs" class="heading"><h3>${choose('Design specifications','结构与工艺参数')}</h3><div id="switch"></div></div>
 <div class="split tech"><figure id="drawing"></figure><div id="gen"></div></div>
 <div id="workbench">
 <div class="mini">${choose('Gen 1   /   Our workshop','第一代水袋   /   制作过程')}</div>
 <h3>${choose('From beaker to pouch','从烧杯到样袋')}</h3>
 <p>${choose('Our team filmed three steps in making sample pouches. Select a clip to watch.','我们团队录下了制作水袋的三个步骤。点击画面，看看我们怎样配液、成袋和装水。')}</p>
 <div class="bench-grid">${handsOn.map(([key,action,body],i)=>`<article>
 ${clip(key)}
 <h4><b>0${i+1}</b>${tr(action)}</h4><p>${tr(body)}</p>
 </article>`).join('')}</div>
 </div>
 </div></section>
 <section id="evidence" class="block wrap">
 ${label('03',choose('Gen 1  /  Pouch with 200 g of water','第一代  /  每袋装水 200 g'))}
 <div class="heading"><h2>${choose('What we measured','我们的首轮实验')}</h2><div id="testChoice"></div></div>
 <div id="results" aria-live="polite"></div>
 <details id="protocol"></details>
 <div class="future">
 ${clip('cooler')}
 <div><div class="mini">${choose('Gen 2   /   Planned test','第二代   /   试验计划')}</div>
 <h3>${choose('How will we test the gel core?','凝胶芯怎么测？')}</h3>
 <p>${choose('At 30 °C, each 3 L box will hold a 500 g pack and a 500 g pre-chilled load. We will record temperature every minute and repeat each design three times. The goal is four continuous hours at 2–8 °C.','在 30 ℃ 环境中，每个 3 L 保温箱放入 500 g 冰袋和 500 g 预冷载荷。每分钟记录温度，每种设计重复三次。目标是连续 4 小时保持在 2–8 ℃。')}</p>
 <p class="note">${choose('We’ll keep probe positions, starting temperatures and box layouts the same in each run.','各组保持相同的初温、探头位置和箱内摆放方式。')}</p>
 <button class="link" id="nextTests">${choose('Read the test plan','查看验证方案')}${icon('arrow')}</button></div></div>
 </section>
 <section id="business" class="wash block"><div class="wrap">
 ${label('04',choose('Customers','服务对象'))}
 <div class="route-intro"><h2>${choose('Who we serve','我们服务谁')}</h2>
 <p>${choose('We’re starting with fresh food shops. We want to find out whether packaging factories can make our pouches consistently and whether customers find them easier to handle at home.','我们准备从生鲜门店开始试点。打包时好不好用，工厂能不能稳定生产，收货后是否容易处理，这些都是我们要一起验证的问题。')}</p></div>
 <div class="routes">${routes.map((r,i)=>`<article>
 <figure><img width="1200" height="800" src="${r.photo}" alt="${tr(r.alt)}">${illustration('Illustration','场景示意')}</figure>
 <h3>${tr(r.name)}</h3><p>${tr(r.body)}</p>
 </article>`).join('')}</div>
 <a class="link" href="#pilot">${choose('See pilot pricing','查看门店试点报价')}${icon('down')}</a>
 </div></section>
 <section class="block wrap" id="pilot">
 ${label('05',choose('Pricing & enquiries','定价与询价'))}
 <div class="offer-grid">
 <div class="service-info">
 <h2>${choose('A two-week shop trial','门店试用两周')}</h2>
 <p>${choose('We plan to invite three shops to buy 200 packs each for a two-week trial once our 500 g gel-core pack passes lab tests. We’re taking enquiries now.','第二代 500 g 凝胶芯冰袋仍在研发。通过实验室验证后，我们计划邀请三家门店各购买 200 袋，试用两周。目前可咨询试点安排。')}</p>
 <figure><img width="1448" height="1086" src="assets/shop.webp" alt="${choose('Illustration of a gel pack inside a fruit delivery box','凝胶冰袋与生鲜水果装箱示意')}">${illustration('Packing concept','装箱示意')}</figure>
 <ol class="service-list">
 <li><b>${choose('Plan together','试用前')}</b>${choose('We agree on order types, delivery times and a packing method with your team.','和门店选定商品、配送时长和打包方式。')}</li>
 <li><b>${choose('Compare packs','试用中')}</b>${choose('We’ll compare similar orders with your current packs and ours, recording arrival temperature, leaks and packing time.','在条件相近的订单上对比两种冰袋，一起记录到货温度、渗漏和打包用时。')}</li>
 <li><b>${choose('Review results','试用后')}</b>${choose('We’ll review the results and customer feedback on disposal with you before you decide whether to reorder.','共同查看对照记录和顾客对冰袋处理方式的反馈，再由门店决定是否复购。')}</li>
 </ol>
 </div>
 <div class="quotation">
 <div class="quote-top"><h3>${choose('Pilot estimate','试点参考报价')}</h3><span>${choose('Gen 2 · In development','第二代 · 研发中')}</span></div>
 <div class="unit-price"><strong>${yuan(pilot.unitFen)}</strong>${choose('RMB per pack','人民币 / 袋')}</div>
 <div class="shop-count"><span>${choose('Number of shops','试点门店数')}</span>
 <div role="group" aria-label="${choose('Number of shops','试点门店数')}">${Array.from({length:pilot.shops},(_,i)=>i+1).map(n=>`<button type="button" data-shops="${n}" aria-pressed="${n===shops}">${n}</button>`).join('')}</div></div>
 <dl class="quote-details">
 <div><dt>${choose('Per shop','单店试用')}</dt><dd>${pilot.packsPerShop}${choose(' packs',' 袋')} · ${yuan(shopFen)}</dd></div>
 <div><dt>${choose('Total quantity','合计数量')}</dt><dd id="quantity"></dd></div>
 <div class="quote-total"><dt>${choose('Estimated pack cost','冰袋预计金额')}</dt><dd><output id="quotedTotal" aria-live="polite"></output></dd></div>
 </dl>
 <p class="terms">${choose('This estimate covers finished packs for the trial. We’ll confirm timing, delivery charges and the final quote before you order.','以上按试点成品冰袋估算。下单前，我们会和门店确认供货时间、配送费用和最终报价。')}</p>
 <a id="enquiry" class="btn" target="_blank" rel="noopener noreferrer" aria-describedby="public-note">${choose('Shop enquiry on GitHub','门店在 GitHub 公开询价')}${icon('up')}</a>
 <a id="factory-enquiry" target="_blank" rel="noopener noreferrer" aria-describedby="public-note">${choose('Factory samples · Enquire separately','制袋厂联合打样 · 单独询价')}${icon('up')}</a>
 <p id="public-note">${choose('Both links open a draft on GitHub. Sign in and review it before posting. We’ll reply in the same public thread. Omit personal details and trade secrets.','两个入口都需登录 GitHub。请核对草稿后再提交，我们会在同一条公开留言下回复。请勿填写姓名、电话、详细地址或商业机密。')}</p>
 </div></div>
 </section>
 <section id="team" class="block wrap">${label('06',choose('The team','团队介绍'))}
 <h2>${choose('Meet phycoForge','认识 phycoForge')}</h2>
 <p class="team-intro">${choose('Select a team member to hear their introduction.','点击姓名，听我们介绍各自的职责。')}</p>
 <div class="team-stage">
 ${clip('voices')}
 <div class="people">${people.map(({name,title,role,task})=>{
  const full=tr(memberNames[name])
  return `<article>
   <button class="speaker" data-person="${name}" aria-pressed="false" aria-label="${choose('Play introduction by ','播放介绍 · ')}${full} · ${memberNames[name][1-lang]} · ${title} · ${tr(role)} · ${tr(task)}">
    <img width="800" height="800" src="${portraits[name]}" alt="">
    <span class="speaker-copy"><strong>${full} <small lang="${choose('zh-CN','en')}">${memberNames[name][1-lang]}</small></strong>
    <span class="speaker-task">${tr(task)}</span></span>
    <span class="speaker-role"><b>${title}</b></span>
   </button>
  </article>`}).join('')}</div>
 </div>
 </section>`
 $('#credit').textContent=choose('Ocean-Gel   /   2026   ·   phycoForge','Ocean-Gel   /   2026   ·   phycoForge')
 $('#back').innerHTML=choose('Back to top','回到顶部')+icon('back')
 updateQuote();drawGen();drawTest();startClips();markNav()
}
function enquiryUrl(title,body){
 return 'https://github.com/phycoforge2026/ocean-gel/issues/new?'+new URLSearchParams({title,body})
}
function updateQuote(){
 const quantity=shops*pilot.packsPerShop,total=yuan(shops*shopFen)
 $('#quantity').textContent=quantity+choose(' packs',' 袋')
 $('#quotedTotal').textContent=total
 document.querySelectorAll('[data-shops]').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.shops===shops)))
 const title=choose('Ocean-Gel shop pilot enquiry','Ocean-Gel 门店试点询价')+' · '+quantity+choose(' packs',' 袋')
 const message=choose(
  `We’re interested in the proposed two-week trial of the 500 g gel-core pack.\n\n${shops} ${shops===1?'shop':'shops'} × ${pilot.packsPerShop} packs = ${quantity} packs\n${quantity} × ${yuan(pilot.unitFen)} = ${total} (RMB, estimated pack cost)\n\nPlease confirm timing, delivery charges and the final quote.\nOptional details: product category and typical delivery time.\nThis thread is public. Please omit private and confidential details.`,
  `我们想了解第二代 500 g 凝胶芯冰袋的两周试点。\n\n${shops} 家门店 × 每店 ${pilot.packsPerShop} 袋 = ${quantity} 袋\n${quantity} 袋 × 每袋 ${yuan(pilot.unitFen)} = ${total}（人民币，冰袋参考金额）\n\n请确认试点时间、配送费用和最终报价。\n可补充商品类型和通常配送时长。请勿填写私人信息或商业机密。`)
 $('#enquiry').href=enquiryUrl(title,message)
 $('#factory-enquiry').href=enquiryUrl(choose('Ocean-Gel packaging sample enquiry','Ocean-Gel 制袋厂联合打样咨询'),choose(
  'We’d like to discuss testing sodium alginate samples on a packaging line. What are the proposed scope, timing and costs? Please keep private details and production settings out of this public thread.',
  '我们希望了解海藻酸钠原料样品和制袋厂联合打样计划。请介绍合作范围、时间和费用。此留言公开，请勿填写私人信息、配方或产线参数。'))
}
function sketch(data){
 const stroke='#16766e'
 const bag=`<g stroke="#298982" stroke-width="1.6">
 <rect x="76" y="74" width="263" height="315" rx="15" fill="url(#wall)"/>
 <path d="M91 143Q159 132 208 145T324 142V354Q324 375 303 375H109Q91 375 91 354Z" fill="url(#ice)" stroke="#309e9d"/>
 <path d="M80 120H333M91 122V369M324 122V369" stroke-dasharray="5 4"/>
 <rect x="61" y="87" width="293" height="23" rx="6" fill="#f3fff8"/><rect x="80" y="93" width="255" height="10" rx="4" fill="#289b8d"/>
 <path d="M109 175L109 336Q109 354 131 354M304 288V232" fill="none" stroke="#fff" stroke-linecap="round" opacity=".62" stroke-width="6"/>
 <g fill="#fff9" stroke-width="1" stroke="#69bab1">${Array.from({length:23},(_,i)=>`<circle cx="${129+i*i*11%165}" cy="${170+i*31%168}" r="${i*13%6+2}"/>`).join('')}</g>
 <path d="M76 411v12m0-6h263m0-6v12M47 74h-12m6 0v315m-6 0h12" stroke-width="1"/>
 <g fill="#185c57" stroke="none" font-size="15" text-anchor="middle"><text x="208" y="440">18 cm</text><text transform="translate(30 235) rotate(-90)">22 cm</text></g></g>`
 const exploded=[3,2,1,0].map(i=>`<g transform="translate(0,${i*85+14})" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round">
 <path d="M51 83l154-48q6-2 13 0l146 44v${i===1?36:11}l-155 49q-6 2-13 0L51 ${i===1?119:94}Z" fill="${['#9adacb','#46c8c0','#b3da93','#afcdca'][i]}"/>
 <path d="M51 83l154-48q6-2 13 0l146 44-154 50q-6 2-13 0Z" fill="${['url(#wall)','url(#ice)','#e9f6cc','#edf8fa'][i]}"/>
 ${i===1?'<path d="M51 83l154-48q6-2 13 0l146 44-154 50q-6 2-13 0Z" fill="url(#mesh)"/>':''}
 <path d="M205 130v${i===1?34:9}M74 83l136-42 128 38-135 43Z" stroke="#ffffff" fill="none" stroke-opacity=".9"/>
 </g>`).join('')
 const pins=gen?[[303,85],[302,186],[304,255],[301,341]]:[[320,99],[332,178],[275,273],[316,385]]
 return `<svg viewBox="0 0 560 460" role="img" aria-label="${tr(data.title)}"><defs>
 <linearGradient id="wall" x2=".9" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#bdeae3"/><stop offset="1" stop-color="#faffff"/></linearGradient>
 <linearGradient id="ice" x2=".85" y2="1"><stop stop-color="#6cdad4"/><stop offset=".4" stop-color="#b7fff6"/><stop offset="1" stop-color="#3bc3c6"/></linearGradient>
 <pattern width="13" height="8" patternUnits="userSpaceOnUse" id="mesh"><path d="M0 0L13 8M13 0 0 8" stroke="#179890" stroke-width=".65" fill="none"/></pattern>
 </defs>
 ${gen?exploded:bag}
 ${pins.map(([x,y],i)=>`<path d="M${x} ${y}H388" stroke="#277369"/><circle cx="${x}" cy="${y}" r="5" stroke="white" stroke-width="2" fill="#07645a"/><text x="398" y="${y+6}" font-size="19" fill="#074840">${tr(data.keys[i])}</text>`).join('')}</svg>`
}
function drawGen(){
 const data=generations[gen]
 $('#switch').innerHTML=actions(generations.map(a=>a.name),'gen',gen)
 $('#drawing').innerHTML=sketch(data)+`<figcaption>${choose('Fig. 0'+(gen+1)+'   /   Design schematic · Not to scale','图 0'+(gen+1)+'   /   结构示意 · 非等比例')}</figcaption>`
 $('#gen').innerHTML=`<div class="mini">${tr(data.label)}</div><h3>${tr(data.title)}</h3><p>${tr(data.lead)}</p>${disclosures(data.items)}`
}
function drawTest(){
 const data=tests[test]
 const names=test===2?[['Initial dry mass','初始干重'],['Recovered dry mass','回收干重']]:[['A   Commercial pack','A   商用冰袋'],['B   Ocean-Gel','B   海藻水袋'],['C   Plastic water pouch','C   塑料水袋']]
 const unit=test===2?'%':test===0?' min':' g'
 if(!$('#testChoice').children.length)$('#testChoice').innerHTML=actions(tests.map(a=>a.tab),'test',test)
 document.querySelectorAll('[data-test]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.test===test)))
 $('#results').innerHTML=`<div class="chart">
 <h3>${tr(data.name)}</h3><p>${tr(data.note)}</p>
 ${data.vals.map((val,i)=>`<div class="entry ${i===1?'bright':''}"><div>${tr(names[i])}<b>${val}${unit}</b></div>
 <div class="rail" aria-hidden="true"><i style="width:${100*val/data.max}%"></i></div>
 ${data.raw?`<span>${choose('Samples','样品用时')} &nbsp; ${data.raw[i]} min</span>`:''}</div>`).join('')}
 </div><div class="finding"><strong>${data.stat}<em>${tr(data.unit)}</em></strong><h3>${tr(data.headline)}</h3><p>${tr(data.copy)}</p><p class="data-caveat">${tr(data.limit)}</p></div>`
 $('#protocol').innerHTML=`<summary>${tr(data.method)}${icon('plus')}</summary>${data.details.map(para=>`<p>${tr(para)}</p>`).join('')}`
}
function showDialog(which){
 const t=choose
 const close=`<button class="close" aria-label="${t('Close','关闭')}">${icon('close')}</button>`
 const brief=`<div class="mini">phycoForge   /   Ocean-Gel</div>
 <h2 id="dialogtitle">${t('Project brief','项目简述')}</h2>
 <h3>${t('The question','我们想解决什么')}</h3>
 <p>${t('Can we keep groceries cold in transit while making the used ice pack easier for households to handle? We’re testing two ways to use seaweed-derived alginate in an ice pack.','冰袋能否在配送中保持低温，又能让收货人更容易处理？我们在研究海藻酸盐分别用在袋壁和冷芯时的表现。')}</p>
 <h3>${t('What we tested','已经测到什么')}</h3>
 <p>${t(`We tested three samples per design. With our first pouch, filled with 200 g of water, the median time for the load to first reach 8 °C was ${medians[1]} minutes. That was ${delay(0)} minutes later than with the commercial pack.`,`每种设计各测 3 个样品。我们的第一代水袋装水 200 g，载荷首次达到 8 ℃ 的中位用时为 ${medians[1]} 分钟，比商用冰袋组晚 ${delay(0)} 分钟。`)}</p>
 <h3>${t('The next decision','下一步')}</h3>
 <p>${t(`After lab testing, we plan to invite three shops to try our 500 g gel-core packs at ${yuan(pilot.unitFen)} per pack for two weeks. We’ll recommend whole-pack disposal only where a local processor confirms it can accept the packs.`,`第二代 500 g 凝胶芯冰袋通过实验室验证后，我们计划邀请三家门店付费试用两周，参考价每袋 ${yuan(pilot.unitFen)}。只有当地处理机构确认接收后，我们才会建议整袋交给该机构处理。`)}</p>
 <a class="btn" href="#evidence">${t('View results','查看实验结果')}${icon('down')}</a>`
 const pack=`<div class="mini">${t('Design concept','设计示意')}</div><h2 id="dialogtitle">${t('The 500 g concept','500 g 凝胶芯方案')}</h2><p>${tr(generations[1].lead)} ${t('All three results below the image belong to the earlier water-filled design.','主图下方的三项数据均来自早期装水设计。')}</p><button id="toGel" class="btn">${t('Explore the layers','查看分层')}${icon('down')}</button>`
 const box=$('#overlay')
 box.className=which
 const copy=({summary:brief,pack})[which]
 const split=copy.indexOf('</h2>')+5
 box.innerHTML=`<div class="modal-head">${copy.slice(0,split)}${close}</div><div class="modal-body">${copy.slice(split)}</div>`
 box.showModal();box.scrollTop=0
}
function toGel(openPlans){
 gen=1;drawGen()
 if(openPlans) $('#gen').querySelectorAll('details').forEach((d,i)=>d.open=i>2)
 $('#specs').scrollIntoView()
}
function toggleMenu(state){
 $('#menu').setAttribute('aria-expanded',state)
 $('#menu').innerHTML=icon(state?'close':'menu')
 $('#sections').classList.toggle('open',state)
}
function markNav(){
 let id='home'
 navs.forEach(([a])=>{if($('#'+a).getBoundingClientRect().top<innerHeight*.33)id=a})
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.hash==='#'+id))
}
$('#overlay').addEventListener('close',()=>{$('#overlay').innerHTML=''})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(e.target===$('#overlay') && !b){
  const r=e.target.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) e.target.close()
 }
 if(b?.id==='menu')return toggleMenu(!$('#sections').classList.contains('open'))
 toggleMenu(false)
 if(!b)return
 if(b.closest('dialog')&& (b.matches('a,.close,#toGel')))$('#overlay').close()
 if(b.id==='language'){
  const current=[...document.querySelectorAll('main>section')].filter(a=>a.getBoundingClientRect().top<innerHeight*.4).at(-1)||$('.hero')
  const ix=[...$('main').children].indexOf(current),offset=current.getBoundingClientRect().top
  const opened=[...document.querySelectorAll('details')].map(d=>d.open)
  lang=1-lang
  if(location.protocol.startsWith('http')){
   const url=new URL(location.href)
   if(lang)url.searchParams.set('lang','zh')
   else url.searchParams.delete('lang')
   history.replaceState(null,'',url)
  }
  render()
  document.querySelectorAll('details').forEach((d,i)=>d.open=opened[i])
  window.scrollBy({top:$('main').children[ix].getBoundingClientRect().top-offset,behavior:'instant'})
 }
 if(b.dataset.open)showDialog(b.dataset.open)
 if(b.dataset.shops){shops=Number(b.dataset.shops);updateQuote()}
 if(b.id==='toGel'||b.id==='nextTests')toGel(b.id==='nextTests')
 if(b.dataset.gen!=null){gen=+b.dataset.gen;drawGen();$('[data-gen="'+gen+'"]').focus({preventScroll:true})}
 if(b.dataset.test!=null){test=+b.dataset.test;drawTest();$('[data-test="'+test+'"]').focus({preventScroll:true})}
 if(b.dataset.stat!=null){test=+b.dataset.stat;drawTest();$('#evidence').scrollIntoView()}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleMenu(false)
})
window.addEventListener('scroll',markNav,{passive:true})
render()
