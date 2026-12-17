const $=s=>document.querySelector(s);
const FOOD={Breakfast:[["Idli (2 pcs)",30],["Medu Vada (2 pcs)",35],["Plain Dosa",40],["Masala Dosa",50],["Set Dosa (3)",45],["Pongal",40],["Upma",30],["Poori Bhaji (2)",50],["Onion Uttapam",50],["Bread Omelette",35]],
Lunch:[["Rice Sambar",70],["Curd Rice",60],["Lemon Rice",60],["Chapati (2) + Kurma",70],["Parotta (2) + Salna",80],["Veg Biryani",100],["Full Veg Meals",100]],
"Drinks & Fruits":[["Tea",10],["Coffee",15],["Filter Coffee",20],["Buttermilk",15],["Lemon Juice",25],["Watermelon Juice",30],["Badam Milk",30],["Mosambi Juice",40],["Cold Coffee",50],["Fruit Salad",40],["Banana",10],["Apple",20],["Papaya Cup",30]],
Snacks:[["Gobi Manchurian",60,1],["Veg Noodles",70,1],["Veg Momos (6)",60,1],["French Fries",50,1],["Samosa (2)",20,1],["Veg Puff",20],["Mirchi Bajji (4)",30]]};
const EMO=[["idli","🍚"],["vada","🍩"],["dosa","🥞"],["pongal","🍲"],["upma","🍛"],["poori","🫓"],["uttapam","🥞"],["omelette","🍳"],["sambar","🍛"],["curd","🥣"],["lemon rice","🍋"],["chapati","🫓"],["parotta","🥙"],["biryani","🍚"],["meals","🍱"],["filter","☕"],["cold coffee","🧋"],["coffee","☕"],["tea","🍵"],["buttermilk","🥛"],["lemon juice","🍋"],["watermelon","🍉"],["badam","🥛"],["mosambi","🍊"],["fruit salad","🥗"],["banana","🍌"],["apple","🍎"],["papaya","🧡"],["gobi","🥦"],["noodles","🍜"],["momos","🥟"],["fries","🍟"],["samosa","🍘"],["puff","🥐"],["bajji","🌶️"],["notebook","📓"],["record","📘"],["pencil","✏️"],["pen","🖊️"],["glass","🪟"],["buffer","📄"],["binding","📎"],["graph","📈"],["a4 sheets","📄"],["eraser","🧽"]];
/* Picture = emoji by default. To use a real photo, save it as images/<item-name>.jpg (e.g. images/masala-dosa.jpg) and it replaces the emoji. */
function pic(n){const l=n.toLowerCase(),e=(EMO.find(x=>l.includes(x[0]))||["","🍽️"])[1],slug=l.replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 return `<span class="pic"><span>${e}</span><img src="images/${slug}.jpg" alt="${n}" onerror="this.remove()"></span>`}
const CANCEL_MS=5*60000;
const COL=["Black","Blue","Red"];
const STAT=[["A4 Notebook – 50 pages",25],["A4 Notebook – 100 pages",45],["A4 Notebook – 200 pages",80],["Long Notebook – 100 pages",60],["Long Notebook – 200 pages",110],["Short Notebook – 100 pages",40],["Short Notebook – 200 pages",70],["Pencil",10,COL],["Pen",10,COL],["Glass sheet (report)",15],["Buffer sheet (report)",5],["Report spiral binding",40],["Record book",120],["Graph sheets (5)",10],["A4 sheets (20)",20],["Eraser + Sharpener",10]];
const STORES={food:"Annapoorna Canteen",stat:"Paper Plus Stationery",xer:"Xerox Express"};
const ROBOTS={food:["Idli","Vada","Dosa","Pongal","Samosa","Momo","Chai","Mirchi"],stat:["Pencil","Eraser","Scale","Compass","Notebook","Marker"],xer:["Copier","Scanner","Stapler","Toner","Printy","Xerox-Max"]};
const BUSY=new Set(),COLORS={food:"#e08a00",stat:"#1f6feb",xer:"#8a3ffc"};
const SLOTS=[["Before classes",480,540],["Short break",660,675],["Lunch break",780,840],["After college",960,1050]];
const STEPS=["Order accepted – robot is getting ready","Items packed at the store","Robot has left the store","Near the campus gate","Entering the college","Near your room corridor","Reached your room – please collect"];
const POS=[0,.03,.12,.45,.62,.85,1];
let cart=[],orders=[],student=null,oid=100;
const fmt=m=>{let h=Math.floor(m/60),a=h>=12?"PM":"AM";h=h%12||12;return h+":"+String(m%60).padStart(2,"0")+" "+a};

