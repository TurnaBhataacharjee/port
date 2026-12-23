
if(window.THREE)try{
const R=new THREE.WebGLRenderer({canvas:document.getElementById('three'),antialias:true,alpha:true}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,1,.1,200);C.position.z=14;
const mat=c=>new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:.35});
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(3,.8,120,14),mat(0xdc2626)),orb=new THREE.Mesh(new THREE.IcosahedronGeometry(6,1),mat(0x9b72cf)),grid=new THREE.GridHelper(120,60,0xdc2626,0x4a1d23);grid.position.y=-8;
const pts=new Float32Array(2400).map(()=>(Math.random()-.5)*80),sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pts,3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:.12}));S.add(knot,orb,grid,stars);
const fit=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();knot.position.x=orb.position.x=innerWidth>800?6:0};fit();addEventListener('resize',fit);
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function f(t=0){if(!still){knot.rotation.x=t*.0004+scrollY*.002;knot.rotation.y=t*.0006;orb.rotation.y=-t*.0002;stars.rotation.y=t*.00005;grid.position.z=(t*.004)%2;C.position.x+=(mx*5-C.position.x)*.05;C.position.y+=(-my*4-C.position.y)*.05;requestAnimationFrame(f)}R.render(S,C)})();
}catch(e){}

;

/* ===== Nijer info ekhane bodlan ===== */
const ME={linkedin:"https://www.linkedin.com/in/turna-bhattacharjee",github:"https://github.com/TurnaBhataacharjee",
life:[["📚 Reading","Books and newspapers."],["🌱 Gardening","Growing and caring for plants."],["✈️ Travel","Visiting new places."],["🗣️ Languages","Bangla, English and Hindi."]],
name:"Turna Bhattacharjee",email:"turnamb2020@gmail.com",photo:"images/home.jpg",
roles:["ICT Undergraduate","AI & ML Enthusiast","Object Detection Enthusiast"],
bio:"Fourth-year BSc in ICT student at the Institute of Information Technology, Jahangirnagar University, Dhaka.",
about:"I am a fourth-year ICT student with a foundation in frontend web development and a growing interest in AI-integrated applications. I have built React-based web apps, AI chatbots and a mobile study app using Firebase and Hugging Face APIs. I am looking for an internship to apply and expand my development skills.",
stats:[],
skills:[["Web design","HTML, CSS, Bootstrap"],["Programming","C, Java, C++, Python (basic)"],["MS Office","Word, PowerPoint, Excel"]],
projects:[["Object Detection","AI","A machine learning project that locates and identifies objects in images.","images/flower.jpg"],["Flower Diary","Web","A web page about flowers, designed with HTML and CSS.","images/bus.jpg"],["App Functionality Design","App","A study of sending money through the Nagad mobile app.",""],["StudyMate AI","App","AI-powered study companion for Android with AI chat, flashcards, quizzes, notes and a document reader. Built with React, Firebase, Hugging Face API and Capacitor.","images/studymate.jpg"],["AI Chatbot","AI","A web chatbot that gets real-time replies from an external API. Built with HTML, CSS and JavaScript.","images/chatbot.jpg"],["Scientific Calculator","Web","Standard and scientific operations, built with HTML and JavaScript.","images/calculator.jpg"],["Random Jokes Generator","Web","Shows random jokes from a jokes API. Built with HTML and JavaScript.","images/jokes.jpg"],["MediCare AI", "App", "AI prescription management app (2026). Technical Lead of a 4-person team. React Native, Node.js/TypeScript, Firebase, MongoDB, Groq AI.", ""],["CardioAI", "AI", "Final year project (2026): a Flutter app that classifies five cardiac conditions from ECG with a CNN-LSTM model. Python, Docker, Hugging Face Spaces.", "images/cardio.jpg"],["JavaBot", "AI", "Java programming chatbot (2025) with image support, file uploads and speech-to-text. Node.js, Groq AI, Firebase.", "images/javabot-app.jpg"],["Strom", "Startup", "A platform where verified students in Bangladesh find paid work and companies hire them. Being built at Campus 365.", "images/strom.jpg"]],
journey:[["Undergraduate · CGPA 3.95 (up to 6th semester)","B.Sc. in Information and Communication Technology, Jahangirnagar University"],["2021 · GPA 5.00","HSC, Moulvibazar Govt. College, Sylhet"],["2019 · GPA 5.00","SSC, Ali Amzad Govt. Girls High School, Moulvibazar"]]};

