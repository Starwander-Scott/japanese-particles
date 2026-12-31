'use strict';
const $=s=>document.querySelector(s);
const main=$('#main'),panel=$('#panel'),inside=$('#inside');
const labels={ruby:'ふりがな',roma:'ローマ字',cn:'中国語訳',color:'文の色分け',space:'区切り',pitch:'アクセント',motion:'アニメーション'};
const db={options:{},stars:[],last:'',journal:''};
try{Object.assign(db,JSON.parse(localStorage.getItem('kotonoha-v1')))}catch{}
if(!db.japaneseEdition){
 Object.assign(db.options,{cn:false,roma:false,space:false});
 db.japaneseEdition=true
}
let timer;
function notice(text){$('#notice').textContent=text;clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',3200)}
function save(){
 try{localStorage.setItem('kotonoha-v1',JSON.stringify(db))}
 catch{notice('保存できません。記録はページを閉じるまで残ります。')}
}
function apply(){for(const k in labels)document.body.classList.toggle('no-'+k,db.options[k]===false)}
function toggle(k){
 const top=$('header').getBoundingClientRect().bottom;
 const anchor=Array.from(main.querySelectorAll('.line')).find(el=>el.getBoundingClientRect().bottom>top+16);
 const y=anchor?.getBoundingClientRect().top;
 db.options[k]=db.options[k]===false;
 save();apply();sync();
 if(anchor&&y<innerHeight)window.scrollBy(0,anchor.getBoundingClientRect().top-y)
}
function openPanel(content){inside.innerHTML=content;if(!panel.open)panel.showModal();panel.scrollTop=0}
function controls(keys){return '<div class="switches">'+keys.split(' ').map(k=>`<button data-option="${k}" onclick="toggle('${k}')">${labels[k]}</button>`).join('')+'</div>'}
function prefs(){
 openPanel('<h2>表示設定</h2><p>青い項目がオンです。中国語訳とローマ字は別々に切り替えられます。</p>'+controls(Object.keys(labels).join(' '))+'<p class="roles"><i class="topic">話題・主語</i>　<i class="part">助詞</i>　<i class="object">対象</i>　<i class="mod">時間・場所</i>　<i class="pred">述語</i></p><p>本文の言葉を押すと、読み方や文の組み立てを確認できます。</p>');sync()
}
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
   b.setAttribute('aria-pressed',picked);b.title=picked?'しおりを外す':'しおりを挟む';b.setAttribute('aria-label',b.title)
 });
 document.querySelectorAll('[data-audio]').forEach(b=>{
  let active=b.dataset.audio===playing;b.innerHTML=icon(active?'stop':'sound');b.setAttribute('aria-label',active?'停止':'音声を聞く');b.classList.toggle('active',active)
 });
 document.querySelectorAll('[data-list]').forEach(b=>b.innerHTML=playlist===b.dataset.list?'再生を停止':'▷ 続けて聞く');
}
function stop(){audio.pause();document.querySelectorAll('.speaking').forEach(el=>el.classList.remove('speaking'));playing='';playlist='';queue=[];sync()}
function playNow(id){
 document.querySelectorAll('.speaking').forEach(el=>el.classList.remove('speaking'));
 const active=main.querySelector('[data-line="'+id+'"]');
 if(active){
  active.classList.add('speaking');
  const box=active.getBoundingClientRect();
  if(playlist&&(box.bottom>innerHeight-32||box.top<$('header').offsetHeight))active.scrollIntoView({block:'center'})
 }
 playing=id;audio.src='audio/'+id+'.mp3';sync();
 audio.play().catch(e=>{if(e.name!=='AbortError'){stop();notice('音声を再生できません。もう一度お試しください。')}})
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
 if(location.hash==='#shelf'){render()}
 if(focusGroup==='stars'&&focusIds.includes(id)){
  const last=focusIds.length-2;
  if(last<0)location.replace('#shelf');
  else if(focusIndex>last)location.replace('#read/stars/'+last);
  else render()
 }
 sync();notice(i<0?'本棚に追加しました':'本棚から外しました')
}
const plain=t=>t.replace(/\[.*?\]/g,'');
const ruby=t=>t.replace(/([一-龯々]+)\[([^\]]+)\]/g,'<ruby>$1<rt>$2</rt></ruby>');
const bare=t=>plain(t).replace(/[。、「」…？]/g,'');
const wordIndex=Object.fromEntries(words.map((w,i)=>[plain(w[0]),i]));
const particles={'には':'場所や時を話題にする。','しか':'否定の形と一緒に使い、範囲を限る。','から':'起点や理由を示す。','は':'話題を示す。「わ」と読む。','も':'追加や強調を表す。','が':'主語や、好きなものなどを示す。','を':'動作の対象や通る場所を示す。「お」と読む。','で':'場所や手段を示す。','に':'時刻、相手、目的などを示す。','へ':'行く方向を示す。「え」と読む。','の':'後ろの言葉を説明する。','と':'一緒に行動する相手や、引用の内容などを示す。'};
function particle(t,r){
 const clean=r.trim().toLowerCase().replace(/[,.?!…]+$/,'');
 const tail=bare(t).replace(/[！]+$/,'');
 for(const p of Object.keys(particles)){
  const reading={'には':'ni wa','しか':'shika','から':'kara','は':'wa','も':'mo','が':'ga','を':'o','で':'de','に':'ni','へ':'e','の':'no','と':'to'}[p];
  if(!['こんなに','そんなに','一緒に','特に','本当に','急に','絶対に','簡単に','不思議に'].includes(tail)&&tail.endsWith(p)&&clean.endsWith(' '+reading))return p
 }
 return ''
}
function jp(id){
 const [, ,text,ro]=set[id],rom=ro.split('/');
 return text.split('/').map((t,i,all)=>{
  const end=particle(t,rom[i]);
  const role=/^(は|も|が)$/.test(end)?'topic':end==='を'?'object':/^(で|に|には|から|へ)$/.test(end)?'mod':i===all.length-1?'pred':'';
  let marked=ruby(t);
  if(end)marked=marked.replace(new RegExp(end+'(?=[。？、！]*$)'),'<span class="part">'+end+'</span>');
  return `<button class="seg ${role}" onclick="explain('${id}',${i})">${marked}</button>`
 }).join('')
}
function explain(id,i){
 const [, ,text,ro,cn,note]=set[id],chunks=text.split('/'),t=chunks[i],r=ro.split('/')[i];
 const end=particle(t,r),stem=bare(t).replace(/[！]/g,'').slice(0,end?-end.length:undefined);
 const base={'来ました':'来る','来た':'来る','見えた':'見える','会いました':'会う','書きます':'書く','迎え':'迎える','握っていたんだろう':'握る','思い出せるでしょう':'思い出す','忘れないでくださいね':'忘れる','覚えている':'覚える','待っているのに':'待つ','揺れた':'揺れる'}[stem]||stem.replace(/(でした|ですか|です)$/,'');
 const w=wordIndex[base];
 openPanel(`<h2>${ruby(t)}</h2><em class="roma">${r}</em>
 ${w!==undefined?wordInfo(w)+star('w'+w):''}
 ${end?'<p><b>'+end+'</b>　'+particles[end]+'</p>':''}
 <hr><p class="parse">${chunks.map((part,j)=>`<span class="${i===j?'selected':''}">${ruby(part)}</span>`).join(' / ')}</p>
 <div class="roma">${ro}</div><div class="cn" lang="zh-CN">${cn}</div>
 ${note?'<p>'+note+'</p>':''}${sound(id)}${star(id)}${controls('roma cn')}`);sync()
}
const people={m:'陳夏',a:'葵',r:'蓮',n:'',b:'車内'};
function line(id,who=''){
 const [,,text,ro,cn,note]=set[id];
 return `<article class="line" data-line="${id}"><div class="row"><div class="jp" lang="ja">${who?'<small>'+who+'</small>':''}${jp(id)}</div><div class="actions">${sound(id)}${star(id)}</div></div>
 <div class="roma">${ro.replaceAll('/','<span class="slash">/</span>')}</div><div class="cn" lang="zh-CN">${cn}</div>
 ${note&&!main.classList.contains('novel')?'<details><summary>読み方のヒント</summary>'+note+'</details>':''}</article>`
}
const listenButton=ids=>`<button class="mini" data-list="${ids}" onclick="listen('${ids}')">▷ 続けて聞く</button>`;
function group(title,ids,speakers=false){
 return `<section class="passage"><div class="row group"><h2>${title}</h2>${listenButton(ids)}</div>`+
 ids.split(' ').map(id=>line(id,speakers?people[set[id][1]]:'')).join('')+'</section>'
}

