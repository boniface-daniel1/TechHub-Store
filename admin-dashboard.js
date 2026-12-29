const ADMIN_EMAIL = "machinecitysim@gmail.com";
const ADMIN_PASS = "TechHubAdmin123";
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
if(localStorage.getItem('th_admin')==='yes'){document.getElementById('loginBox').style.display='none';document.getElementById('dash').style.display='block';setTimeout(loadAdmin,200);}
function loadAdmin(){
  let orders=JSON.parse(localStorage.getItem('th_orders'))||[];
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  let total=0;for(let i=0;i<orders.length;i++){total+=orders[i].total;}
  document.getElementById('statSales').innerText='₦'+total.toLocaleString();
  document.getElementById('statOrders').innerText=orders.length;
  document.getElementById('statCustomers').innerText=orders.length;
  document.getElementById('statCoins').innerText=localStorage.getItem('th_coins')||0;
  let oh='';for(let i=0;i<orders.length;i++){let o=orders[i];oh+='<div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0"><b>'+o.id+'</b> - ₦'+o.total.toLocaleString()+' - '+o.method+'<br>Status: <select onchange="changeStatus('+i+',this.value)"><option>Confirmed</option><option>Packed</option><option>On Delivery</option><option>Delivered</option></select><br><small>'+(o.date||'')+' • '+o.items+' items</small></div>';}
  document.getElementById('orderList').innerHTML=oh||'No orders yet';
  let sh='';for(let i=0;i<products.length;i++){let p=products[i];sh+='<p>'+p.name+' - Stock: '+p.stock+(p.stock<=2?' LOW STOCK':'')+' • Sold: '+(p.sales||0)+'</p>';}
  document.getElementById('stockList').innerHTML=sh||'Open store first to load products.';
}
function changeStatus(i,val){let orders=JSON.parse(localStorage.getItem('th_orders'))||[];orders[i].status=val;localStorage.setItem('th_orders',JSON.stringify(orders));alert('Order '+orders[i].id+' now: '+val);loadAdmin();}
function addProduct(){
  let name=document.getElementById('newName').value;let price=parseInt(document.getElementById('newPrice').value);
  let img=document.getElementById('newImg').value||'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500';
  let stock=parseInt(document.getElementById('newStock').value||'5');let cat=document.getElementById('newCat').value||'ios';
  if(!name||!price) return alert('Enter Name + Price');
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  products.push({id:Date.now(),name:name,cat:cat,cond:'New',price:price,old:Math.round(price*1.1),img:img,stock:stock,sales:0,best:false});
  localStorage.setItem('th_products',JSON.stringify(products));alert('Product Added! It will show in store now.');loadAdmin();
}
