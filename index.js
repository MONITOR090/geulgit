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
 </style>
 <button hidden id="pop">✧ 발췌하기</button>
 <dialog aria-label="글깃 발췌 카드">
 <header>글깃 · 발췌 카드<button aria-label="닫기">✕</button></header>
 <canvas></canvas>
 <div id="privacy">
 <label>페르소나 이름<select id="mask"><option value="show">안 가리기</option><option value="hide">가리기</option></select></label>
 <div id="maskOptions" hidden>
 <input id="aliases" aria-label="추가로 가릴 이름" placeholder="추가로 가릴 이름 (쉼표로 구분)" autocomplete="off" spellcheck="false">
 <div id="count" role="status"></div>
 </div></div><div role="alert"></div>
 <section>
 <select aria-label="테마"><option>달빛 호수</option><option>복숭아빛 노을</option><option>안개 숲</option><option>오래된 편지</option><option>벚꽃 편지</option><option>한밤의 은하</option><option>민트 소다</option><option>흑백 필름</option></select>
 <select aria-label="글꼴"><option>명조</option><option>고딕</option><option>나눔명조</option><option>고운돋움</option><option>개구쟁이</option><option>검은고딕</option></select>
 <select aria-label="정렬"><option>가운데 정렬</option><option>왼쪽 정렬</option></select>
 <select aria-label="비율"><option>자동 높이</option><option>정사각형</option><option>세로 4 × 5</option></select>
 <select aria-label="배경"><option>테마 그림</option><option>그라데이션</option><option>단색</option><option>모눈종이</option></select>
 <label>글자색<input id="textColor" type="color" value="#ffefe1"></label>
 <label>배경색<input id="paper" type="color" value="#111932"></label>
 <button id="reset">테마색 복원</button>
 </section>
 <footer>글자 크기<input aria-label="글자 크기" type="range" min="20" max="120" value="48" style="flex:1"><input aria-label="크기 숫자" type="number" min="20" max="120" value="48">px</footer>
 <footer><button>PNG 저장</button></footer></dialog>`;
 const find=s=>ui.querySelector(s);
 const pop=find('#pop'), dialog=find('dialog'), canvas=find('canvas'), save=find('footer button');
 const [theme,font,align,ratio]=ui.querySelectorAll('section select');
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
  dialog.showModal();
  draw();
 };
 find('header button').onclick=()=>dialog.close();
 dialog.onclose=()=>{quote=persona=aliases.value='';canvas.width=1};
 const range=find('[type=range]'), number=find('[type=number]');
 const color=find('#textColor'), paper=find('#paper'), background=find('[aria-label="배경"]');
 const files=['nanummyeongjo-NanumMyeongjo','gowundodum-GowunDodum','gaegu-Gaegu','blackhansans-BlackHanSans'];
 const loaded=new Map();
 function resetColors(){
  const palette=palettes[theme.selectedIndex];
  paper.value=palette[0];
  color.value=palette[3];
 }
 find('#reset').onclick=()=>{resetColors();draw()};
 dialog.oninput=e=>{
  if(e.target===theme) resetColors();
  if(e.target===range) number.value=range.value;
  if(e.target===number && number.value) range.value=number.value;
  draw();
 };
 number.onchange=()=>{number.value=range.value};
 number.onblur=number.onchange;
 const palettes=[
  ['#111932','#46457b','#cd94a2','#ffefe1','#191d41'],
  ['#ffccc6','#ffdfce','#f3ad98','#602f42','#b45461'],
  ['#bad8cd','#e0ede0','#94babb','#143f41','#225455'],
  ['#ead7b6','#fff5df','#e3be93','#583c2a','#975936'],
  ['#fff2f4','#fce0e9','#efb6cd','#652548','#b96481'],
  ['#0b1028','#251849','#63356c','#f9e8ff','#bc9aff'],
  ['#d3fff0','#bfebef','#79d0dc','#114d58','#39859b'],
  ['#191919','#323232','#151515','#faf5ed','#ffffff']
 ];
 function draw(){
  const content=cardText();
  canvas.width=1;
  if(mask.value==='hide' && !persona && !aliases.value.split(',').some(n=>n.trim())){
   canvas.style.display='none';
   save.disabled=true;
   find('[role=alert]').textContent='';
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
  const face=size+'px '+(file?family+',sans-serif':font.selectedIndex?'system-ui,sans-serif':'"Nanum Myeongjo","AppleMyungjo","Noto Serif CJK KR",Batang,serif');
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
  const need=Math.ceil(440+step*lines.length);
  const h=[Math.max(800,need),1080,1350][ratio.selectedIndex];
  save.disabled=h<need || h>8000;
  find('[role=alert]').textContent=save.disabled?'글자를 줄이거나 자동 높이를 선택해 주세요. 긴 글은 나눠서 발췌해 주세요.':'';
  canvas.style.display=save.disabled?'none':'block';
  if(save.disabled)return;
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
  lines.forEach((line,i)=>ctx.fillText(line,align.selectedIndex?110:540,h/2+12+(i-(lines.length-1)/2)*step));
 }
 save.onclick=()=>{
  const a=document.createElement('a');
  a.download='geulgit-'+Date.now()+'.png';
  a.href=canvas.toDataURL();a.click();
 };
})();
