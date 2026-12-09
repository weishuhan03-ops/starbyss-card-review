const roles={archer:{name:'弓箭手',en:'ARCHER',builds:[["多段叠弱点","用箭术精湛或挥击连续给同一目标叠弱点。专注留给盛大表演，让多段攻击再重复一次。"],["弃牌换补给","手里有奇怪补给箱时，用以退为进弃掉它，这回合补 AP 和生命。用轻装上阵弃掉，则还能安排下回合的抽牌和 AP。"],["意图应对","敌人准备攻击时用压制射击施加虚弱，或用格挡接招。敌人的意图转为其他类型时，暗箭伤人可以打出条件伤害。"],["留足 AP","用调整补 AP 和手牌，再看敌人意图。需要输出时用不遗余力打多段，需要防守时把 AP 用在全力防御上。"]]},sword:{name:'剑士',en:'SWORDSMAN',builds:[['挂火与引燃','鬼火给前排挂 3 层燃烧。引燃最多消耗 3 层，每层换 2 点额外伤害。选择立即兑现，还是留给持续伤害。'],['蓄力与贯穿','旧案让贯穿对后一个目标暴击。蓄力是否先加伤、再乘暴击倍率，会直接决定这套组合的价值。'],['守转攻','反击架势先给护甲，再强化下一张攻击。余烬架势则要求完全挡住攻击，才能给攻击者挂火。']]}};
const grades=['全部','基础','普通','进阶','史诗','传奇','待定'];
const colors={'基础':'#75958c','普通':'#75958c','进阶':'#577d9c','史诗':'#9477a5','传奇':'#af7936','待定':'#9c9588'};
const keywords={虚弱:'造成的伤害减少 25%，向下取整。',脆弱:'获得的护甲减少 50%，向下取整。',重伤:'回合结束时失去等同于层数的生命，然后减少 1 层。',暴露:'受到的近战和远程攻击必定暴击。',昏迷:'无法行动，状态照常结算。',保留:'回合结束时留在手中。',移除:'使用后从本场战斗移除。',消耗:'使用后从卡组永久移除。'};
const $=id=>document.getElementById(id);
function el(tag,txt,cls){const node=document.createElement(tag);node.textContent=txt;if(cls)node.className=cls;return node}
function loc(){
 const params=new URLSearchParams(location.hash.slice(1));
 const role=Object.hasOwn(roles,params.get('role'))?params.get('role'):'archer';
 const all=CARDS.filter(card=>card.role===role);
 const grade=params.get('grade')||'全部';
 const filter=all.some(card=>card.tier===grade)?grade:'全部';
 const list=filter==='全部'?all:all.filter(card=>card.tier===filter);
 return {role,grade:filter,list,all};
}
function go(role,grade='全部'){location.hash=new URLSearchParams({role,grade}).toString()}
function ruleBlock(label, text){
 const block=el('span','','ruleBlock');
 block.append(el('small',label),el('span',text));
 return block;
}
function cardTile(card){
 const tile=el('button','','tile');
 tile.type='button';
 tile.dataset.id=card.id;
 tile.append(el('b',card.name));
 const rules=el('span','',card.upgrade?'rules paired':'rules');
 if(card.upgrade){
  rules.append(ruleBlock('基础 · '+card.ap+' AP',card.effect),ruleBlock('升级 · '+card.upAp+' AP',card.upgrade));
 }else{
  rules.append(ruleBlock(card.tag||'功效',card.effect));
 }
 tile.append(rules);
 tile.onclick=()=>showCard(card);
 return tile;
}
function showGroups(list){
 const groups=[];
 for(const grade of grades){
  const cards=list.filter(card=>card.tier===grade);
  if(!cards.length)continue;
  const group=el('section','','gradeGroup');
  group.style.setProperty('--tier',colors[grade]);
  const title=el('h3',grade);title.append(el('small',cards.length+' 张'));
  const grid=el('div','','cardGrid');grid.append(...cards.map(cardTile));
  group.append(title,grid);groups.push(group);
 }
 $('cards').replaceChildren(...groups);
}
function showCard(c){$('cardStudio').href='card-library.html#'+new URLSearchParams({card:c.id});$('dgrade').textContent=[roles[c.role].name,c.tier,c.tag].filter(Boolean).join(' / ');$('dname').textContent=c.name;$('alias').textContent=c.old?'暂拟名 · 原名「'+c.old+'」':'';$('baseTitle').textContent=c.upgrade?'基础 · '+c.ap+' AP':'卡牌功效';
 $('upgradeBlock').hidden=!c.upgrade;
 $('upTitle').textContent=c.upgrade?'升级 · '+c.upAp+' AP':'';
 $('upEffect').textContent=c.upgrade||'';
 $('noteTitle').hidden=!c.note;$('dnote').hidden=!c.note;
 $('deffect').textContent=c.effect;$('dnote').textContent=c.note;$('source').textContent='来源 · '+c.source+(c.copies?'　旧稿份数 ×'+c.copies:'');$('detail').showModal()}
