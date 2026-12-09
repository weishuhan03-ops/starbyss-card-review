const roles={archer:{name:'弓箭手',en:'ARCHER',builds:[["多段叠弱点","用箭术精湛或挥击连续给同一目标叠弱点。专注留给盛大表演，让多段攻击再重复一次。"],["弃牌换补给","手里有奇怪补给箱时，用以退为进弃掉它，这回合补 AP 和生命。用轻装上阵弃掉，则还能安排下回合的抽牌和 AP。"],["意图应对","敌人准备攻击时用压制射击施加虚弱，或用格挡接招。敌人的意图转为其他类型时，暗箭伤人可以打出条件伤害。"],["留足 AP","用调整补 AP 和手牌，再看敌人意图。需要输出时用不遗余力打多段，需要防守时把 AP 用在全力防御上。"]]},sword:{name:'剑士',en:'SWORDSMAN',builds:[['挂火与引燃','鬼火给前排挂 3 层燃烧。引燃最多消耗 3 层，每层换 2 点额外伤害。选择立即兑现，还是留给持续伤害。'],['蓄力与贯穿','旧案让贯穿对后一个目标暴击。蓄力是否先加伤、再乘暴击倍率，会直接决定这套组合的价值。'],['守转攻','反击架势先给护甲，再强化下一张攻击。余烬架势则要求完全挡住攻击，才能给攻击者挂火。']]}};
const grades=['全部','基础','普通','进阶','史诗','传奇','待定'];
const colors={'基础':'#75958c','普通':'#75958c','进阶':'#577d9c','史诗':'#9477a5','传奇':'#af7936','待定':'#9c9588'};
const keywords={虚弱:'造成的伤害减少 25%，向下取整。',脆弱:'获得的护甲减少 50%，向下取整。',重伤:'回合结束时失去等同于层数的生命，然后减少 1 层。',暴露:'受到的近战和远程攻击必定暴击。',昏迷:'无法行动，状态照常结算。',保留:'回合结束时留在手中。',移除:'使用后从本场战斗移除。',消耗:'使用后从卡组永久移除。'};
const $=id=>document.getElementById(id);
function el(tag,txt,cls){const node=document.createElement(tag);node.textContent=txt;if(cls)node.className=cls;return node}
function loc(){const p=new URLSearchParams(location.hash.slice(1));const role=Object.hasOwn(roles,p.get('role'))?p.get('role'):'archer';const all=CARDS.filter(c=>c.role===role);const fallback=role==='archer'?'基础':'全部';const grade=grades.includes(p.get('grade'))&&(p.get('grade')==='全部'||all.some(c=>c.tier===p.get('grade')))?p.get('grade'):fallback;const list=all.filter(c=>grade==='全部'||grade===c.tier);const pages=Math.ceil(list.length/6);const page=Math.max(1,Math.min(pages,Number.parseInt(p.get('page'),10)||1));return {role,grade,page,list,all,pages}}
function go(role,grade,page){location.hash=new URLSearchParams({role,grade,page}).toString()}
function showCard(c){$('cardStudio').href='card-library.html#'+new URLSearchParams({card:c.id});$('dgrade').textContent=[roles[c.role].name,c.tier,c.tag].filter(Boolean).join(' / ');$('dname').textContent=c.name;$('alias').textContent=c.old?'暂拟名 · 原名「'+c.old+'」':'';$('baseTitle').textContent=c.upgrade?'基础 · '+c.ap+' AP':'卡牌功效';
 $('upgradeBlock').hidden=!c.upgrade;
 $('upTitle').textContent=c.upgrade?'升级 · '+c.upAp+' AP':'';
 $('upEffect').textContent=c.upgrade||'';
 $('noteTitle').hidden=!c.note;$('dnote').hidden=!c.note;
 $('deffect').textContent=c.effect;$('dnote').textContent=c.note;$('source').textContent='来源 · '+c.source+(c.copies?'　旧稿份数 ×'+c.copies:'');$('detail').showModal()}
