const {pages,copy}=window.portfolio;
const main=document.querySelector('main');
const viewer=document.querySelector('dialog');
const view=document.querySelector('#view');
const status=document.querySelector('#status');
const viewerTitle=document.querySelector('#viewer-title');
let locale='en';
let objectURL;
let request;
let trigger;
const tr=(en,zh)=>locale==='en'?en:zh;
const words=(n,id)=>copy[n][id][locale==='en'?'en':'zh'].trim();
const pictures=(n)=>pages[n-1].images;
const pic=(n,id)=>pictures(n).find(x=>x.id===id);
const esc=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,alt='',eager=false)=>'<img src="'+p.src+'" alt="'+esc(alt)+'" '+(eager?'fetchpriority="high"':'loading="lazy"')+'>';
const enlarge=()=>tr('Enlarge artwork','放大作品');
const thumb=(p,label='')=>'<button class="thumb" data-image="'+p.src+'" aria-label="'+esc(label||enlarge())+'">'+img(p)+(label?'<span>'+esc(label)+'</span>':'')+'</button>';
const grid=(items,cls='')=>'<div class="gallery '+cls+'">'+items.join('')+'</div>';
const section=(id,n,inner,cls='')=>'<section id="'+id+'" class="section '+cls+'"><h2>'+esc(words(n,2))+'</h2><p class="lead">'+esc(words(n,3))+'</p>'+inner+'</section>';
const group=(title,sub,images)=>'<article class="group"><h3>'+esc(title)+'</h3>'+(sub?'<p>'+esc(sub)+'</p>':'')+grid(images.map(p=>thumb(p)))+'</article>';
const groups=(xs)=>'<div class="groups">'+xs.join('')+'</div>';
const clips=[17,22,27,32,37,42], posters=[15,20,25,30,35,40], times=[18,23,28,33,38,43];
const insta='https://www.instagram.com/mrjunksticker/';
function draw(){
 document.documentElement.lang=locale;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===locale)));
 document.querySelector('.skip').textContent=tr('Skip to content','跳至內容');
 document.querySelector('.marks').innerHTML=img(pic(1,12),'Mr. Junk',true)+img(pic(1,13),'Elementale 元素門',true);
 document.querySelector('nav').setAttribute('aria-label',tr('Portfolio','作品集'));
 document.querySelector('nav').innerHTML=[['characters','Characters','角色'],['prints','Print art','印刷'],['ar','AR','擴增實境'],['exhibitions','Exhibitions','展覽']].map(([id,en,zh])=>'<a href="#'+id+'">'+tr(en,zh)+'</a>').join('');
 document.querySelector('#back').textContent=tr('Back to top','返回頂部');
 const disk=(p)=>'<div class="disk-panel" style="background-image:url('+pic(1,2).src+')"><div class="disk">'+img(p,'Elementale 元素門',true)+'</div></div>';
 const intro='<section id="home" class="hero"><div class="hero-copy"><span class="kicker">'+esc(words(1,21))+'</span><h1>Mr. Junk<br>'+esc(words(1,23))+'</h1><h2>'+esc(words(1,25))+'</h2><p>'+esc(words(1,26).replaceAll('\n',' '))+'</p></div>'+disk(pic(1,28))+'</section>';
 const characters=section('characters',2,grid(pictures(2).map(p=>thumb(p)),'characters')+'<p class="named">'+esc(words(2,80))+'</p>');
 const labels={14:29,16:27,18:33,19:36,23:28,24:31,25:35,26:34,38:30};
 const print=section('prints',3,grid(pictures(3).map(p=>thumb(p,labels[p.id]?words(3,labels[p.id]).replaceAll('\n',' '):'')),'prints'));
 const ar=section('ar',4,'<div class="clip-grid">'+pages[3].clips.map((_,i)=>'<button class="clip" data-video="'+i+'"><figure>'+img(pic(4,posters[i]))+'<span class="play" aria-hidden="true">▶</span></figure><div class="clip-label">'+esc(words(4,clips[i]))+'<small>'+esc(words(4,times[i]))+'</small></div></button>').join('')+'</div><p class="named">'+tr('Artivive Highlight Artist, 2025','2025 年 Artivive 精選藝術家')+'</p>','blue');
 const story=section('story',5,'<div class="story-layout"><div class="statpanel"><h3>'+esc(words(5,14))+'</h3><p><strong>'+esc(words(5,16))+'</strong>'+esc(words(5,17))+'</p><p><strong>'+esc(words(5,18))+'</strong>'+esc(words(5,19))+'</p></div>'+grid(pictures(5).map(p=>thumb(p)))+'</div>');
 const exhibits=section('exhibitions',6,groups([[14,15,48,280],[21,22,280,449],[25,26,450,615],[30,31,615,930],[38,39,930,1280]].map(([a,b,l,r])=>group(words(6,a),words(6,b),pictures(6).filter(p=>p.x>=l&&p.x<r)))));
 const figures=section('figures',7,groups([15,16].map((id,i)=>group(words(7,id),'',pictures(7).filter(p=>i?p.x>=499:p.x<499)))),'figures');
 const collabs=section('collaborations',8,groups([[14,15,48,398],[22,23,405,686],[29,30,692,860],[34,35,871,1280,420],[40,41,871,1280]].map(([h,b,l,r,limit=720])=>group(words(8,h),words(8,b),pictures(8).filter(p=>p.x>=l&&p.x<r&&(h===40?p.y>420:p.y<limit))))));
 const progress=section('progress',9,'<div class="stats">'+[[14,15],[17,18],[20,21]].map(([a,b])=>'<div><strong>'+esc(words(9,a))+'</strong><span>'+esc(words(9,b))+'</span></div>').join('')+'</div>'+grid(pictures(9).map(p=>thumb(p)))+'<p class="named">'+esc(words(9,27))+'</p>','gold');
 const end='<section class="contact" id="contact"><div class="contact-copy"><h2>'+esc(words(10,18))+'</h2><p>'+esc(words(10,19))+'</p><a class="qr" href="'+insta+'">'+img(pic(10,21),tr('Instagram QR code','Instagram 二維碼'))+'</a><a class="handle" href="'+insta+'">@mrjunksticker</a></div>'+disk(pic(10,24))+'</section>';
 main.innerHTML=intro+characters+print+ar+story+exhibits+figures+collabs+progress+end;
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{locale=b.dataset.lang;draw();}));
document.querySelector('#close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('close',()=>{
 request?.abort();
 if(objectURL) URL.revokeObjectURL(objectURL);
 objectURL=undefined;view.replaceChildren();trigger?.focus();
});
main.addEventListener('click',async(e)=>{
 const button=e.target.closest('button');
 if(!button)return;
 const {image,video}=button.dataset;
 if(!image&&video===undefined)return;
 trigger=button;status.textContent='';view.replaceChildren();
 document.querySelector('#close').setAttribute('aria-label',tr('Close','關閉'));
 if(image){
  viewerTitle.textContent=button.querySelector('span')?.textContent||tr('Artwork','作品');
  view.innerHTML=img({src:image},viewerTitle.textContent,true);
  viewer.showModal();return;
 }
 const i=Number(video),sources=pages[3].clips[i];
 viewerTitle.textContent=words(4,clips[i]);
 const player=document.createElement('video');
 player.controls=true;player.playsInline=true;player.poster=pic(4,posters[i]).src;view.append(player);viewer.showModal();
 if(sources.length===1){player.src=sources[0];player.play().catch(()=>{});return;}
 const controller=new AbortController();request=controller;
 status.textContent=tr('Loading video…','正在載入影片…');
 try{
  const parts=await Promise.all(sources.map(async(source)=>{
   const response=await fetch(source,{signal:controller.signal});
   if(!response.ok)throw Error('Unavailable');
   return response.arrayBuffer();
  }));
  if(controller.signal.aborted)return;
  objectURL=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}));
  player.src=objectURL;status.textContent='';player.play().catch(()=>{});
 }catch(error){
  if(!controller.signal.aborted)status.textContent=tr('The video could not load. Please try again.','無法載入影片，請再試一次。');
 }
});
draw();
