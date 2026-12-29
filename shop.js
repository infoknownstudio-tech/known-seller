
// EDIT HERE: your WhatsApp number (like 9477XXXXXXX), product names and prices
const WHATSAPP="94755084541";
const PH={"geo":["geo1.webp", "geo2.webp"],"geoset":["geoset1.webp", "geoset2.webp"],"buddha": ["img03.webp", "img04.webp", "img05.webp"], "lady": ["img06.webp", "img07.webp"], "pot": ["img08.webp", "img09.webp"], "potset": ["img10.webp", "img11.webp"], "girl": ["img12.webp"], "tray": ["img13.webp"], "set": ["img14.webp"]};
const pr=p=>p.price?rs(p.price):"Price coming soon";
const P=[{id:"KS-001",dc:150,k:"girl",s:"Height 10 cm · Width 7.5 cm",name:"Flower Crown Shh Girl",price:695,d:"Flower crown, side braid and a finger to her lips. The top is open for a small plant or pens."},
{id:"KS-002",dc:180,k:"tray",s:"Height 2.2 cm · Width 13 cm",name:"Heart Bead Tray",price:595,d:"A heart-shaped tray with a rim of round beads."},
{id:"KS-003",dc:135,k:"set",s:"Height 11.5 cm · Width 13 cm",name:"Shh Girl with Heart Tray",price:895,d:"The flower crown girl together with the heart bead tray."},
{id:"KS-004",dc:150,k:"buddha",s:"Height 13.5 cm · Width 8 cm",name:"Meditating Buddha Statue",price:895,d:"A seated Buddha in meditation on a lotus base."},
{id:"KS-005",dc:150,k:"lady",s:"Height 10.5 cm · Width 4 cm",name:"Our Lady of Guadalupe Statue",price:895,d:"Our Lady in prayer before a sunburst, with an angel at her feet."},
{id:"KS-006",dc:180,k:"pot",s:"Height 6.5 cm · Width 8 cm",name:"Dimple Planter Pot",price:595,d:"A round pot with a dimpled surface. Plants shown are not included."},
{id:"KS-007",dc:150,k:"potset",s:"Height 7.8 cm · Width 13 cm",name:"Dimple Pot with Bead Tray",price:795,d:"The dimpled pot on a round bead tray. Plants shown are not included."},
{id:"KS-008",dc:180,k:"geo",s:"Height 6.5 cm · Width 8 cm",name:"Faceted Planter Pot",price:595,d:"A geometric pot with clean, flat facets."},
{id:"KS-009",dc:150,k:"geoset",s:"Height 7.8 cm · Width 13 cm",name:"Faceted Pot with Bead Tray",price:795,d:"The faceted pot together with a bead tray."}];
const q=P.map(()=>0),$=id=>document.getElementById(id),rs=n=>"Rs. "+n.toLocaleString("en-LK");
const step=i=>`<button data-i="${i}" data-d="-1" aria-label="Fewer">−</button><b data-q="${i}">${q[i]}</b><button data-i="${i}" data-d="1" aria-label="More">+</button>`;
$("shop").innerHTML=P.map((p,i)=>`<article><button class="pic" data-open="${i}" aria-label="Details of ${p.name}"><img data-k="${p.k}" alt="${p.name}"></button><h3>${p.name}</h3><p class="price"><s>Rs. ${p.price+200}</s> ${pr(p)}</p><p class="off">Rs. 200 OFF · This month</p><p class="dl">Delivery <s>Rs. 450</s> <b>Rs. ${p.dc}</b></p><small>Select item</small><div class="qty">${step(i)}</div></article>`).join("");
let text="";
function sum(){const n=q.reduce((a,b)=>a+b,0),s=P.reduce((a,p,i)=>a+p.price*q[i],0),off=n>=4?Math.round(s*.1):0,dv=n>=2?220:P.reduce((a,p,i)=>a+p.dc*q[i],0);$("offer").innerHTML=`Delivery <s>${rs(450*n)}</s> <b>${rs(dv)}</b>`;
$("total").textContent=s?rs(s-off+dv):n?"To be confirmed":"Rs. 0";$("offer").hidden=!n;$("por").hidden=!P.some((p,i)=>q[i]&&!p.price);$("disc").textContent=off?"10% discount: − "+rs(off):"";
text="NEW ORDER - Known Seller\n"+P.map((p,i)=>q[i]?`${p.id} ${p.name} x ${q[i]} = ${p.price?rs(p.price*q[i]):"price to be confirmed"}\n`:"").join("")+(s?`Items total: ${rs(s)}\nDiscount: ${rs(off)}\nDelivery charge: ${rs(dv)}\nService charge: to be confirmed\nTOTAL (before service charge): ${rs(s-off+dv)}\n\nConfirm my order.`:`Delivery charge: ${rs(dv)}\nService charge: to be confirmed\nTOTAL: to be confirmed\n\nConfirm my order.`);
if(WHATSAPP&&n)$("send").href="https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(text);else $("send").removeAttribute("href");}
function show(src){const c=$("det").querySelector("canvas");c.hidden=!!src;$("dimg").hidden=!src;if(src)$("dimg").src=src}
function gal(p){const a=(p.k==="girl"?[""]:[]).concat(PH[p.k]);$("th").innerHTML=a.map(x=>x?`<button data-src="${x}" aria-label="Photo"><img src="${x}" alt=""></button>`:'<button data-src="">360°</button>').join("");show(a[0])}
$("order").addEventListener("click",e=>{const o=e.target.closest("[data-open]"),b=e.target.closest("[data-d]");
if(o){const i=+o.dataset.open,p=P[i];$("det").hidden=false;$("det").scrollTop=0;$("dn").textContent=p.name;$("did").textContent="Item "+p.id;$("dd").textContent=p.d;$("dp").innerHTML=`<s>Rs. ${p.price+200}</s> ${pr(p)}<small class="off">Rs. 200 OFF · This month</small>`;$("det").querySelector(".dl").innerHTML=`Delivery <s>Rs. 450</s> <b>Rs. ${p.dc}</b>`;$("dsz").textContent=p.s;gal(p);$("dq").innerHTML=step(i)}
const th=e.target.closest("[data-src]");if(th)show(th.dataset.src);if(e.target.id==="detx")$("det").hidden=true;
if(b){const i=+b.dataset.i;q[i]=Math.max(0,q[i]+ +b.dataset.d);document.querySelectorAll(`[data-q="${i}"]`).forEach(n=>n.textContent=q[i]);$("msg").textContent="";sum()}});
$("send").onclick=()=>{if(!q.some(Boolean))$("msg").textContent="Select at least one item first.";else if(!WHATSAPP)$("msg").textContent="Ordering is not open yet: the shop’s WhatsApp number has not been added."};
sum();
let cur=location.hash||window.START||"";
function route(){const o=cur==="#order";$("det").hidden=true;$("up").hidden=o;$("home").hidden=o;$("order").hidden=!o;$("faq").classList.toggle("show",cur==="#faq");if(cur==="#faq"){$("faq").scrollTop=0;return}
const t=["#about","#delivery","#story","#how","#faq","#reviews"].includes(cur)&&document.querySelector(cur);t?t.scrollIntoView():scrollTo(0,0);dispatchEvent(new Event("scroll"))}
document.addEventListener("click",e=>{const l=e.target.closest('a[href^="#"]');if(!l)return;e.preventDefault();const m=document.querySelector(".menu");if(m)m.open=false;cur=l.getAttribute("href");try{history.replaceState(null,"",cur)}catch(x){}route()});
$("faqx").onclick=()=>{$("faq").classList.remove("show");cur="";try{history.replaceState(null,"",location.pathname+location.search)}catch(x){}};
onhashchange=()=>{cur=location.hash;route()};route();

const sec=[...document.querySelectorAll("section[data-k]")],st=document.querySelector("#stage canvas"),t0=performance.now();
function move(){if($("home").hidden)return;const i=Math.max(0,sec.findLastIndex(e=>e.offsetTop<=scrollY+1)),a=sec[i],b=sec[i+1]||a,t=Math.min(1,Math.max(0,(scrollY-a.offsetTop)/a.offsetHeight)),A=a.dataset.k.split(",").map(Number),B=b.dataset.k.split(",").map(Number),m=j=>A[j]+(B[j]-A[j])*t;
const back=document.getElementById("story").getBoundingClientRect().top<innerHeight*.6;st.style.opacity=back?.4:1;
st.style.transform=back?`translate(0,4vh) scale(.95)`:`translate(${m(0)}vw,${m(1)}vh) scale(${m(2)})`;document.querySelector(".giant").style.opacity=Math.max(0,1-scrollY/(innerHeight*.6))}
addEventListener("scroll",move,{passive:true});addEventListener("resize",move);addEventListener("hashchange",move);move();
const V=[[0, "img15.webp"], [70, "img16.webp"], [95, "img17.webp"], [225, "img18.webp"], [325, "img19.webp"]];
const [tray,set]=["img20.webp","img21.webp"].map(u=>{const i=new Image();i.src=u;return i}),off=document.createElement("canvas");off.width=off.height=900;
const imgs=V.map(v=>{const i=new Image();i.src=v[1];return i}),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const views=[...document.querySelectorAll("canvas[data-m]")].map(c=>{c.width=c.height=900;const v={c,x:c.getContext("2d"),a:0,drag:null,hero:!!c.closest("#stage")};
c.onpointerdown=e=>{v.drag=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(v.drag!==null){v.a+=(e.clientX-v.drag)*.6;v.drag=e.clientX}};c.onpointerup=c.onpointercancel=()=>v.drag=null;return v});
let sy=scrollY;
const tmp=document.createElement("canvas");tmp.width=800;tmp.height=900;const tx=tmp.getContext("2d");
function warp(im,k){tx.clearRect(0,0,800,900);const W=im.naturalWidth,H=im.naturalHeight,N=64,X=n=>{const u=n/N*2-1;return(u+k*(1-u*u)+1)*400};
for(let n=0;n<N;n++){const a=X(n);tx.drawImage(im,n*W/N,0,W/N,H,a,0,X(n+1)-a+.7,900)}return tmp}
function draw(v){if(v.hero)sy=still?scrollY:sy+(scrollY-sy)*.08;const x=v.x,o=off.getContext("2d"),cl=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n);
const q=v.hero?cl((sy-innerHeight*1.6)/(innerHeight*2.2))*(1-cl((sy-innerHeight*4.4)/(innerHeight*.9))):0,st=ease(cl(q/.75)),mix=ease(cl((q-.8)/.2));
let a=((v.a+(v.hero?sy*.25:0))%360+360)%360;a=a+((a>180?360:0)-a)*st;a%=360;
let i=V.length-1;while(V[i][0]>a)i--;const j=(i+1)%V.length,from=V[i][0],to=j?V[j][0]:360,p=(a-from)/(to-from),t=ease(cl((p-.3)/.4));if(v.hero)window.heroA=(i+p)/V.length*Math.PI*2;v.span=to-from;
const k=v.hero&&!still?cl(1-(performance.now()-t0-3300)/1800):0,z=1+2*k*k,bottom=875-175*st;
o.clearRect(0,0,900,900);o.globalCompositeOperation="lighter";o.save();o.translate(450+5*st,bottom);o.scale((1-.2*st)*(1-.1*Math.sin(Math.PI*t)),1-.2*st);o.translate(-450,-875);if(!still)o.transform(1,0,(p-.5)*.025,1,(p-.5)*-22,0);
if(window.model3d){o.globalAlpha=1;o.drawImage(model3d(a),50,0,800,900);if(v.hero)window.heroA=a*Math.PI/180}else for(const [n,al] of [[i,1-t],[j,t]])if(al>0&&imgs[n].complete){o.globalAlpha=al;o.drawImage(warp(imgs[n],n===i?-.2*p:.2*(1-p)),50,0)}
o.restore();o.globalAlpha=1;
if(q>0&&tray.complete){o.globalCompositeOperation="destination-over";o.save();o.translate(450,630+90*(1-st));o.scale(.35+.65*st,(.35+.65*st)*.8);o.rotate((1-st)*Math.PI*2);o.globalAlpha=cl(q*3);o.drawImage(tray,-403,-316,807,632);o.restore();o.globalAlpha=1}
x.clearRect(0,0,900,900);x.save();x.translate(450,450);x.scale(z,z);x.translate(-450,-450);x.globalCompositeOperation="lighter";
const fl=0;if(v.hero){window.baseF=(875-175*st*(1-mix)-7*mix*st)/900;window.trayT=st}x.globalAlpha=1-mix;x.drawImage(off,0,0);if(mix&&set.complete){x.globalAlpha=mix;x.drawImage(set,46,20,807,858)}
x.globalAlpha=1;x.globalCompositeOperation="destination-over";x.translate(450,848-fl-(q?150*st:0));x.scale(1+fl*.006,.17);
const h=x.createRadialGradient(0,0,20,0,0,300+120*st);h.addColorStop(0,"rgba(0,0,0,.34)");h.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=h;x.fillRect(-450,-450,900,900);x.restore()}
let last=performance.now();
(function loop(now){const dt=Math.min(50,(now||last)-last);last=now||last;
for(const v of views){const r=v.c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)continue;if(v.drag===null&&!still)v.a+=dt*.03*Math.min(1.6,Math.max(.6,(v.span||72)/72));draw(v)}requestAnimationFrame(loop)})();