/* demo time */
$("#demo").innerHTML='<option value="">Live clock</option>'+SLOTS.map((s,i)=>`<option value="${s[1]+2}">${s[0]} (${fmt(s[1])})</option>`).join("")+'<option value="615">Class hours (10:15 AM)</option>';
function nowMin(){const v=$("#demo").value;if(v)return +v;const d=new Date();return d.getHours()*60+d.getMinutes()}
function slotNow(){const n=nowMin();return SLOTS.find(s=>n>=s[1]&&n<s[2])}
function refresh(){const s=slotNow(),n=nowMin(),c=$("#slotChip");
 if(s){c.className="chip open";c.textContent="Ordering open: "+s[0]+" until "+fmt(s[2])}
 else{const nx=SLOTS.find(x=>x[1]>n)||SLOTS[0];c.className="chip closed";c.textContent="Ordering closed. Next: "+nx[0]+" at "+fmt(nx[1])}
 $("#robotChip").textContent="Robots free: "+(20-BUSY.size)+" of 20"}
setInterval(refresh,20000);

/* student */
$("#dep").innerHTML=["CSE","ISE","ECE","EEE","Mechanical","Civil","AI & ML","MBA","MCA"].map(d=>`<option>${d}</option>`).join("");
function say(id,t,k){const e=$(id);e.className="msg "+k;e.textContent=t}
function saveStudent(){
 const n=$("#sn").value.trim(),u=$("#usn").value.trim().toUpperCase(),d=$("#dep").value,r=+$("#room").value,w=$("#where").value;
 student=null;
 if(!n||!u)return say("#smsg","Enter your name and USN.","bad");
 if(d==="MBA"||d==="MCA")return say("#smsg","Not allowed: MBA and MCA students cannot book orders.","bad");
 if(w==="lib")return say("#smsg","Not allowed: delivery inside the library. Choose a room between 100 and 450.","bad");
 if(!(r>=100&&r<=450))return say("#smsg","Room number must be between 100 and 450.","bad");
 student={n,u,d,r,role:$("#role").value};say("#smsg","Saved: "+n+" ("+u+", "+d+") – Room "+r,"good")}

/* menus */
const foodStore=Object.keys(FOOD);
$("#foodCols").innerHTML=foodStore.map((k,ci)=>`<div class="card col"><h3>${k}</h3>${FOOD[k].map((it,i)=>`<div class="item"><div class="r"><span class="nm">${pic(it[0])}<span>${it[0]}</span></span><span class="p">₹${it[1]}</span></div><div class="r">${it[2]?`<select id="f${ci}_${i}"><option>With sauce</option><option>Without sauce</option></select>`:"<span></span>"}<button class="sm" onclick="addFood(${ci},${i})">Add</button></div></div>`).join("")}</div>`).join("");
$("#statGrid").innerHTML=STAT.map((it,i)=>`<div class="card item" style="border:1px solid var(--line)"><div class="r"><span class="nm">${pic(it[0])}<span>${it[0]}</span></span><span class="p">₹${it[1]}</span></div><div class="r">${it[2]?`<select id="s${i}">${it[2].map(c=>`<option>${c}</option>`).join("")}</select>`:"<span></span>"}<button class="sm" onclick="addStat(${i})">Add</button></div></div>`).join("");
function put(name,price,opt,store){const k=name+"|"+opt,f=cart.find(c=>c.k===k);f?f.q++:cart.push({k,name,price,opt,store,q:1});renderCart()}
function addFood(c,i){const it=FOOD[foodStore[c]][i],s=$("#f"+c+"_"+i);put(it[0],it[1],s?s.value:"","food")}
function addStat(i){const it=STAT[i],s=$("#s"+i);put(it[0],it[1],s?s.value:"","stat")}
function xcalc(){const p=+$("#xp").value||0,c=+$("#xc").value||0;return p*c*(+$("#xt").value)}
["xp","xc","xt","xs"].forEach(i=>$("#"+i).addEventListener("input",()=>$("#xprice").textContent="₹"+xcalc()));
$("#xprice").textContent="₹"+xcalc();
function addXerox(){const p=+$("#xp").value,c=+$("#xc").value;if(!(p>0&&c>0))return say("#cmsg","Enter pages and copies.","bad");
 const f=$("#xf").files[0],t=$("#xt").selectedOptions[0].text.split(" (")[0];
 cart.push({k:"x"+Date.now(),name:"Xerox: "+(f?f.name:"document"),price:xcalc(),opt:`${p} pages × ${c} copies, ${$("#xs").value.toLowerCase()}, ${t}`,store:"xer",q:1,fixed:1});renderCart()}