const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
all('.name').forEach(e=>e.textContent=ME.name);
$('#bio').textContent=ME.bio;$('#about-text').textContent=ME.about;
$('#photo').textContent=ME.photo?'':ME.name.split(' ').map(w=>w[0]).join('');
if(ME.photo)$('#photo').style.backgroundImage=`url(${ME.photo})`;
$('#strip').textContent=(ME.skills.map(s=>s[0]).join('  ✦  ')+'  ✦  ').repeat(8);
$('#stats').innerHTML=ME.stats.map(s=>`<div class="card"><div class="num" data-n="${s[0]}">${s[0]}</div>${s[1]}</div>`).join('');
$('#bars').innerHTML=ME.skills.map(k=>`<div><h3>${k[0]}</h3>${k[1]}</div>`).join('');
const pic=p=>p[3]?`<img src="${p[3]}" alt="${p[0]}" style="width:100%;height:160px;object-fit:contain">`:'';

function show(f){$('#list').innerHTML='';ME.projects.filter(p=>f==='All'||p[1]===f).forEach((p,i)=>{
const b=document.createElement('button');b.className='card tilt';b.innerHTML=`${pic(p)}<div class="num">${p[1]}</div><h3>${p[0]}</h3>${p[2]}`;
b.onclick=()=>{$('#dt').textContent=p[0];$('#dd').textContent=p[2];$('#dlg').showModal()};
b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`perspective(700px) rotateY(${(e.clientX-r.left)/r.width*14-7}deg) rotateX(${7-(e.clientY-r.top)/r.height*14}deg)`};
b.onpointerleave=()=>b.style.transform='';
$('#list').append(b);if(!calm)b.animate([{opacity:0,scale:.8},{opacity:1,scale:1}],{duration:400,delay:i*100,fill:'backwards'})})}
['All',...new Set(ME.projects.map(p=>p[1]))].forEach(f=>{const b=document.createElement('button');b.textContent=f;b.onclick=()=>{all('#filters button').forEach(x=>x.classList.toggle('main',x===b));show(f)};$('#filters').append(b,' ')});
$('#filters button').click();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
e.target.querySelectorAll('[data-n]').forEach(n=>{let v=0;const t=setInterval(()=>{n.textContent=++v+'+';if(v>=n.dataset.n)clearInterval(t)},90)})}),{threshold:0});
all('.rv').forEach(s=>io.observe(s));

let r=0,k=0,del=false;(function type(){const w=ME.roles[r];k+=del?-1:1;$('#type').textContent=w.slice(0,k);let d=del?45:90;
if(k===w.length){del=true;d=1400}else if(k===0){del=false;r=(r+1)%ME.roles.length}setTimeout(type,d)})();

