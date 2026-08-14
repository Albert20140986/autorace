const products=[
{name:"Բուրգեր",price:2500,emoji:"🍔"},
{name:"Պիցցա",price:4500,emoji:"🍕"},
{name:"Սուրճ",price:1200,emoji:"☕"},
{name:"Քաղցրավենիք",price:1800,emoji:"🍰"},
{name:"Սենդվիչ",price:2200,emoji:"🥪"},
{name:"Հյութ",price:1000,emoji:"🧃"}
];
let cart=[];
const money=n=>n.toLocaleString("hy-AM")+" ֏";
document.getElementById("products").innerHTML=products.map((p,i)=>`
<div class="card"><div class="pic">${p.emoji}</div><h3>${p.name}</h3>
<div class="price">${money(p.price)}</div><button class="add" onclick="add(${i})">Ավելացնել զամբյուղ</button></div>`).join("");
function add(i){cart.push(products[i]);update();openCart()}
function update(){document.getElementById("count").textContent=cart.length}
function openCart(){render();document.getElementById("modal").classList.remove("hidden")}
function closeCart(){document.getElementById("modal").classList.add("hidden")}
function render(){
 let items=document.getElementById("items");
 items.innerHTML=cart.length?cart.map((p,i)=>`<div class="row"><span>${p.emoji} ${p.name}</span><span>${money(p.price)} <button onclick="removeItem(${i})">✕</button></span></div>`).join(""):"<p>Զամբյուղը դատարկ է։</p>";
 document.getElementById("total").textContent=money(cart.reduce((s,p)=>s+p.price,0));
}
function removeItem(i){cart.splice(i,1);update();render()}
function sendOrder(){
 const name=document.getElementById("name").value.trim(),phone=document.getElementById("phone").value.trim(),address=document.getElementById("address").value.trim();
 if(!cart.length)return show("Ավելացրու ապրանք։");
 if(!name||!phone||!address)return show("Լրացրու անունը, հեռախոսը և հասցեն։");
 show("✅ Պատվերը ընդունված է։ Հետո այստեղ կարող ենք միացնել Telegram/WhatsApp կամ իրական պատվերի համակարգ։");
 cart=[];update();render();
}
function show(t){document.getElementById("message").textContent=t}
