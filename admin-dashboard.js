const SUPABASE_URL = 'https://njfyfjfdbpeeqtafkkzd.supabase.co';
const SUPABASE_KEY = 'sb_publishable_3cMijoniyv75wVtQfQDFDg_32KMjh2L';
const ADMIN_EMAIL = "machinecitysim@gmail.com";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
let DEFAULTS = [
{id:1,cat:'ios',name:'iPhone 15',desc:'128GB • Super Retina • USB-C',price:1150000,old:1290000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600',stock:6,sales:98,cost:1000000},
{id:2,cat:'ios',name:'iPhone 16 Pro Max',desc:'256GB • Titanium • A18 Pro',price:1980000,old:2150000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600',stock:3,sales:64,cost:1750000},
{id:3,cat:'ios',name:'iPhone 14 Pro',desc:'256GB • Dynamic Island',price:985000,old:1090000,best:false,cond:'UK Used',img:'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=600',stock:4,sales:52,cost:850000},
{id:4,cat:'ios',name:'iPhone 13 128GB',desc:'128GB • Very Clean • Battery 90%+',price:620000,old:700000,best:true,cond:'UK Used',img:'https://images.unsplash.com/photo-1607936854279-55e8a4c64888?w=600',stock:5,sales:112,cost:520000},
{id:5,cat:'android',name:' Samsung Galaxy S24',desc:'8GB RAM • 256GB • 5G',price:985000,old:1150000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600',stock:5,sales:76,cost:850000},
{id:6,cat:'android',name:' Samsung S22 256GB',desc:'256GB • AMOLED • 5G',price:420000,old:480000,best:false,cond:'UK Used',img:'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',stock:4,sales:28,cost:340000},
{id:7,cat:'android',name:' Tecno Camon 30',desc:'12GB RAM • 256GB • 70W Fast Charge',price:342000,old:389000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600',stock:8,sales:44,cost:280000},
{id:8,cat:'android',name:'Infinix Note 40 Pro',desc:'12GB RAM • 256GB • AMOLED',price:398000,old:435000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600',stock:7,sales:39,cost:320000},
{id:9,cat:'android',name:'Google Pixel 8',desc:'8GB RAM • 128GB • Best Camera',price:720000,old:810000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600',stock:3,sales:21,cost:600000},
{id:10,cat:'laptop',name:' HP Pavilion 15',desc:'Core i5 • 16GB • 512GB SSD',price:785000,old:890000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600',stock:4,sales:58,cost:650000},
{id:11,cat:'laptop',name:'MacBook Air M2',desc:'8GB • 256GB SSD • 13.6 inch',price:1150000,old:1280000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',stock:2,sales:33,cost:980000},
{id:12,cat:'laptop',name:' Lenovo IdeaPad Slim 3',desc:'Core i3 • 8GB • 512GB SSD',price:520000,old:590000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',stock:6,sales:27,cost:430000},
{id:13,cat:'laptop',name:' Dell XPS 13',desc:'Core i7 • 16GB • 1TB SSD',price:1450000,old:1600000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600',stock:2,sales:14,cost:1250000},
{id:14,cat:'laptop',name:' HP ProBook 14',desc:'Core i5 • 8GB • 256GB SSD',price:450000,old:520000,best:false,cond:'UK Used',img:'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600',stock:3,sales:19,cost:360000},
{id:15,cat:'pc',name:' HP ProDesk Desktop PC',desc:'Core i5 • 8GB • 500GB • + Monitor',price:420000,old:480000,best:false,cond:'UK Used',img:'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=600',stock:3,sales:12,cost:330000},
{id:16,cat:'pc',name:'Gaming PC - RTX 3060',desc:'Ryzen 5 • 16GB • 512GB SSD • RTX',price:1150000,old:1350000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600',stock:2,sales:18,cost:950000},
{id:17,cat:'accessory',name:' Logitech Wireless Mouse',desc:'Silent Click • 2.4GHz',price:18500,old:25000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600',stock:20,sales:140,cost:12000},
{id:18,cat:'accessory',name:'RGB Mechanical Keyboard',desc:'Backlit • USB • Gaming',price:45000,old:58000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',stock:15,sales:86,cost:30000},
{id:19,cat:'accessory',name:' HP Wireless Keyboard + Mouse',desc:'Slim • Wireless',price:32000,old:42000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600',stock:18,sales:64,cost:21000},
{id:20,cat:'accessory',name:' Apple Magic Mouse 2',desc:'Original • Rechargeable',price:98000,old:115000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600',stock:6,sales:29,cost:75000},
{id:21,cat:'accessory',name:'Oraimo FreePods Pro',desc:'ANC • Bluetooth 5.3 • 36H',price:28000,old:35000,best:true,cond:'New',img:'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600',stock:25,sales:190,cost:18000},
{id:22,cat:'accessory',name:' Anker 20000mAh Power Bank',desc:'Fast Charge • Type-C',price:35000,old:45000,best:false,cond:'New',img:'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600',stock:22,sales:155,cost:23000}
];
function getProducts(){let p=JSON.parse(localStorage.getItem('th_products')||'[]'); if(!p.length){localStorage.setItem('th_products',JSON.stringify(DEFAULTS)); return DEFAULTS;} return p;}
function saveProducts(p){localStorage.setItem('th_products',JSON.stringify(p));}
function getCoupons(){let c=JSON.parse(localStorage.getItem('th_coupons')||'[]'); if(!c.length){c=[{code:'TECH10',discount:10},{code:'TECH5',discount:5}]; localStorage.setItem('th_coupons',JSON.stringify(c));} return c;}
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
checkAdmin(); setInterval(loadAdmin,10000);
function previewFile(input, previewId, targetId){
  let file=input.files[0]; if(!file) return;
  if(file.size>8*1024*1024){alert('File too big! Use under 8MB'); input.value=''; return;}
  let reader=new FileReader();
  reader.onload=function(e){
    let val=e.target.result;
    if(file.type.startsWith('image/')){
      let img=new Image();
      img.onload=function(){
        let canvas=document.createElement('canvas'); let max=900; let w=img.width,h=img.height; if(w>max){h=h*max/w; w=max;}
        canvas.width=w; canvas.height=h; canvas.getContext('2d').drawImage(img,0,0,w,h);
        let compressed=canvas.toDataURL('image/jpeg',0.75);
        document.getElementById(targetId).value=compressed; let pv=document.getElementById(previewId); pv.src=compressed; pv.style.display='block';
      }; img.src=val;
    } else { document.getElementById(targetId).value=val; let pv=document.getElementById(previewId); pv.src=val; pv.style.display='block'; }
  };
  reader.readAsDataURL(file);
}
function loadAdmin(){
  if(!document.getElementById('dash')||document.getElementById('dash').style.display==='none') return;
  let orders=JSON.parse(localStorage.getItem('th_orders'))||[];
  let products=getProducts();
  let a=JSON.parse(localStorage.getItem('th_analytics')||'{"total":0,"today":0,"paid":0}');
  let total=0, profit=0, costT=0; for(let i=0;i<orders.length;i++){total+=orders[i].total; profit+=orders[i].profit||0; costT+=orders[i].cost||0;}
  let paidVisitors=a.paid||orders.length; let totalVisitors=a.total||0;
  let conversion=totalVisitors>0?Math.round((paidVisitors/totalVisitors)*100):0;
  let notPaid=Math.max(0,totalVisitors-paidVisitors);
  let lastSeen=parseInt(localStorage.getItem('th_last_seen')||'0'); let online=(Date.now()-lastSeen<120000)?1:0;
  document.getElementById('statVisitors').innerText=totalVisitors.toLocaleString();
  document.getElementById('statToday').innerText=(a.today||0).toLocaleString();
  document.getElementById('statOnline').innerText=online;
  document.getElementById('statPaidVisitors').innerText=paidVisitors.toLocaleString();
  document.getElementById('statConversion').innerText=conversion+'%';
  document.getElementById('statNotPaid').innerText=notPaid.toLocaleString();
  document.getElementById('statSales').innerText='₦'+total.toLocaleString();
  document.getElementById('statOrders').innerText=orders.length;
  document.getElementById('statProfit').innerText='₦'+profit.toLocaleString();
  document.getElementById('statCost').innerText='₦'+costT.toLocaleString();
  let top=products.slice().sort(function(x,y){return (y.sales||0)-(x.sales||0)})[0];
  document.getElementById('statTop').innerText=top?top.name:'-';
  document.getElementById('statLow').innerText=products.filter(function(p){return p.stock<=2}).length;
  let b=JSON.parse(localStorage.getItem('th_banner')||'{"title":"Original Phones<br><span>& Laptops</span> — Pay on Delivery.","sub":"UK Used & Brand New. Tested, Sealed, Warranty. Order on WhatsApp in 30 seconds.","flash":"FLASH SALE ENDS IN","code":"TECH10","top":"FREE Delivery on Orders Above N500,000 | Pay on Delivery in Lagos | 7 Days Return"}');
  document.getElementById('bannerTitle').value=b.title; document.getElementById('bannerSub').value=b.sub; document.getElementById('bannerFlash').value=b.flash; document.getElementById('bannerCode').value=b.code; document.getElementById('bannerTop').value=b.top;
  let coupons=getCoupons(); let ch=''; for(let i=0;i<coupons.length;i++){ch+='<p>'+coupons[i].code+' — '+coupons[i].discount+'% OFF <button class="smallBtn delBtn" onclick="deleteCoupon('+i+')" style="width:auto">Delete</button></p>';} document.getElementById('couponList').innerHTML=ch;
  let waList=JSON.parse(localStorage.getItem('th_whatsapp_orders')||'[]'); let wh=''; for(let i=0;i<waList.length;i++){wh+='<div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0"><b>'+waList[i].id+'</b> — '+(waList[i].product||'')+' — ₦'+(waList[i].price||0).toLocaleString()+'<br><small>'+(waList[i].date||'')+' • '+(waList[i].name||'')+' • '+waList[i].status+'</small></div>';} document.getElementById('waList').innerHTML=wh||'No WhatsApp orders yet';
  let cust=JSON.parse(localStorage.getItem('th_customers')||'[]'); let cu=''; for(let i=0;i<cust.length;i++){cu+='<p><b>'+(cust[i].name||'Customer')+'</b> — '+cust[i].email+' • Orders: '+(cust[i].orders||0)+' • Joined: '+(cust[i].date||'')+'</p>';} document.getElementById('custList').innerHTML=cu||'No customers yet — customers go appear after dem login / order';
  let oh=''; for(let i=0;i<orders.length;i++){let o=orders[i]; oh+='<div style="border:1px solid #e2e8f0;padding:10px;border-radius:12px;margin:6px 0"><b>'+o.id+'</b> - ₦'+o.total.toLocaleString()+' - '+o.method+' - Profit: ₦'+(o.profit||0).toLocaleString()+'<br>Status: <select onchange="changeStatus('+i+',this.value)"><option '+(o.status==='Confirmed'?'selected':'')+'>Confirmed</option><option '+(o.status==='Packed'?'selected':'')+'>Packed</option><option '+(o.status==='On Delivery'?'selected':'')+'>On Delivery</option><option '+(o.status==='Delivered'?'selected':'')+'>Delivered</option></select><br><small>'+(o.date||'')+' • '+o.items+' items • '+(o.name||'')+' • '+(o.email||'')+'</small></div>';} document.getElementById('orderList').innerHTML=oh||'No orders yet';
  let q=(document.getElementById('searchProd')?document.getElementById('searchProd').value.toLowerCase():'');
  let sh=''; for(let i=0;i<products.length;i++){let p=products[i]; if(q&&!p.name.toLowerCase().includes(q)) continue; let thumb=p.video?'<video src="'+p.video+'" muted></video>':'<img src="'+p.img+'">'; let prof=p.price-(p.cost||0); sh+='<div class="pCard">'+thumb+'<div style="flex:1"><b>'+p.name+'</b> '+(p.hidden?'🔒 HIDDEN':'')+' '+(p.best?'⭐ BEST':'')+'<br>₦'+p.price.toLocaleString()+' • Cost: ₦'+(p.cost||0).toLocaleString()+' • Profit: ₦'+prof.toLocaleString()+' • Stock: '+p.stock+' • Sold: '+(p.sales||0)+'<br><small>'+(p.desc||'')+'</small><br><button class="smallBtn editBtn" onclick="openEdit('+p.id+')">✏️ Edit</button><button class="smallBtn hideBtn" onclick="toggleHide('+p.id+')">'+(p.hidden?'Show':'Hide')+'</button><button class="smallBtn delBtn" onclick="deleteProduct('+p.id+')">Delete</button></div></div>';} document.getElementById('stockList').innerHTML=sh||'No products';
}
function saveBanner(){let b={title:document.getElementById('bannerTitle').value,sub:document.getElementById('bannerSub').value,flash:document.getElementById('bannerFlash').value,code:document.getElementById('bannerCode').value,top:document.getElementById('bannerTop').value}; localStorage.setItem('th_banner',JSON.stringify(b)); alert('Banner Saved! Open store to see am.');}
function addCoupon(){let code=document.getElementById('couponCode').value.trim().toUpperCase(); let disc=parseInt(document.getElementById('couponDisc').value||'0'); if(!code||!disc) return alert('Enter Code + %'); let c=getCoupons(); c.push({code:code,discount:disc}); localStorage.setItem('th_coupons',JSON.stringify(c)); document.getElementById('couponCode').value=''; document.getElementById('couponDisc').value=''; loadAdmin();}
function deleteCoupon(i){let c=getCoupons(); c.splice(i,1); localStorage.setItem('th_coupons',JSON.stringify(c)); loadAdmin();}
function changeStatus(i,val){let orders=JSON.parse(localStorage.getItem('th_orders'))||[];orders[i].status=val;localStorage.setItem('th_orders',JSON.stringify(orders));alert('Order '+orders[i].id+' now: '+val);loadAdmin();}
function addProduct(){
  let name=document.getElementById('newName').value; let price=parseInt(document.getElementById('newPrice').value); let cost=parseInt(document.getElementById('newCost').value||'0'); let oldP=parseInt(document.getElementById('newOld').value||'0'); let desc=document.getElementById('newDesc').value||'New Arrival'; let img=document.getElementById('newImg').value||'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'; let video=document.getElementById('newVideo').value||''; let stock=parseInt(document.getElementById('newStock').value||'5'); let cat=document.getElementById('newCat').value||'ios'; let cond=document.getElementById('newCond').value||'New';
  if(!name||!price) return alert('Enter Name + Price');
  let products=getProducts(); products.push({id:Date.now(),name:name,cat:cat,cond:cond,price:price,cost:cost,old:oldP||Math.round(price*1.1),img:img,video:video,stock:stock,sales:0,best:false,desc:desc,hidden:false}); saveProducts(products); alert('Product Added!'); document.getElementById('newName').value='';document.getElementById('newPrice').value='';document.getElementById('newImg').value='';document.getElementById('newVideo').value=''; document.getElementById('newImgPreview').style.display='none';document.getElementById('newVideoPreview').style.display='none'; loadAdmin();
}
function openEdit(id){let p=getProducts().find(function(x){return x.id===id}); if(!p) return; document.getElementById('editId').value=p.id; document.getElementById('editName').value=p.name; document.getElementById('editPrice').value=p.price; document.getElementById('editCost').value=p.cost||''; document.getElementById('editOld').value=p.old||''; document.getElementById('editDesc').value=p.desc||''; document.getElementById('editStock').value=p.stock; document.getElementById('editCat').value=p.cat; document.getElementById('editCond').value=p.cond||'New'; document.getElementById('editImg').value=p.img||''; document.getElementById('editVideo').value=p.video||''; document.getElementById('editBest').checked=!!p.best; document.getElementById('editHidden').checked=!!p.hidden; let pv=document.getElementById('editImgPreview'); if(p.img){pv.src=p.img; pv.style.display='block';} else pv.style.display='none'; let vv=document.getElementById('editVideoPreview'); if(p.video){vv.src=p.video; vv.style.display='block';} else vv.style.display='none'; document.getElementById('editModal').classList.add('open');}
function closeEdit(){document.getElementById('editModal').classList.remove('open');}
function saveEdit(){let id=parseInt(document.getElementById('editId').value); let products=getProducts(); let idx=products.findIndex(function(x){return x.id===id}); if(idx<0) return; products[idx].name=document.getElementById('editName').value; products[idx].price=parseInt(document.getElementById('editPrice').value||'0'); products[idx].cost=parseInt(document.getElementById('editCost').value||'0'); products[idx].old=parseInt(document.getElementById('editOld').value||products[idx].price); products[idx].desc=document.getElementById('editDesc').value; products[idx].stock=parseInt(document.getElementById('editStock').value||'0'); products[idx].cat=document.getElementById('editCat').value; products[idx].cond=document.getElementById('editCond').value; products[idx].img=document.getElementById('editImg').value||products[idx].img; products[idx].video=document.getElementById('editVideo').value||''; products[idx].best=document.getElementById('editBest').checked; products[idx].hidden=document.getElementById('editHidden').checked; saveProducts(products); closeEdit(); alert('Saved!'); loadAdmin();}
function toggleHide(id){let products=getProducts();let p=products.find(function(x){return x.id===id});p.hidden=!p.hidden;saveProducts(products);loadAdmin();}
function deleteProduct(id){if(!confirm('Delete this product?'))return;let products=getProducts();products=products.filter(function(p){return p.id!==id});saveProducts(products);loadAdmin();}
