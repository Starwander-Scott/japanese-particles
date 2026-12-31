'use strict';
const $=s=>document.querySelector(s);
const main=$('#main'),panel=$('#panel'),inside=$('#inside');
const labels={ruby:'汉字振假名',roma:'罗马音',cn:'中文翻译',color:'语法配色',space:'语块间距',pitch:'词典音调',motion:'轻微动效'};
const db={options:{},stars:[],last:'',journal:''};
try{Object.assign(db,JSON.parse(localStorage.getItem('kotonoha-v1')))}catch{}
let timer;
function notice(text){$('#notice').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3200)}
function save(){
 try{localStorage.setItem('kotonoha-v1',JSON.stringify(db))}
 catch{notice('浏览器无法保存，进度只保留到关闭本页。')}
}
function apply(){for(const k in labels)document.body.classList.toggle('no-'+k,db.options[k]===false)}
function toggle(k){db.options[k]=db.options[k]===false;save();apply();sync()}
function openPanel(content){inside.innerHTML=content;if(!panel.open)panel.showModal();panel.scrollTop=0}
function controls(keys){return '<div class="switches">'+keys.split(' ').map(k=>`<button data-option="${k}" onclick="toggle('${k}')">${labels[k]}</button>`).join('')+'</div>'}
function prefs(){openPanel('<h2>阅读设置</h2><p>蓝色表示已开启。设置会保留在这个浏览器里。</p>'+controls(Object.keys(labels).join(' '))+'<p class="roles"><i class="topic">话题或主体</i>　<i class="part">助词</i>　<i class="object">对象</i>　<i class="mod">时间与地点</i>　<i class="pred">谓语</i></p><p>点日文语块看解释，点书签收藏。纯净阅读时可单独隐藏提示。</p>');sync()}
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
function icon(name){
 const glyphs={sound:'<path d="M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8M19 5q7 7 0 14"/>',bookmark:'<path d="M6 4h12v17l-6-4-6 4Z"/>',play:'<path d="M7 4l12 8-12 8Z" fill="currentColor"/>',stop:'<path d="M6 6h12v12H6z" fill="currentColor"/>',gear:'<path d="M4 7h5m4 0h7M4 17h9m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>'};
 return '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">'+glyphs[name]+'</svg>'
}
$('#prefs').insertAdjacentHTML('afterbegin',icon('gear'));
const audio=new Audio(), set=Object.fromEntries(lines.map(row=>[row[0],row]));
let queue=[],playing='',playlist='',repeat=false;
function sync(){
 document.querySelectorAll('[data-option]').forEach(b=>b.setAttribute('aria-pressed',db.options[b.dataset.option]!==false));
 document.querySelectorAll('[data-star]').forEach(b=>{
   const picked=db.stars.includes(b.dataset.star);
   b.setAttribute('aria-pressed',picked);b.title=picked?'取消收藏':'加入收藏';b.setAttribute('aria-label',b.title)
 });
 document.querySelectorAll('[data-audio]').forEach(b=>{
  let active=b.dataset.audio===playing;b.innerHTML=icon(active?'stop':'sound');b.setAttribute('aria-label',active?'停止播放':'播放日语');b.classList.toggle('active',active)
 });
 document.querySelectorAll('[data-list]').forEach(b=>b.innerHTML=playlist===b.dataset.list?'停止连播':'▷ 连续听读');
}
function stop(){audio.pause();playing='';playlist='';queue=[];sync()}
function playNow(id){
 playing=id;audio.src='audio/'+id+'.mp3';sync();
 audio.play().catch(e=>{if(e.name!=='AbortError'){stop();notice('播放失败，请重新点播放。')}})
}
function play(id){let same=playing===id;stop();if(!same)playNow(id)}
function listen(list){
 const group=list.split(' '),same=playlist===list;stop();
 if(!same){playlist=list;queue=group;playNow(queue.shift())}
}
audio.onended=()=>{if(queue.length)playNow(queue.shift());else if(repeat&&focusGroup&&playing===focusIds[focusIndex])playNow(playing);else stop()};
const sound=id=>`<button class="icon" data-audio="${id}" onclick="play('${id}')"></button>`;
const star=id=>`<button class="icon" data-star="${id}" onclick="favorite('${id}')">${icon('bookmark')}</button>`;
function favorite(id){
 const i=db.stars.indexOf(id);
 if(i<0)db.stars.unshift(id);else db.stars.splice(i,1);
 save();
 if(location.hash==='#shelf'){stop();main.innerHTML=shelf()}
 if(focusGroup==='stars'&&focusIds.includes(id)){
  const last=focusIds.length-2;
  if(last<0)location.replace('#shelf');
  else if(focusIndex>last)location.replace('#read/stars/'+last);
  else render()
 }
 sync();notice(i<0?'已存入收藏':'已取消收藏')
}
const plain=t=>t.replace(/\[.*?\]/g,'');
const ruby=t=>t.replace(/([一-龯々]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
const bare=t=>plain(t).replace(/[。、「」…？]/g,'');
const wordIndex=Object.fromEntries(words.map((w,i)=>[plain(w[0]),i]));
function split(t){
 const suffix=bare(t).match(/(でした|ですか|です|だね|から|は|も|が|で|に|の|ね|よ)$/)?.[0]||'';
 const stem=suffix?bare(t).slice(0,-suffix.length):bare(t);
 return [stem,suffix]
}
function jp(id){
 return set[id][2].split('/').map((t,i,all)=>{
  const [stem,end]=split(t);
  const role= /^(今|去年|今日|ここ|駅|中国|また|もう|一度)$/.test(stem)?'mod':
   /^(は|も)$/.test(end)?'topic':end==='が'?(id==='photo'?'object':'topic'):
   (end==='に'&&id==='station')||(id==='where'&&i===0)?'object':
   i===all.length-1&&!['aoiq','april','bye','full','who','morning'].includes(id)?'pred':'';
  let marked=ruby(t);
  if(end)marked=marked.replace(new RegExp(end+'(?=[。？、]*$)'),'<span class="'+(/です|でした|だね/.test(end)?'pred':'part')+'">'+end+'</span>');
  return `<button class="seg ${role}" onclick="explain('${id}',${i})">${marked}</button>`
 }).join('')
}
function explain(id,i){
 const [, ,text,ro,cn,note]=set[id],t=text.split('/')[i],[stem,end]=split(t);
 const original={'来ました':'来る','来た':'来る','見えた':'見える','会いました':'会う','書きます':'書く'}[stem]||stem;
 const w=wordIndex[original],detail=notes[bare(t)]||notes[stem]||'';
 openPanel(`<h2 lang="ja">${ruby(t)}</h2><em class="roma">${ro.split('/')[i]}</em>${detail?'<p>'+detail+'</p>':''}${w!==undefined?wordInfo(w):''}${end?'<p><b>'+end+'</b>　'+notes[end]+'</p>':''}<hr><p class="cn">${cn}</p><p>${note}</p>${sound(id)}${star(id)}`);sync()
}
function line(id,who=''){
 const [,speaker,,ro,cn,note]=set[id];
 return `<article class="line">${who?'<small>'+who+'</small>':''}<div class="row"><div class="jp" lang="ja">${jp(id)}</div><div class="actions">${sound(id)}${star(id)}</div></div>
 <div class="roma">${ro.replaceAll('/','<span class="slash">/</span>')}</div><div class="cn">${cn}</div>
 <details><summary>读这句</summary>${note}</details></article>`
}
const people={m:'陈夏',a:'葵',r:'蓮'};
function group(title,ids,speakers=false){
 return `<div class="row group"><h2>${title}</h2><button class="mini" data-list="${ids}" onclick="listen('${ids}')">▷ 连续听读</button></div>`+
 ids.split(' ').map(id=>line(id,speakers?people[set[id][1]]:'')).join('')
}
const next=(hash,t)=>`<a class="cta" href="#${hash}">${t}　→</a>`;
const start=(tag,title,desc)=>`<div class="eyebrow">${tag}</div><h1>${title}</h1><p class="lead">${desc}</p>`;
const picture=(pic,alt)=>`<img class="wide" src="art/${pic}.webp" alt="${alt}">`;
function cards(list){return '<div class="cards">'+list.map(([url,pic,t,sub,tag])=>`<a href="#${url}"><div><img loading="lazy" src="art/${pic}.webp" alt=""></div><small>${tag}</small><h3>${t} <span>↗</span></h3><p>${sub}</p></a>`).join('')+'</div>'}
const stories=[['story','august','没有人记得她','烟花大会后的早晨，蓮接起了电话。','序章　/　8 月 16 日'],['lesson','april','初次见面','回到四月的车站，听葵第一次说出自己的名字。','第 01 课　/　4 月 7 日']];
function home(){
 return `<section class="hero"><div class="heroText"><div class="issue">青凪町　 /　 夏日特刊　　 VOL. 01</div>
 <h1 lang="ja"><ruby>海<rt>うみ</rt></ruby>が<ruby>見<rt>み</rt></ruby>えた。</h1>
 <div class="roma">Umi ga mieta.</div><div class="cn">看见海了。</div>
 <div class="heroButtons">${next(db.last||'story',db.last?'继续阅读':'从序章开始')}${sound('sea')}</div></div></section>
 <section class="edition"><div class="row"><div><small>原创连载　 /　 世界が君を忘れても</small><h2>即使世界忘记了你</h2></div><a href="#course">课程目录 →</a></div>${cards(stories)}</section>
 <section class="edition"><small>窗边选读　 /　 ことば</small><h2>听见夏天</h2>${cards([['summer','wind','檐下的风铃','从「風鈴」听到「音」，发现汉字之间的联系。','一词一画'],['summer-night','night','车窗外的花火','从一幅夜景读懂「看得见」和「听得见」。','音乐手记']])}</section>`
}
function story(){
 return start('序章　 /　08.16　 08:40','誰も覚えていない','没有人记得她')+picture('august','车站长椅上的黑色笔记本和昨晚的烟花照片')+`
 <p>我在车站等了四十分钟。昨天烟花散场时，葵说，明天八点，不见不散。</p>
 <p>我给蓮打了电话。</p>${group('一通电话',scenes.call,true)}
 <p>蓮笑了一声，问我是不是打错了。可昨天晚上，明明是他替我们拍的合照。</p>
 <p>我把那张拍立得从本子里抽出来。灯塔、渔船、烟花，连我手腕上的橙色纸环都在。我的右手伸向身旁，手心空着。</p>
 <p>我翻回扉页。四个月前，一个女孩借了我的笔，在上面写了三行字。</p>
 ${group('黑色笔记本的第一页','hi aoi yor')}
 <p>我还记得她写最后一笔时，电车恰好鸣了一声笛。</p><div class="links">${next('lesson','回到四月七日')}<a href="#read/call/0">逐句听电话 ↗</a></div>`
}
const tabs=['车站初遇','换词跟读','三行日记'], routeNames=['lesson','patterns','diary'];
function lesson(n){
 const top=start('N5 入门　 /　01　 青凪町駅','初めまして。','初次见面。今天学会介绍自己，听清对方的名字，再礼貌地回应。')+
 '<div class="tabs">'+tabs.map((t,i)=>`<a class="${n===i?'active':''}" href="#${routeNames[i]}">0${i+1}　${t}</a>`).join('')+'</div>';
 if(n===0)return top+picture('april','海野葵俯身看陈夏写在本子上的名字')+`
 <p>四月七日。电车钻出隧道时，我第一次看见了青凪町。</p>${line('sea')}
 <p>月台上，一个背橙色挎包的女孩朝我挥了挥手。她从口袋里掏出接站名单，又看了看我。</p>
 <aside>先听一遍对话。第二遍，把自己当成陈夏，听到葵停下来就接一句。点日文可以查看语块。</aside>
 ${group('月台上','ask yes hi aoi yor name too',true)}
 <p>她试着念了一遍我的名字，把最后一个音拖得很长。我摇摇头，她笑着把笔递给我。</p>
 ${group('名字怎么写？','again write summer',true)}
 <h2>自我介绍时，别给自己加 さん</h2>
 <p>葵叫我「チェンさん」，我回答「チェン・シアです」。介绍自己时直接用名字。上课遇到老师，可以说「佐藤先生」，不用再加 さん。</p>
 <p>日语里可以省去双方都清楚的「我」。第一次开口，把问候、姓名和客气话连在一起就够了。</p>
 ${group('把三句连起来读','hi name yor')}
 <div class="links">${next('patterns','换词跟读')}<a href="#lex">第一课词表 ↗</a><a href="#read/platform/0">纯净阅读 ↗</a><a href="#read/intro/0">只读自我介绍 ↗</a></div>`;
 if(n===1)return top+`
 <p>第二天上课，陈夏和葵在教室门口遇到了蓮。老师请大家先说名字，再补充一句自己的情况。</p>
 ${group('教室里的自我介绍','hi aoi school yor name me from ren',true)}
 <h2>01　说名字，句尾用 です</h2><p>先读「海野葵です」。保留句尾，换掉前面的名字。最后试着读一次自己的名字。</p>
 ${group('姓名 ＋ です','aoi name ren teacher2')}
 <h2>02　介绍身份，先说谈的是谁</h2><p>记住「私は学生です」。は 在这里读 wa，前面是话题。说自己的事可以用 私は，介绍朋友就换成对方的名字。</p>
 ${group('A は B です','stu me school teacher friend')}
 <h2>03　听见别人说完，接上一句</h2><p>想说「我也是」，把 は 换成 も。想确认是不是某个人，在 です 后加 か。对方如果猜对了，回答「はい、そうです」。</p>
 ${group('回应和确认','also ask yes')}
 <h2>顺便听听过去和现在</h2><p>只听句末。去年是 でした，现在是 です。这里谈的是身份，动词有自己的变化方式。</p>
 ${group('去年和现在','before now')}
 <div class="links">${next('diary','读陈夏的日记')}<a href="#read/chunks/0">纯净阅读 ↗</a><a href="#forms">变形手册 ↗</a></div>`;
 return top+`
 <p>陈夏的日记，四月七日。读到「会いました」时，先记住它表示「见到了」。如果想看原形，点一下这个语块。</p>
 ${group('从车站到小镇','april day here station')}
 <p>在日记下方，葵画了一台小小的相机，留了两句话。</p>
 ${group('葵的留言','photo bye')}
 <h2>写给自己的三行介绍</h2><p>试着写下问候、名字和身份。也可以写一件喜欢的事。这里没有评分，写下的内容只有这个浏览器能看到。</p>
 <textarea id="journal" aria-label="我的三行介绍" placeholder="初めまして。&#10;……です。&#10;……が好きです。"></textarea>
 <div class="row"><span id="saved">输入后保存在本机</span><a href="#shelf">我的收藏 →</a></div>
 <h2>第一课速查</h2>${grid([['第一次见面','初めまして。'],['自报姓名','姓名 ＋ です。'],['介绍身份','私は ＋ 身份 ＋ です。'],['说来自哪里','地点 ＋ から来ました。'],['回应对方','こちらこそ。'],['听不清时','もう一度お願いします。'],['明天见','また明日。']])}
 <div class="links">${next('read/diary/0','重读日记')}<a href="#summer">海边选读 ↗</a><a href="#course">课程目录 ↗</a></div>`
}
function grid(rows){return '<dl>'+rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd lang="ja">'+b+'</dd></div>').join('')+'</dl>'}
function course(){
 let count=0;
 return start('学习路线　 /　入门至 N5','从青凪町出发','每天约 55 分钟。第一课可以分三天读，也可以从任意小节开始。')+
 `<div class="links">${next('story','故事序章')}<a href="#read/intro/0">纯净阅读</a><a href="#kana">五十音与发音</a><a href="particles.html">助词讲义 ↗</a><a href="#forms">变形手册</a></div>
 <h2>第一课　初次见面</h2>${tabs.map((t,i)=>`<a class="menu" href="#${routeNames[i]}"><b>0${i+1}　${t}</b><span>${['听对话，学会自报姓名','介绍自己，也介绍别人','读短文，写下自己的话'][i]}　→</span></a>`).join('')}
 <aside>每天可以用 5 分钟认假名，10 分钟读词，10 分钟看句型，10 分钟跟读，10 分钟练对话，最后 10 分钟看看兴趣选读。进度由你决定。</aside>
 <h2>全 25 课选题</h2><p>第一课已发布。第 2～25 课是后续选题，尚无正文。</p>`+
 chapters.map(([title,...lessons],i)=>'<section class="plan"><small>第 '+(i+1)+' 章</small><h3>'+title+'</h3>'+lessons.map(t=>'<span>'+String(++count).padStart(2,'0')+'　'+t+'</span>').join('')+'</section>').join('')
}
function wordInfo(i){
 const [jp,ro,cn,pitch,use]=words[i];
 const [phrase,meaning]=use.split('　');
 return `<div class="word"><b lang="ja">${ruby(jp)}</b> ${pitch?`<span class="pitch">${'⓪①②③④⑤'[Number(pitch)]}</span>`:''} <small>${partsOfSpeech[plain(jp)]||'名词'}</small><div class="roma">${ro}</div><div class="cn">${cn}</div><p><span lang="ja">${ruby(phrase)}</span> <span class="cn">${meaning}</span></p></div>`
}
function word(i){openPanel(wordInfo(i)+star('w'+i)+line(words[i][5]));sync()}
function tile(i){
 const [w,r,c,p]=words[i];
 return `<div class="tile"><button onclick="word(${i})"><b lang="ja">${ruby(w)}</b> <sup class="pitch">${p?'⓪①②③④⑤'[Number(p)]:''}</sup><div class="roma">${r}</div><span class="cn">${c}</span></button>${star('w'+i)}</div>`
}
function lex(){
 return start('第一课　 /　25 个核心词　＋　7 个拓展词','随身词典','点词条看搭配、听例句。搜「生」看学生、留学生和先生的读法。')+`
 <input id="search" aria-label="查找本课单词" placeholder="输入汉字、假名、中文或罗马音" oninput="lookup(this.value)">
 <div class="links">${['生','人','海','会',''].map(x=>`<button class="mini" onclick="lookup('${x}')">${x||'全部'}</button>`).join('')}<a href="#forms">变形手册 →</a></div>
 <small>数字表示东京式音调的降调位置，⓪ 表示平板型。部分词有多种读法，这里选一种。未核实的不标。</small><div id="tiles"></div>`
}
function lookup(text){
 const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[ァ-ヶ]/g,k=>String.fromCharCode(k.charCodeAt(0)-96)).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 if($('#search').value!==text)$('#search').value=text;
 $('#tiles').innerHTML=[['核心词',0,25],['拓展词',25,words.length]].map(([title,a,b])=>{
  const list=words.slice(a,b).map(([w,r,c],j)=>{
   const reading=w.replace(/[一-龯々]+\[([^\]]+)\]/g,'$1');
   return normalize([plain(w),reading,r,c].join(' ')).includes(normalize(text))?tile(j+a):''
  }).join('');
  return list?'<h2>'+title+'</h2><div class="tiles">'+list+'</div>':''
 }).join('')||'<p>本课还没收录这个词。试试「海」或「学生」。</p>';sync()
}
function shelf(){
 const ws=db.stars.filter(k=>/^w\d+$/.test(k)),ids=db.stars.filter(k=>set[k]);
 return start('我的书架　 /　浏览器本地保存','收藏与手记',ws.length+' 个词　 /　'+ids.length+' 个句子')+
 (db.last?next(db.last,'继续阅读'):'')+
 (ws.length?'<h2>收藏的词</h2><div class="tiles">'+ws.map(w=>tile(Number(w.slice(1)))).join('')+'</div>':'')+
 (ids.length?'<div class="links">'+next('read/stars/0','纯净阅读')+'</div>'+group('收藏的句子',ids.join(' ')):'')+
 (!db.stars.length?'<p>在课文或词典中点书签，就能把想再读的词句留在这里。</p>':'')+
 '<h2>我的三行介绍</h2><p class="entry">'+(db.journal?db.journal.replaceAll('&','&amp;').replaceAll('<','&lt;'):'还没动笔。')+'</p><a href="#diary">去日记页写几句 →</a>'
}
const formData=[
 ['会う','见面','会う 会わない 会った 会わなかった 会います 会いません 会いました 会いませんでした','station'],
 ['書く','写','書く 書かない 書いた 書かなかった 書きます 書きません 書きました 書きませんでした','write'],
 ['来る','来','来[く]る 来[こ]ない 来[き]た 来[こ]なかった 来[き]ます 来[き]ません 来[き]ました 来[き]ませんでした','from'],
 ['見える','看得见','見える 見えない 見えた 見えなかった 見えます 見えません 見えました 見えませんでした','sea'],
 ['学生','学生','学生だ 学生じゃない 学生だった 学生じゃなかった 学生です 学生じゃありません 学生でした 学生じゃありませんでした','stu'],
 ['好き','喜欢','好きだ 好きじゃない 好きだった 好きじゃなかった 好きです 好きじゃありません 好きでした 好きじゃありませんでした','photo'],
 ['いい','好','いい よくない よかった よくなかった いいです よくないです よかったです よくなかったです','day']
];
function forms(){
 return start('随手查　 /　第一课','变形手册','先找熟悉的词，再切换普通体和礼貌体。非过去可以表示现在、习惯或将来，具体看上下文。')+
 '<div class="links"><select aria-label="选择词条" id="base" onchange="conjugate()">'+formData.map(([w,c],i)=>`<option value="${i}">${w}　${c}</option>`).join('')+'</select><select id="tone" aria-label="选择语体" onchange="conjugate()"><option value="4">礼貌体</option><option value="0">普通体</option></select></div><section id="forms"></section>'+next('patterns','回到换词跟读')
}
function conjugate(){
 const [w,,data,example]=formData[Number($('#base').value)],offset=Number($('#tone').value);
 const entries=data.split(' ').slice(offset,offset+4).map(t=>ruby(t.replace(/^(会|書|見|学生|好)/,s=>s+'['+({'会':'あ','書':'か','見':'み','学生':'がくせい','好':'す'})[s]+']')));
 $('#forms').innerHTML=grid(['非过去肯定','非过去否定','过去肯定','过去否定'].map((t,i)=>[t,entries[i]]))+
 '<p>'+({'来る':'来る 的读音也跟着变化。先熟悉 くる、こない、きた。','いい':'いい 的这些变形从 よい 变来，因此会看到 よかった。','好き':'好き 是な形容词，句尾变化和名词类似。','学生':'学生是名词，变化都在名词之后。'}[w]||'找到句尾的变化，试着先读肯定，再读否定。')+'</p><h2>在原句里听</h2>'+line(example);
 sync()
}
function guide(){
 return start('基础准备　 /　随手查','五十音','每格先写平假名，再写片假名。练习时可以关掉罗马音，读到犹豫的地方再打开。')+controls('roma')+
 '<div class="kana">'+kana.map(([h,k,r])=>r.split(' ').map((s,i)=>s==='-'?'<div></div>':`<div lang="ja">${h[i]} ${k[i]}<small class="roma">${s}</small></div>`).join('')).join('')+'</div>'+
 '<h2>把容易混的字放在一起读</h2>'+grid([['損失　损失','ソンシツ<span class="roma">　sonshitsu</span>'],['我々　我们','われわれ<span class="roma">　wareware</span>'],['黏滑的感觉','ぬめり<span class="roma">　numeri</span>'],['华夫饼','ワッフル<span class="roma">　waffuru</span>']])+
 '<p>シ 和 ン 的长笔向上挑，ツ 和 ソ 的长笔向下撇。读 ソンシツ 时，前两个字各有一个短点，后两个字各有两个短点。</p><p>ワッフル 分成 ワ・ッ・フ・ル 四拍。小ッ这一拍保持下一音的摩擦声。听听下面这句，りゅ 是一拍，后面的 う 再占一拍。</p>'+line('me')+next('lesson','去第一课')
}
const focusTitles={intro:'初次见面',call:'一通电话',platform:'月台上的对话',chunks:'换词跟读',diary:'三行日记',seaside:'海湾的声音',stars:'收藏的句子'};
let focusGroup='',focusIds=[],focusIndex=0;
function read(key,n){
 if(!Object.hasOwn(focusTitles,key))key='intro';
 focusGroup=key;focusIds=key==='stars'?db.stars.filter(id=>Object.hasOwn(set,id)):scenes[key].split(' ');
 if(!focusIds.length)return '<p>暂时没有收藏的句子。</p>'+next('shelf','返回收藏');
 focusIndex=Math.min(focusIds.length-1,Math.max(0,Number.parseInt(n)||0));
 const id=focusIds[focusIndex];
 return `<div class="row"><span class="eyebrow">${focusTitles[key]}　${focusIndex+1} / ${focusIds.length}</span><a href="#${({stars:'shelf',call:'story',diary:'diary',chunks:'patterns',seaside:'summer'})[key]||'lesson'}">退出阅读 ×</a></div>
 <div class="reader">${line(id)}</div>
 <div class="turn"><button onclick="step(-1)">← 上一句</button><button id="repeat" aria-pressed="${repeat}" onclick="loop()">单句循环</button><button onclick="step(1)">下一句 →</button></div>
 ${controls('ruby roma cn color space')}<p class="hint">← → 切换　空格播放或停止　R 罗马音　T 翻译　F 振假名</p>
 <div class="links">${Object.entries(focusTitles).filter(([k])=>k!=='stars').map(([k,t])=>`<a href="#read/${k}/0">${t}</a>`).join('')}</div>`
}
function step(d){if(focusIds.length)location.replace('#read/'+focusGroup+'/'+((focusIndex+d+focusIds.length)%focusIds.length))}
function loop(){repeat=!repeat;$('#repeat').setAttribute('aria-pressed',repeat);if(repeat&&!playing)playNow(focusIds[focusIndex])}
document.addEventListener('keydown',e=>{
 if(!focusGroup||!focusIds.length||panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==='arrowright'||k==='arrowleft'){e.preventDefault();step(k==='arrowright'?1:-1)}
 if(k===' '&&!e.target.closest('a,button')){e.preventDefault();play(focusIds[focusIndex])}
 const option={r:'roma',t:'cn',f:'ruby'}[k];if(option)toggle(option)
});
function feature(night){
 return (night?start('音乐手记　 /　花火','车窗外的花火','在电车里听歌时，看得见烟花，却不一定听得到烟花声。')+picture('night','葵戴着耳机望向窗外的烟花')+
 '<h2 lang="ja"><ruby>花火<rt>はなび</rt></ruby></h2><p>「花」是 はな，「火」在这个词里读 び。夜空中盛开的花，就是花火。听歌遇到这个词，可以留意自己先听清了哪一拍。</p>'+line('fire')+
 '<p>見える 是看得见，聞こえる 是听得见。想想你坐在车窗边，一句说给旁边的人听，一句说给自己听。</p>'+line('wind'):
 start('一词一画　 /　風鈴','檐下的风铃','看一眼画面，再闭上眼，把这句话听一遍。')+picture('wind','屋檐下画有金鱼的玻璃风铃')+
 '<h2 lang="ja"><ruby>風鈴<rt>ふうりん</rt></ruby></h2><p>风从海上来，吹起短册，铃舌轻轻碰到玻璃边。读 ふ・う・り・ん 时，给长音和末尾的鼻音各留一拍。</p>'+line('wind')+
 '<p>「風鈴の音」可以整块记，换成「波の音」就是海浪声，「雨の音」就是雨声。</p>'+line('summer2'))+
 '<div class="links">'+next('read/seaside/0','纯净阅读')+`<a href="#${night?'summer':'summer-night'}">${night?'檐下的风铃':'车窗外的花火'} ↗</a></div>`
}
function about(){
 return start('KOTONOHA　 /　创刊号','言の葉','这是一套从故事开始的日语入门读物。青凪町和人物均为虚构。')+
 '<h2>先听，再选择看哪些提示</h2><p>按扬声器听合成日语，点日文看语块。声线是学习辅助。阅读设置可以随时切换，数字音调参考 UniDic 词典的单词读法，句子里的音高会随上下文变化。</p><p>在纯净阅读里，点「单句循环」开启或关闭循环。用书签把常用句放进收藏，再从收藏逐句读。</p><h2>我的数据在哪里？</h2><p>本站把阅读设置、最近小节、收藏和日记保存在当前设备的浏览器中。换设备不会同步，清除网站数据后这些记录会消失。日记不会上传。</p>'+next('course','浏览课程')
}
const routes={home,story,course,lesson:()=>lesson(0),patterns:()=>lesson(1),diary:()=>lesson(2),lex,shelf,kana:guide,forms,about,summer:()=>feature(false),'summer-night':()=>feature(true),read};
function render(){
 if(panel.open)panel.close();
 stop();
 const [path,key,n]=location.hash.slice(1).split('/');
 const page=Object.hasOwn(routes,path)?path:'home';
 if(page!=='read'){focusGroup='';repeat=false}
 if(['story',...routeNames].includes(page)){db.last=page;save()}
 const nav=({lesson:'course',patterns:'course',diary:'course',kana:'course',forms:'lex'})[page]||page;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.hash==='#'+nav));
 main.className=page==='home'?'front':page==='lex'?'content dictionary':'content';
 main.innerHTML=routes[page](key,n);
 if(page==='forms')conjugate();
 if(page==='lex')lookup('');
 if(page==='diary'){
  $('#journal').value=db.journal;
  $('#journal').oninput=e=>{db.journal=e.target.value;save()}
 }
 document.title='言の葉　/　'+(page==='home'?'青凪町的日语课':page==='read'?'纯净阅读':$('main h1').textContent);
 apply();sync();window.scrollTo(0,0);
 if(repeat&&focusGroup&&focusIds.length)playNow(focusIds[focusIndex])
}
window.addEventListener('hashchange',render);
render();
