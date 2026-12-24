
const memberNames = {
 "Kendra": [
  "Kendra Yin",
  "尹紫墨"
 ],
 "Michelle": [
  "Michelle Meng",
  "孟馨瑶"
 ],
 "Jacob": [
  "Jacob Liang",
  "梁耀昇"
 ],
 "Steven": [
  "Steven Shen",
  "沈替文"
 ],
 "Tanya": [
  "Tanya Ru",
  "汝彤瑶"
 ]
}
const generations=[
{
name:['Water pouch','海藻水袋'],
label:['01  /  First comparison','01  /  首轮对照'],
title:['A new wall for a water pack','用海藻酸盐做袋壁'],
lead:['Water does the cooling. A film made from seaweed-derived sodium alginate holds it in. We leave room for the water to expand as it freezes.','水负责蓄冷，海藻酸钠制成的薄膜负责盛水。封口时，我们会留出空间，让水在结冰时膨胀。'],
keys:[['Folded seal','双折夹封'],['Alginate film','交联膜'],['200 g water','200 g 水'],['Folded base','连续折底']],
items:[
[['Mix the film solution','配制成膜液'],['For 1,000 g of solution we mix 80 g of glycerol with 900 g of water, gradually add 20 g of sodium alginate, stir for about 20 minutes and leave it for two hours to release bubbles. The water inside the finished pack is weighed separately.','每批 1,000 g 成膜液含甘油 80 g、水 900 g、海藻酸钠 20 g。先混合甘油与水，缓慢加粉，搅拌约 20 分钟，静置消泡 2 小时。成袋后的冷源水另计。']],
[['Cast and cross-link','刮膜与钙交联'],['The wet film starts at 2.0 mm. After about 18 hours of drying, the sheet spends 10 minutes in a separate bath of 20 g anhydrous calcium chloride per litre of water. Calcium links the chains and glycerol helps the film bend. We check dry thickness separately. Too much cross-linking can make the seams brittle.','基准湿膜厚 2.0 mm，晾约 18 小时。另配交联浴，每升水加入无水氯化钙 20 g，交联 10 分钟。钙离子连接相邻分子链，甘油提高柔韧性。干膜厚度另测，交联过强可能使接缝变脆。']],
[['Fold, fill and freeze','折边、装水与冷冻'],['We fold an 18 × 44 cm sheet in half. The continuous fold forms the base. We turn in 1 cm at each side, seal with alginate paste and set it with calcium. We add 200 g of water, leave about 20 mL for expansion and clip the double-folded top. Packs pass a 10-minute flat leak check before freezing at −18 °C for at least 12 hours.','18 × 44 cm 膜片对折成 18 × 22 cm 袋，底部连续。两侧各折入约 1 cm，涂海藻酸钠糊后用钙盐固化。称空袋再装 200 g 水，留约 20 mL 膨胀空间，袋口双折夹紧。平放检漏 10 分钟，合格样品在 −18 ℃ 冷冻至少 12 小时。']],
[['Where the cooling comes from','相变吸热怎么算'],['For 200 g of fully frozen water warming from −18 to 8 °C, the estimated heat absorbed is 81.05 kJ. Warming the ice takes 7.56 kJ, melting it takes 66.80 kJ (82.4%), and warming the liquid takes 6.69 kJ. Box insulation, contact and opening the lid all affect elapsed time.','假设 200 g 完全冻结的水从 −18 ℃ 升至 8 ℃。冰升温吸热 7.56 kJ，融化吸热 66.80 kJ，占 82.4%，水再升温吸热 6.69 kJ。理论合计 81.05 kJ。实际时长还受箱体漏热、接触和开盖影响。']],
[['What we change after a failure','怎样根据失效位置改配方'],['If a seam leaks, check the fold width and whether the calcium treatment reached the whole seam. Cracks in the wall call for a check of film thickness and moisture before changing glycerol or bath time. We keep a baseline batch and record failed samples.','接缝漏水时先查折边宽度与固化连续性。袋壁开裂时先查干膜厚度和含水状态，再调甘油比例或交联时间。每轮保留基准组和失败样品记录。']]
]},
{
name:['Gel core','凝胶芯'],
label:['02  /  Under development','02  /  研发中'],
title:['Moving alginate inside','让海藻酸盐进入袋芯'],
lead:['Our next design uses alginate to hold water in a gel. We plan to compare a simple film pouch with a four-layer pack to see which extra layers earn their place.','新方案把水固定在海藻酸盐凝胶中。计划比较简单封装和四层结构，逐层判断增加的材料能否改善防漏或保冷。'],
keys:[['Outer film','候选外膜'],['Gel + mesh','凝胶芯与网'],['Insulation','薄隔热层'],['Flexible liner','柔性内衬']],
items:[
[['Four layers to test','四层各自做什么'],['A candidate compostable outer film limits moisture transfer. A mesh supports the gel core. A thin insulating layer slows heat entering from the box wall. A flexible liner cushions the food side. The layout is a design study. Each component and the whole pack need separate end-of-life testing.','候选可堆肥外膜阻隔水分，支撑网托住凝胶芯，薄隔热层减缓箱壁传热，柔性内衬缓冲食品一侧。图示按功能分层，最终层序待确认。各材料与整袋分别验证用后处理方式。']],
[['How the gel holds water','蛋盒结构怎样固定水分'],['Calcium ions link guluronate-rich regions on neighbouring alginate chains. These junctions resemble eggs held in a carton. Together they form a network that traps water. Our early gels released water after freezing, so we adjusted the time in the calcium bath and the glycerol dose.','钙离子连接海藻酸盐相邻链上富含古洛糖醛酸的区域，局部连接像蛋盒托住鸡蛋，形成能固定水分的网络。早期凝胶冷冻后出现析水，我们据此调整了交联时间和甘油用量。']],
[['Choosing a formulation','配方筛选与冻融'],['We plan to vary sodium alginate from 1–3% by mass, calcium chloride from 1–5% and bath time from 10–60 minutes. For each glycerol dose we will compare firmness after 24 hours at −18 °C and water release after three freeze–thaw cycles.','计划比较海藻酸钠质量分数 1–3%、氯化钙浴浓度 1–5%、交联时间 10–60 分钟。记录甘油用量、−18 ℃ 冷冻 24 小时后的硬度与三轮冻融后的析水量。']],
[['Cooling and leakage targets','保冷与渗漏目标'],['For each design, three runs pair one 500 g pack with a 500 g pre-chilled load in a 3 L box at 30 °C. We will match probe positions and starting temperatures and log every minute. We aim to keep the load at 2–8 °C for four continuous hours and match or exceed the commercial control’s mean time in that range. After three freeze–thaw cycles and a 1.2 m drop, we’ll wipe off condensation and weigh the pack. Our leakage target is below 1 g.','每款做三次。30 ℃ 环境、3 L 保温箱、500 g 冰袋和 500 g 预冷载荷。固定初温、探头和摆位，每分钟记录。目标是让载荷连续 4 小时保持在 2–8 ℃，平均达标时长不低于商用组。三轮冻融及 1.2 m 跌落后，擦去冷凝水再称重。渗漏目标低于 1 g。']],
[['Our 90-day study','90 天材料观察'],['A separate study began on 12 December 2026. We will inspect gel, film and complete packs in soil, home compost and water on days 14, 30, 60 and 90. In soil and home compost at 25–30 °C, the day-90 goals are at least 60% dry-mass loss for the gel and no film fragments larger than 2 mm. Whole-pack compostability remains an open question.','独立试验于 2026 年 12 月 12 日启动。凝胶、膜与整包分别在土壤、家庭堆肥和水中观察，节点为第 14、30、60、90 天。在 25–30 ℃ 的土壤和家庭堆肥中，第 90 天目标为凝胶干重损失至少 60%，无大于 2 mm 的膜碎片。整包可堆肥性须另行验证。']]
]}];
// Gen 1. The input order is commercial, Ocean-Gel, plastic.
const coolingSamples=[[204,210,216],[228,236,244],[184,192,200]]
const medians=coolingSamples.map(group=>[...group].sort((a,b)=>a-b)[1])
const delay=i=>medians[1]-medians[i]
const delayPct=i=>(100*delay(i)/medians[i]).toFixed(1)
const leakage=[0.4,0.2,0.9]
const leakDiff=i=>(leakage[i]-leakage[1]).toFixed(1)
const recoveredPct=62,lossPct=100-recoveredPct
const comparisonGroups=[
 'A was a commercial pack weighing about 200 g. For B and C, we put 200 g of water in our alginate pouch and in a conventional plastic pouch, respectively.',
 'A 组用约 200 g 的商用冰袋。B 组用我们的海藻酸盐袋，C 组用普通塑料袋，B、C 两组每袋各装 200 g 水。'
]
const tests=[
 {tab:['Cooling','保冷'],name:['Time for the load to first reach 8 °C','载荷首次达到 8 ℃ 的时间'],
  note:['Three samples per group. Each bar shows the median time in minutes.','每组 3 个样品。条形图显示各组时间的中位数，单位为分钟。'],
  stat:medians[1],unit:['min','分钟'],
  headline:[`${delay(0)} minutes later than the commercial pack`,`比商用冰袋组晚 ${delay(0)} 分钟`],
  copy:[`With our pouch, the median was ${delay(2)} minutes longer than with the plastic water pouch. We tracked the temperature of the item we were keeping cold.`,`与普通塑料水袋组相比，我们的水袋组晚 ${delay(2)} 分钟。这里的“载荷”指箱内需要保冷的物品。`],
  limit:['We compared complete packs. The endpoint alone cannot tell us how long the load stayed at 2–8 °C or how much of the difference came from the film.','我们比较的是三种整袋。只看首次达到 8 ℃ 的时间，无法推断载荷在 2–8 ℃ 内持续了多久，也无法单独判断袋壁的作用。'],
  method:['How did we compare cooling times?','保冷时间怎样比较？'],
  details:[comparisonGroups,
   [`We sorted the three times in each group and took the middle value. Compared with A, the median for B was ${delay(0)} minutes longer (${delay(0)} ÷ ${medians[0]} ≈ ${delayPct(0)}%). Compared with C, it was ${delay(2)} minutes longer (${delay(2)} ÷ ${medians[2]} ≈ ${delayPct(2)}%). These differences apply to this trial.`,`将每组 3 个样品的用时从小到大排列，取中间值。B 组比 A 组晚 ${delay(0)} 分钟（${delay(0)} ÷ ${medians[0]} ≈ ${delayPct(0)}%），比 C 组晚 ${delay(2)} 分钟（${delay(2)} ÷ ${medians[2]} ≈ ${delayPct(2)}%）。这些差异只反映本轮试验条件下的表现。`]],
  vals:medians,max:260,raw:coolingSamples.map(row=>row.join(' · '))},
 {tab:['Leakage','渗漏'],name:['Leakage by group','各组渗漏量'],
  note:['One reported figure per group, in grams.','每组只有一个汇总值，单位为克。'],
  stat:leakage[1],unit:['g','克'],
  headline:['Leakage recorded for our group','海藻水袋组的渗漏量'],
  copy:[`Our group recorded ${leakDiff(0)} g less leakage than the commercial group and ${leakDiff(2)} g less than the plastic water pouch group.`,`我们的水袋组比商用冰袋组少 ${leakDiff(0)} 克，比普通塑料水袋组少 ${leakDiff(2)} 克。`],
  limit:['We can compare these groups, but we don’t have individual weights to calculate an average per pouch or show how much leakage varied.','这三个汇总值无法说明每袋平均渗漏多少，也看不出同组各袋之间的差异。'],
  method:['How did we compare leakage?','渗漏量怎样比较？'],
  details:[comparisonGroups,
   [`We subtracted the B figure from A and C. To check repeatability, we need the weights of each pack, the scale resolution and a record of how condensation was removed.`,`我们用 A、C 两组的汇总值分别减去 B 组的汇总值。要判断结果是否稳定，还需要逐袋称重记录、天平分辨率和冷凝水处理记录。`]],
  vals:leakage,max:1},
 {tab:['Soil study','土埋'],name:['Pouch film after eight weeks in soil','袋壁土埋八周后'],
  note:['We used the initial dry mass of the film as the 100% baseline.','我们以袋壁的初始干重为 100%。'],
  stat:lossPct,unit:['%','%'],headline:['Loss of film dry mass','袋壁干重损失'],
  copy:[`After eight weeks we cleaned and dried the recovered film. It weighed ${recoveredPct}% of its original dry mass. Some material may have dissolved or broken into fragments we could not recover.`,`八周后，我们把回收的袋壁清理、干燥，再称重。回收干重占初始干重的 ${recoveredPct}%。部分材料可能溶出，或碎裂后未能全部回收。`],
  limit:['We tested the film alone. Dry mass loss cannot establish a biodegradation rate or show whether the whole pack can be composted.','本次只测了袋壁。干重损失无法直接换算成生物降解率，也不能证明整袋可堆肥。'],
  method:['How did we calculate dry mass loss?','干重损失率怎样计算？'],
  details:[[`We divided the change in dry mass by the initial dry mass. With ${recoveredPct}% recovered, the loss was 100% − ${recoveredPct}% = ${lossPct}%.`,`用初始干重减去回收干重，再除以初始干重。回收比例为 ${recoveredPct}%，所以干重损失率为 100% − ${recoveredPct}% = ${lossPct}%。`],
   ['This eight-week study used the first-generation pouch film. The separate 90-day study follows the new gel, film and complete packs.','八周土埋观察用的是第一代袋壁。第二代的凝胶、膜和整袋另做 90 天观察，两批结果分开记录。']],
  vals:[100,recoveredPct],max:100}
]
// Indicative prices for finished Gen 2 packs, stored in fen.
const pilot={shops:3,packsPerShop:200,unitFen:120}
const shopFen=pilot.packsPerShop*pilot.unitFen
const yuan=fen=>'¥'+(fen/100).toFixed(2)
const portraits={
 Steven:'assets/steven.webp',
 Kendra:'assets/kendra.webp',
 Jacob:'assets/jacob.webp',
 Tanya:'assets/tanya.webp',
 Michelle:'assets/michelle.webp'
}
// Chapter markers refer to the edited, continuous team film.
const people=[
 {name:'Steven',title:'CEO',start:0,role:['Project management','项目统筹'],task:['Coordinates the team and sets project milestones.','负责项目统筹、进度安排和团队协调。']},
 {name:'Kendra',title:'CTO',start:16,role:['Research and development','技术研发'],task:['Leads materials research and product development.','负责材料研究和产品研发。']},
 {name:'Jacob',title:'CMO',start:29.8,role:['Market research','市场调研'],task:['Studies customer needs and compares competing products.','负责市场调研、客户需求分析和竞品研究。']},
 {name:'Tanya',title:'CFO',start:48.8,role:['Financial planning','财务规划'],task:['Estimates the cost per pack and manages the budget and pricing.','核算每袋成本，负责预算和定价。']},
 {name:'Michelle',title:'COO',start:62.2,role:['Operations','运营协作'],task:['Coordinates daily operations, outreach and project records.','负责日常运营、对外联络和项目记录。']}
]
// Captions are edited for readability. Times are in seconds.
const speech=[
 [0,'I am the CEO of our group.','我是团队的 CEO。'],
 [2.0,'I’m in charge of team management and overall project management.','我负责团队管理和整个项目的推进。'],
 [6.0,'I break targets down for individual team members','我会把目标拆解到每一位成员，'],
 [9.1,'to ensure each of them has achievable,','确保每个人的任务都能完成、'],
 [12.6,'measurable and time-bound tasks.','可以衡量，并且有明确的期限。'],
 [16,'Hi everyone. I’m Kendra, our team’s CTO.','大家好，我是 Kendra，担任团队的 CTO。'],
 [19.9,'I lead our laboratory experiments and product testing','我主要负责实验和产品测试，'],
 [24.6,'to make sure our product is scientifically feasible and effective.','确保产品在科学上可行，实际使用有效。'],
 [29.8,'Hi, I’m Jacob, the CMO of phycoForge.','大家好，我是 Jacob，担任 phycoForge 的 CMO。'],
 [33.8,'As CMO, I run our market research.','我负责团队的市场调研。'],
 [37.4,'What do customers really need?','顾客真正需要什么？'],
 [40.1,'What problems should we solve?','我们应该解决哪些问题？'],
 [43.4,'My team and I will improve the product step by step.','我会和队友一起，一步步改进产品。'],
 [47.5,'Thank you.','谢谢大家。'],
 [48.8,'As CFO, I will use my skills to set clear budgets,','作为 CFO，我会制定明确的预算，'],
 [53.8,'calculate material costs and unit economics,','计算材料成本和每件产品的投入与收益，'],
 [58.1,'and minimise financial risks.','尽量降低财务风险。'],
 [62.2,'Hello everyone. I’m Michelle Meng.','大家好，我是孟馨瑶 Michelle Meng。'],
 [64.7,'I’m the COO of our team.','我是团队的 COO。'],
 [67.0,'I’m responsible for coordinating operations,','我负责协调日常工作，'],
 [70.4,'organising data and presentations,','整理数据和展示材料，'],
 [74.4,'and turning scattered information into results our team can use.','把分散的信息整理成全队都能使用的成果。'],
 [80.5,'Thank you.','谢谢大家。']
]
const fieldNotes=[
 [0,'So, we are in urgent need for a new solution.','所以，我们迫切需要一个新的解决方案。'],
 [4,'The sodium alginate powder is our main raw material.','海藻酸钠粉末是我们的主要原料。'],
 [8.4,'Reviewing an interview','回看访谈片段'],
 [10.4,'Steven, is this data feasible?','Steven，这个数据可行吗？'],
 [14.2,'Sorting the project records','整理项目记录']
]
const narration={
 crosslink:['Calcium ions link the alginate chains into a network.','钙离子把海藻酸盐分子链连接成网。'],
 pouch:['The fold forms the base. The clip seals the top.','折边形成袋底，夹子封住袋口。'],
 layers:['A mesh supports the gel, and insulation slows heat transfer.','支撑网托住凝胶，隔热层减缓热量传递。'],
 cooler:['In the next test, we’ll record the temperature every minute.','下一轮试验中，我们会每分钟记录一次温度。']
}
const handsOn=[
 ['mixing',['Preparing the solution','配液'],['We add the ingredients to a beaker and stir with a glass rod to mix them evenly.','我们把材料加入烧杯，用玻璃棒搅拌，让混合液更均匀。']],
 ['seams',['Making a pouch','成袋'],['We mark and cut the sheet, spread paste along the edges and press the folded seams together.','我们在片材上标记、裁切，沿边缘涂上糊液，再折边压合。']],
 ['filling',['Filling a sample bag','装水'],['We fill a sample bag with water and lift it to check the shape of the base and seams.','我们给样袋装水，再提起袋体观察袋底和接缝的形态。']]
]
const routes=[
 {photo:'assets/factory.webp',name:['Packaging manufacturers','包装袋工厂'],
  alt:['A supplier and an engineer reviewing film samples','原料供应商和工程师查看膜材样品'],
  body:['We plan to supply sodium alginate samples to packaging factories. Together we’ll test whether their production lines can make pouches with consistent film thickness, flexibility and seal strength.','我们计划向制袋厂提供海藻酸钠原料样品，在现有产线上联合打样，比较不同批次的膜厚、柔韧性和封口强度。']},
 {photo:'assets/merchant.webp',name:['Fresh food brands and shops','生鲜品牌与门店'],
  alt:['A shop owner fitting an ice pack into a fruit delivery box','门店工作人员为水果配送箱放入冰袋'],
  body:['We plan to sell finished packs directly to fruit, seafood and dairy shops. We’ll compare them with each shop’s current packs on orders of similar weight and delivery time.','我们计划把成品冰袋直接卖给水果、海鲜和乳品门店。试点时，我们会选取货物重量和配送用时相近的订单，与门店现用冰袋做对照。']},
 {photo:'assets/consumer.webp',name:['Households receiving orders','收货家庭'],
  alt:['Two people unpacking a grocery order and reading the instructions','两位消费者拆开生鲜订单，查看冰袋说明'],
  body:['Did the box stay dry? Could you tell what to do with the used pack? We’ll use your feedback to improve the label and only recommend a whole-pack disposal option where a local processor confirms acceptance.','包装箱有没有被弄湿？处理用过的冰袋时，说明是否看得懂？我们会根据这些反馈改进标签。只有当地处理机构确认接收后，我们才会建议整袋交给该机构处理。']}
]