const next=(hash,t)=>`<a class="cta" href="#${hash}">${t}　→</a>`;
const start=(tag,title,desc)=>`<div class="eyebrow">${tag}</div><h1>${title}</h1><p class="lead">${desc}</p>`;
const picture=(pic,alt)=>`<img class="wide" src="art/${pic}.webp" alt="${alt}">`;
function cards(list){return '<div class="cards">'+list.map(([url,pic,t,sub,tag])=>`<a href="#${url}"><div><img loading="lazy" src="art/${pic}.webp" alt=""></div><small>${tag}</small><h3>${t} <span>↗</span></h3><p>${sub}</p></a>`).join('')+'</div>'}
const stories=[['story','august','誰も覚えていない','駅の時計を見た。もう四十分も待っているのに、葵はまだ来ない。','序章　/　8月16日'],['lesson','april','君と出会った春','長いトンネルを抜けると、急に車内が明るくなった。','第一課　/　4月7日']];
function home(){
 return `<section class="hero"><div class="heroText"><div class="issue">青凪町　 /　 夏の特別号　　 VOL. 01</div>
 <h1><ruby>海<rt>うみ</rt></ruby>が<ruby>見<rt>み</rt></ruby>えた。</h1>
 <div class="roma">Umi ga mieta.</div><div class="cn" lang="zh-CN">看见海了。</div>
 <div class="heroButtons">${next(db.last||'story',db.last?'続きを読む':'序章を読む')}${sound('sea')}</div></div></section>
 <section class="edition"><div class="row"><div><small>連載小説　 /　 N5 → N4</small><h2>世界が君を忘れても</h2></div><a href="#course">目次 →</a></div>${cards(stories)}</section>
 <section class="edition"><small>ことばの窓</small><h2>夏の音</h2>${cards([['summer','wind','軒下の風鈴','風が吹くと、どんな音がする？','一語一景'],['summer-night','night','車窓の花火','「見える」と「聞こえる」を使ってみよう。','音楽手帖']])}</section>`
}
const tabs=['海が見えた','オレンジ色の鞄','名前の書き方','文法と表現'],routeNames=['lesson','patterns','diary','grammar'];
const scenesMeta={
 pro:['序章','誰も覚えていない','誰也不记得她','八月十六日　午前八時四十分','august',['四十分','一本の電話','灯台の前で','最初のページ']],
 train:['第一課　君と出会った春','海が見えた','看见海了','四月七日　午後二時十五分','bay',['車窓から','次は、青凪町']],
 bag:['第一課　君と出会った春','オレンジ色の鞄','橙色的挎包','四月七日　青凪町駅','april',['改札の向こう','東京と比べて']],
 ink:['第一課　君と出会った春','名前の書き方','名字的写法','四月七日　青凪町駅','april',['夏休みの「夏」','青い字','約束']],
 grammar:['第一課　君と出会った春','文法と表現','语法与表达','本文から学ぶ六つの表現','wind',[]]
};
function lesson(key){
 const [tag,title,cn,date,pic,heads]=scenesMeta[key];
 const i=['pro','train','bag','ink','grammar'].indexOf(key);
 const top=`<div class="chapter"><div><div class="eyebrow">${tag}　/　N5 → N4</div><h1>${title}</h1><div class="cn" lang="zh-CN">${cn}</div><small>${date}</small></div><img src="art/${pic}.webp" alt=""></div>
 ${i?'<div class="tabs">'+tabs.map((t,j)=>`<a class="${i===j+1?'active':''}" href="#${routeNames[j]}">${t}</a>`).join('')+'</div>':''}
 <div class="readingTools">${controls('ruby roma space')}<a href="#read/${key}/0">一文ずつ →</a></div>`;
 if(key==='grammar')return top+grammar();
 return top+blocks[key].map((ids,j)=>group(heads[j],ids,true)).join('')+
 `<div class="links">${next(routeNames[i],i===0?'第一課　君と出会った春':tabs[i])}<a href="#lex">語彙を調べる</a><a href="#course">目次</a></div>`
}
function grammar(){
 const units=[
 ['〜たことがある','過去の経験について話すときに使います。','表示曾经有过某种经历。'],
 ['〜ておく','あとで何かをするために、前もって準備します。','为了以后的事提前做好准备。'],
 ['〜たばかり','あることが終わってから、まだあまり時間がたっていません。','表示刚做完某件事不久。'],
 ['〜のに','予想していたことと、実際に起きたことが違います。','明明……却……，表示实际情况和预想不同。'],
 ['〜ようにする・〜ように','「毎日聞くようにする」は習慣にしたいこと。「忘れないように」は目的、「読めるようになる」は変化を表します。','分别表示有意识地坚持、为了达到某个目的和能力的变化。']
 ];
 return units.map(([t,ja,cn],i)=>`<h3>0${i+1}　${t}</h3><p>${ja}</p><p class="cn">${cn}</p>`+group('例文',(i===2?'bag20 ':i===3?'pro2 ':'')+blocks.grammar[i])).join('')+
 '<h3>06　話し言葉</h3><p>会話の形と、元の形や近い意味の表現を比べてみよう。</p>'+
 grid([['聞いちゃった','聞いてしまった','不小心问了'],['何してるの？','何をしているの？','在干什么呢？'],['分かってる','分かっている','我知道啦'],['行かなきゃ','行かなければならない','我得走了'],['葵って誰？','葵という人は誰ですか。','葵是谁啊？'],['見てみたい','試しに見たい','想亲眼看一看']].map(([a,b,c])=>[a,b+'<span class="cn">'+c+'</span>']))+
 group('今日の一言','grammar19')+
 '<details><summary>復習　自己紹介とあいさつ</summary>'+group('自己紹介',scenes.intro)+group('去年と今','before now')+'</details>'+
 '<div class="links">'+next('shelf','本棚とノート')+'<a href="#forms">活用表</a><a href="#lesson">第一課に戻る</a></div>'
}