/* cart */
function qtyTotal(){return cart.reduce((a,c)=>a+c.q,0)}
function total(){return cart.reduce((a,c)=>a+c.price*c.q,0)}
function chg(i,d){cart[i].q+=d;if(cart[i].q<1)cart.splice(i,1);renderCart()}
function renderCart(){$("#cc").textContent=qtyTotal();
 $("#cartBody").innerHTML=cart.length?cart.map((c,i)=>`<div class="line"><span>${c.name}${c.opt?`<br><span class="tag">${c.opt}</span>`:""}</span><span>${c.fixed?"":`<button class="sm" onclick="chg(${i},-1)">−</button> ${c.q} <button class="sm" onclick="chg(${i},1)">+</button>`} <b>₹${c.price*c.q}</b>${c.fixed?` <button class="sm alt" onclick="cart.splice(${i},1);renderCart()">Remove</button>`:""}</span></div>`).join("")+`<p><b>Total: ₹${total()}</b> · ${qtyTotal()} item(s)</p>`:'<p class="tag">Your cart is empty. Add food, stationery or Xerox.</p>'}
renderCart();

/* orders + robots */
function freeRobot(t){return ROBOTS[t].find(r=>!BUSY.has(r))}
function placeOrder(){
 if(!student)return say("#cmsg","Save valid student details first (see Student details).","bad");
 if(student.d==="MBA"||student.d==="MCA")return say("#cmsg","Not allowed: MBA and MCA students cannot book.","bad");
 const s=slotNow();if(!s)return say("#cmsg","Ordering is closed. Orders are accepted only in break and lunch slots.","bad");
 if(!cart.length)return say("#cmsg","Your cart is empty.","bad");
 if(qtyTotal()<2)return say("#cmsg","Only one item: the robot does not deliver single items. Add another item or collect it from the store.","bad");
 const types=[...new Set(cart.map(c=>c.store))],bots=[];
 for(const t of types){const r=freeRobot(t);if(!r)return say("#cmsg","All "+STORES[t]+" robots are busy. Try again in a minute.","bad");bots.push({t,r})}
 bots.forEach(b=>BUSY.add(b.r));
 orders.unshift({id:++oid,items:cart.map(c=>({...c})),total:total(),pm:$("#pm").value,room:student.r,slot:s[0],bots,step:0,st:"active",paid:false,t:0,time:Date.now()});
 cart=[];renderCart();say("#cmsg","Order #"+oid+" booked! "+bots.map(b=>b.r+"-Bot").join(", ")+" will deliver to Room "+student.r+".","good");renderOrders();location.hash="#track"}
function cancelOrder(id){const o=orders.find(x=>x.id===id);if(!o||o.paid||o.st!=="active"||Date.now()-o.time>CANCEL_MS)return;o.st="cancelled";o.bots.forEach(b=>BUSY.delete(b.r));renderOrders();refresh()}
function pay(id){const o=orders.find(x=>x.id===id);o.paid=true;renderOrders();
 setTimeout(()=>{o.st="delivered";o.bots.forEach(b=>BUSY.delete(b.r));renderOrders();refresh()},2500)}