function render(){const {role,grade,list,all}=loc();const info=roles[role];document.title=info.name+' · '+grade+' · 卡牌核对册';$('passive').hidden=role!=='archer';$('passive').textContent='职业被动 · 每段攻击对目标增加1层弱点，每层弱点使目标受到的任意伤害+1。';
 $('apHint').textContent=list.length+' 张';
 renderTerms(role);$('role').textContent=info.name;$('en').textContent=info.en;$('art').src=role+'.webp';document.querySelectorAll('[data-role]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.role===role);b.onclick=()=>go(b.dataset.role)});
if($('builds').dataset.role!==role){$('builds').dataset.role=role;$('builds').replaceChildren(...info.builds.map(([name,body])=>{const d=el('details','');d.append(el('summary',name),el('p',body));return d}))}
$('tiers').replaceChildren(...grades.filter(g=>g==='全部'||all.some(c=>c.tier===g)).map(g=>{const b=el('button',g);b.setAttribute('aria-pressed',g===grade);b.append(el('small',g==='全部'?all.length:all.filter(c=>c.tier===g).length));b.onclick=()=>go(role,g);return b}));
showGroups(list);
}
function renderTerms(role){
 const terms=role==='archer'?{弱点:'每层使目标受到的任意伤害+1。',虚弱:keywords.虚弱,破绽:'照明弹施加给所有人，持续1回合。具体效果待补充。',破碎:'由爆破施加。具体效果待补充。',流血:'由多刃箭矢和荆棘陷阱施加。结算方式待补充。',暴露:keywords.暴露,昏迷:keywords.昏迷,保留:keywords.保留,移除:keywords.移除,消耗:keywords.消耗,作弊:'负担射击的升级关键词，具体效果待补充。'}:keywords;
 $('terms').replaceChildren(...Object.entries(terms).flatMap(([term,desc])=>[el('dt',term),el('dd',desc)]));
}
$('detail').addEventListener('click',e=>{if(e.target===$('detail')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
$('share').onclick=async()=>{const {role,grade}=loc();const url=new URL(location.href);url.hash=new URLSearchParams({role,grade}).toString();try{await navigator.clipboard.writeText(url.href);$('toast').textContent='已复制当前角色与品阶的链接';setTimeout(()=>$('toast').textContent='',2300)}catch{window.prompt('复制此页链接',url.href)}};
function followLocation(){
 const params=new URLSearchParams(location.hash.slice(1));
 const card=CARDS.find(c=>c.id===params.get('card'));
 if($('detail').open)$('detail').close();
 if(!card&&params.has('page')){
  params.delete('page');params.set('grade','全部');history.replaceState(null,'','#'+params);
 }
 if(card){
  const target=new URLSearchParams({role:card.role,grade:'全部',card:card.id});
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
