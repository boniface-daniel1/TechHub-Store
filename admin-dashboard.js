// TechHub Admin Dashboard - Separate File
// CHANGE THIS to your own admin email
const ADMIN_EMAIL = "machinecitysim@gmail.com"; // <- put your email here
const ADMIN_PASS = "Success_Chiamaka123"; // <- change this password

function adminLogin(){
  let e = document.getElementById('adminEmail').value;
  let p = document.getElementById('adminPass').value;
  if(e === ADMIN_EMAIL && p === ADMIN_PASS){
    localStorage.setItem('th_admin','yes');
    document.getElementById('loginBox').style.display='none';
    document.getElementById('dash').style.display='block';
    loadAdmin();
  } else {
    document.getElementById('adminMsg').innerText = 'Wrong Admin Email / Password. Only admin can enter.';
  }
}
if(localStorage.getItem('th_admin')==='yes'){
  document.getElementById('loginBox').style.display='none';
  document.getElementById('dash').style.display='block';
  setTimeout(loadAdmin,200);
}
function loadAdmin(){
  let orders = JSON.parse(localStorage.getItem('th_orders'))||[];
  let products = JSON.parse(localStorage.getItem('th_products'))||[];
  // If products empty, use default from store - they will appear after first store load
  let total = orders.reduce((a,o)=>a+o.total,0);
  document.getElementById('statSales').innerText = '₦'+total.toLocaleString();
  document.getElementById('statOrders').innerText = orders.length;
  document.getElementById('statCustomers').innerText = orders.length; // 1 order = 1 customer for now
  document.getElementById('statCoins').innerText = localStorage.getItem('th_coins')||0;
  document.getElementById('orderList').innerHTML = orders.map((o,i)=>`
    <div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0">
    <b>${o.id}</b> - ₦${o.total.toLocaleString()} - ${o.method}<br>
    Status: <select onchange="changeStatus(${i},this.value)">
    <option ${o.status==='Confirmed'?'selected':''}>Confirmed</option>
    <option ${o.status==='Packed'?'selected':''}>Packed</option>
    <option ${o.status==='On Delivery'?'selected':''}>On Delivery</option>
    <option ${o.status==='Delivered'?'selected':''}>Delivered</option></select>
    <br><small>${o.date||''} • ${o.items} items</small></div>`).join('') || 'No orders yet';
  document.getElementById('stockList').innerHTML = products.map(p=>`
    <p>${p.name} - Stock: ${p.stock} ${p.stock<=2?'⚠️ LOW STOCK - Restock!':''} • Sold: ${p.sales||0}</p>`).join('') || 'Open store first to load products, then come back.';
}
function changeStatus(i,val){
  let orders = JSON.parse(localStorage.getItem('th_orders'))||[];
  orders[i].status = val;
  localStorage.setItem('th_orders',JSON.stringify(orders));
  alert('Order '+orders[i].id+' now: '+val+' — Customer will see this in Order Tracking');
  loadAdmin();
}
function addProduct(){
  let name=document.getElementById('newName').value;
  let price=parseInt(document.getElementById('newPrice').value);
  let img=document.getElementById('newImg').value || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500';
  let stock=parseInt(document.getElementById('newStock').value||'5');
  if(!name||!price) return alert('Enter Name + Price');
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  // If empty, load defaults from store logic
  if(!products.length){
    products=[
      {id:1,name:'iPhone 13 128GB',brand:'Apple',cond:'UK Used',price:385000,img:'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',stock:5,sales:42},
      {id:2,name:'Samsung S22 256GB',brand:'Samsung',cond:'New',price:420000,img:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500',stock:3,sales:28}
    ];
  }
  products.push({id:Date.now(),name,brand:'Apple',cond:'UK Used',price,img,stock,sales:0});
  localStorage.setItem('th_products',JSON.stringify(products));
  alert('Product Added! It will show in store now.');
  loadAdmin();
}
