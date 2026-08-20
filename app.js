
const questions = [
  {
    emoji:"🌥️",
    title:"你出门时，天有点阴。",
    text:"楼下有三条路。你平时并不在乎这些，但今天莫名其妙地想换一条。",
    options:[
      {text:"走最熟的那条。省事。", add:{steady:2, practical:1}},
      {text:"绕去平时不走的小巷。", add:{curious:2, odd:1}},
      {text:"哪边人少走哪边。", add:{alone:2, cautious:1}},
      {text:"跟着一只走得很自信的鸽子。", add:{chaos:2, warm:1}}
    ]
  },
  {
    emoji:"🪙",
    title:"地上有东西闪了一下。",
    text:"看起来像枚硬币，但颜色不太对。",
    options:[
      {text:"踢一下看看。", add:{chaos:2, brave:1}},
      {text:"蹲下来仔细看，但先不碰。", add:{curious:2, cautious:1}},
      {text:"捡起来。地上的就是无主的。", add:{bold:2, practical:1}},
      {text:"绕过去。今天不想惹事。", add:{steady:2, cautious:2}}
    ]
  },
  {
    emoji:"🐦",
    title:"树上突然掉下来一张纸。",
    text:"上面只写着一句：『别把它带回家。』",
    options:[
      {text:"那我更想知道“它”是什么了。", add:{curious:2, brave:1}},
      {text:"把纸折好收进口袋。", add:{warm:1, odd:2}},
      {text:"扔掉。故弄玄虚。", add:{practical:2, steady:1}},
      {text:"抬头问树：你说谁？", add:{chaos:2, odd:1}}
    ]
  },
  {
    emoji:"🛒",
    title:"你经过一家快关门的小店。",
    text:"老板说，门口纸箱里的东西都可以免费拿。",
    options:[
      {text:"挑一个看起来最贵的。", add:{practical:2, bold:1}},
      {text:"挑一个最丑、最没人会要的。", add:{warm:2, odd:1}},
      {text:"闭眼随便摸一个。", add:{chaos:2, brave:1}},
      {text:"不要。免费往往最贵。", add:{cautious:2, steady:1}}
    ]
  },
  {
    emoji:"🕳️",
    title:"回程时，你发现墙根有个小洞。",
    text:"洞里传出非常轻的金属碰撞声。",
    options:[
      {text:"拿手机照进去。", add:{curious:2, practical:1}},
      {text:"伸手摸。", add:{brave:2, chaos:1}},
      {text:"用树枝拨两下。", add:{cautious:2, curious:1}},
      {text:"在旁边放一颗糖再走。", add:{warm:2, odd:1}}
    ]
  },
  {
    emoji:"🚪",
    title:"你回到住处门口。",
    text:"门垫下面多了一把你从没见过的钥匙。",
    options:[
      {text:"先试自己的门。", add:{practical:2, bold:1}},
      {text:"把钥匙拿起来研究。", add:{curious:2, odd:1}},
      {text:"拍照留证，然后放回去。", add:{cautious:2, steady:1}},
      {text:"大声问一句：谁的？", add:{warm:1, brave:2}}
    ]
  },
  {
    emoji:"📦",
    title:"屋里有个纸盒。",
    text:"你很确定早上出门时它不在这里。盒盖没封。",
    options:[
      {text:"立刻打开。", add:{brave:2, curious:1}},
      {text:"先绕着它看一圈。", add:{cautious:2, practical:1}},
      {text:"拿扫把把它推远一点。", add:{steady:1, cautious:2}},
      {text:"给它起个名字。", add:{odd:2, warm:2}}
    ]
  },
  {
    emoji:"📞",
    title:"这时电话响了。",
    text:"来电显示是一串根本不可能存在的号码。",
    options:[
      {text:"接。", add:{brave:2, curious:1}},
      {text:"挂掉，等它再打。", add:{cautious:2, steady:1}},
      {text:"接起来但不说话。", add:{odd:2, cautious:1}},
      {text:"接起来先问：你哪位？", add:{bold:2, practical:1}}
    ]
  },
  {
    emoji:"🌙",
    title:"天已经黑了。",
    text:"你隐约觉得今天捡到的某样东西一直在跟着你的注意力走。",
    options:[
      {text:"把它摆到桌子正中央。", add:{bold:2, curious:1}},
      {text:"塞进抽屉，明天再说。", add:{steady:2, practical:1}},
      {text:"跟它谈判，先讲规矩。", add:{practical:2, odd:1}},
      {text:"给它留一小块自己的空间。", add:{warm:2, alone:1}}
    ]
  },
  {
    emoji:"✨",
    title:"睡前，它终于动了一下。",
    text:"你第一反应是——",
    options:[
      {text:"“我就知道。”", add:{steady:1, curious:2}},
      {text:"“你最好有用。”", add:{practical:2, bold:1}},
      {text:"“你饿吗？”", add:{warm:2, odd:1}},
      {text:"“好玩。”", add:{chaos:2, brave:1}}
    ]
  }
];