onscroll=()=>{$('#bar').style.width=scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100+'%'};
$('#li').href=ME.linkedin;$('#gh').href=ME.github;$('#gm').href='https://mail.google.com/mail/?view=cm&to='+ME.email;
$('#share').onclick=async()=>{const u=location.href;try{if(navigator.share)await navigator.share({title:ME.name,url:u});else{await navigator.clipboard.writeText(u);$('#said').textContent='Link copied'}}catch(e){if(e.name!=='AbortError')$('#said').textContent='Copy the link from your address bar'}};
const X={role:'Student · ICT',location:'Dhaka, Bangladesh',cv:'',orgs:['Jahangirnagar University','Institute of Information Technology','IEEE JU Student Branch','JU Science Club'],
exp:[['IT Crew','Jahangirnagar University Science Club'],['Programming contest','IEEE, Jahangirnagar University'],['Team member','IEEE, Jahangirnagar University Student Branch']],
res:[['Object detection with machine learning','Project study: finding the position and category of objects such as buses and aeroplanes in images.']],
glance:[['Experience',['Intern · Campus 365 (Strom)','IT Crew · JU Science Club','Team member · IEEE JU Student Branch']],['Education',['B.Sc. in ICT · Jahangirnagar University','HSC 5.00 · SSC 5.00']],['Skills',['HTML, CSS, JavaScript, React, Bootstrap','Firebase, REST APIs, Hugging Face, Git']]]};
const cards=a=>a.map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('');
$('#eye').textContent=X.role;$('#loc').textContent='📍 '+X.location;$('#first').textContent=ME.name.split(' ')[0];$('#last').textContent=ME.name.split(' ').slice(1).join(' ');
$('#strip').textContent=(X.orgs.join('  ✦  ')+'  ✦  ').repeat(8);
$('#glance').innerHTML=X.glance.map(g=>`<div class="card"><h3>${g[0]} ↗</h3>${g[1].map(t=>`<hr>${t}`).join('')}</div>`).join('');
$('#homeli').href=ME.linkedin;if(X.cv)$('#cv').href=X.cv;$('#mail').textContent=ME.email+' ↗';$('#mail').href='https://mail.google.com/mail/?view=cm&to='+ME.email;
const box=(a,f)=>a.map(f).join('');
const num=a=>box(a,x=>`<div><div class="num">${x[0]}</div>${x[1]}</div>`);
$('#feat').innerHTML=box([8,7,0].map(i=>ME.projects[i]),p=>`<a class="card tilt" href="#projects">${pic(p)}<div class="num">${p[1]}</div><h3>${p[0]}</h3><p>${p[2]}</p></a>`);
$('#f1').href=ME.github;$('#f3').textContent=ME.email;[].forEach(l=>{const a=document.createElement('a');a.className='btn';a.target='_blank';a.rel='noopener';a.textContent=l[0];a.href=l[1];$('#share').before(a)});$('#f2').href=ME.linkedin;$('#f3').textContent=ME.email;
all('#home>.sr').forEach(e=>io.observe(e));
setInterval(()=>$('#clock').textContent=new Date().toLocaleTimeString(),1000);
const logo=document.createElement('span');logo.textContent=ME.name.split(' ').map(w=>w[0]).join('');logo.style.cssText='display:inline-grid;place-items:center;width:44px;height:44px;margin-right:.7rem;background:var(--a);color:#fff;border-radius:10px';$('nav b').prepend(logo);$('#dock').prepend($('#find'));
$('#s0').src=ME.projects[0][3];$('#s1').src=ME.projects[1][3];
all('[data-j]').forEach(b=>b.onclick=()=>$('#'+b.dataset.j).scrollIntoView());
all('[data-i]').forEach(i=>i.src=ME.projects[i.dataset.i][3]);
all('#rf button').forEach(b=>b.onclick=()=>{all('#rf button').forEach(x=>x.classList.toggle('main',x===b));all('[data-r]').forEach(c=>c.hidden=b.dataset.f!=='All'&&c.dataset.r!==b.dataset.f)});
const wc=$('#wave').getContext('2d');let wt=0,run=!calm;$('#wp').textContent=run?'Pause':'Play';$('#wp').onclick=e=>{run=!run;e.target.textContent=run?'Pause':'Play'};
(function wave(){if(run)wt+=.04;wc.clearRect(0,0,360,240);wc.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--b');wc.globalAlpha=.7;
for(let a=0;a<2;a++)for(let i=-12;i<=12;i++){wc.beginPath();for(let j=-12;j<=12;j++){const x=a?j:i,y=a?i:j,r=Math.hypot(x,y),z=Math.sin(r*.7-wt)*34*Math.exp(-r/11);wc.lineTo(180+(x-y)*7,130+(x+y)*3.5-z)}wc.stroke()}
requestAnimationFrame(wave)})();
const Q=[['📚','Reading','I enjoy reading books and newspapers.'],['✏️','Sketching','I like sketching in my free time.'],['🌱','Gardening','Growing and caring for plants.']];let qi=0;
const slide=d=>{qi=(qi+d+Q.length)%Q.length;$('#si').textContent=Q[qi][0];$('#st').textContent=Q[qi][1];$('#sp').textContent=Q[qi][2];$('#sn').textContent=(qi+1)+' / '+Q.length;if(!calm)$('.slider').animate([{opacity:.2,translate:d*30+'px'},{opacity:1,translate:0}],400)};
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1);slide(0);
const tile=(n,f)=>Array.from({length:n},(_,i)=>f(i+1)).join('');
$('#books').innerHTML=tile(5,i=>`<div class="card"><div class="ph">Book ${i} cover</div><h3>Book ${i} title</h3><p>Author name</p>${i===1?'<span class="tag">⭐ My favourite</span>':''}<p>What I liked about it.</p></div>`);
$('#sketch').innerHTML=tile(6,i=>`<button class="ph zoom" data-z="Sketch ${i}">Sketch ${i} ⤢</button>`);
$('#garden').innerHTML=tile(5,i=>`<button class="ph zoom" data-z="Garden ${i}">Garden photo ${i} ⤢</button>`);
all('[data-z]').forEach(b=>b.onclick=()=>{$('#dt').textContent=b.dataset.z;$('#dd').textContent='Add your photo and a short note here.';$('#dlg').showModal()});
function route(){const h=location.hash.slice(1),id={}[h]||h,s=[...all('section')].find(x=>x.id===id)||$('#home'),also='';all('section').forEach(x=>x.classList.toggle('cur',x===s||x.id===also));document.body.dataset.p=s.id;setTimeout(()=>s.classList.add('in'),30);all('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+s.id));setTimeout(()=>{scrollTo({top:0,behavior:'instant'});onscroll()},0)}
addEventListener('hashchange',route);route();
all('.mag').forEach(b=>{b.onpointermove=e=>{const q=b.getBoundingClientRect();b.style.translate=`${(e.clientX-q.x-q.width/2)*.2}px ${(e.clientY-q.y-q.height/2)*.3}px`};b.onpointerleave=()=>b.style.translate=''});
const pal=[['#dc2626','#ef4444'],['#7c3aed','#a78bfa'],['#0f766e','#2dd4bf']];let pi=0;
$('#theme').onclick=()=>{pi=(pi+1)%3;const s=document.documentElement.style;s.setProperty('--a',pal[pi][0]);s.setProperty('--b',pal[pi][1])};
$('#q').oninput=e=>all('#list .card').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase()));
$('#find').onclick=()=>{location.hash='projects';setTimeout(()=>$('#q').focus(),60)};
$('#shuf').onclick=()=>{const l=$('#list');[...l.children].sort(()=>Math.random()-.5).forEach(x=>l.append(x));location.hash='projects'};
$('#tb').onclick=()=>$('#term').showModal();
$('#cmd').onkeydown=e=>{if(e.key!=='Enter')return;const v=e.target.value.trim().toLowerCase();e.target.value='';
if(['home','about','skills','projects','journey','experience','research','beyond','contact'].includes(v)){$('#term').close();location.hash=v;return}
$('#log').textContent+='\n> '+v+'\nCommands: about, skills, projects, journey, contact';$('#log').scrollTop=1e6};
$('#form').onsubmit=e=>{e.preventDefault();const f=e.target,d=new FormData();d.append('Name',f.n.value);d.append('Email',f.e.value);d.append('Message',f.m.value);
const btn=f.querySelector('button');fetch(FORM_URL,{method:'POST',mode:'no-cors',body:d}).then(()=>{btn.textContent='Sent';f.reset();setTimeout(()=>btn.textContent='Send message',4000)}).catch(()=>{btn.textContent='Could not send, please email me'})};