function grid(rows){return '<dl>'+rows.map(([a,b])=>'<div><dt>'+a+'</dt><dd lang="ja">'+b+'</dd></div>').join('')+'</dl>'}
function course(){
 let count=0;
 return start('読書案内　 /　N5 → N4','世界が君を忘れても','一日45〜60分が目安です。まずは音声を聞きながら一節ずつ読んでみましょう。')+
 `<a class="menu" href="#story"><b>序章　誰も覚えていない</b><span>八月十六日　→</span></a>
 <h2>第一課　君と出会った春</h2>${tabs.map((t,i)=>`<a class="menu" href="#${routeNames[i]}"><b>0${i+1}　${t}</b><span>${['車内で','駅で','ノートに残る言葉','六つの表現'][i]}　→</span></a>`).join('')}
 <div class="links"><a href="#kana">五十音</a><a href="#forms">活用表</a><a href="#lex">語彙</a><a href="#read/pro/0">一文ずつ読む</a></div>
 <h2>全25課の予定</h2><p>序章と第一課を公開中です。第二課以降は仮題です。</p>`+
 chapters.map(([title,...lessons],i)=>'<section class="plan"><small>第'+(i+1)+'章</small><h3>'+title+'</h3>'+lessons.map(t=>'<span>'+String(++count).padStart(2,'0')+'　'+t+'</span>').join('')+'</section>').join('')
}

