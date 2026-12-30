const SUPABASE_URL = 'https://njfyfjfdbpeeqtafkkzd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_3cMijoniyv75wVtQfQDFDg_32KMjh2L';
const ADMIN_EMAIL = "machinecitysim@gmail.com";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
async function adminLogin(){
  let e=document.getElementById('adminEmail').value.trim().toLowerCase();
  let p=document.getElementById('adminPass').value;
  if(e!==ADMIN_EMAIL){document.getElementById('adminMsg').innerText='This email is not admin.';return;}
  let res = await supabaseClient.auth.signInWithPassword({email:e,password:p});
  if(res.error){document.getElementById('adminMsg').innerText=res.error.message;return;}
  localStorage.setItem('th_admin','yes');
  document.getElementById('loginBox').style.display='none';
  document.getElementById('dash').style.display='block';
  loadAdmin();
}
async function adminLogout(){await supabaseClient.auth.signOut();localStorage.removeItem('th_admin');location.reload();}
async function checkAdmin(){
  if(localStorage.getItem('th_admin')!=='yes') return;
  let r = await supabaseClient.auth.getUser();
  if(r.data && r.data.user && r.data.user.email.toLowerCase()===ADMIN_EMAIL){
    document.getElementById('loginBox').style.display='none';
    document.getElementById('dash').style.display='block';
    loadAdmin();
  }
}
checkAdmin();
setInterval(loadAdmin, 10000);
function loadAdmin(){
  if(document.getElementById('dash').style.display==='none') return;
  let orders=JSON.parse(localStorage.getItem('th_orders'))||[];
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  let a=JSON.parse(localStorage.getItem('th_analytics')||'{"total":0,"today":0,"paid":0}');
  let total=0;for(let i=0;i<orders.length;i++){total+=orders[i].total;}
  let paidVisitors = a.paid || orders.length;
  let totalVisitors = a.total || 0;
  let conversion = totalVisitors>0 ? Math.round((paidVisitors/totalVisitors)*100) : 0;
  let notPaid = Math.max(0, totalVisitors - paidVisitors);
  let lastSeen = parseInt(localStorage.getItem('th_last_seen')||'0');
  let online = (Date.now()-lastSeen < 120000) ? 1 : 0;
  if(document.getElementById('statVisitors')){
    document.getElementById('statVisitors').innerText=totalVisitors.toLocaleString();
    document.getElementById('statToday').innerText=(a.today||0).toLocaleString();
    document.getElementById('statOnline').innerText=online;
    document.getElementById('statPaidVisitors').innerText=paidVisitors.toLocaleString();
    document.getElementById('statConversion').innerText=conversion+'%';
    document.getElementById('statNotPaid').innerText=notPaid.toLocaleString();
    document.getElementById('statSales').innerText='₦'+total.toLocaleString();
    document.getElementById('statOrders').innerText=orders.length;
    document.getElementById('statCustomers').innerText=orders.length;
    document.getElementById('statCoins').innerText=localStorage.getItem('th_coins')||0;
    let top = products.slice().sort(function(x,y){return (y.sales||0)-(x.sales||0)})[0];
    document.getElementById('statTop').innerText=top?top.name:'-';
    document.getElementById('statLow').innerText=products.filter(function(p){return p.stock<=2}).length;
  }
  let oh='';for(let i=0;i<orders.length;i++){let o=orders[i];oh+='<div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0"><b>'+o.id+'</b> - ₦'+o.total.toLocaleString()+' - '+o.method+'<br>Status: <select onchange="changeStatus('+i+',this.value)"><option '+(o.status==='Confirmed'?'selected':'')+'>Confirmed</option><option '+(o.status==='Packed'?'selected':'')+'>Packed</option><option '+(o.status==='On Delivery'?'selected':'')+'>On Delivery</option><option '+(o.status==='Delivered'?'selected':'')+'>Delivered</option></select><br><small>'+(o.date||'')+' • '+o.items+' items • '+(o.name||'')+'</small></div>';}
  document.getElementById('orderList').innerHTML=oh||'No orders yet';
  let sh='';for(let i=0;i<products.length;i++){let p=products[i];sh+='<p>'+p.name+' - Stock: '+p.stock+(p.stock<=2?' LOW STOCK':'')+' • Sold: '+(p.sales||0)+' • <button onclick="deleteProduct('+p.id+')" style="width:auto;padding:4px 10px;background:#ef4444">Delete</button></p>';}
  document.getElementById('stockList').innerHTML=sh||'Open store first to load products.';
}
function changeStatus(i,val){let orders=JSON.parse(localStorage.getItem('th_orders'))||[];orders[i].status=val;localStorage.setItem('th_orders',JSON.stringify(orders));alert('Order '+orders[i].id+' now: '+val);loadAdmin();}
function addProduct(){
  let name=document.getElementById('newName').value;let price=parseInt(document.getElementById('newPrice').value);
  let img=document.getElementById('newImg').value||'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500';
  let stock=parseInt(document.getElementById('newStock').value||'5');let cat=document.getElementById('newCat').value||'ios';
  if(!name||!price) return alert('Enter Name + Price');
  let products=JSON.parse(localStorage.getItem('th_products'))||[];
  products.push({id:Date.now(),name:name,cat:cat,cond:'New',price:price,old:Math.round(price*1.1),img:img,stock:stock,sales:0,best:false,desc:'New Arrival'});
  localStorage.setItem('th_products',JSON.stringify(products));alert('Product Added!');loadAdmin();
}
function deleteProduct(id){if(!confirm('Delete this product?'))return;let products=JSON.parse(localStorage.getItem('th_products'))||[];products=products.filter(function(p){return p.id!==id});localStorage.setItem('th_products',JSON.stringify(products));loadAdmin();}