const results = [
  {
    name:"会替你记仇的盆栽",
    icon:"🪴",
    tags:["warm","steady"],
    subtitle:"它长得很普通，脾气比你大。",
    look:"一盆不知名的深绿色小植物，叶片厚而圆。每当有人惹你，它就会悄悄长出一片新叶。",
    power:"它会记住所有让你不爽的人。你本人忘了都没关系，它不会忘。对方下次靠近时，叶片会统一转向那个人。",
    danger:"★★☆☆☆　主要危险来自它过于记仇，以及你可能开始依赖它帮你记名单。",
    why:"你会给奇怪东西留位置，也不急着要求它马上证明价值。它认为你适合长期合作。",
    after:"三个月后，它已经长得异常茂盛。你开始怀疑自己最近是不是脾气变好了，直到发现只是所有气都被它代记了。",
    rumor:"“她家那盆花会盯人。真的。上次我进去，它所有叶子一起转过来了。”"
  },
  {
    name:"一小块私人天气",
    icon:"🌦️",
    tags:["odd","warm"],
    subtitle:"半径一米，归你个人所有。",
    look:"像一团悬在肩膀附近的小云，偶尔有微型闪电。心情好时会下细碎的太阳雨。",
    power:"它会跟随你，并根据你的状态生成局部天气。别人最多被波及鞋尖。",
    danger:"★☆☆☆☆　除非你在电梯里突然开始下雨。",
    why:"你对离谱现象的第一反应不是驱逐，而是默认它也可以占一点地方。",
    after:"你逐渐学会用它判断自己到底累不累。最麻烦的是撒谎时它会立刻阴天。",
    rumor:"“看见她头顶那朵云了吗？别问。问了会打雷。”"
  },
  {
    name:"某个不存在国家的护照",
    icon:"🛂",
    tags:["curious","alone"],
    subtitle:"签发地：地图上没有。",
    look:"暗蓝色小册子，封面压着一枚你看不懂的徽记。照片是你，但拍摄时间写着十七年后。",
    power:"凌晨以后，它偶尔会让附近某扇门短暂变成“入境口”。门后通常不是你熟悉的地方。",
    danger:"★★★★☆　最大问题是它真的能用，而且似乎有人承认这本证件。",
    why:"你愿意绕路，也习惯独自面对未知。它判定你“有最低限度的离境能力”。",
    after:"第一次真正使用它是在一个很无聊的星期二。你推开储物间的门，回来时鞋底沾着从未见过的红色沙。",
    rumor:"“她不是搬家。她有时候是真的从这个国家消失几小时。”"
  },
  {
    name:"只在你睡着时工作的电话",
    icon:"☎️",
    tags:["cautious","odd"],
    subtitle:"白天是废铁，凌晨业务繁忙。",
    look:"一台没有品牌的黑色旧电话，白天拔掉线也没有区别。你睡着后，听筒会自己亮起来。",
    power:"它会替你接听来自“不该打到这里”的电话，并在清晨留下一张极简通话记录。",
    danger:"★★★☆☆　目前它很专业。问题是你不知道客户是谁。",
    why:"你既没有莽撞接纳，也没有彻底丢掉它。它喜欢这种有边界感的合作对象。",
    after:"某天早上，记录纸上第一次出现了你的名字。备注只有四个字：『暂不转接』。",
    rumor:"“她家电话晚上会响，但她从来不接。因为电话自己会接。”"
  },
  {
    name:"喜欢你的微型黑洞",
    icon:"⚫",
    tags:["brave","chaos"],
    subtitle:"直径三厘米。非常黏人。",
    look:"一颗悬浮的绝对黑色小球，边缘偶尔扭曲附近光线。移动时像一只没有腿的小宠物。",
    power:"它什么都能吞一点，但对你异常克制。最喜欢吃废纸、坏耳机和找不到另一只的袜子。",
    danger:"★★★★★　理论上极端危险；实际上目前最严重的事故是吞了半张桌布。",
    why:"你对危险物体表现出了非常不健康的兴趣，它对此深受感动。",
    after:"你不得不给家里所有重要物品贴上“不能吃”。它现在认识其中大部分字，但偶尔装不认识。",
    rumor:"“她养了个洞。不是比喻。是真的洞。”"
  },
  {
    name:"会说坏话的旧钥匙",
    icon:"🗝️",
    tags:["bold","practical"],
    subtitle:"开门能力一般，嘴非常碎。",
    look:"一把黄铜旧钥匙，柄上有一条细缝。靠近锁孔时会小声评价这扇门值不值得开。",
    power:"它能判断门后有没有你真正想找的东西，但每次都要附带一句不中听的评价。",
    danger:"★★☆☆☆　精神攻击为主。",
    why:"你碰到怪事时会先问它有没有用。它认为这种关系非常清楚，双方都省时间。",
    after:"你们形成了一种互相嫌弃但效率极高的搭档关系。它最常说的一句是：『又来？』",
    rumor:"“她开门前会跟钥匙吵架。最怪的是钥匙有时候吵赢。”"
  },
  {
    name:"偷走别人倒霉运的硬币",
    icon:"🪙",
    tags:["warm","bold"],
    subtitle:"正面没有头像，反面没有数字。",
    look:"一枚温度总比手掌低一点的银灰色硬币，边缘刻着一圈看不清的小字。",
    power:"当你真心想帮某个人时，它会把对方当天的一小部分坏运气吸走，随后随机丢到一个无关紧要的地方。",
    danger:"★★★☆☆　运气不会消失，只会改道。最好别在重要场合连续使用。",
    why:"你既有帮人的倾向，也有直接伸手改变局面的冲动。它觉得你会使用它，而不是供着它。",
    after:"你慢慢学会只在真正值得的时候掏出它。城市里因此出现了大量离奇但无伤大雅的小事故。",
    rumor:"“她帮完人以后，附近总有自动售货机突然吞币。”"
  },
  {
    name:"不承认自己是神的神像",
    icon:"🗿",
    tags:["steady","odd"],
    subtitle:"它坚持说自己只是“石制顾问”。",
    look:"巴掌大的无名石像，表情极其不耐烦。每天早晨姿势都会有一点变化。",
    power:"它偶尔能提前知道很小的未来，比如雨什么时候停、哪班车会晚点、冰箱里最后一瓶饮料被谁拿了。",
    danger:"★★☆☆☆　能力有限，自尊无限。",
    why:"你既不容易被吓到，也不急着给怪东西下定义。它对此非常满意。",
    after:"你们开始每天进行五分钟晨会。它拒绝接受香火，只接受被认真听完。",
    rumor:"“她桌上那个石头会给建议。最烦的是建议通常对。”"
  },
  {
    name:"坚持自己是律师的甲虫",
    icon:"🪲",
    tags:["practical","odd"],
    subtitle:"执业资格来源不明，逻辑倒是很清楚。",
    look:"一只黑亮甲虫，背上有两道像领带一样的浅纹。喜欢站在文件边缘。",
    power:"它会在你被人绕话、推责、模糊概念时敲桌提醒，并用极小的声音指出对方到底偷换了什么。",
    danger:"★☆☆☆☆　唯一风险是它越来越喜欢参与所有讨论。",
    why:"你在怪事面前仍然试图讲规则、谈条件。它认为你具备基本的委托人素质。",
    after:"你开始在重要谈话前把它放进口袋。它最近要求拥有自己的名片。",
    rumor:"“她开会的时候为什么一直看袖口？因为她袖口里有法律顾问。”"
  },
  {
    name:"每晚长一厘米的石头",
    icon:"🪨",
    tags:["steady","cautious"],
    subtitle:"它没有恶意。它只是一直在长。",
    look:"灰白色圆石，触感和普通河卵石完全一样。唯一异常是尺寸每天都会准确增加一厘米。",
    power:"没有任何已知超能力。它就是持续变大，而且无论搬到哪里，第二天都还在你附近。",
    danger:"★★★☆☆　主要是长期住房问题。",
    why:"你没有因为未知就贸然碰它，也没有急着把它扔掉。它把这种态度误解成了长期收养。",
    after:"半年后，你已经不能把它称作“石头”了。物业开始询问你家为什么多出了一块景观巨石。",
    rumor:"“那块石头是她捡回来的。对，就那么小一颗。现在占半个阳台。”"
  },
  {
    name:"会替你删掉一句废话的橡皮",
    icon:"🧽",
    tags:["practical","steady"],
    subtitle:"每天一次，非常严格。",
    look:"一块米白色旧橡皮，边角永远保持整齐。使用后不会留下橡皮屑。",
    power:"每天可以从现实里删掉一句真正没必要说出口的话。说话的人甚至不会意识到自己少说了一句。",
    danger:"★★☆☆☆　它对“废话”的判断标准偶尔比你严格。",
    why:"你偏爱省事、有效、明确的东西。它认为自己终于找到了懂行的人。",
    after:"你的会议时间平均缩短了十一分钟。没人知道为什么，只有你桌上的橡皮越来越得意。",
    rumor:"“她在场的时候，大家说话会莫名其妙变简洁。”"
  },
  {
    name:"会把迷路变成捷径的鞋带",
    icon:"🥾",
    tags:["curious","chaos"],
    subtitle:"前提是你真的迷路。",
    look:"一根看起来很普通的灰色鞋带，系好后结总会自己偏向某个方向。",
    power:"当你彻底不知道自己在哪时，它会让你下一次随便拐弯直接出现在一个“勉强算合理”的出口。",
    danger:"★★★☆☆　捷径的定义非常宽松。",
    why:"你对偏离路线并没有太大心理负担，甚至有点期待出事。它觉得这很好合作。",
    after:"你开始故意不看地图。某次为了少走十分钟，你从一家婚礼现场的蛋糕桌后面出来。",
    rumor:"“她从来不认路，但她从来没迟到过。这更可怕。”"
  }
];