function render(){const {role,grade,page,list,all,pages}=loc();const info=roles[role];document.title=info.name+' · '+grade+' · 卡牌核对册';$('passive').hidden=role!=='archer';$('passive').textContent='职业被动 · 每段攻击对目标增加1层弱点，每层弱点使目标受到的任意伤害+1。';
 $('apHint').textContent=role==='archer'?'点开对照基础与升级':'出牌 AP 待议';
 renderTerms(role);$('role').textContent=info.name;$('en').textContent=info.en;$('art').src=role+'.webp';document.querySelectorAll('[data-role]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.role===role);b.onclick=()=>go(b.dataset.role,b.dataset.role==='archer'?'基础':'全部',1)});
if($('builds').dataset.role!==role){$('builds').dataset.role=role;$('builds').replaceChildren(...info.builds.map(([name,body])=>{const d=el('details','');d.append(el('summary',name),el('p',body));return d}))}
$('tiers').replaceChildren(...grades.filter(g=>g==='全部'||all.some(c=>c.tier===g)).map(g=>{const b=el('button',g);b.setAttribute('aria-pressed',g===grade);b.append(el('small',g==='全部'?all.length:all.filter(c=>c.tier===g).length));b.onclick=()=>go(role,g,1);return b}));
$('cards').replaceChildren(...list.slice((page-1)*6,page*6).map(c=>{const b=el('button','','tile');b.style.setProperty('--tier',colors[c.tier]);b.append(el('span',c.tier,'grade'),el('b',c.name),el('span',c.effect,'rule'));const f=el('span','','foot');f.append(el('span',c.upgrade?c.ap+' AP':c.tag),el('span',c.upgrade?'查看升级 ↗':'详阅 ↗'));b.append(f);b.onclick=()=>showCard(c);return b}));
$('num').textContent=page+' / '+pages;$('count').textContent='第 '+((page-1)*6+1)+'–'+Math.min(page*6,list.length)+' 张，共 '+list.length+' 张';$('prev').disabled=page===1;$('next').disabled=page===pages;$('prev').onclick=()=>go(role,grade,page-1);$('next').onclick=()=>go(role,grade,page+1)}
function renderTerms(role){
 const terms=role==='archer'?{弱点:'每层使目标受到的任意伤害+1。',虚弱:keywords.虚弱,破绽:'照明弹施加给所有人，持续1回合。具体效果待补充。',破碎:'由爆破施加。具体效果待补充。',流血:'由多刃箭矢和荆棘陷阱施加。结算方式待补充。',暴露:keywords.暴露,昏迷:keywords.昏迷,保留:keywords.保留,移除:keywords.移除,消耗:keywords.消耗,作弊:'负担射击的升级关键词，具体效果待补充。'}:keywords;
 $('terms').replaceChildren(...Object.entries(terms).flatMap(([term,desc])=>[el('dt',term),el('dd',desc)]));
}
$('detail').addEventListener('click',e=>{if(e.target===$('detail')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('share').onclick=async()=>{const {role,grade,page}=loc();const url=new URL(location.href);url.hash=new URLSearchParams({role,grade,page}).toString();try{await navigator.clipboard.writeText(url.href);$('toast').textContent='已复制当前角色、品阶和页码的链接';setTimeout(()=>$('toast').textContent='',2300)}catch{window.prompt('复制此页链接',url.href)}};
function followLocation(){
 const params=new URLSearchParams(location.hash.slice(1));
 const card=CARDS.find(c=>c.id===params.get('card'));
 if($('detail').open)$('detail').close();
 if(card){
  const subset=CARDS.filter(c=>c.role===card.role&&c.tier===card.tier);
  const page=Math.floor(subset.indexOf(card)/6)+1;
  const target=new URLSearchParams({role:card.role,grade:card.tier,page,card:card.id});
  history.replaceState(null,'','#'+target);
 }
 render();
 if(card)showCard(card);
}
$('detail').addEventListener('close',()=>{
 const p=new URLSearchParams(location.hash.slice(1));
 if(!$('detail').open&&p.has('card')){p.delete('card');history.replaceState(null,'','#'+p)}
});
window.addEventListener('hashchange',followLocation);followLocation();
