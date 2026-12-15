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
 canvas{display:block;width:100%;max-height:45dvh;object-fit:contain;margin:14px auto}
 section{display:grid;grid-template-columns:1fr 1fr;gap:8px}
 select{width:100%;min-width:0}
 input{accent-color:#503778;width:100%;margin:14px 0}
 footer button{flex:1}
 button:disabled{opacity:.45}
 </style>
 <button hidden id="pop">✧ 발췌하기</button>
 <dialog aria-label="글깃 발췌 카드">
 <header>글깃 · 발췌 카드<button aria-label="닫기">✕</button></header>
 <canvas></canvas><div role="alert"></div>
 <section>
 <select aria-label="테마"><option>달빛 호수</option><option>복숭아빛 노을</option><option>안개 숲</option><option>오래된 편지</option></select>
 <select aria-label="글꼴"><option>명조</option><option>고딕</option></select>
 <select aria-label="정렬"><option>가운데 정렬</option><option>왼쪽 정렬</option></select>
 <select aria-label="비율"><option>자동 높이</option><option>정사각형</option><option>세로 4 × 5</option></select>
 </section>
 <footer>작게<input aria-label="글자 크기" type="range" min="30" max="76" value="48" style="flex:1">크게</footer>
 <footer><button>PNG 저장</button></footer></dialog>`;
 const find=s=>ui.querySelector(s);
 const pop=find('#pop'), dialog=find('dialog'), canvas=find('canvas'), save=find('footer button');
 const [theme,font,align,ratio]=ui.querySelectorAll('select');
 let quote='';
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
  pop.hidden=true;
  window.getSelection().removeAllRanges();
  dialog.showModal();
  draw();
 };
 find('header button').onclick=()=>dialog.close();
 dialog.onclose=()=>{quote='';canvas.width=1};
 dialog.oninput=draw;
 const palettes=[
  ['#111932','#46457b','#cd94a2','#ffefe1','#191d41'],
  ['#ffccc6','#ffdfce','#f3ad98','#602f42','#b45461'],
  ['#bad8cd','#e0ede0','#94babb','#143f41','#225455'],
  ['#ead7b6','#fff5df','#e3be93','#583c2a','#975936']
 ];
 function draw(){
  const ctx=canvas.getContext('2d');
  const [top,mid,end,ink,hill]=palettes[theme.selectedIndex];
  const size=+find('input').value, step=size*1.72;
  const face=size+'px '+(font.selectedIndex?'system-ui,sans-serif':'"Nanum Myeongjo","AppleMyungjo","Noto Serif CJK KR",Batang,serif');
  ctx.font=face;
  const lines=[];
  const segmenter=new Intl.Segmenter('ko');
  for(const paragraph of quote.split(/\r?\n/)){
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
  ctx.fillStyle=g;ctx.fillRect(0,0,1080,h);
  ctx.fillStyle=ink;ctx.strokeStyle=ink;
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