let step = 0;
let scores = {
  steady:0, practical:0, curious:0, odd:0, alone:0,
  cautious:0, chaos:0, warm:0, brave:0, bold:0
};

const startScreen = document.getElementById("startScreen");
const storyScreen = document.getElementById("storyScreen");
const resultScreen = document.getElementById("resultScreen");
const questionTitle = document.getElementById("questionTitle");
const questionText = document.getElementById("questionText");
const sceneEmoji = document.getElementById("sceneEmoji");
const choices = document.getElementById("choices");
const stepText = document.getElementById("stepText");
const progressBar = document.getElementById("progressBar");

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("retryBtn").addEventListener("click", startGame);
document.getElementById("copyBtn").addEventListener("click", copyResult);

function show(screen){
  [startScreen,storyScreen,resultScreen].forEach(s=>s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}

function startGame(){
  step = 0;
  Object.keys(scores).forEach(k => scores[k] = 0);
  show(storyScreen);
  renderQuestion();
}

function renderQuestion(){
  const q = questions[step];
  stepText.textContent = `${step + 1} / ${questions.length}`;
  progressBar.style.width = `${((step + 1) / questions.length) * 100}%`;
  sceneEmoji.textContent = q.emoji;
  questionTitle.textContent = q.title;
  questionText.textContent = q.text;
  choices.innerHTML = "";
  q.options.forEach(opt=>{
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = opt.text;
    btn.addEventListener("click", ()=>{
      Object.entries(opt.add).forEach(([k,v]) => scores[k] += v);
      step++;
      if(step >= questions.length) finishGame();
      else renderQuestion();
    });
    choices.appendChild(btn);
  });
}

function finishGame(){
  const ranked = Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const top = ranked.slice(0,4).map(x=>x[0]);

  let best = null;
  let bestScore = -Infinity;

  results.forEach((r, idx)=>{
    let s = 0;
    r.tags.forEach((tag, i)=>{
      s += scores[tag] * (i === 0 ? 1.15 : 1);
      if(top.includes(tag)) s += 1.6;
    });
    // tiny deterministic-looking variety so ties do not always collapse
    s += ((scores.chaos + scores.odd + scores.curious + idx * 3) % 7) * 0.07;
    if(s > bestScore){ bestScore = s; best = r; }
  });

  fillResult(best);
  show(resultScreen);
}

function fillResult(r){
  document.getElementById("resultIcon").textContent = r.icon;
  document.getElementById("resultName").textContent = r.name;
  document.getElementById("resultSubtitle").textContent = r.subtitle;
  document.getElementById("resultLook").textContent = r.look;
  document.getElementById("resultPower").textContent = r.power;
  document.getElementById("resultDanger").textContent = r.danger;
  document.getElementById("resultWhy").textContent = r.why;
  document.getElementById("resultAfter").textContent = r.after;
  document.getElementById("resultRumor").textContent = `“${r.rumor.replace(/^“|”$/g,"")}”`;
  document.getElementById("copyHint").textContent = "";
}

async function copyResult(){
  const text =
`今天你捡到了：${document.getElementById("resultName").textContent}
${document.getElementById("resultSubtitle").textContent}

外观：${document.getElementById("resultLook").textContent}
它会做什么：${document.getElementById("resultPower").textContent}
危险程度：${document.getElementById("resultDanger").textContent}
为什么偏偏是你：${document.getElementById("resultWhy").textContent}
从今天起：${document.getElementById("resultAfter").textContent}
别人后来怎么说：${document.getElementById("resultRumor").textContent}`;

  try{
    await navigator.clipboard.writeText(text);
    document.getElementById("copyHint").textContent = "已复制。";
  }catch(e){
    document.getElementById("copyHint").textContent = "复制失败，可以长按页面文字手动复制。";
  }
}
