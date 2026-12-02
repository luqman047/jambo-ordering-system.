
const categories=[["Soda & Malta","🥤"],["Juisi","🧃"],["Maji","💧"],["Mikate","🍞"],["Biskuti","🍪"],["Pipi","🍬"],["Ice cream","🍦"],["Maziwa","🥛"],["Asali","🍯"],["Jambo Zoo","🎟️"]];
let selected="Zote", cart=JSON.parse(localStorage.getItem("jambo_cart")||"[]"), profile=JSON.parse(localStorage.getItem("jambo_profile")||"null");
let products=[
// Official Jambo Group product catalogue: carbonated drinks and Malta
["Jambo Cola","Soda & Malta","🥤","300ml"],["Jambo Vito","Soda & Malta","🫐","300ml"],["Jambo Cocopine","Soda & Malta","🍍","300ml"],["Jambo Orange","Soda & Malta","🍊","300ml"],["Jambo Ginger","Soda & Malta","🫚","300ml"],["Jambo Pineapple Extra","Soda & Malta","🍍","300ml"],["Jambo Lemon","Soda & Malta","🍋","300ml"],["Jambo Apple Crush","Soda & Malta","🍏","300ml"],["Jambo Chungwa","Soda & Malta","🍊","300ml"],["Jambo Lemon Lime","Soda & Malta","🍋","300ml"],["Jambo Mwamba","Soda & Malta","🥤","Ukubwa uthibitishwe"],["Jambo Malta Apple","Soda & Malta","🥤","300ml"],["Jambo Malta Coffee","Soda & Malta","☕","300ml"],["Jambo Malta Pineapple","Soda & Malta","🍍","300ml"],
// Juice range. Zabibu is listed by Jambo as a juice drink, not a carbonated soda.
["Jambo Zabibu","Juisi","🍇","Ukubwa uthibitishwe"],["Jambo Multi Fruit Juice","Juisi","🍹","Ukubwa uthibitishwe"],["Jambo Mango Juice","Juisi","🥭","Ukubwa uthibitishwe"],["Jambo Apple Juice","Juisi","🍏","Ukubwa uthibitishwe"],["Jambo Embe Dodo","Juisi","🥭","300ml / 500ml / 1L"],["Jambo Embe Boribo","Juisi","🥭","300ml"],["Jambo Jambolina","Juisi","🍹","Ukubwa uthibitishwe"],["Jambo Mango Pineapple","Juisi","🍍","300ml"],["Jambo Orange Milk","Juisi","🥛","300ml"],["Jambo Ukwaju Juice","Juisi","🥤","300ml"],["Jambo Passion Extra","Juisi","🥭","Ukubwa uthibitishwe"],["Jambo Matunda Mix","Juisi","🍹","Ukubwa uthibitishwe"],
["Jambo Water","Maji","💧","500ml"],["Jambo Water","Maji","💧","1600ml"],["Jambo Water","Maji","💧","20L"],
["Jambo White Bread","Mikate","🍞","Ukubwa uthibitishwe"],["Jambo Brown Bread","Mikate","🍞","Ukubwa uthibitishwe"],["Jambo Coconut Bread","Mikate","🥥","Ukubwa uthibitishwe"],["Jambo Milk Bread","Mikate","🥛","Ukubwa uthibitishwe"],["Jambo French Sticks","Mikate","🥖","Ukubwa uthibitishwe"],["Jambo Star Cake","Mikate","🍰","Ukubwa uthibitishwe"],["Jambo Mandazi","Mikate","🥯","Ukubwa uthibitishwe"],["Jambo Queen Cakes","Mikate","🧁","Ukubwa uthibitishwe"],
["Hazelnut Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Chocolate Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Mango Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Lemon Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Orange Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Pineapple Sandwich Biscuits","Biskuti","🍪","Pakiti"],["Marie Biscuits","Biskuti","🍪","Pakiti"],["Milk Glucose Biscuits","Biskuti","🍪","Pakiti"],["Glucose Biscuits","Biskuti","🍪","Pakiti"],
["Cherry Flavour Sweets","Pipi","🍒","Pakiti"],["Mint / Freshmint Sweets","Pipi","🌿","Pakiti"],["Pineapple Flavour Sweets","Pipi","🍍","Pakiti"],["Strawberry Flavour Sweets","Pipi","🍓","Pakiti"],
["Chocolate Ice Cream","Ice cream","🍫","55ml / 75ml"],["Vanilla Ice Cream","Ice cream","🍦","55ml / 75ml"],["Strawberry Ice Cream","Ice cream","🍓","55ml / 75ml"],["Ukwaju Ice Cream","Ice cream","🥭","55ml / 75ml"],["Milkshake Ice Cream","Ice cream","🥤","55ml / 75ml"],["Mango Ice Cream","Ice cream","🥭","Ukubwa uthibitishwe"],["Orange Ice Cream","Ice cream","🍊","Ukubwa uthibitishwe"],
["Jambo Honey Glass 250g","Asali","🍯","250g"],["Jambo Honey Glass 850g","Asali","🍯","850g"],["Jambo Honey Plastic 250g","Asali","🍯","250g"],["Jambo Honey Plastic 850g","Asali","🍯","850g"]
];
function money(n){return "TZS "+Number(n||0).toLocaleString("en-US")}
function showView(view){
  ["welcomeView","storeView","categoryView"].forEach(id=>document.getElementById(id).classList.toggle("hidden",id!==view));
  document.getElementById("zooBooking").style.display=(view==="categoryView" && selected==="Jambo Zoo")?"block":"none";
}
function renderCats(){
  document.getElementById("categories").innerHTML=categories.map(([n,e])=>`<button class="cat category-tile" data-cat="${n}"><span>${e}</span><b>${n}</b><small>Fungua kundi</small></button>`).join("");
  document.querySelectorAll("#categories [data-cat]").forEach(btn=>btn.onclick=()=>openCategory(btn.dataset.cat));
}
function renderCategoryLinks(){
  document.getElementById("categoryLinks").innerHTML=categories.map(([n])=>`<button class="category-link ${selected===n?'active':''}" data-linkcat="${n}">${n}</button>`).join("");
  document.querySelectorAll("[data-linkcat]").forEach(btn=>btn.onclick=()=>openCategory(btn.dataset.linkcat));
}
function openCategory(name){
  selected=name;document.getElementById("search").value="";
  document.getElementById("catTitle").textContent=name;
  renderCategoryLinks();renderProducts();showView("categoryView");
}
function renderProducts(){
  let q=document.getElementById("search").value.toLowerCase();
  let list=products.filter(p=>p[1]===selected && p[0].toLowerCase().includes(q));
  document.getElementById("catTitle").textContent=selected;
  document.getElementById("productCount").textContent=list.length+" bidhaa";
  document.getElementById("products").innerHTML=list.map((p,i)=>`<article class="product"><div class="product-art">${p[2]}</div><div class="product-body"><h3>${p[0]}</h3><small>${p[1]} · ${p[3]||"Ukubwa uthibitishwe"}</small><select class="select" id="unit${i}"><option value="Carton">Carton</option><option value="Piece">Piece</option><option value="Unit">Unit</option></select><div class="field"><label>Idadi</label><input type="number" min="1" value="1" id="qty${i}"></div><div class="product-bottom"><span class="price">Bei ithibitishwe</span><button class="tinybtn" data-add="${i}">+ Cart</button></div></div></article>`).join("")|| (selected==="Maziwa" ? '<div class="empty"><b>Bidhaa za maziwa hazijathibitishwa kwenye katalogi rasmi ya Jambo.</b><br>Jambo inaorodhesha Jambo Milk Bread na Jambo Orange Milk Juice; hatujaweka maziwa ya chupa wala bei bila uthibitisho wa kampuni.</div>' : '<div class="empty">Hakuna bidhaa zilizopatikana kwenye kundi hili.</div>');
  document.querySelectorAll("[data-add]").forEach(btn=>btn.onclick=()=>{
    let i=+btn.dataset.add,p=list[i],unit=document.getElementById("unit"+i).value,qty=Math.max(1,+document.getElementById("qty"+i).value);
    const existing=cart.find(x=>x.name===p[0]&&x.unit===unit);
    if(existing) existing.qty+=qty; else cart.push({name:p[0],category:p[1],unit,qty,price:null});
    saveCart();btn.textContent="Imeongezwa ✓";setTimeout(()=>btn.textContent="+ Cart",850);
  });
}
function saveCart(){localStorage.setItem("jambo_cart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function openModal(title,html){document.getElementById("modalTitle").textContent=title;document.getElementById("modalContent").innerHTML=html;document.getElementById("modal").style.display="grid"}
function account(){openModal("Taarifa za mteja",`<div class="field"><label>Jina kamili</label><input id="pname" value="${profile?.name||""}"></div><div class="field"><label>Namba ya simu</label><input id="pphone" value="${profile?.phone||""}" placeholder="07XXXXXXXX"></div><div class="field"><label>Eneo unaloishi / delivery address</label><textarea id="paddress">${profile?.address||""}</textarea></div><button class="btn" id="saveProfile">Hifadhi taarifa</button>`);document.getElementById("saveProfile").onclick=()=>{profile={name:pname.value.trim(),phone:pphone.value.trim(),address:paddress.value.trim()};if(!profile.name||!profile.phone||!profile.address)return alert("Jaza taarifa zote.");localStorage.setItem("jambo_profile",JSON.stringify(profile));document.getElementById("modal").style.display="none";alert("Taarifa zimehifadhiwa kwenye kifaa hiki.")}}
function showCart(){let total=0;openModal("Cart yako",`${cart.length?cart.map((x,i)=>`<div class="cartline"><div><b>${x.name}</b><br><small>${x.qty} × ${x.unit}</small></div><button class="pill" data-remove="${i}">Ondoa</button></div>`).join(""):'<div class="empty">Cart bado haina bidhaa.</div>'}<div class="notice">Bei za bidhaa na gharama za delivery zitathibitishwa na kampuni kabla ya malipo/dispatch.</div><div class="field"><label>Maelezo ya ziada</label><textarea id="notes" placeholder="Maelekezo ya delivery..."></textarea></div><button class="btn" id="checkout">Tuma ombi la oda</button>`);document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.remove,1);saveCart();showCart()});document.getElementById("checkout").onclick=submitOrder}
function submitOrder(){
  if(!profile){alert("Tafadhali jaza taarifa zako kwanza.");account();return}
  if(!cart.length)return alert("Ongeza bidhaa kwanza.");
  let order={id:"JBO-"+Date.now().toString().slice(-8),created:new Date().toISOString(),customer:profile,items:cart,notes:document.getElementById("notes").value,status:"New",total:null};
  let orders=JSON.parse(localStorage.getItem("jambo_orders")||"[]");orders.unshift(order);localStorage.setItem("jambo_orders",JSON.stringify(orders));cart=[];saveCart();
  document.getElementById("modal").style.display="none";showReceipt(order);
}
function showReceipt(order){
  const date=new Date(order.created).toLocaleString("sw-TZ");
  const rows=order.items.map(x=>`<div class="receipt-row"><span>${x.name}<small>${x.qty} × ${x.unit}</small></span><b>Bei itathibitishwa</b></div>`).join("");
  openModal("Receipt ya oda yako",`<div class="receipt-paper"><div class="receipt-brand">JAMBO GROUP</div><div class="receipt-title">ORDER RECEIPT</div><div class="receipt-meta"><span>Namba ya oda</span><b>${order.id}</b></div><div class="receipt-meta"><span>Tarehe</span><b>${date}</b></div><div class="receipt-meta"><span>Mteja</span><b>${order.customer.name}</b></div><div class="receipt-meta"><span>Simu</span><b>${order.customer.phone}</b></div><div class="receipt-meta"><span>Delivery</span><b>${order.customer.address}</b></div><hr>${rows}<hr><div class="receipt-meta"><span>Jumla</span><b>Itathibitishwa na Jambo</b></div><div class="notice success">Oda yako imepokelewa kwa ajili ya uhakiki. Kampuni itawasiliana nawe kuthibitisha bei na delivery.</div></div><div class="receipt-actions"><button class="btn secondary" id="closeReceipt">Funga</button><button class="btn" id="orderAgain">Agiza tena</button></div>`);
  document.getElementById("closeReceipt").onclick=()=>document.getElementById("modal").style.display="none";
  document.getElementById("orderAgain").onclick=()=>{document.getElementById("modal").style.display="none";showView("storeView")};
}
document.getElementById("accountBtn").onclick=account;
document.getElementById("cartBtn").onclick=showCart;
document.getElementById("closeModal").onclick=()=>document.getElementById("modal").style.display="none";
document.getElementById("search").oninput=renderProducts;
document.getElementById("clearSearch").onclick=()=>{document.getElementById("search").value="";renderProducts()};
document.getElementById("startShopping").onclick=()=>showView("storeView");
document.getElementById("backCategories").onclick=()=>showView("storeView");
document.getElementById("zooAdd").onclick=()=>{let d=document.getElementById("zooDate").value,q=+document.getElementById("zooQty").value;if(!profile)return account();if(!d||q<1)return alert("Chagua tarehe na idadi ya tiketi.");cart.push({name:"Jambo Zoo Ticket",category:"Jambo Zoo",unit:"Ticket",qty:q,price:null,date:d});saveCart();document.getElementById("zooAdd").textContent="Imeongezwa ✓"};
renderCats();renderProducts();saveCart();showView("welcomeView");
if(!profile)setTimeout(account,500);
