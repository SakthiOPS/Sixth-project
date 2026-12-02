const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v)), load=k=>JSON.parse(localStorage.getItem(k)||"[]");

function validPassword(p){return p.length>=8 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[!@#$%^&*(),.?":{}|<>_\-\[\]\/]/.test(p) && /\d/.test(p);}
$$(".tabs button").forEach(btn=>btn.onclick=()=>{$$(".tabs button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");$("#authTitle").textContent=btn.dataset.role==="academy"?"Academy Login":"Student Login";$("#authSub").textContent=btn.dataset.role==="academy"?"Secure access to the DIGI MASTER dashboard":"Access your enrolled courses and details";});
$("#loginForm").onsubmit=e=>{e.preventDefault();let u=$("#username").value.trim(),p=$("#password").value,err=$("#loginError");if(!u){err.textContent="Username is required.";return}if(!validPassword(p)){err.textContent="Password must contain uppercase + lowercase + number + special character, with at least 8 characters.";return}err.textContent="";$("#auth").classList.add("hidden");$("#app").classList.remove("hidden");$("#welcomeUser").textContent=u;openPage("homePage");const v=$(".hero-video"); v?.play().catch(()=>{}); if(v){v.muted=false; v.volume=.7;} $("#soundBtn").textContent="🔊 Sound On";};
$("#logout").onclick=()=>{$("#app").classList.add("hidden");$("#auth").classList.remove("hidden");$("#password").value=""};
$$(".enroll").forEach(b=>b.onclick=()=>{$("#courseSelect").value=b.dataset.course;$("#enroll").scrollIntoView({behavior:"smooth"})});
$("#enrollForm").onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let a=load("enrollments");a.push({...d,id:"EN"+Date.now().toString().slice(-6),status:"Pending"});save("enrollments",a);$("#enrollMsg").textContent="✓ Enrollment saved";e.target.reset()};
$("#meetingForm").onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));let a=load("meetings");a.push({...d,id:"MT"+Date.now().toString().slice(-6),status:"Scheduled"});save("meetings",a);alert("Demo class / counseling booked successfully.");e.target.reset()};

const products=[
{id:1,n:"MDS Wireless Mouse",c:"Accessories",p:799,i:"🖱️",d:"Comfortable wireless mouse for everyday work."},
{id:2,n:"MDS Mechanical Keyboard",c:"Tech",p:1499,i:"⌨️",d:"Compact keyboard for coding and study."},
{id:3,n:"Student Notebook Pack",c:"Study",p:299,i:"📚",d:"Premium notebooks for academy notes."},
{id:4,n:"MDS USB Drive 64GB",c:"Tech",p:649,i:"💾",d:"Portable storage for projects and files."},
{id:5,n:"Coding Headset",c:"Accessories",p:1199,i:"🎧",d:"Clear audio for online classes."},
{id:6,n:"Academy Backpack",c:"Accessories",p:999,i:"🎒",d:"Simple backpack for students."}];
let cart=load("mdsCart");
function render(){let q=$("#search").value.toLowerCase(),c=$("#cat").value;let list=products.filter(p=>(c==="All"||p.c===c)&&p.n.toLowerCase().includes(q));$("#products").innerHTML=list.map(p=>`<article class="product"><div class="pimg">${p.i}</div><div class="pbody"><h3>${p.n}</h3><p>${p.d}</p><div class="pmeta"><strong>₹${p.p.toLocaleString("en-IN")}</strong><span>${p.c}</span></div><button class="add" data-id="${p.id}">Add to Cart</button></div></article>`).join("");$$(".add").forEach(b=>b.onclick=()=>{cart.push(products.find(p=>p.id==b.dataset.id));save("mdsCart",cart);renderCart()})}
function renderCart(){$("#count").textContent=cart.length;$("#cartItems").innerHTML=cart.length?cart.map((p,i)=>`<div class="item"><span>${p.i} ${p.n}</span><b>₹${p.p.toLocaleString("en-IN")} <button data-i="${i}">Remove</button></b></div>`).join(""):"<p>Your cart is empty.</p>";$("#total").textContent="₹"+cart.reduce((s,p)=>s+p.p,0).toLocaleString("en-IN");$$(".item button").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);save("mdsCart",cart);renderCart()})}
$("#search").oninput=render;$("#cat").onchange=render;$("#cartBtn").onclick=()=>$("#cartPanel").classList.remove("hidden");$("#closeCart").onclick=()=>$("#cartPanel").classList.add("hidden");$("#checkout").onclick=()=>{if(!cart.length)return alert("Cart is empty.");let tx={id:"MDS"+Date.now().toString().slice(-7),items:cart.map(x=>x.n),amount:cart.reduce((s,p)=>s+p.p,0),status:"Demo Paid",date:new Date().toLocaleDateString()};let a=load("mdsTransactions");a.push(tx);save("mdsTransactions",a);alert("Demo transaction created: "+tx.id);cart=[];save("mdsCart",cart);renderCart()};
render();renderCart();

const heroVideo=$(".hero-video"), soundBtn=$("#soundBtn");
if(heroVideo&&soundBtn){
  heroVideo.muted=false; heroVideo.volume=.7;
  soundBtn.onclick=()=>{heroVideo.muted=!heroVideo.muted;soundBtn.textContent=heroVideo.muted?"🔇 Sound Off":"🔊 Sound On";if(!heroVideo.muted) heroVideo.play().catch(()=>{});};
}

// Dashboard page navigation
const titles={homePage:"Dashboard",coursesPage:"Courses",enrollPage:"Enrollment",meetingsPage:"Meetings",commercePage:"MDS Digital Commerce",paymentsPage:"Transactions",adsPage:"Video Ads"};
function openPage(id){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active-page"));$("#"+id)?.classList.add("active-page");document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===id));$("#pageTitle").textContent=titles[id]||"Dashboard";$("#sidebar")?.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
$$(".nav-item").forEach(n=>n.onclick=()=>openPage(n.dataset.page));
$$("[data-page]").forEach(n=>n.onclick=()=>openPage(n.dataset.page));
$("#menuBtn")?.addEventListener("click",()=>document.querySelector(".sidebar")?.classList.toggle("open"));
$("#mobileLogout")?.addEventListener("click",()=>$("#logout")?.click());
const adTitles={1:"MDS Digital Campaign",2:"Digital Growth",3:"Smart Business",4:"Brand Showcase"};
$$(".ad-card").forEach(card=>card.addEventListener("click",()=>{const id=card.dataset.ad,p=$("#adPlayer");$("#adTitle").textContent=adTitles[id]||"MDS Digital Ad";p.src=`assets/ads/ad-${id}.mp4`;$("#adModal").classList.remove("hidden");p.currentTime=0;p.play().catch(()=>{});}));
$("#adClose")?.addEventListener("click",()=>{const p=$("#adPlayer");p.pause();p.removeAttribute("src");p.load();$("#adModal").classList.add("hidden");});
$("#adModal")?.addEventListener("click",e=>{if(e.target.id==="adModal")$("#adClose").click();});

window.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#adModal")?.classList.contains("hidden"))$("#adClose").click();});
