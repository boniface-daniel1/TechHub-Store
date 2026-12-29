// TechHub Admin - Separate File
const ADMIN_EMAIL = "machinecitysim@gmail.com"; // <- CHANGE to your real email
const ADMIN_PASS = "TechHubAdmin123"; // <- CHANGE to your secret password

function adminLogin(){
  let e=document.getElementById('adminEmail').value;
  let p=document.getElementById('adminPass').value;
  if(e===ADMIN_EMAIL && p===ADMIN_PASS){
    localStorage.setItem('th_admin','yes');
    document.getElementById('loginBox').style.display='none';
    document.getElementById('dash').style.display='block';
    loadAdmin();
  } else { document.getElementById('adminMsg').innerText='Wrong Admin Email / Password.'; }
}
if(localStorage.getItem('th_admin')==='yes'){ document.getElementById('loginBox').style.display='none'; document.getElementById('dash').style.display='block'; setTimeout(loadAdmin,200); }
function loadAdmin(){
  let orders=JSON.parse(localStorage.getItem('th_orders'))||[];
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  let total=orders.reduce((a,o)=>a+o.total,0);
  document.getElementById('statSales').innerText='₦'+total.toLocaleString();
  document.getElementById('statOrders').innerText=orders.length;
  document.getElementById('statCustomers').innerText=orders.length;
  document.getElementById('statCoins').innerText=localStorage.getItem('th_coins')||0;
  document.getElementById('orderList').innerHTML=orders.map((o,i)=>`<div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0"><b>${o.id}</b> - ₦${o.total.toLocaleString()} - ${o.method}<br>Status: <select onchange="changeStatus(${i},this.value)"><option ${o.status==='Confirmed'?'selected':''}>Confirmed</option><option ${o.status==='Packed'?'selected':''}>Packed</option><option ${o.status==='On Delivery'?'selected':''}>On Delivery</option><option ${o.status==='Delivered'?'selected':''}>Delivered</option></select><br><small>${o.date||''} • ${o.items} items</small></div>`).join('')||'No orders yet';
  document.getElementById('stockList').innerHTML=products.map(p=>`<p>${p.name} - Stock: ${p.stock} ${p.stock<=2?'⚠️ LOW STOCK':''} • Sold: ${p.sales||0}</p>`).join('')||'Open store first to load products.';
}
function changeStatus(i,val){let orders=JSON.parse(localStorage.getItem('th_orders'))||[];orders[i].status=val;localStorage.setItem('th_orders',JSON.stringify(orders));alert('Order '+orders[i].id+' now: '+val);loadAdmin();}
function addProduct(){
  let name=document.getElementById('newName').value;let price=parseInt(document.getElementById('newPrice').value);
  let img=document.getElementById('newImg').value||'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500';
  let stock=parseInt(document.getElementById('newStock').value||'5');let cat=document.getElementById('newCat').value||'ios';
  if(!name||!price) return alert('Enter Name + Price');
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  products.push({id:Date.now(),name,cat,brand:cat,cond:'New',price,old:Math.round(price*1.1),img,stock,sales:0,best:false});
  localStorage.setItem('th_products',JSON.stringify(products));alert('Product Added! It will show in store now.');loadAdmin();
}