function qr(seed){const n=25;let h=seed,o="";const rnd=()=>(h=(h*1103515245+12345)&0x7fffffff)/0x7fffffff;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const f=(x<7&&y<7)||(x>=n-7&&y<7)||(x<7&&y>=n-7),lx=x<7?x:x-(n-7),ly=y<7?y:y-(n-7);
  const on=f?(lx==0||lx==6||ly==0||ly==6||(lx>1&&lx<5&&ly>1&&ly<5)):rnd()>.5;if(on)o+=`<rect x="${x}" y="${y}" width="1" height="1"/>`}
 return `<svg viewBox="-1 -1 27 27" aria-label="UPI QR code">${o}</svg>`}
function renderOrders(){
 if(!orders.length)return;
 $("#ordList").innerHTML=orders.map(o=>{
  const act=o.st==="active",pct=Math.round(o.step/6*100),arr=o.step===6;
  const loc=STEPS[o.step].replace("your room","Room "+o.room);
  let body="";
  if(o.st==="cancelled")body='<p class="tg" style="color:var(--bad)">Order cancelled.</p>';
  else if(o.st==="delivered")body='<p class="tg" style="color:var(--ok)">✓ Delivered and paid successfully. The robot is going back to its store.</p>';
  else{body=`<div class="bar"><i style="width:${pct}%"></i></div><p><b>📍 ${loc}</b></p>`;
   if(arr&&!o.paid)body+=`<div class="pay">${o.pm==="UPI"?`<b>Scan to pay ₹${o.total}</b><br>${qr(o.id*77)}<br><button onclick="pay(${o.id})">I scanned – confirm payment</button>`:`<b>Robot cash tray is open: place ₹${o.total}</b><br><button onclick="pay(${o.id})">I placed the cash</button>`}</div>`;
   if(arr&&o.paid)body+='<div class="pay"><b style="color:var(--ok)">✓ Payment successful – collect your items</b></div>';
   const left=CANCEL_MS-(Date.now()-o.time);
   if(!o.paid&&left>0)body+=`<p><button class="alt sm" onclick="cancelOrder(${o.id})">Cancel order</button> <span class="tag">You can cancel for ${Math.floor(left/60000)}:${String(Math.floor(left/1000)%60).padStart(2,"0")} more</span></p>`;
   else if(!o.paid)body+='<p class="tag">The 5-minute cancel time is over. This order can no longer be cancelled.</p>'}
  return `<div class="card ord ${o.st==="cancelled"?"cancelled":""}"><b>Order #${o.id}</b> · ₹${o.total} · ${o.pm==="UPI"?"UPI QR on robot":"Cash on delivery"} · Room ${o.room} · ${o.slot}<br><span class="tag">${o.items.map(i=>i.q+"× "+i.name+(i.opt?" ("+i.opt+")":"")).join(", ")}</span><br><span class="tag">Robots: ${o.bots.map(b=>b.r+"-Bot ("+STORES[b.t]+")").join(", ")}</span>${body}</div>`}).join("")}
setInterval(()=>{let ch=0;orders.forEach(o=>{if(o.st==="active"&&o.step<6){o.step++;ch=1}});if(ch)renderOrders()},4000);

setInterval(()=>{if(orders.some(o=>o.st==="active"))renderOrders()},1000);
/* map animation */
const road=$("#road"),L=road.getTotalLength();
setInterval(()=>{let h="",txt=[];
 orders.filter(o=>o.st==="active").forEach(o=>{o.t+=(POS[o.step]-o.t)*.07;
  o.bots.forEach((b,i)=>{const p=road.getPointAtLength(Math.max(0,o.t-i*.025)*L);
   h+=`<g transform="translate(${p.x},${p.y})"><circle r="13" fill="${COLORS[b.t]}"/><text x="-7" y="5" style="font-size:14px;fill:#fff">🤖</text><text y="-18" text-anchor="middle">${b.r}-Bot</text></g>`});
  txt.push("Order #"+o.id+": "+STEPS[o.step].replace("your room","Room "+o.room))});
 $("#dots").innerHTML=h;if(txt.length)$("#trackTxt").textContent=txt.join("  |  ");else if(orders.length)$("#trackTxt").textContent="No robot on the road right now."},60);
refresh();