function wordInfo(i){
 const [jp,ro,cn,pitch,use]=words[i];
 const [phrase,meaning]=use.split('　');
 return `<div class="word"><b lang="ja">${ruby(jp)}</b> ${pitch?`<span class="pitch">${'⓪①②③④⑤'[Number(pitch)]}</span>`:''} <small>${words[i][6]}</small><div class="roma">${ro}</div> <div class="definition">${words[i][7]}</div><div class="cn">${cn}</div><p><span lang="ja">${ruby(phrase)}</span> <span class="cn">${meaning}</span></p></div>`
}
function word(i){openPanel(wordInfo(i)+star('w'+i)+line(words[i][5]));sync()}
function tile(i){
 const [w,r,c,p]=words[i];
 return `<div class="tile"><button onclick="word(${i})"><b lang="ja">${ruby(w)}</b> <sup class="pitch">${p?'⓪①②③④⑤'[Number(p)]:''}</sup><div class="roma">${r}</div><span class="cn">${c}</span></button>${star('w'+i)}</div>`
}
function lex(){
 return start('序章・第一課　 /　62語','ことばの辞書','言葉を選ぶと、意味や使い方を確認して例文を聞けます。')+`
 <input id="search" aria-label="言葉を探す" placeholder="漢字・かな・ローマ字・中国語" oninput="lookup(this.value)">
 <div class="links">${['生','人','海','会',''].map(x=>`<button class="mini" onclick="lookup('${x}')">${x||'すべて'}</button>`).join('')}<a href="#forms">活用表 →</a></div>
 <small>数字は音が下がる直前の拍。⓪は平板型です。確認できた読みだけに表示しています。</small><div id="tiles"></div>`
}
function lookup(text){
 const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[ァ-ヶ]/g,k=>String.fromCharCode(k.charCodeAt(0)-96)).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
 if($('#search').value!==text)$('#search').value=text;
 $('#tiles').innerHTML=[['物語のことば',32,words.length],['基本のことば',0,25],['あいさつと季節',25,32]].map(([title,a,b])=>{
  const list=words.slice(a,b).map(([w,r,c],j)=>{
   const reading=w.replace(/[一-龯々]+\[([^\]]+)\]/g,'$1');
   return normalize([plain(w),reading,r,c].join(' ')).includes(normalize(text))?tile(j+a):''
  }).join('');
  return list?'<h2>'+title+'</h2><div class="tiles">'+list+'</div>':''
 }).join('')||'<p>見つかりません。「海」や「学生」で探してみてください。</p>';sync()
}
function shelf(){
 const ws=db.stars.filter(k=>/^w\d+$/.test(k)),ids=db.stars.filter(k=>set[k]);
 return start('本棚　 /　このブラウザに保存','しおりとノート',ws.length+'語　 /　'+ids.length+'文')+
 (db.last?next(db.last,'続きを読む'):'')+
 (ws.length?'<h2>言葉</h2><div class="tiles">'+ws.map(w=>tile(Number(w.slice(1)))).join('')+'</div>':'')+
 (ids.length?'<div class="links">'+next('read/stars/0','一文ずつ読む')+'</div>'+group('本棚の文',ids.join(' ')):'')+
 (!db.stars.length?'<p>本文や辞書のしおりを押すと、ここに言葉や文が並びます。</p>':'')+
 '<h2>自分のノート</h2><textarea id="journal" aria-label="ノート" placeholder="好きなせりふや感想を書いてみよう。"></textarea><small>このブラウザに自動保存</small>'
}
const formData=[
 ['会う','会う','会う 会わない 会った 会わなかった 会います 会いません 会いました 会いませんでした','station'],
 ['書く','書く','書く 書かない 書いた 書かなかった 書きます 書きません 書きました 書きませんでした','write'],
 ['来る','来る','来[く]る 来[こ]ない 来[き]た 来[こ]なかった 来[き]ます 来[き]ません 来[き]ました 来[き]ませんでした','from'],
 ['見える','見える','見える 見えない 見えた 見えなかった 見えます 見えません 見えました 見えませんでした','sea'],
 ['学生','学生','学生だ 学生じゃない 学生だった 学生じゃなかった 学生です 学生じゃありません 学生でした 学生じゃありませんでした','stu'],
 ['好き','好き','好きだ 好きじゃない 好きだった 好きじゃなかった 好きです 好きじゃありません 好きでした 好きじゃありませんでした','photo'],
 ['いい','いい','いい よくない よかった よくなかった いいです よくないです よかったです よくなかったです','day']
];
function forms(){
 return start('第一課　 /　文法','活用表','普通体と丁寧体を比べてみよう。非過去形は、今の状態や習慣、未来のことにも使います。')+
 '<div class="links"><select aria-label="言葉を選ぶ" id="base" onchange="conjugate()">'+formData.map(([w,c],i)=>`<option value="${i}">${w}</option>`).join('')+'</select><select id="tone" aria-label="文体を選ぶ" onchange="conjugate()"><option value="4">丁寧体</option><option value="0">普通体</option></select></div><section id="forms"></section>'+next('grammar','文法と表現へ')
}
function conjugate(){
 const [w,,data,example]=formData[Number($('#base').value)],offset=Number($('#tone').value);
 const entries=data.split(' ').slice(offset,offset+4).map(t=>ruby(t.replace(/^(会|書|見|学生|好)/,s=>s+'['+({'会':'あ','書':'か','見':'み','学生':'がくせい','いい':'す'})[s]+']')));
 $('#forms').innerHTML=grid(['非過去・肯定','非過去・否定','過去・肯定','過去・否定'].map((t,i)=>[t,entries[i]]))+
 '<p>'+({'来る':'「来」は形によって読み方が変わります。くる、こない、きた。','いい':'「いい」の活用は「よい」と同じです。','好き':'「好き」はな形容詞。名詞と似た変化をします。','学生':'「学生」は名詞です。後ろの形が変わります。'}[w]||'語尾に注目して、肯定と否定の形を比べてみよう。')+'</p><h2>例文を聞く</h2>'+line(example);
 sync()
}
function guide(){
 return start('基礎　 /　発音','五十音','左がひらがな、右がカタカナです。ローマ字は下のボタンで切り替えられます。')+controls('roma')+
 '<div class="kana">'+kana.map(([h,k,r])=>r.split(' ').map((s,i)=>s==='-'?'<div></div>':`<div lang="ja">${h[i]} ${k[i]}<small class="roma">${s}</small></div>`).join('')).join('')+'</div>'+
 '<h2>似ている文字を一緒に読む</h2>'+grid([['損失','ソンシツ<span class="roma">　sonshitsu</span>'],['我々','われわれ<span class="roma">　wareware</span>'],['滑り','ぬめり<span class="roma">　numeri</span>'],['ワッフル','ワッフル<span class="roma">　waffuru</span>']])+
 '<p>シとンは下から上へ、ツとソは上から下へ長い線を書きます。</p><p>ワ・ッ・フ・ルは四拍。「留学生」の「りゅ」は一拍、続く「う」も一拍です。</p>'+line('me')+next('lesson','第一課へ')
}
const focusTitles={pro:'序章',train:'海が見えた',bag:'オレンジ色の鞄',ink:'名前の書き方',grammar:'文法と表現',intro:'自己紹介',call:'電話',platform:'駅の会話',chunks:'言い換え',diary:'短い日記',seaside:'海辺',stars:'本棚の文'};
let focusGroup='',focusIds=[],focusIndex=0;
function read(key,n){
 if(!Object.hasOwn(focusTitles,key))key='intro';
 focusGroup=key;focusIds=key==='stars'?db.stars.filter(id=>Object.hasOwn(set,id)):scenes[key].split(' ');
 if(!focusIds.length)return '<p>本棚に文がありません。</p>'+next('shelf','本棚へ戻る');
 focusIndex=Math.min(focusIds.length-1,Math.max(0,Number.parseInt(n)||0));
 const id=focusIds[focusIndex];
 return `<div class="row"><span class="eyebrow">${focusTitles[key]}　${focusIndex+1} / ${focusIds.length}</span><a href="#${({pro:'story',bag:'patterns',ink:'diary',grammar:'grammar',stars:'shelf',call:'story',diary:'diary',chunks:'patterns',seaside:'summer'})[key]||'lesson'}">戻る ×</a></div>
 <div class="reader">${line(id)}</div>
 <div class="turn"><button onclick="step(-1)">← 前へ</button><button id="repeat" aria-pressed="${repeat}" onclick="loop()">リピート</button><button onclick="step(1)">次へ →</button></div>
 ${controls('ruby roma cn color space')}<p class="hint">← → 移動　スペース 再生・停止　R ローマ字　T 訳　F ふりがな</p>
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
 return (night?start('音楽手帖　 /　花火','車窓の花火','窓の向こうに花火が見える。電車の中まで音は届くだろうか。')+picture('night','車窓の向こうの花火')+
 '<h2><ruby>花火<rt>はなび</rt></ruby></h2><p>「花」は「はな」。「火」はここでは「び」と読みます。</p>'+line('fire')+
 '<p>目に入るものは「見える」、耳に入る音は「聞こえる」。</p>'+line('wind'):
 start('一語一景　 /　風鈴','軒下の風鈴','絵を見てから、目を閉じて聞いてみよう。')+picture('wind','金魚の絵が描かれた風鈴')+
 '<h2><ruby>風鈴<rt>ふうりん</rt></ruby></h2><p>風が吹くと短冊が揺れる。「ふ・う・り・ん」と、四拍で読んでみよう。</p>'+line('wind')+
 '<p>風鈴の音、波の音、雨の音。窓を開けると、何が聞こえますか。</p>'+line('summer2'))+
 '<div class="links">'+next('read/seaside/0','一文ずつ読む')+`<a href="#${night?'summer':'summer-night'}">${night?'軒下の風鈴':'車窓の花火'} ↗</a></div>`
}
function about(){
 return start('言の葉　 /　使い方','物語を読む','青凪町と登場人物は架空のものです。')+
 '<h2>本文と音声</h2><p>本文の言葉を押すと、文の区切りや読み方を確認できます。スピーカーを押すと日本語の合成音声が流れます。辞書の数字は UniDic を参考にした東京式アクセントです。</p><p>「一文ずつ」では矢印キーで前後に移動できます。何度も聞きたい文は「リピート」、あとでもう一度読みたい文はしおりを押してください。</p><h2>記録について</h2><p>設定、最後に読んだ節、しおり、ノートはこのブラウザに保存されます。ほかの端末には同期されません。サイトのデータを消すと記録も消えます。</p>'+next('course','目次へ')
}
const routes={home,story:()=>lesson('pro'),course,lesson:()=>lesson('train'),patterns:()=>lesson('bag'),diary:()=>lesson('ink'),grammar:()=>lesson('grammar'),lex,shelf,kana:guide,forms,about,summer:()=>feature(false),'summer-night':()=>feature(true),read};

function render(){
 if(panel.open)panel.close();
 stop();
 const [path,key,n]=location.hash.slice(1).split('/');
 const page=Object.hasOwn(routes,path)?path:'home';
 if(page!=='read'){focusGroup='';repeat=false}
 if(['story',...routeNames].includes(page)){db.last=page;save()}
 const nav=({lesson:'course',patterns:'course',diary:'course',grammar:'course',kana:'course',forms:'lex'})[page]||page;
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.hash==='#'+nav));
 main.className=page==='home'?'front':page==='lex'?'content dictionary':['story',...routeNames].includes(page)?'content novel':'content';
 main.innerHTML=routes[page](key,n);
 if(page==='forms')conjugate();
 if(page==='lex')lookup('');
 if(page==='shelf'){
  $('#journal').value=db.journal;
  $('#journal').oninput=e=>{db.journal=e.target.value;save()}
 }
 document.title='言の葉　/　'+(page==='home'?'青凪町で読む日本語':page==='read'?'一文ずつ読む':$('main h1').textContent);
 apply();sync();window.scrollTo(0,0);
 if(repeat&&focusGroup&&focusIds.length)playNow(focusIds[focusIndex])
}
window.addEventListener('hashchange',render);
render();
