(() => {
 if(document.getElementById('geulgit-root')) return;
 const host=document.createElement('div');
 host.id='geulgit-root';
 document.body.append(host);
 const ui=host.attachShadow({mode:'open'});
 ui.innerHTML=`<style>
 button,select,dialog{font:15px/1.5 system-ui;color:#332d40;border:none;border-radius:12px}
 button,select{cursor:pointer;padding:10px;background:#eeeaf4}
 button{background:#503778;color:white;font-weight:bold}
 button:hover{background:#69499b}
 #pop{position:fixed;z-index:2147483646;padding:9px 16px;box-shadow:0 4px 18px #13083140}
 dialog{background:#fcfaff;padding:20px;width:min(440px,84vw);max-height:84dvh;overflow:auto;color-scheme:light}
 dialog::backdrop{background:#131021a8}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:10px}
 header{font-weight:bold;font-size:18px}
 header button{background:none;color:inherit;padding:4px 10px}
 header button:hover{background:#eeeaf4}
 canvas{display:block;width:100%;max-height:36dvh;object-fit:contain;margin:14px auto}
 section{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 select{width:100%;min-width:0}
 label{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:14px}
 #mask{width:48%}
 #aliases{box-sizing:border-box;width:100%;margin:5px 0;padding:6px;text-align:left}
 #privacy{margin-bottom:10px;color:#604f71;font-size:13px}
 input:not([type=range]){width:58px;height:36px;border:1px solid #ddd5ed;border-radius:8px;background:white;color:#332d40;font-size:16px;text-align:center}
 input[type=range]{min-width:40px;accent-color:#503778;width:100%;margin:14px 0}
 footer button{flex:1}
 button:disabled{opacity:.45}
 dialog[open]{display:flex;flex-direction:column;max-height:92dvh;box-sizing:border-box;width:min(480px,96vw);padding:14px;overflow:hidden}
 #settings{overflow:auto;overscroll-behavior:contain;min-height:0;padding:4px}
 #preview{flex:none;max-height:29dvh;margin:6px auto}
 #nav,#rgb{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:13px}
 [hidden]{display:none!important}
 #nav button,#done,#reset,.tone{background:#eeeaf4;color:#473c59;padding:8px}
 .tone{display:flex;align-items:center;justify-content:space-between}
 .tone:after{content:"";background:var(--tone);width:32px;height:24px;border:1px solid #0002;border-radius:7px}
 #swatches{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-top:8px}
 #swatches button{height:32px;border:1px solid #0001;border-radius:8px}
 #chart{object-fit:fill;height:100px;touch-action:pan-y pinch-zoom;user-select:none;cursor:crosshair;border-radius:10px;margin:8px 0}
 #rgb input{width:48px;box-sizing:border-box}
 #picker{padding:6px 0}
 #save{width:100%;margin-top:6px}
 #device{grid-column:1/-1;font-size:13px;background:#f1edf6;border-radius:10px;padding:9px}
 #device button{font-size:14px;padding:8px}
 #device footer{gap:5px;margin:6px 0}
 #device input{flex:1;min-width:0;text-align:left;padding:0 8px}
 #device select{background:white}
 #deviceStatus{overflow-wrap:anywhere}
 </style>
 <button hidden id="pop">✧ 발췌하기</button>
 <dialog aria-label="글깃 발췌 카드">
 <header>글깃 · 발췌 카드<button aria-label="닫기">✕</button></header>
 <canvas id="preview"></canvas>
 <div id="nav" hidden><button id="prev">이전</button><span aria-live="polite"></span><button id="next">다음</button></div>
 <div role="alert"></div><div id="settings">
 <div id="privacy">
 <label>페르소나 이름<select id="mask"><option value="show">안 가리기</option><option value="hide">가리기</option></select></label>
 <div id="maskOptions" hidden>
 <input id="aliases" aria-label="추가로 가릴 이름" placeholder="추가로 가릴 이름 (쉼표로 구분)" autocomplete="off" spellcheck="false">
 <div id="count" role="status"></div>
 </div></div>
 <section>
 <select aria-label="테마"><option>달빛 호수</option><option>복숭아빛 노을</option><option>안개 숲</option><option>오래된 편지</option><option>벚꽃 편지</option><option>한밤의 은하</option><option>민트 소다</option><option>흑백 필름</option></select>
 <select aria-label="글꼴"><option>명조</option><option>고딕</option><option>나눔명조</option><option>고운돋움</option><option>고운바탕</option><option>나눔고딕</option><option value="device">내 기기 글꼴</option></select>
 <div id="device" hidden>
 <footer><button id="listFonts">설치 글꼴 목록</button><button id="chooseFile">글꼴 파일 열기</button></footer>
 <input hidden type="file" id="fontFile" accept=".ttf,.otf,.woff,.woff2">
 <select hidden id="installed" aria-label="설치된 글꼴"></select>
 <footer><input id="fontName" aria-label="설치 글꼴 이름" placeholder="설치 글꼴 이름 입력"><button id="applyFont">적용</button></footer>
 <div role="status" id="deviceStatus"></div>
 </div>
 <select aria-label="정렬"><option>가운데 정렬</option><option>왼쪽 정렬</option></select>
 <select aria-label="비율"><option>자동 높이</option><option>정사각형</option><option>세로 4 × 5</option></select>
 <select aria-label="배경"><option>테마 그림</option><option>그라데이션</option><option>단색</option><option>모눈종이</option></select>
 <button id="reset">테마색 복원</button>
 <button class="tone" id="textColor" value="#383854">글자색</button>
 <button class="tone" id="paper" value="#c6d5ed">배경색</button>
 </section>
 <div id="picker" hidden>
 <footer><strong id="toneName"></strong><button id="done">완료</button></footer>
 <div id="swatches"></div>
 <canvas width="360" height="100" id="chart" aria-label="색상표"></canvas>
 <div id="rgb"></div>
 </div>
 <footer>글자 크기<input aria-label="글자 크기" type="range" min="20" max="120" value="48" style="flex:1"><input aria-label="크기 숫자" type="number" min="20" max="120" value="48">px</footer>
 </div><button id="save">PNG 저장</button></dialog>`;
 const find=s=>ui.querySelector(s);
 const pop=find('#pop'), dialog=find('dialog'), canvas=find('canvas'), save=find('#save');
 const [theme,font,align,ratio]=ui.querySelectorAll('section > select');
 let quote='', persona='';
 const mask=find('#mask'), aliases=find('#aliases'), options=find('#maskOptions');
 const preference='geulgit.hidePersona';
 try{if(localStorage.getItem(preference)==='hide') mask.value='hide'}catch{}
 mask.onchange=()=>{try{localStorage.setItem(preference,mask.value)}catch{}};
 function cardText(){
  options.hidden=mask.value==='show';
  if(mask.value==='show') return quote;
  const names=[persona,...aliases.value.split(',')]
   .map(n=>n.trim().normalize()).filter(Boolean).sort((a,b)=>b.length-a.length);
  const patterns=names.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  const macro=/\{\{\s*user\s*\}\}|\{\s*user\s*\}/i;
  const matcher=new RegExp([macro.source,...patterns].join('|'),'giu');
  let count=0;
  const result=quote.normalize().replace(matcher,()=>{count++;return '○○'});
  find('#count').textContent=(persona?'':'자동 인식 실패 · 이름을 입력해 주세요. ')+
   (count?count+'곳 가림 · 별명도 확인해 주세요.':'일치하는 이름이 없어요.');
  return result;
 }
 function selection(){
  const s=window.getSelection();
  if(!s?.rangeCount || s.isCollapsed) return;
  const r=s.getRangeAt(0);
  const body=n=>(n.parentElement && (n.nodeType===1?n:n.parentElement).closest('#chat .mes_text'));
  const box=body(r.startContainer);
  if(!box || box!==body(r.endContainer)) return;
  const value=s.toString().trim();
  if(value) return {value,rect:r.getBoundingClientRect()};
 }
 function update(){
  const part=!dialog.open && selection();
  pop.hidden=!part;
  if(!part) return;
  const r=part.rect;
  pop.style.left=Math.max(6,Math.min(innerWidth-pop.offsetWidth-6,r.right-pop.offsetWidth))+'px';
  pop.style.top=Math.max(6,Math.min(innerHeight-pop.offsetHeight-6,r.bottom+56<innerHeight?r.bottom+10:r.top-pop.offsetHeight-10))+'px';
 }
 document.addEventListener('selectionchange',update);
 document.addEventListener('scroll',()=>pop.hidden=true,true);
 document.addEventListener('pointerup',()=>requestAnimationFrame(update));
 pop.onpointerdown=e=>e.preventDefault();
 pop.onmousedown=e=>e.preventDefault();
 pop.onclick=()=>{
  const part=selection();
  if(!part)return;
  quote=part.value;
  persona=window.SillyTavern?.getContext?.()?.name1?.trim() || '';
  pop.hidden=true;
  window.getSelection().removeAllRanges();
  page=0;
  picker.hidden=true;
  dialog.showModal();
  find('#settings').scrollTop=0;
  draw();
 };
 find('header button').onclick=()=>dialog.close();
 dialog.onclose=()=>{quote=persona=aliases.value='';canvas.width=1};
 const range=find('[type=range]'), number=find('[aria-label="크기 숫자"]');
 const color=find('#textColor'), paper=find('#paper'), background=find('[aria-label="배경"]');
 const files=['nanummyeongjo-NanumMyeongjo','gowundodum-GowunDodum','gowunbatang-GowunBatang','nanumgothic-NanumGothic'];
 const loaded=new Map();
 function resetColors(){
  const palette=palettes[theme.selectedIndex];
  paper.value=palette[0];
  color.value=palette[3];
 }
 find('#reset').onclick=()=>{resetColors();draw()};
 const device=find('#device'), status=find('#deviceStatus'), installed=find('#installed');
 const upload=find('#fontFile'), nameInput=find('#fontName'), listButton=find('#listFonts');
 listButton.hidden=!window.queryLocalFonts;
 status.textContent=listButton.hidden?'목록을 지원하지 않는 브라우저예요. 이름을 입력하거나 파일을 선택하세요.':'원하는 글꼴을 선택하세요.';
 let custom=null, requestId=0, pending=false;
 async function useFont(label,source){
  const id=++requestId;
  pending=true;
  status.textContent='글꼴 불러오는 중…';
  save.disabled=true;
  try{
   const data=await source();
   const next=await new FontFace('GeulgitUser'+id,data).load();
   if(id!==requestId)return;
   if(custom)document.fonts.delete(custom);
   custom=next;
   document.fonts.add(custom);
   status.textContent='적용됨 · '+label;
   page=0;
  }catch{
   if(id!==requestId)return;
   status.textContent='적용 실패 · 이름을 확인하거나 다른 글꼴 파일을 선택하세요.';
   if(custom)document.fonts.delete(custom);
   custom=null;
  }
  pending=false;
  if(dialog.open && font.value==='device')draw();
 }
 listButton.onclick=async()=>{
  try{
   const fonts=await window.queryLocalFonts();
   if(!fonts.length)throw Error();
   installed.replaceChildren(new Option('글꼴 선택',''));
   for(const item of fonts.sort((a,b)=>a.fullName.localeCompare(b.fullName,'ko'))){
    installed.add(new Option(item.fullName,item.postscriptName));
   }
   installed.hidden=false;
   installed.onchange=()=>{
    const item=fonts.find(f=>f.postscriptName===installed.value);
    if(item)useFont(item.fullName,async()=> (await item.blob()).arrayBuffer());
   };
  }catch{status.textContent='목록을 열 수 없어요. 글꼴 파일을 선택하거나 이름을 입력하세요.'}
 };
 find('#chooseFile').onclick=()=>upload.click();
 upload.onchange=()=>{
  const file=upload.files[0];
  if(file)useFont(file.name,()=>file.arrayBuffer());
  upload.value='';
 };
 find('#applyFont').onclick=()=>{
  const name=nameInput.value.trim();
  if(name)useFont(name,()=> 'local('+CSS.escape(name)+')');
 };
 nameInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find('#applyFont').click()}};
 dialog.oninput=e=>{
  if(device.contains(e.target))return;
  if([theme,font,ratio,number,range,mask,aliases].includes(e.target)) page=0;
  if(e.target===theme) resetColors();
  if(e.target===range) number.value=range.value;
  if(e.target===number && number.value) range.value=number.value;
  draw();
 };
 number.onchange=()=>{number.value=range.value};
 number.onblur=number.onchange;
 const palettes=[
  ['#c6d5ed','#e6dff3','#efcad5','#383854','#767caa'],
  ['#ffccc6','#ffdfce','#f3ad98','#602f42','#b45461'],
  ['#bad8cd','#e0ede0','#94babb','#143f41','#225455'],
  ['#ead7b6','#fff5df','#e3be93','#583c2a','#975936'],
  ['#fff2f4','#fce0e9','#efb6cd','#652548','#b96481'],
  ['#0b1028','#251849','#63356c','#f9e8ff','#bc9aff'],
  ['#d3fff0','#bfebef','#79d0dc','#114d58','#39859b'],
  ['#191919','#323232','#151515','#faf5ed','#ffffff']
 ];
 let page=0, active=color;
 const nav=find('#nav'), picker=find('#picker'), chart=find('#chart');
 find('#prev').onclick=()=>{page--;draw()};
 find('#next').onclick=()=>{page++;draw()};
 const paint=chart.getContext('2d',{willReadFrequently:true});
 for(let x=0;x<360;x++){
  const strip=paint.createLinearGradient(0,0,0,100);
  strip.addColorStop(0,'white');
  strip.addColorStop(.42,'hsl('+x+' 58% 78%)');
  strip.addColorStop(.76,'hsl('+x+' 36% 36%)');
  strip.addColorStop(1,'black');
  paint.fillStyle=strip;
  paint.fillRect(x,0,1,100);
 }
 const channels=Array.from('RGB',letter=>{
  const label=document.createElement('label'), field=document.createElement('input');
  label.textContent=letter;
  Object.assign(field,{type:'number',min:0,max:255,inputMode:'numeric'});
  label.append(field);
  find('#rgb').append(label);
  field.oninput=e=>{
   e.stopPropagation();
   if(field.value!=='') applyRGB(channels.map(c=>Number(c.value)),false);
  };
  field.onblur=()=>syncColors();
  return field;
 });
 function syncColors(){
  for(const target of [paper,color]) target.style.setProperty('--tone',target.value);
  find('#toneName').textContent=active.textContent+' · '+active.value.toUpperCase();
  channels.forEach((c,i)=>c.value=parseInt(active.value.slice(1+i*2,3+i*2),16));
 }
 function applyRGB(values,sync=true){
  active.value='#'+values.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  draw(sync);
 }
 for(const target of [paper,color]) target.onclick=()=>{
  active=target;
  picker.hidden=false;
  syncColors();
  picker.scrollIntoView({block:'nearest'});
 };
 find('#done').onclick=()=>{picker.hidden=true;active.focus()};
 for(const hex of ['fff5e6','f6d5c9','f3ccda','e2d7f5','cedff4','c5e5e6','d6e7d9','e7ded3',
                   '594339','864e4a','78435d','554570','394867','28535e','34594f','39363e']){
  const chip=document.createElement('button');
  chip.style.background='#'+hex;
  chip.setAttribute('aria-label','#'+hex);
  chip.onclick=()=>{active.value='#'+hex;draw()};
  find('#swatches').append(chip);
 }
 function sample(e){
  const box=chart.getBoundingClientRect();
  const x=Math.max(0,Math.min(359,Math.floor((e.clientX-box.left)*360/box.width)));
  const y=Math.max(0,Math.min(99,Math.floor((e.clientY-box.top)*100/box.height)));
  applyRGB(Array.from(paint.getImageData(x,y,1,1).data.slice(0,3)));
 }
 // Touch gestures belong to scrolling until a stationary tap ends.
 let tap=null;
 chart.onpointerdown=e=>{
  if(!e.isPrimary || e.button!==0){tap=null;return}
  chart.setPointerCapture(e.pointerId);
  if(e.pointerType==='mouse')sample(e);
  else tap={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp};
 };
 function moved(e){return Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8}
 chart.onpointermove=e=>{
  if(e.pointerType==='mouse' && e.buttons===1 && chart.hasPointerCapture(e.pointerId))sample(e);
  else if(tap && moved(e))tap=null;
 };
 chart.onpointerup=e=>{
  if(tap?.id===e.pointerId && !moved(e) && e.timeStamp-tap.time<500)sample(e);
  tap=null;
 };
 chart.onpointercancel=chart.onlostpointercapture=()=>{tap=null};
 function draw(sync=true){
  if(sync)syncColors();
  else{
   active.style.setProperty('--tone',active.value);
   find('#toneName').textContent=active.textContent+' · '+active.value.toUpperCase();
  }
  nav.hidden=true;

  device.hidden=font.value!=='device';
  const content=cardText();
  canvas.width=1;
  if(mask.value==='hide' && !persona && !aliases.value.split(',').some(n=>n.trim())){
   canvas.style.display='none';
   save.disabled=true;
   find('[role=alert]').textContent='';
   return;
  }
  if(!device.hidden && (!custom || pending)){
   save.disabled=true;
   canvas.style.display='none';
   find('[role=alert]').textContent='기기 글꼴을 선택해 주세요.';
   return;
  }
  const ctx=canvas.getContext('2d');
  const [,mid,end,,hill]=palettes[theme.selectedIndex];
  const top=paper.value, ink=color.value, mode=background.selectedIndex;
  const size=+range.value, step=size*1.72;
  const file=files[font.selectedIndex-2];
  const family='Geulgit'+font.selectedIndex;
  if(file && !loaded.has(file)){
   const url=new URL('./fonts/'+file+'-Regular.ttf',import.meta.url);
   const face=new FontFace(family,'url("'+url.href+'")');
   loaded.set(file,face);
   face.load().then(()=>{
    document.fonts.add(face);
    if(dialog.open && files[font.selectedIndex-2]===file) draw();
   }).catch(()=>{
    loaded.delete(file);
    if(dialog.open && files[font.selectedIndex-2]===file){
     font.selectedIndex=1;
     draw();
     find('[role=alert]').textContent='글꼴을 불러오지 못해 기본 고딕으로 표시했어요.';
    }
   });
  }
  if(file && loaded.get(file).status!=='loaded'){
   save.disabled=true;
   find('[role=alert]').textContent='글꼴 불러오는 중…';
   return;
  }
  const face=size+'px '+(!device.hidden?custom.family+',sans-serif':file?family+',sans-serif':font.selectedIndex?'system-ui,sans-serif':'"Nanum Myeongjo","AppleMyungjo","Noto Serif CJK KR",Batang,serif');
  ctx.font=face;
  const lines=[];
  const segmenter=new Intl.Segmenter('ko');
  for(const paragraph of content.split(/\r?\n/)){
   let line='';
   for(const word of paragraph.match(/\S+|\s+/gu)||[]){
    if(ctx.measureText(line+word).width>860){
     if(line.trim())lines.push(line.trimEnd());
     line=word.trimStart();
    }else line+=word;
    if(ctx.measureText(line).width>860){
     const long=line;line='';
     for(const {segment} of segmenter.segment(long)){
      if(ctx.measureText(line+segment).width>860){lines.push(line);line=''}
      line+=segment;
     }
    }
   }
   lines.push(line.trimEnd());
  }
  const fixed=[0,1080,1350][ratio.selectedIndex];
  const capacity=Math.floor(((fixed||8000)-440)/step);
  const pages=[];
  for(let i=0;i<lines.length;i+=capacity){
   const chunk=lines.slice(i,i+capacity);
   if(chunk.some(line=>line.trim()))pages.push(chunk);
  }
  page=Math.min(Math.max(0,page),pages.length-1);
  const visible=pages[page]||[];
  const h=fixed||Math.max(800,Math.ceil(440+step*visible.length));
  nav.hidden=pages.length<=1;
  find('#prev').disabled=page===0;
  find('#next').disabled=page>=pages.length-1;
  find('#nav span').textContent=(page+1)+' / '+pages.length+'장 · 자동 분할';
  save.textContent=nav.hidden?'PNG 저장':'현재 장 PNG 저장 ('+(page+1)+'/'+pages.length+')';
  save.disabled=false;
  find('[role=alert]').textContent='';
  canvas.style.display='block';
  canvas.width=1080;canvas.height=h;
  const g=ctx.createLinearGradient(0,0,0,h);
  [top,mid,end].forEach((c,i)=>g.addColorStop([0,.68,1][i],c));
  ctx.fillStyle=mode>=2?top:g;ctx.fillRect(0,0,1080,h);
  ctx.fillStyle=ink;ctx.strokeStyle=ink;
  if(mode===3){
   ctx.globalAlpha=.09;
   for(let i=0;i<h+1080;i+=54){
    if(i<h)ctx.fillRect(0,i,1080,2);
    if(i<1080)ctx.fillRect(i,0,2,h);
   }
  }
  if(mode===0 && theme.selectedIndex>=4){
   ctx.save();
   const style=theme.selectedIndex;
   ctx.fillStyle=hill;
   for(let i=0;i<80;i++){
    const x=24+i*317%1032, y=24+i*71%135;
    ctx.save();
    ctx.translate(x,i%2?y:h-y);
    ctx.rotate(i*2.4);
    ctx.globalAlpha=.18+(i%5)*.14;
    ctx.beginPath();
    if(style===4){
     ctx.moveTo(0,16);ctx.bezierCurveTo(-22,-4,-7,-21,0,-12);
     ctx.bezierCurveTo(7,-21,22,-4,0,16);ctx.fill();
    }else if(style===5){
     const r=i%6===0?13:5;
     ctx.scale(r,r);ctx.fill(new Path2D('M0 -1Q.1 -.1 1 0Q.1 .1 0 1Q-.1 .1 -1 0Q-.1 -.1 0 -1'));
    }else if(style===6){
     ctx.lineWidth=2;ctx.strokeStyle=hill;
     ctx.arc(0,0,6+i%23,0,Math.PI*2);ctx.stroke();
     ctx.fillStyle='white';ctx.fillRect(-4,-5,4,4);
    }
    ctx.restore();
   }
   if(style===7){
    for(let x=20;x<1080;x+=52){
     ctx.fillRect(x,25,27,36);ctx.fillRect(x,h-61,27,36);
    }
    ctx.strokeRect(20,88,1040,h-176);
   }
   ctx.restore();
  }else if(mode===0){
  ctx.globalAlpha=.5;ctx.strokeRect(36,36,1008,h-72);
  for(let i=0;i<65;i++){
   const x=65+(i*379)%950,y=62+(i*173)%(h-124);
   if(y>190 && x>95 && x<985)continue;
   ctx.fillRect(x,y,3,3);
  }
  ctx.globalAlpha=1;
  ctx.beginPath();
  ctx.arc(540,146,41,0,Math.PI*2);
  ctx.moveTo(596,131);
  ctx.arc(559,131,37,0,Math.PI*2);
  ctx.save();ctx.clip('evenodd');
  ctx.beginPath();ctx.arc(540,146,41,0,Math.PI*2);ctx.fill();ctx.restore();
  for(const x of [435,582,645]){
   const y=x===582?110:152;
   ctx.fill(new Path2D('M'+x+' '+y+'l4 12 9 4 -9 4 -4 12 -4 -12 -9 -4 9 -4Z'));
  }
  ctx.fillStyle=hill;
  for(let j=0;j<3;j++){
   ctx.globalAlpha=.23+j*.17;
   ctx.beginPath();ctx.moveTo(0,h);
   for(let x=0;x<=1080;x+=4)ctx.lineTo(x,h-122+j*38+30*Math.sin(x/185+j*2)+9*Math.sin(x/61+j));
   ctx.lineTo(1080,h);ctx.fill();
  }
  }
  ctx.fillStyle=ink;ctx.globalAlpha=1;ctx.font=face;
  ctx.textBaseline='middle';ctx.textAlign=align.selectedIndex?'left':'center';
  visible.forEach((line,i)=>ctx.fillText(line,align.selectedIndex?110:540,h/2+12+(i-(visible.length-1)/2)*step));
 }
 save.onclick=()=>{
  const a=document.createElement('a');
  a.download='geulgit-'+Date.now()+'-'+(page+1)+'.png';
  a.href=canvas.toDataURL();a.click();
 };
})();
