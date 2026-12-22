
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
lead:['Water does the cooling. A film made from seaweed-derived sodium alginate holds it in. We tested whether the seams could flex as the water froze and expanded.','水负责蓄冷，海藻酸钠制成的薄膜负责盛水。我们想知道，水结冰膨胀时，接缝能否保持柔韧、减少渗漏。'],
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
[['How the gel holds water','蛋盒结构怎样固定水分'],['Calcium ions link guluronate-rich regions on neighbouring alginate chains. These junctions resemble eggs held in a carton. Together they form a network that traps water. Our early gels released water after freezing, so we adjusted the time in the calcium bath and the glycerol dose.','钙离子连接海藻酸盐相邻链上富含古洛糖醛酸的区域，局部连接像蛋盒托住鸡蛋，形成能固定水分的网络。早期凝胶冷冻后析水，团队据此调整了交联时间和甘油用量。']],
[['Choosing a formulation','配方筛选与冻融'],['We plan to vary sodium alginate from 1–3% by mass, calcium chloride from 1–5% and bath time from 10–60 minutes. For each glycerol dose we will compare firmness after 24 hours at −18 °C and water release after three freeze–thaw cycles.','计划比较海藻酸钠质量分数 1–3%、氯化钙浴浓度 1–5%、交联时间 10–60 分钟。记录甘油用量、−18 ℃ 冷冻 24 小时后的硬度与三轮冻融后的析水量。']],
[['Cooling and leakage targets','保冷与渗漏目标'],['For each design, three runs pair one 500 g pack with a 500 g pre-chilled load in a 3 L box at 30 °C. We will match probe positions and starting temperatures and log every minute. Our goals are four continuous hours at 2–8 °C, a mean time at least equal to the commercial control, and less than 1 g leakage after three freeze–thaw cycles and a 1.2 m drop.','每款做三次。30 ℃ 环境、3 L 保温箱、500 g 冰袋和 500 g 预冷载荷。固定初温、探头和摆位，每分钟记录。目标为连续 4 小时保持 2–8 ℃，平均达标时长不低于商用组。三轮冻融及 1.2 m 跌落后擦除冷凝水，渗漏目标低于 1 g。']],
[['The 90-day study','90 天材料观察'],['A separate study began on 12 December 2026. We will inspect gel, film and complete packs in soil, home compost and water on days 14, 30, 60 and 90. In soil and home compost at 25–30 °C, the day-90 goals are at least 60% dry-mass loss for the gel and no film fragments larger than 2 mm. Whole-pack compostability remains an open question.','独立试验于 2026 年 12 月 12 日启动。凝胶、膜与整包分别在土壤、家庭堆肥和水中观察，节点为第 14、30、60、90 天。在 25–30 ℃ 的土壤和家庭堆肥中，第 90 天目标为凝胶干重损失至少 60%，无大于 2 mm 的膜碎片。整包可堆肥性须另行验证。']]
]}];
const tests=[
{tab:['Cooling','保冷'],name:['Time to reach 8 °C','载荷首次达到 8 ℃ 的时间'],note:['Three packs per group. Bars show the median in minutes.','每组三袋，条形图表示中位时间，单位为分钟。'],stat:'236',unit:['min','分钟'],headline:['26 min later than the commercial pack','比商用冰袋晚 26 分钟'],copy:['With our water pouch, the load took 44 minutes longer to reach 8 °C than with the plastic pouch. The test compared whole packs with different walls and seals. We cannot attribute the difference to alginate alone or infer time continuously within 2–8 °C.','第一代水袋组比塑料水袋组晚 44 分钟。整袋的壁厚、封口和冷源形态有差异，无法单独归因于海藻酸盐。这个终点也无法证明全程处于 2–8 ℃。'],vals:[210,236,192],max:260,raw:['204 · 210 · 216','228 · 236 · 244','184 · 192 · 200']},
{tab:['Leakage','渗漏'],name:['Reported leakage by group','各组渗漏汇总'],note:['One reported value per group, in grams.','每组一个汇总值，单位为克。'],stat:'0.2',unit:['g','克'],headline:['0.2 g less than the commercial group','比商用组少 0.2 克'],copy:['The difference from the plastic water pouch was 0.7 g. We need individual weights, scale resolution and condensation records to assess repeatability. The gel-core drop test is a separate, planned trial.','相较塑料水袋组少 0.7 g。判断重复性还需要逐袋称量、天平分辨率和冷凝水处理记录。凝胶芯跌落试验另行开展。'],vals:[.4,.2,.9],max:1},
{tab:['Soil study','土埋'],name:['Pouch film after eight weeks','袋壁土埋八周后'],note:['Dry mass relative to the original film.','以初始干重为 100%，回收后清理、干燥再称量。'],stat:'38',unit:['%','%'],headline:['Dry mass lost in soil','袋壁干重损失'],copy:['We recovered 62% of the original dry mass. Dissolved material and missing fragments can affect the result. Measuring microbial breakdown would require additional evidence such as carbon dioxide production. Whole-pack compostability remains unverified.','回收干重为初始值的 62%。组分溶出和碎片回收不完整都可能影响结果。判断微生物分解还需二氧化碳释放等证据。整包可堆肥性仍待验证。'],vals:[100,62],max:100}];
const scenes = [
 {name:'Kendra',action:['Mixing','配液'],topic:['The problem','问题分析'],evidence:[['Balance readings','天平读数'],['Mixing log','配液记录'],['Observations from an actual delivery','真实拆包观察']]},
 {name:'Michelle',action:['Film casting','成膜'],topic:['Project progress','项目进度'],evidence:[['Film casting footage','刮膜'],['Film before and after drying','晾膜前后'],['Batch and version IDs','批次版本']]},
 {name:'Jacob',action:['Cross-linking','交联'],topic:['Business value','商业价值'],evidence:[['Time in the calcium bath','交联时间'],['Shop cost assumptions','门店成本假设'],['Sources for price quotes','报价出处']]},
 {name:'Steven',action:['Pouch assembly','成袋'],topic:['Principles and testing','原理与验证'],evidence:[['Folded seams and closure','折边与封口'],['Control setup','对照装置'],['Original test records','原始记录']]},
 {name:'Tanya',action:['Water filling','装水'],topic:['The solution','解决方案'],evidence:[['Empty and filled pouch weights','空袋与装水质量'],['Expansion space','膨胀空间'],['Leak check footage','检漏过程']]}
]
const portraits={
 Steven:'assets/steven.webp',
 Kendra:'assets/kendra.webp',
 Jacob:'assets/jacob.webp',
 Tanya:'assets/tanya.webp',
 Michelle:'assets/michelle.webp'
}
// Chapter markers refer to the edited, continuous team film.
const people=[
 {name:'Steven',title:'CEO',start:0,role:['Project management','项目统筹'],task:['Sets milestones and gives each teammate a measurable task.','协调团队，把共同目标拆成可验证、有时限的任务。']},
 {name:'Kendra',title:'CTO',start:16,role:['Research and development','技术研发'],task:['Leads material experiments and tests the prototypes.','主导材料实验和原型测试，检验方案能否实现。']},
 {name:'Jacob',title:'CMO',start:29.8,role:['Market research','市场调研'],task:['Studies competing products and interviews merchants about their needs.','通过商户访谈和竞品分析，找出门店打包时的难题。']},
 {name:'Tanya',title:'CFO',start:48.8,role:['Financial planning','财务规划'],task:['Checks material prices and estimates the cost of each pack.','核对原料报价，制定预算，估算每袋成本。']},
 {name:'Michelle',title:'COO',start:62.2,role:['Operations','运营协作'],task:['Tracks tasks and turns scattered records into shared results.','跟进各项任务，整理数据，汇总团队展示材料。']}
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
 [0,'Steven','Why rethink the ice pack?','为什么要改进冰袋？'],
 [4.4,'Kendra','Introducing sodium alginate','认识海藻酸钠'],
 [8.8,'Jacob','Reviewing an interview','回看访谈片段'],
 [10.8,'Tanya','Checking a cost assumption','核对成本假设'],
 [15.2,'Michelle','Sorting the project records','整理项目记录']
]
const handsOn=[
 ['mixing','Kendra',['Preparing the solution','配液'],['Kendra transfers the material to a beaker, stirs it with a glass rod and shows the mixture up close.','尹紫墨把材料加入烧杯，用玻璃棒搅拌，再近距离展示混合液。']],
 ['seams','Steven',['Making a pouch','成袋'],['Steven marks and trims a sheet, mixes a paste and applies it along the edge before folding the seam.','沈替文在片材上标记、裁切，调好糊液后沿边涂抹，再折边压合。']],
 ['filling','Tanya',['Filling a sample bag','装水'],['Tanya fills a sample bag and holds it up to show how the water sits inside. The fill mass was not measured on camera.','汝彤瑶给样袋装水，提起袋体展示装水后的形态。镜头里没有称重读数。']]
]
const sources=[
['Alginate structure and gelation','海藻酸盐结构与凝胶化','Xie et al. · 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9837301/'],
['Calcium and glycerol in alginate films','海藻酸盐膜中的钙交联与甘油增塑','Giz et al. · 2020','https://pubmed.ncbi.nlm.nih.gov/31945444/'],
['Tracing polymer carbon in soil','土壤中聚合物碳的追踪','Zumstein et al. · 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6059733/'],
['Measuring aerobic biodegradation in soil','土壤中好氧生物降解的测定','ISO 17556 · 2019','https://www.iso.org/standard/74993.html']
];
const routes=[
 {letter:'S',photo:'assets/factory.webp',kind:['Supply','原料供应'],
  name:['Packaging factories','包装袋工厂'],
  alt:['A materials supplier and a packaging engineer compare alginate and film samples','原料供应商与制袋工程师核对海藻酸钠样品和膜材'],
  body:['We plan to sell sodium alginate and supporting materials to pouch makers. Together we would test the mix on their lines and check the film thickness and seals.','我们计划向制袋厂供应海藻酸钠等原料，提供配方和工艺参数。双方先在现有产线上打样，检查膜厚和封口。'],
  flow:['Factories pay for materials by batch.','工厂按批采购原料。']},
 {letter:'B',photo:'assets/merchant.webp',kind:['Business','品牌与零售'],
  name:['Fresh food merchants','生鲜品牌与商家'],
  alt:['A fresh food brand representative and shop owner try packing fruit with an ice pack','生鲜品牌代表和店主试用冰袋打包水果'],
  body:['Brands and retailers could order finished packs by the case. Stores would stock them for chilled deliveries, then track packing time, leaks and cost per order.','生鲜品牌和商家按箱订购成品。门店上架备货，为生鲜订单配冰发货，再记录打包时间、渗漏和每单成本。'],
  flow:['Merchants pay for finished packs.','商家按箱购买成品。']},
 {letter:'C',photo:'assets/consumer.webp',kind:['Consumer','个人消费'],
  name:['Eco-conscious shoppers','关注环保的个人消费者'],
  alt:['Two shoppers unpack groceries and read the guide together','两位消费者拆开生鲜包裹，一起查看冰袋使用说明'],
  body:['Customers receive the pack with their groceries. We would ask how cold the food felt, whether the pack leaked and how easy the disposal guidance was to follow.','个人消费者随生鲜订单收到冰袋。我们尤其关注环保人士的体验，想了解食物到手是否仍冷、袋体有无渗漏、用后处理说明是否易懂。'],
  flow:['Feedback helps shops decide whether to reorder.','收货反馈帮助商家决定是否复购。']}
]
const canvasItems=[
 ['Problem','问题','Ice packs pile up after delivery. Separating gel from the pouch takes time.','收货后冰袋容易堆积，分开处理凝胶和袋体费时。'],
 ['Alternatives','替代方案','Shops already use water pouches, commercial gels and reusable packs.','门店已有塑料水袋、商用凝胶冰袋和循环冰袋等选择。'],
 ['Solution','方案','Use alginate in the pouch wall or to hold water in a gel core.','用海藻酸盐做袋壁，或将水固定在凝胶芯中。'],
 ['Key metrics','关键指标','Measure cooling, leaks, material mass loss, cost per order and repeat orders.','跟踪保冷时长、渗漏、材料失重、每单成本与复购。'],
 ['Value','客户价值','Keep packing familiar while working toward simpler handling after delivery.','让商户沿用现有打包流程，探索更方便的用后处理方式。'],
 ['Concept','核心理念','Keep food cold. Make the used pack easier to handle.','让生鲜保冷，让用过的冰袋更好处理。'],
 ['Advantage to build','拟建立的优势','Link each formulation and production batch to its performance in deliveries.','把配方和生产批次与真实配送表现一一对应。'],
 ['Channels','渠道','Start with direct store trials. Explore factory supply after production trials.','从门店直销试用起步，试产后再拓展工厂供料。'],
 ['Customers','客户群体','Packaging factories buy materials. Food brands and shops buy finished packs.','制袋厂采购原料，生鲜品牌和门店采购成品。'],
 ['First adopters','早期用户','Approach shops willing to track cold deliveries and share customer feedback.','优先邀请愿意记录冷藏配送表现和收货反馈的门店。'],
 ['Costs','成本结构','Materials, filling, sealing, freezing and transport drive the budget.','主要成本来自原料、灌装封口、冷冻与运输。'],
 ['Revenue','收入来源','Start with paid trials. Longer-term options include material sales and licensing.','先验证成品付费试点。后续可探索原料销售和配方授权。']
]
