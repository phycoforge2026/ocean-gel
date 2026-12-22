const $=s=>document.querySelector(s)
const choose=(...t)=>t[lang], tr=t=>t[lang]
let lang=0, gen=0, test=0, price=1.2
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
const navs=[['home','Overview','概览'],['technology','Technology','技术'],['evidence','Results','实验'],['business','Business','商业模式'],['team','Team','团队']]
const ai=(en,zh)=>`<small class="ai">${choose('AI concept · '+en,'AI 概念图 · '+zh)}</small>`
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
 const caption=student&&!long?tr(memberNames[handsOn.find(a=>a[0]===key)[1]]):tr(title)
 return `<figure class="movie ${key}" data-film="${key}">
 <div class="movie-frame"><video width="${voices?800:960}" height="${voices?600:540}" autoplay muted loop playsinline preload="none" poster="${poster}" data-src="${src}" aria-label="${tr(title)}"></video>
 ${student?`<b class="real-tag">${choose('Student footage','学生实拍')}</b>`:''}</div>
 ${long?`<div class="live-line"><strong></strong><span></span></div>`:''}
 <figcaption>
 ${long?`<input class="scrub" type="range" min="0" max="${seconds}" step="0.1" value="0" aria-label="${choose('Seek in ','调整进度 · ')}${tr(title)}">`:''}
 <span class="film-title">${long?`<time>0:00</time> / ${clockText(Math.round(seconds))}`:`${caption} · ${Math.round(seconds)} s`}</span>
 ${voices?`<button data-movie="sound"></button>`:''}
 <button data-movie="toggle" aria-label="${choose('Play','播放')}">${icon('play')}</button>
 <button data-movie="expand" aria-label="${choose('Full screen','全屏')}">${icon('expand')}</button>
 </figcaption></figure>`
}
let playerObserver,loadObserver
const positions=new Map()
function stopClips(){
 playerObserver?.disconnect()
 loadObserver?.disconnect()
 document.querySelectorAll('.movie video').forEach(v=>{
  if(v.hasAttribute('src')&&v.readyState>0)positions.set(v.closest('figure').dataset.film,{time:v.currentTime,paused:v.dataset.stopped==='yes',muted:v.muted})
  v.autoplay=false
  v.pause()
 })
}
function startClips(){
 const load=v=>{if(!v.hasAttribute('src')){v.src=v.dataset.src;v.preload='metadata'}}
 const run=v=>{load(v);v.play().catch(()=>{})}
 if('IntersectionObserver' in window){
  loadObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting&&target.isConnected)load(target)
  }),{rootMargin:'280px 0px'})
  playerObserver=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting})=>{
   if(!v.isConnected||document.fullscreenElement===v)return
   if(!isIntersecting){v.pause();return}
   if(v.dataset.stopped!=='yes')run(v)
  }))
 }
 document.querySelectorAll('.movie').forEach(figure=>{
  const key=figure.dataset.film,v=figure.querySelector('video'),play=figure.querySelector('[data-movie="toggle"]'),expand=figure.querySelector('[data-movie="expand"]')
  const sound=figure.querySelector('[data-movie="sound"]'),bar=figure.querySelector('.scrub'),stamp=figure.querySelector('time')
  const headline=figure.querySelector('.live-line strong'),copy=figure.querySelector('.live-line span')
  const saved=positions.get(key)
  let jump=saved?.time||0,track
  v.muted=saved?.muted??true
  if(saved?.paused){v.dataset.stopped='yes';v.autoplay=false}
  const restore=()=>{if(jump>0){v.currentTime=jump;jump=0}}
  v.addEventListener('loadedmetadata',restore)
  function sync(){
   const name=v.paused?choose('Play','播放'):choose('Pause','暂停')
   play.setAttribute('aria-label',name+' · '+v.getAttribute('aria-label'))
   play.title=name;play.innerHTML=icon(v.paused?'play':'pause')
   if(sound){
    const action=v.muted?choose('Unmute','打开原声'):choose('Mute','静音')
    sound.setAttribute('aria-label',action);sound.innerHTML=icon(v.muted?'silent':'audible')+action
   }
  }
  function update(){
   if(!bar)return
   const t=jump||v.currentTime
   bar.value=t;stamp.textContent=clockText(t)
   bar.style.setProperty('--progress',100*t/Number(bar.max)+'%')
   if(sound){
    const person=people.filter(p=>p.start<=t).at(-1)
    const [,en,zh]=speech.filter(a=>a[0]<=t).at(-1)
    headline.textContent=tr(memberNames[person.name])+' · '+person.title
    copy.textContent=choose(en,zh)
    document.querySelectorAll('[data-person]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.person===person.name)))
   }else{
    const [,person,en,zh]=fieldNotes.filter(a=>a[0]<=t).at(-1)
    headline.textContent=tr(memberNames[person])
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
  if(sound){
   if(window.VTTCue){
    track=v.addTextTrack('captions',choose('English','中文'),choose('en','zh'))
    speech.forEach(([t,en,zh],i)=>track.addCue(new VTTCue(t,speech[i+1]?.[0]??clips.voices[2],choose(en,zh))))
    track.mode='hidden'
   }
   sound.onclick=()=>{v.muted=!v.muted;if(!v.muted){v.dataset.stopped='no';run(v)}sync()}
   v.onvolumechange=sync
   document.querySelectorAll('[data-person]').forEach(b=>{
    b.onclick=()=>{
     seek(people.find(p=>b.dataset.person===p.name).start)
     v.dataset.stopped='no';run(v)
     if(matchMedia('(max-width: 920px)').matches)figure.scrollIntoView({block:'center'})
    }
   })
  }
  v.addEventListener('pause',sync);v.addEventListener('play',sync)
  play.onclick=()=>{
   v.dataset.stopped=v.paused?'no':'yes'
   if(v.paused)run(v)
   else v.pause()
  }
  if(!v.requestFullscreen&&!v.webkitEnterFullscreen)expand.hidden=true
  expand.onclick=()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.webkitEnterFullscreen?.());else v.webkitEnterFullscreen()}
  function fullscreen(enter){v.controls=enter;if(track)track.mode=enter?'showing':'hidden'}
  v.onfullscreenchange=()=>fullscreen(document.fullscreenElement===v)
  v.addEventListener('webkitbeginfullscreen',()=>fullscreen(true))
  v.addEventListener('webkitendfullscreen',()=>fullscreen(false))
  if(playerObserver){loadObserver.observe(v);playerObserver.observe(v)}
  else if(!saved?.paused)run(v)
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
 <div class="buttons"><a class="btn" href="#technology">${choose('Explore technology','探索技术')}${icon('down')}</a>
 <a class="film" href="#evidence"><span>${icon('arrow')}</span>${choose('View results','实验结果')}</a></div>
 </div>
 <button class="hot" data-open="pack" aria-label="${choose('About the 500 g design','了解 500 g 设计')}">${icon('plus')}</button>
 ${ai('Gel core','凝胶芯')}
 </section>
 <section class="strip wrap">
 <div><span class="mini">${choose('Water pouch trial','第一代水袋')}</span><a href="#evidence">${choose('View test results','查看对照结果')}${icon('arrow')}</a></div>
 ${[['timer','236',choose('min','分钟'),choose('Median time to 8 °C','至 8 ℃ 中位用时')],['drop','0.2',choose('g','克'),choose('Group leakage','组级渗漏量')],['leaf','38','%',choose('Film dry mass loss · 8 weeks','袋壁干重损失 · 8 周')]].map(([ic,n,u,text],i)=>`<button data-stat="${i}">${icon(ic)}<span><strong>${n}<em>${u}</em></strong>${text}</span></button>`).join('')}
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
 <div><h2>${choose('How seaweed forms a film','海藻酸盐如何成膜？')}</h2>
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
 <div class="mini">${choose('First prototype   /   Student footage','第一代水袋   /   学生实拍')}</div>
 <h3>${choose('From beaker to pouch','从烧杯到样袋')}</h3>
 <p>${choose('Three steps the students filmed while exploring the water pouch. These demonstrations were recorded separately. The trial results below come from the team’s technical report.','三段实拍分别记录了配液、成袋和装水的操作。镜头由同学们分开录制，下方的对照数据来自团队技术报告。')}</p>
 <div class="bench-grid">${handsOn.map(([key,name,action,body],i)=>`<article>
 ${clip(key)}
 <h4><b>0${i+1}</b>${tr(action)}</h4><p>${tr(body)}</p>
 </article>`).join('')}</div>
 </div>
 </div></section>
 <section id="evidence" class="block wrap">
 ${label('03',choose('First prototype  /  Results','第一代水袋  /  对照结果'))}
 <div class="heading"><h2>${choose('The first trials','首轮实验')}</h2><div id="testChoice"></div></div>
 <div id="results" aria-live="polite"></div>
 <details id="protocol"><summary>${choose('What did we compare?','这轮实验怎样对照？')}${icon('plus')}</summary>
 <p>${choose('A was a commercial ice pack of about 200 g. We filled B, the alginate pouch, and C, the plastic pouch, with 200 g of water each. For cooling, we timed the load in each run until it first reached 8 °C. We sorted the three times in each group and took the middle one.','A 为约 200 g 商用冰袋。B 为海藻酸盐水袋、C 为普通塑料水袋，均装 200 g 水。每次记录载荷首次达到 8 ℃ 的时间，将每组三次读数从小到大排列，取中间值。')}</p>
 <p>${choose('Compared with A, the median for B was 26 minutes later (26 ÷ 210 ≈ 12.4%). Compared with C, it was 44 minutes later (44 ÷ 192 ≈ 22.9%). The soil study used only the first pouch wall. The lost fraction equals the initial dry mass minus the recovered dry mass, divided by the initial dry mass.','B 组中位时间比 A 组晚 26 分钟（26 ÷ 210 ≈ 12.4%），比 C 组晚 44 分钟（44 ÷ 192 ≈ 22.9%）。土埋观察只用第一代袋壁，干重损失率为初始干重与回收干重之差除以初始干重。')}</p></details>
 <div class="future">
 ${clip('cooler')}
 <div><div class="mini">${choose('Next study   /   Planned','下一轮试验   /   计划中')}</div>
 <h3>${choose('How will we test the gel core?','凝胶芯怎么测？')}</h3>
 <p>${choose('At 30 °C, each 3 L box will hold a 500 g pack and a 500 g pre-chilled load. We will record temperature every minute and repeat each design three times. The goal is four continuous hours at 2–8 °C.','在 30 ℃ 环境中，每个 3 L 保温箱放入 500 g 冰袋和 500 g 预冷载荷。每分钟记录温度，每种设计重复三次。目标是连续 4 小时保持在 2–8 ℃。')}</p>
 <p class="note">${choose('This model illustrates the setup. Probe positions and box layouts must match across trials.','模型展示试验布置思路，各组需统一探头位置与箱内摆位。')}</p>
 <button class="link" id="nextTests">${choose('Read the test plan','查看验证方案')}${icon('arrow')}</button></div></div>
 </section>
 <section id="business" class="wash block"><div class="wrap">
 ${label('04',choose('Business model','商业模式'))}
 <div class="route-intro"><h2>S2B2C</h2><p>${choose('Our plan has two sales channels. We supply materials to packaging factories and sell finished ice packs to fresh food brands and retailers. Shoppers receive the packs with their orders.','计划通过两条渠道获得收入。向包装袋工厂供应原料，向生鲜品牌和商家销售成品冰袋。消费者随订单收到冰袋，使用体验会影响商家的下一次采购。')}</p></div>
 <div class="routes">${routes.map((r,i)=>`<article>
 <div class="route-id"><b>${r.letter}</b>${tr(r.kind)}${i===2?'':icon('arrow')}</div>
 <figure><img width="1200" height="800" src="${r.photo}" alt="${tr(r.alt)}">${ai('Scenario','场景示意')}</figure>
 <h3>${tr(r.name)}</h3><p>${tr(r.body)}</p><strong>${tr(r.flow)}</strong>
 </article>`).join('')}</div>
 <p class="caption">${choose('Proposed customer interactions. The illustrations do not depict existing customers or signed partnerships.','以上为拟议的客户互动场景。人物与场景由 AI 生成，不代表已有客户或签约合作。')}</p>
 <details id="canvas"><summary>${choose('Explore the 12-part Lean Canvas','展开 12 项创新画布')}${icon('plus')}</summary><div class="canvas-grid">
 ${canvasItems.map(([en,zh,a,b],i)=>`<article><b>${String(i+1).padStart(2,'0')}</b><h3>${choose(en,zh)}</h3><p>${choose(a,b)}</p></article>`).join('')}</div></details>
 </div></section>
 <section class="ink block" id="pilot"><div class="wrap split">
 <div>${label('04.1',choose('Planned pilot','试点计划'))}
 <h2>${choose('Would shops reorder?','门店会复购吗？')}</h2>
 <p>${choose('We plan to offer three fresh food shops 200 packs each for a two-week trial. Owners will compare costs, packers will record leaks and packing time, and customers will tell us how they handled the used packs. No shops have signed yet.','计划邀请三家生鲜店各试用 200 袋，为期两周。店主比较成本，打包员记录渗漏和操作时间，收货人反馈如何处理冰袋。尚未签订试点。')}</p>
 <div class="calc"><label for="price">${choose('Trial price per pack','试点单价')} <output id="priceVal"></output></label>
 <input type="range" min="1" max="1.50" step=".01" value="${price}" id="price">
 <div><span>${choose('Estimated cost','估算成本')}<b>¥0.86</b></span><span>${choose('Contribution','单袋贡献')}<b id="contrib"></b></span><span>${choose('Margin','贡献率')}<b id="margin"></b></span></div>
 <p>${choose('Model for 10,000 gel-core packs. A small trial may cost more.','按一万袋凝胶芯估算，小批量成本可能更高。')}</p></div>
 <button class="link" data-open="business">${choose('Costs, alternatives & funding','成本、替代方案和资金')}${icon('up')}</button></div>
 <figure><img src="assets/shop.webp" alt="${choose('Concept pack among boxed fruit','生鲜包装场景示意')}">${ai('Packing example','打包场景')}</figure>
 </div></section>
 <section id="team" class="block wrap">${label('05',choose('The team','团队介绍'))}
 <h2>${choose('Meet phycoForge','认识 phycoForge')}</h2>
 <p class="team-intro">${choose('Hear the five students behind Ocean-Gel describe their work. Select a name to jump to that speaker.','听五位同学讲述各自的工作。选择姓名可直接跳到对应的原声片段。')}</p>
 <div class="team-stage">
 ${clip('voices')}
 <div class="people">${people.map(({name,title,task,start})=>{
  const i=scenes.findIndex(s=>s.name===name),full=tr(memberNames[name])
  return `<article>
   <button class="speaker" data-person="${name}" aria-pressed="false" aria-label="${choose('Jump to ','跳到 ')}${full} · ${clockText(start)}">
    <img width="800" height="800" src="${portraits[name]}" alt="">
    <span class="speaker-copy"><strong>${full} <small lang="${choose('zh-CN','en')}">${memberNames[name][1-lang]}</small></strong>
    <span class="speaker-task">${tr(task)}</span></span>
    <span class="speaker-time"><b>${title}</b><small>${clockText(start)}</small></span>
   </button>
   <button class="task-link" data-scene="${i}" aria-haspopup="dialog" aria-label="${choose('View '+full+'’s filming checklist', '查看 '+full+' 的拍摄清单')}">${tr(scenes[i].action)}${icon('up')}</button>
  </article>`}).join('')}</div>
 </div>
 <small class="portrait-credit">${choose('Students recorded the introductions in English. Subtitles are edited for clarity. Portraits are AI edits of team photos. Select a lab task to view its filming checklist.','自述由学生用英文录制，字幕按原意精简。小头像由 AI 根据成员照片制作。点击实验动作可查看拍摄清单。')}</small>
 <details id="refs"><summary>${choose('Research sources & image credits','研究来源与图像说明')}${icon('plus')}</summary>
 <p>${choose('Prototype dimensions, formulation and first trial results come from the phycoForge technical report, sections 2–6. The team’s technical brief, sections 4–10, describes the gel core, future trials and cost assumptions. These are team-reported figures. The following publications explain the methods.','配方、尺寸和首轮数据见团队《外卖冰袋技术方案与技术路线》第 2–6 节。下一代设计、试验计划与成本假设见《技术brief》第 4–10 节。数据由团队报告，下列文献用于解释方法。')}</p>
 ${sources.map(s=>`<a href="${s[3]}" target="_blank" rel="noopener noreferrer">${s[2]} · ${tr(s)} ${icon('up')}</a>`).join('')}
 <p>${choose('The student videos are edited from original team recordings. The product, packing and customer scenarios are AI illustrations. AI helped standardize the backgrounds, lighting and clothing in the team portraits. The diagrams and four five-second animations illustrate the designs, material behaviour and planned test setup. AI assisted with layout, code and writing.','标注“学生实拍”的视频由团队原片剪辑。产品、装箱及三类客户场景为 AI 概念图。团队头像使用 AI 统一了背景、光线和着装。结构图和四段 5 秒动画为原理及试验方案示意，非实验实拍。页面布局、代码及文字使用了 AI 辅助。')}</p></details>
 </section>`
 $('#credit').textContent=choose('Ocean-Gel   /   2026   ·   phycoForge','Ocean-Gel   /   2026   ·   phycoForge')
 $('#back').innerHTML=choose('Back to top','回到顶部')+icon('back')
 $('#price').oninput=e=>{price=Number(e.target.value);calculate()}
 calculate();drawGen();drawTest();startClips();markNav()
}
function calculate(){
 $('#priceVal').textContent='¥'+price.toFixed(2)
 $('#contrib').textContent='¥'+(price-.86).toFixed(2)
 $('#margin').textContent=((price-.86)/price*100).toFixed(1)+'%'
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
 const d=tests[test], names=test===2?[['Initial mass','初始干重'],['Recovered mass','回收干重']]:[['A   Commercial pack','A   商用冰袋'],['B   Ocean-Gel','B   海藻水袋'],['C   Plastic water pouch','C   塑料水袋']]
 $('#testChoice').innerHTML=actions(tests.map(a=>a.tab),'test',test)
 $('#results').innerHTML=`<div class="chart">
 <h3>${tr(d.name)}</h3><p>${tr(d.note)}</p>
 ${d.vals.map((val,i)=>`<div class="entry ${i===1?'bright':''}"><div>${tr(names[i])}<b>${val}${test===2?'%':''}</b></div>
 <div class="rail"><i style="width:${100*val/d.max}%"></i></div>
 ${d.raw?`<span>${choose('Samples','各样本')} &nbsp; ${d.raw[i]}</span>`:''}</div>`).join('')}
 </div><div class="finding"><strong>${d.stat}<em>${tr(d.unit)}</em></strong><h3>${tr(d.headline)}</h3><p>${tr(d.copy)}</p><small>${choose('Source · Team technical report, section 6.'+(test+1),'来源 · 团队技术方案，第 6.'+(test+1)+' 节')}</small></div>`
}
let activeScene = 0
function showScene(index) {
 activeScene=(index+scenes.length)%scenes.length
 const step=scenes[activeScene],box=$('#overlay')
 const view = `<div class="scene-head">
  <div><div class="mini">${choose('Filming checklist','拍摄清单')} <b>0${activeScene+1} / 05</b></div>
   <div class="scene-progress" aria-hidden="true">${scenes.map((_,i)=>`<i class="${i===activeScene?'current':i<activeScene?'done':''}"></i>`).join('')}</div></div>
  <button class="close" aria-label="${choose('Close','关闭')}">${icon('close')}</button></div>
  <div class="scene-copy" aria-live="polite"><span class="byline">${tr(memberNames[step.name])} · <b lang="${choose('zh-CN','en')}">${memberNames[step.name][1-lang]}</b></span>
  <h2 id="dialogtitle">${tr(step.action)}</h2>
  <div class="topic"><h3>${choose('Video topic','视频主题')}</h3><p>${tr(step.topic)}</p></div>
  <h3>${choose('Evidence to collect','建议保留的证据')}</h3>
  <ul>${step.evidence.map(item=>`<li>${tr(item)}</li>`).join('')}</ul></div>
  <div class="scene-controls"><button data-step="-1">${icon('arrow')}${choose('Previous','上一步')}</button><button data-step="1">${choose('Next','下一步')}${icon('arrow')}</button></div>`
 const prior=document.activeElement?.dataset?.step
 box.className='scene'
 box.innerHTML=view
 if(!box.open)box.showModal()
 if(prior)box.querySelector('[data-step="'+prior+'"]').focus({preventScroll:true})
 else box.querySelector('.close').focus({preventScroll:true})
 box.scrollTop=0
}
function showDialog(which){
 const t=choose
 const close=`<button class="close" aria-label="${t('Close','关闭')}">${icon('close')}</button>`
 const brief=`<div class="mini">phycoForge   /   Ocean-Gel</div>
 <h2 id="dialogtitle">${t('Project brief','项目简述')}</h2>
 <h3>${t('The question','我们想解决什么')}</h3>
 <p>${t('Can we keep groceries cold in transit while making the used ice pack easier for households to handle? Five students are testing how seaweed-derived alginate can change both the pouch and the cooling core.','冰袋能否在配送中保持低温，又能让收货人更容易处理？五位学生正在研究海藻酸盐分别用在袋壁和冷芯时的表现。')}</p>
 <h3>${t('What we tested','已经测到什么')}</h3>
 <p>${t('In the first trial, the load cooled by our alginate pouch filled with 200 g of water reached 8 °C in a median of 236 minutes. That was 26 minutes later than with a commercial pack. Each design had three samples.','第一代海藻酸盐水袋装水 200 g，至 8 ℃ 中位用时为 236 分钟，比商用组晚 26 分钟。每组 3 个样本。')}</p>
 <h3>${t('The next decision','下一步')}</h3>
 <p>${t('For the 500 g gel-core concept, we need cooling and leak tests, evidence on whole-pack disposal and a processor willing to accept the pack. We then plan a paid trial with three shops at a proposed ¥1.20 per pack.','500 g 凝胶芯方案需验证保冷、防漏和整包处置，并确认处理方愿意接收。随后计划以每袋 1.20 元邀请三家门店付费试用。')}</p>
 <a class="btn" href="#evidence">${t('View results','查看实验结果')}${icon('down')}</a>`
 const business=`<div class="mini">04 / ${t('Pilot assumptions','试点假设')}</div><h2 id="dialogtitle">${t('Inside the pilot','门店试点')}</h2>
 <h3>${t('A shop’s choices','店主有哪些选择')}</h3>
 <p>${t('A plastic water bag gives us a low-cost reference. Commercial gel packs set a familiar benchmark for cooling. For paper pouches, staff and customers still need clear disposal instructions. We will check local processing options before recommending a route.','塑料水袋提供低成本参照，商用凝胶冰袋提供保冷基准。纸袋方案也需要清楚的用后处理说明。我们会先向当地处理机构确认接收条件，再给出建议。')}</p>
 <h3>${t('What goes into ¥0.86','0.86 元包括什么')}</h3>
 <p>${t('Our estimate assumes 10,000 gel-core packs at 500 g each. Each uses 6 g of alginate at a listed ¥85/kg. Other costs are budget estimates.','按一万袋、每袋 500 g 估算。每袋海藻酸钠用量暂按 6 g，挂牌价每公斤 85 元。其余各项为预算。')}</p>
 ${[['Alginate','海藻酸钠',51],['Calcium salts and additives','钙盐和添加剂',1],['Film','外膜',9],['Mesh, insulation and liner','网、隔热层和内衬',5],['Filling and sealing','灌装与封口',10],['Freezing','冷冻',3],['Box and delivery','外箱与运输',7]].map(a=>`<div class="cost"><span>${tr(a)}</span><i aria-hidden="true" style="--pct:${100*a[2]/86}%"></i><b>¥${(a[2]/100).toFixed(2)}</b></div>`).join('')}
 <p>${t('At ¥1.20, a 30% contribution margin requires a cost of ¥0.84 or less. To get there, we will test whether simplifying the layers saves ¥0.02 without increasing leaks.','按拟议试价 1.20 元，贡献率要到 30%，成本须降至 0.84 元或更低。我们会验证简化层材能否在不增加渗漏的前提下节约 0.02 元。')}</p>
 <h3>${t('Scale and funding','单店规模与资金')}</h3><p>${t('For example, 20 daily orders × 50% chilled × 1.5 packs × 350 days gives 5,250 packs per shop per year. Our plan seeks ¥100,000 for independent tests, materials, instruments, trial production, visits and retesting. Funding is still open.','单店示例按每日 20 单、半数需冷藏、每单 1.5 袋、每年 350 天计，共 5,250 袋。团队拟筹集 10 万元用于检测、原料、仪器、试制、走访和复测，资金尚未落实。')}</p>`
 const pack=`<div class="mini">${t('AI concept image','AI 概念图')}</div><h2 id="dialogtitle">${t('The 500 g concept','500 g 凝胶芯方案')}</h2><p>${tr(generations[1].lead)} ${t('All three results below the image belong to the earlier water-filled design.','主图下方的三项数据均来自早期装水设计。')}</p><button id="toGel" class="btn">${t('Explore the layers','查看分层')}${icon('down')}</button>`
 const box=$('#overlay')
 box.className=which
 const copy=({summary:brief,business,pack})[which]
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
  lang=1-lang;render()
  document.querySelectorAll('details').forEach((d,i)=>d.open=opened[i])
  window.scrollBy({top:$('main').children[ix].getBoundingClientRect().top-offset,behavior:'instant'})
 }
 if(b.dataset.open)showDialog(b.dataset.open)
 if(b.dataset.scene!=null)showScene(+b.dataset.scene)
 if(b.dataset.step!=null)showScene(activeScene+Number(b.dataset.step))
 if(b.id==='toGel'||b.id==='nextTests')toGel(b.id==='nextTests')
 if(b.dataset.gen!=null){gen=+b.dataset.gen;drawGen();$('[data-gen="'+gen+'"]').focus({preventScroll:true})}
 if(b.dataset.test!=null){test=+b.dataset.test;drawTest();$('[data-test="'+test+'"]').focus({preventScroll:true})}
 if(b.dataset.stat!=null){test=+b.dataset.stat;drawTest();$('#evidence').scrollIntoView()}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleMenu(false)
 if($('#overlay').open && $('#overlay').classList.contains('scene')){
  if(e.key==='ArrowRight')showScene(activeScene+1)
  if(e.key==='ArrowLeft')showScene(activeScene-1)
 }
})
window.addEventListener('scroll',markNav,{passive:true})
render()