const c=$('#c'),g=c.getContext('2d'),m={x:-999,y:-999};
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();onresize=size;
onpointermove=e=>{m.x=e.clientX;m.y=e.clientY;$('#glow').style.left=m.x+'px';$('#glow').style.top=m.y+'px'};
const P=Array.from({length:70},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,u:Math.random()-.5,v:Math.random()-.5}));
(function draw(){g.clearRect(0,0,c.width,c.height);g.fillStyle=g.strokeStyle='#9b72cf';
P.forEach((p,i)=>{if(!calm){p.x=(p.x+p.u*.6+c.width)%c.width;p.y=(p.y+p.v*.6+c.height)%c.height}
g.globalAlpha=.6;g.beginPath();g.arc(p.x,p.y,2,0,7);g.fill();
[...P.slice(i+1),m].forEach(q=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){g.globalAlpha=(1-d/130)*.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}})});
requestAnimationFrame(draw)})();

;
/* images/ folder e chobi rakhlei boshe jabe */
function loadPic(el,name){if(!el)return;const t=['jpg','jpeg','png'];(function next(i){if(i>=t.length)return;const im=new Image();const src=`images/${name}.${t[i]}`;
im.onload=()=>{el.style.background=`url(${src}) center/cover`;el.style.minHeight='220px';el.textContent='';el.dataset.src=src};im.onerror=()=>next(i+1);im.src=src})(0)}
document.querySelectorAll('[data-z]').forEach(el=>{const [w,n]=el.dataset.z.split(' ');loadPic(el,({Place:'travel',Sketch:'sketch',Garden:'garden'})[w]+n);
el.onclick=()=>{$('#dt').textContent=el.dataset.z;$('#dd').innerHTML=el.dataset.src?`<img src="${el.dataset.src}" alt="" style="width:100%">`:'Photo not added yet.';$('#dlg').showModal()}});
document.querySelectorAll('#books .card').forEach((c,i)=>{const b=BOOKS[i];loadPic(c.querySelector('.ph'),'book'+(i+1));if(b.title){c.querySelector('h3').textContent=b.title;const p=c.querySelectorAll('p');p[0].textContent=b.author;p[1].textContent=b.liked}});
document.querySelectorAll('.paper').forEach((c,i)=>{const d=PAPERS[i];loadPic(c.querySelector('.ph'),'paper'+(i+1));if(d.title){c.querySelector('h3').textContent=d.title;c.querySelector('.eye').textContent=d.year;c.querySelector('p').textContent=d.conference+' · '+d.authors;c.querySelector('details p').textContent=d.summary}});
document.querySelectorAll('[data-z^="Place"]').forEach((el,i)=>{const p=PLACES[i];if(p.name){el.parentNode.querySelector('h3').textContent=p.name;el.parentNode.querySelector('.eye').textContent=p.location}});
if(GITHUB_USER)fetch('https://api.github.com/users/'+GITHUB_USER).then(r=>r.ok?r.json():Promise.reject()).then(u=>{const n=document.querySelectorAll('#skills .num');n[1].textContent=u.public_repos;n[3].textContent=u.followers;document.querySelector('#skills>p').innerHTML=`<a href="${u.html_url}" target="_blank" rel="noopener">View GitHub profile →</a>`}).catch(()=>{});

const nv=$('nav'),mb=$('#menu');
const menu=o=>{nv.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>menu(!nv.classList.contains('open'));
all('nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
