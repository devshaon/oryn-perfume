const products = [
 {id:1,name:"Vampire Blood",bn:"ভ্যাম্পায়ার ব্লাড",cat:"Men",type:"Bold · Woody · Amber",prices:{10:299,15:399,30:599},color:"black",badge:"BESTSELLER",desc:"Bold, deep & captivating. A confident, magnetic scent made for unforgettable evenings.",notes:"Dark woods · Amber · Warm spice",travel:true},
 {id:2,name:"Hawas Ice",bn:"হাওয়াস আইস",cat:"Men",type:"Fresh · Aquatic",prices:{10:299,15:399,30:599},color:"blue",badge:"FRESH PICK",desc:"Cool, energetic and refreshing with an aquatic character for everyday confidence.",notes:"Citrus · Aquatic notes · Musk",travel:true},
 {id:3,name:"Yara",bn:"ইয়ারা",cat:"Women",type:"Soft · Floral · Sweet",prices:{10:299,15:399,30:599},color:"pink",badge:"LOVED",desc:"A soft, creamy, sweet fragrance with a playful and feminine mood.",notes:"Floral · Vanilla · Soft musk",travel:true},
 {id:4,name:"Khamrah",bn:"খামরাহ",cat:"Unisex",type:"Warm · Spicy · Gourmand",prices:{10:349,15:449,30:649},color:"clear",badge:"TRENDING",desc:"Warm spices and rich sweetness create a cozy, luxurious signature.",notes:"Cinnamon · Dates · Vanilla",travel:false},
 {id:5,name:"Hawas Black",bn:"হাওয়াস ব্ল্যাক",cat:"Men",type:"Woody · Aromatic",prices:{10:299,15:399,30:599},color:"black",badge:"",desc:"A bold aromatic blend with a dark, modern and confident character.",notes:"Spices · Woods · Musk",travel:true},
 {id:6,name:"Yara Candy",bn:"ইয়ারা ক্যান্ডি",cat:"Women",type:"Sweet · Fruity",prices:{10:299,15:399,30:599},color:"rose",badge:"SWEET PICK",desc:"A cheerful, candy-like fragrance with a soft, delicious sweetness.",notes:"Fruity notes · Vanilla · Musk",travel:true},
 {id:7,name:"Arabian Tonka",bn:"অ্যারাবিয়ান টঙ্কা",cat:"Unisex",type:"Amber · Oud · Sweet",prices:{10:349,15:449,30:649},color:"black",badge:"",desc:"Rich amber and woody depth with a warm, memorable trail.",notes:"Saffron · Oud · Tonka",travel:false},
 {id:8,name:"Mafia Oudh",bn:"মাফিয়া উধ",cat:"Men",type:"Oud · Smoky · Rich",prices:{10:299,15:399,30:599},color:"clear",badge:"",desc:"A bold oud-forward scent inspired by dark woods and rich resins.",notes:"Oud · Woods · Resin",travel:false},
 {id:9,name:"Flora Blend",bn:"ফ্লোরা ব্লেন্ড",cat:"Women",type:"Floral · Fresh",prices:{10:279,15:379,30:579},color:"rose",badge:"",desc:"Fresh florals with a delicate, graceful and airy character.",notes:"Petals · Citrus · Musk",travel:false},
 {id:10,name:"Hawas Pink",bn:"হাওয়াস পিঙ্ক",cat:"Unisex",type:"Fruity · Floral",prices:{10:299,15:399,30:599},color:"pink",badge:"",desc:"A bright and expressive blend with a lively fruity-floral feel.",notes:"Fruits · Florals · Musk",travel:false},
 {id:11,name:"Musk Vanilla",bn:"মাস্ক ভ্যানিলা",cat:"Women",type:"Creamy · Musk",prices:{10:279,15:379,30:579},color:"clear",badge:"",desc:"Comforting vanilla wrapped in a soft, clean musk.",notes:"Vanilla · White musk · Cream",travel:false},
 {id:12,name:"Blue Lady",bn:"ব্লু লেডি",cat:"Women",type:"Fresh · Floral",prices:{10:279,15:379,30:579},color:"blue",badge:"",desc:"A classic fresh floral profile that feels polished and effortless.",notes:"Fresh florals · Citrus · Musk",travel:false},
 {id:13,name:"Ameer Al Oudh",bn:"আমির আল উধ",cat:"Oud",type:"Oud · Sweet woods",prices:{10:299,15:399,30:599},color:"black",badge:"",desc:"A rich traditional oud mood balanced by smooth, sweet woods.",notes:"Oud · Smoky woods · Vanilla",travel:false},
 {id:14,name:"Hazre Aswad",bn:"হাজরে আসওয়াদ",cat:"Oud",type:"Traditional · Musk",prices:{10:249,15:349,30:549},color:"clear",badge:"",desc:"A traditional attar-inspired scent for those who love a deep, distinctive profile.",notes:"Musk · Woods · Amber",travel:false},
 {id:15,name:"Hawas Regular",bn:"হাওয়াস রেগুলার",cat:"Men",type:"Fresh · Aromatic",prices:{10:299,15:399,30:599},color:"blue",badge:"",desc:"An energetic everyday scent with a fresh, easy-to-wear character.",notes:"Citrus · Aromatic notes · Woods",travel:true},
 {id:16,name:"Chocolate Musk",bn:"চকলেট মাস্ক",cat:"Women",type:"Sweet · Gourmand",prices:{10:279,15:379,30:579},color:"clear",badge:"",desc:"A smooth sweet scent with a cozy chocolate impression and soft musk.",notes:"Cocoa · Vanilla · Musk",travel:false},
 {id:17,name:"Noire Extreme",bn:"নোয়ার এক্সট্রিম",cat:"Men",type:"Spiced · Amber",prices:{10:299,15:399,30:599},color:"black",badge:"",desc:"A refined, warm profile for evening wear and special occasions.",notes:"Spice · Amber · Woods",travel:false},
 {id:18,name:"Khamrah Qahwah",bn:"খামরাহ কাহওয়া",cat:"Unisex",type:"Coffee · Warm spice",prices:{10:349,15:449,30:649},color:"clear",badge:"",desc:"A warm, gourmand blend with a coffee-inspired twist.",notes:"Coffee · Cinnamon · Vanilla",travel:false},
 {id:19,name:"Romance",bn:"রোমান্স",cat:"Women",type:"Floral · Romantic",prices:{10:279,15:379,30:579},color:"rose",badge:"",desc:"A soft, romantic floral fragrance for everyday moments.",notes:"Rose · Florals · Musk",travel:false},
 {id:20,name:"Black Oud Surati",bn:"ব্ল্যাক উধ সুরাতি",cat:"Oud",type:"Deep · Woody",prices:{10:299,15:399,30:599},color:"black",badge:"",desc:"Deep woody notes with a traditional oud character.",notes:"Oud · Dark woods · Amber",travel:false},
 {id:21,name:"Mafia Oudh",bn:"মাফিয়া উধ",cat:"Men",type:"Oud · Smoky · Rich",prices:{10:299,15:399,30:599},color:"clear",badge:"",desc:"A bold oud-forward scent inspired by dark woods and rich resins.",notes:"Oud · Woods · Resin",travel:false},
 {id:22,name:"Good Girl",bn:"গুড গার্ল",cat:"Women",type:"Sweet · Floral",prices:{10:329,15:429,30:629},color:"black",badge:"",desc:"A striking sweet-floral profile with an elegant evening mood.",notes:"White florals · Tonka · Woods",travel:false},
 {id:23,name:"Creed Avenue",bn:"ক্রিড অ্যাভিনিউ",cat:"Men",type:"Fresh · Green",prices:{10:329,15:429,30:629},color:"clear",badge:"",desc:"A fresh, green and polished fragrance for a confident daily signature.",notes:"Green notes · Citrus · Woods",travel:true},
 {id:24,name:"Chanel Blue",bn:"শ্যানেল ব্লু",cat:"Men",type:"Citrus · Woody",prices:{10:329,15:429,30:629},color:"blue",badge:"",desc:"A versatile fresh woody scent for work, weekends and travel.",notes:"Citrus · Aromatic woods · Incense",travel:true},
 {id:25,name:"CK 1",bn:"সিকে ওয়ান",cat:"Unisex",type:"Citrus · Clean",prices:{10:279,15:379,30:579},color:"clear",badge:"",desc:"A clean, light and easygoing unisex scent that travels well.",notes:"Citrus · Green notes · Musk",travel:true},
 {id:26,name:"Musk Tahara Super",bn:"মাস্ক তাহারা সুপার",cat:"Oud",type:"Clean · Soft musk",prices:{10:249,15:349,30:549},color:"clear",badge:"",desc:"A soft, clean musk-inspired attar profile.",notes:"White musk · Powdery notes",travel:false},
 {id:27,name:"Liquid Brun",bn:"লিকুইড ব্রুন",cat:"Men",type:"Warm · Woody",prices:{10:329,15:429,30:629},color:"clear",badge:"",desc:"Warm woods and sweet amber make a bold, modern statement.",notes:"Amber · Vanilla · Woods",travel:false},
 {id:28,name:"Eros Versace",bn:"ইরোস ভার্সাচে",cat:"Men",type:"Fresh · Sweet",prices:{10:329,15:429,30:629},color:"blue",badge:"",desc:"A vibrant, energetic fragrance with a confident sweet-fresh profile.",notes:"Mint · Citrus · Woods",travel:false}
];
let activeFilter='All', showAll=false, searchTerm='', cart=loadStore('oryn_cart',[]), wishlist=loadStore('oryn_wishlist',[]), recentlyViewed=loadStore('oryn_recent',[]), directItems=null, selectedPayment='bKash', detailId=null, detailSize=10, accountMode='login', sortMode='featured';
function loadStore(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return Array.isArray(value)?value:fallback}catch(e){return fallback}}
function saveStore(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(e){/* storage may be unavailable */}}
const money=n=>'৳ '+Number(n).toLocaleString('en-BD');
const bnNum=n=>Number(n).toLocaleString('bn-BD');
function productPrice(p,size){return p.prices[size]||p.prices[10]}
function productCard(p,i){const sizes=[10,15,30];return `<article class="productCard" style="animation-delay:${(i%8)*45}ms"><div class="productImage" onclick="openDetail(${p.id})"><span class="tag" style="${p.badge?'':'display:none'}">${p.badge}</span><button class="heart ${wishlist.includes(p.id)?'is-saved':''}" aria-label="Toggle wishlist for ${p.name}" aria-pressed="${wishlist.includes(p.id)}" onclick="event.stopPropagation();toggleWishlist(${p.id})">${wishlist.includes(p.id)?'♥':'♡'}</button><div class="productBottle ${p.color}" data-label="${p.name.toUpperCase()}"></div></div><div class="productInfo"><div class="type">${p.type}</div><h3 onclick="openDetail(${p.id})" style="cursor:pointer">${p.name}</h3><div class="bnName">${p.bn}</div><div class="sizeRow">${sizes.map(s=>`<button class="sizePill ${s===10?'active':''}" onclick="selectCardSize(event,${p.id},${s},this)">${s} ml</button>`).join('')}</div><div class="productBottom"><div class="productPrice" id="price-${p.id}">${money(productPrice(p,10))} <small>/ 10ml</small></div><div class="productActionBtns"><button class="addBtn" aria-label="Add ${p.name} to bag" onclick="addToCart(${p.id},10)" title="Add to bag">+</button><button class="buyMini" onclick="buyNow(${p.id},10)" title="Buy now">Buy now</button></div></div></div></article>`}
function renderProducts(){
 const list=products.filter(p=>(activeFilter==='All'||(activeFilter==='Travel'?p.travel:p.cat===activeFilter))&&(`${p.name} ${p.bn} ${p.type} ${p.notes}`.toLowerCase().includes(searchTerm.toLowerCase())));
 if(sortMode==='price-low')list.sort((a,b)=>productPrice(a,10)-productPrice(b,10));
 else if(sortMode==='price-high')list.sort((a,b)=>productPrice(b,10)-productPrice(a,10));
 else if(sortMode==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 const shown=showAll?list:list.slice(0,8);
 const grid=document.getElementById('productGrid');
 if(grid)grid.innerHTML=shown.map(productCard).join('')||'<p style="grid-column:1/-1;text-align:center;padding:35px;color:var(--muted)">কোনো সুগন্ধি পাওয়া যায়নি। অন্য নামে খুঁজুন।</p>';
 const more=document.getElementById('seeMoreBtn');
 if(more){more.style.display=list.length>8?'inline-flex':'none';more.textContent=showAll?'কম দেখুন ↑':'আরও দেখুন ↓';}
 document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===activeFilter));
}
function renderQuickBuy(){
 const ids=[1,2,3,4,5,6,7,8,15,18,22,24];
 const root=document.getElementById('quickBuyGrid');
 if(!root)return;
 root.innerHTML=ids.map((id,index)=>{
  const p=products.find(x=>x.id===id);if(!p)return '';
  const size=quickSizes[id]||10,qty=quickQty[id]||1;
  const tag=p.badge||(['CUSTOMER FAVOURITE','FRESH PICK','SIGNATURE SCENT','POPULAR CHOICE'][index%4]);
  return `<article class="quickBuyCard" data-quick-product="${id}">
   <div class="quickBuyArt"><span class="quickBuyTag">${tag}</span><div class="productBottle ${p.color}" data-label="${p.name.toUpperCase()}"></div><span class="quickBuyMl">ORYN · EAU DE PARFUM</span></div>
   <div class="quickBuyCopy"><div class="kicker">${p.cat.toUpperCase()} · SIGNATURE COLLECTION</div><h3>${p.name}</h3><div class="bnName">${p.bn}</div><div class="quickBuyType">${p.type}</div>
    <div class="quickPriceTable">${[10,15,30].map(z=>`<span><b>${z}ml</b> ${money(productPrice(p,z))}</span>`).join('')}</div>
    <div class="quickBuyControls"><div class="quickSizeRow">${[10,15,30].map(z=>`<button class="quickSize ${z===size?'active':''}" onclick="chooseQuickSize(${id},${z})">${z} ml</button>`).join('')}</div>
    <div class="quickQty"><span>পরিমাণ</span><button aria-label="Decrease quantity" onclick="changeQuickQty(${id},-1)">−</button><b id="quickQty${id}">${qty}</b><button aria-label="Increase quantity" onclick="changeQuickQty(${id},1)">+</button></div></div>
    <div class="quickBuyBottom"><div><small>মোট মূল্য</small><div class="quickBuyPrice" id="quickPrice${id}">${money(productPrice(p,size)*qty)}</div></div><button class="quickBuyButton" onclick="buyNow(${id},quickSizes[${id}]||10,quickQty[${id}]||1)">এখনই কিনুন ↗</button></div>
   </div></article>`;
 }).join('');
}

function toggleWishlist(id){
 const index=wishlist.indexOf(id);
 if(index>=0){wishlist.splice(index,1);toast('Wishlist থেকে সরানো হয়েছে।')}
 else{wishlist.push(id);toast('Wishlist-এ সংরক্ষণ করা হয়েছে।')}
 saveStore('oryn_wishlist',wishlist);renderProducts();renderCart();renderWishlist();
}
function renderWishlist(){
 const root=document.getElementById('wishlistGrid');if(!root)return;
 const items=wishlist.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 root.innerHTML=items.length?items.map(productCard).join(''):'<div class="wishlistEmpty">আপনার wishlist এখনো খালি।<br><br>পছন্দের perfume-এর ♡ আইকনে চাপ দিয়ে এখানে সংরক্ষণ করুন।</div>';
}
function openWishlist(){renderWishlist();document.getElementById('wishlistModal').classList.add('open');document.body.style.overflow='hidden'}
function closeWishlist(){document.getElementById('wishlistModal').classList.remove('open');document.body.style.overflow=''}
function renderRecentlyViewed(){
 const section=document.getElementById('recentlyViewedSection'),root=document.getElementById('recentlyViewedGrid');if(!section||!root)return;
 const items=recentlyViewed.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 section.hidden=!items.length;root.innerHTML=items.map(productCard).join('');
}

let quickSizes={1:10,2:10,3:10,4:10,5:10,6:10,7:10,8:10,15:10,18:10,22:10,24:10};
let quickQty={1:1,2:1,3:1,4:1,5:1,6:1,7:1,8:1,15:1,18:1,22:1,24:1};
function chooseQuickSize(id,size){quickSizes[id]=size;renderQuickBuy()}
function changeQuickQty(id,delta){quickQty[id]=Math.max(1,Math.min(20,(quickQty[id]||1)+delta));const p=products.find(x=>x.id===id);const size=quickSizes[id]||10;const q=quickQty[id];const qEl=document.getElementById('quickQty'+id);const priceEl=document.getElementById('quickPrice'+id);if(qEl)qEl.textContent=q;if(priceEl)priceEl.textContent=money(productPrice(p,size)*q)}
function setFilter(f){activeFilter=f;showAll=false;renderProducts();document.getElementById('collection').scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;showAll=false;renderProducts()}));
document.getElementById('searchInput').addEventListener('input',e=>{searchTerm=e.target.value;showAll=true;renderProducts()});
document.getElementById('sortProducts')?.addEventListener('change',e=>{sortMode=e.target.value;showAll=true;renderProducts()});
function selectCardSize(e,id,size,el){e.stopPropagation();const p=products.find(x=>x.id===id);el.parentElement.querySelectorAll('.sizePill').forEach(b=>b.classList.remove('active'));el.classList.add('active');document.getElementById('price-'+id).innerHTML=`${money(productPrice(p,size))} <small>/ ${size}ml</small>`;el.closest('.productInfo').querySelector('.addBtn').setAttribute('onclick',`addToCart(${id},${size})`);el.closest('.productInfo').querySelector('.buyMini').setAttribute('onclick',`buyNow(${id},${size})`);const bottle=el.closest('.productCard').querySelector('.productBottle');bottle.style.transform=`scale(${size===10?.85:size===15?1:1.12})`;bottle.style.transition='.3s'}
function openDetail(id){const p=products.find(x=>x.id===id);recentlyViewed=[id,...recentlyViewed.filter(x=>x!==id)].slice(0,4);saveStore('oryn_recent',recentlyViewed);renderRecentlyViewed();detailId=id;detailSize=10;document.getElementById('detailContent').innerHTML=`<div class="detailGrid"><div class="detailVisual"><div id="detailBottle" class="productBottle ${p.color}" data-label="${p.name.toUpperCase()}"></div><div style="position:absolute;bottom:13px;font-size:10px;letter-spacing:.15em;color:#806d58">ORYN · EAU DE PARFUM</div></div><div class="detailCopy"><div class="kicker">${p.cat} COLLECTION</div><h2>${p.name}</h2><div class="bnName">${p.bn}</div><div class="stars" style="margin:10px 0">★★★★★ <span style="font-size:10px;color:var(--muted);letter-spacing:0">Customer favourite</span></div><p>${p.desc}</p><p><b style="color:var(--ink)">Notes:</b> ${p.notes}</p><div class="detailPrice" id="detailPrice">${money(productPrice(p,10))}</div><div style="font-size:10px;color:var(--muted)">সাইজ বেছে নিন</div><div class="sizeOptions">${[10,15,30].map(s=>`<button class="sizeOption ${s===10?'active':''}" onclick="selectDetailSize(${s},this)"><b>${s} ml</b><small>${money(productPrice(p,s))}</small></button>`).join('')}</div><div class="detailActions"><button class="btn btn-outline" onclick="addToCart(${p.id},detailSize);closeDetail();openCart()">＋ Add to bag</button><button class="btn btn-dark" onclick="buyNow(${p.id},detailSize)">Buy now · <span id="detailButtonPrice">${money(productPrice(p,10))}</span> ↗</button></div><p style="font-size:10px;margin-top:14px">✓ সুরক্ষিত প্যাকেজিং &nbsp; ✓ বাংলাদেশজুড়ে ডেলিভারি</p></div></div>`;document.getElementById('detailModal').classList.add('open')}
function selectDetailSize(size,el){detailSize=size;const p=products.find(x=>x.id===detailId);document.querySelectorAll('.sizeOption').forEach(b=>b.classList.remove('active'));el.classList.add('active');document.getElementById('detailPrice').textContent=money(productPrice(p,size));document.getElementById('detailButtonPrice').textContent=money(productPrice(p,size));const bottle=document.getElementById('detailBottle');bottle.style.transform=`scale(${size===10?1.1:size===15?1.4:1.7})`;bottle.style.transition='.3s';bottle.style.filter=size===30?'drop-shadow(0 12px 15px #3d2b2422)':'none'}
function closeDetail(){document.getElementById('detailModal').classList.remove('open')}
function addToCart(id,size=10){const p=products.find(x=>x.id===id);const item=cart.find(x=>x.id===id&&x.size===size);if(item)item.qty++;else cart.push({id,size,qty:1});renderCart();toast(`${p.name} (${size}ml) ব্যাগে যোগ হয়েছে`)}
function renderCart(){saveStore('oryn_cart',cart);const count=cart.reduce((a,x)=>a+x.qty,0),total=cart.reduce((a,x)=>a+productPrice(products.find(p=>p.id===x.id),x.size)*x.qty,0);document.getElementById('cartCount').textContent=count;document.getElementById('mobileCartCount').textContent=count;const wishCount=document.getElementById('wishlistCount');if(wishCount)wishCount.textContent=wishlist.length;document.getElementById('cartSubtitle').textContent=`(${count} items)`;document.getElementById('cartTotal').textContent=money(total);document.getElementById('cartItems').innerHTML=cart.length?cart.map((x,i)=>{const p=products.find(y=>y.id===x.id);return `<div class="cartItem"><div class="miniBottle" style="background:linear-gradient(90deg,${p.color==='pink'?'#b96782':p.color==='blue'?'#253e50':p.color==='black'?'#171918':'#8a8068'},#d4bd96,#f0dfc1)"></div><div><h4>${p.name}</h4><p>${x.size} ml · ${money(productPrice(p,x.size))}</p><div class="qtyControls"><button onclick="changeQty(${i},-1)">−</button><span>${x.qty}</span><button onclick="changeQty(${i},1)">+</button></div></div><b style="font-size:12px">${money(productPrice(p,x.size)*x.qty)}</b></div>`}).join(''):'<div class="empty">আপনার ব্যাগ এখনো খালি।<br><br><a href="#collection" onclick="closeCart()" class="textLink">সুগন্ধি খুঁজে দেখুন ↗</a></div>';updateCheckoutTotal()}
function changeQty(i,n){cart[i].qty+=n;if(cart[i].qty<=0)cart.splice(i,1);renderCart()}
function openCart(){document.getElementById('overlay').classList.add('open');document.getElementById('cartDrawer').classList.add('open');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('overlay').classList.remove('open');document.getElementById('cartDrawer').classList.remove('open');document.body.style.overflow=''}
function getCheckoutItems(){return directItems||cart}
function startCheckout(){if(!cart.length){toast('আগে আপনার ব্যাগে একটি সুগন্ধি যোগ করুন।');return}directItems=null;closeCart();document.getElementById('checkoutModal').classList.add('open');updateCheckoutTotal()}
function buyNow(id,size=10,qty=1){directItems=[{id,size,qty:Math.max(1,Number(qty)||1)}];closeDetail();closeCart();document.getElementById('checkoutFeedback').classList.remove('show');document.getElementById('checkoutModal').classList.add('open');updateCheckoutTotal();document.getElementById('checkoutModal').querySelector('.modal').scrollTop=0}
function closeCheckout(){document.getElementById('checkoutModal').classList.remove('open');document.body.style.overflow=''}
function updateCheckoutTotal(){const items=getCheckoutItems();const sub=items.reduce((a,x)=>a+productPrice(products.find(p=>p.id===x.id),x.size)*x.qty,0);const delivery=document.getElementById('deliverySelect')?.value==='outside'?120:70;const target=document.getElementById('checkoutTotal');if(target)target.textContent=money(sub+delivery);const mode=document.getElementById('checkoutMode');if(mode)mode.textContent=directItems?'Direct purchase · আপনার নির্বাচিত পণ্যটি সরাসরি অর্ডার হচ্ছে।':'Cart checkout · আপনার ব্যাগের সব পণ্য অর্ডার হচ্ছে।'}
document.getElementById('deliverySelect').addEventListener('change',updateCheckoutTotal);
document.querySelectorAll('.payChoice').forEach(b=>b.addEventListener('click',()=>{selectedPayment=b.dataset.pay;document.querySelectorAll('.payChoice').forEach(x=>x.classList.toggle('active',x===b));document.getElementById('paymentInstruction').textContent=selectedPayment==='Cash on Delivery'?'Cash on Delivery বেছে নেওয়া হয়েছে। ডেলিভারির সময় পেমেন্ট করবেন। অর্ডার সাবমিট করলে একটি demo order reference দেখানো হবে।':`${selectedPayment}: এই demo-তে live payment window খুলবে না এবং কোনো টাকা কাটা হবে না। Approved merchant gateway যুক্ত হলে এখানে secure payment চালু হবে।`;document.getElementById('checkoutFeedback').classList.remove('show')}));
document.getElementById('checkoutForm').addEventListener('submit',e=>{
 e.preventDefault();
 const form=e.currentTarget;
 if(!form.reportValidity())return;
 const data=new FormData(form), purchasedItems=getCheckoutItems().map(x=>({...x}));
 if(!purchasedItems.length){document.getElementById('checkoutFeedback').textContent='আপনার অর্ডারে কোনো পণ্য নেই।';document.getElementById('checkoutFeedback').classList.add('show');return}
 const btn=document.getElementById('checkoutSubmit');btn.disabled=true;btn.textContent='অর্ডার রিকোয়েস্ট তৈরি হচ্ছে…';
 const order='ORYN-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const itemsText=purchasedItems.map(x=>{const p=products.find(y=>y.id===x.id);return `${p.name} ${x.size}ml × ${x.qty}`}).join(', ');
 const sub=purchasedItems.reduce((a,x)=>a+productPrice(products.find(p=>p.id===x.id),x.size)*x.qty,0),delivery=data.get('delivery')==='outside'?120:70;
 const paymentStatus=selectedPayment==='Cash on Delivery'?'PAYMENT DUE ON DELIVERY':'DEMO ONLY — PAYMENT NOT VERIFIED';
 // Present clear feedback immediately; this is a local prototype, not a real payment request.
 document.getElementById('checkoutFeedback').textContent='অর্ডার রিকোয়েস্ট প্রস্তুত। নিচে confirmation reference দেখানো হবে।';document.getElementById('checkoutFeedback').classList.add('show');
 document.getElementById('successText').textContent=`ধন্যবাদ ${data.get('customerName')}! আপনার অর্ডার রিকোয়েস্ট তৈরি হয়েছে। যোগাযোগ: ${data.get('phone')}. পদ্ধতি: ${selectedPayment}. পণ্য: ${itemsText}.`;
 document.getElementById('orderCodeBox').textContent=`Order reference: ${order} · Total: ${money(sub+delivery)} · Status: ${paymentStatus}`;
 const history=loadStore('oryn_orders',[]);history.push({order,date:new Date().toLocaleString('en-BD'),items:itemsText,total:money(sub+delivery+(document.getElementById('giftWrap')?.checked?50:0)),status:paymentStatus});saveStore('oryn_orders',history.slice(-20));
 document.getElementById('checkoutModal').classList.remove('open');document.getElementById('successModal').classList.add('open');
 if(!directItems)cart=[];directItems=null;renderCart();form.reset();if(giftWrapInput)giftWrapInput.checked=false;selectedPayment='bKash';document.querySelectorAll('.payChoice').forEach((b,i)=>b.classList.toggle('active',i===0));document.getElementById('paymentInstruction').textContent='Demo mode: এখানে সরাসরি টাকা কাটা হবে না। Online payment চালু করতে approved merchant gateway যুক্ত করতে হবে।';
 btn.disabled=false;btn.textContent='Submit order request ↗';updateCheckoutTotal();
});
function closeSuccess(){document.getElementById('successModal').classList.remove('open');document.body.style.overflow=''}
function openAccount(){document.getElementById('accountModal').classList.add('open');document.body.style.overflow='hidden'}
function closeAccount(){document.getElementById('accountModal').classList.remove('open');document.body.style.overflow=''}
function switchAccount(mode,el){accountMode=mode;document.querySelectorAll('.accountTab').forEach(x=>x.classList.remove('active'));el.classList.add('active');document.getElementById('accountNameWrap').style.display=mode==='signup'?'grid':'none'}
document.getElementById('accountForm').addEventListener('submit',e=>{e.preventDefault();toast('Demo UI: secure login backend যুক্ত হলে account চালু হবে।');closeAccount()});
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();toast('ধন্যবাদ! Newsletter service যুক্ত করলে subscription সংরক্ষিত হবে।');e.target.reset()});
let toastTimer;function toast(msg){const el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2800)}
window.addEventListener('scroll',()=>document.getElementById('scrollTop').classList.toggle('show',window.scrollY>400));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeDetail();closeAccount();closeCheckout();closeSuccess();closeWishlist();closeScentFinder();closeOrderHistory()}});
const slides=[
 {eyebrow:'THE ART OF FRAGRANCE',title:'A scent that<br><em>stays with you.</em>',desc:'আপনার উপস্থিতি হোক স্মরণীয়। আপনার ব্যক্তিত্বের সঙ্গে মানানসই সিগনেচার সুগন্ধি খুঁজে নিন ORYN-এর সঙ্গে।',img:'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1100&q=85',cta:'Shop Collection ↗'},
 {eyebrow:'DISCOVER YOUR MOOD',title:'Wear your<br><em>own story.</em>',desc:'প্রতিটি ঘ্রাণ একটি গল্প। প্রতিদিনের মুহূর্তকে করে তুলুন আরও সুন্দর, আরও আপনার মতো।',img:'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1100&q=85',cta:'Find your scent ↗'},
 {eyebrow:'A LITTLE LUXURY, EVERY DAY',title:'Small bottle.<br><em>Big presence.</em>',desc:'১০ml থেকে ৩০ml—আপনার পছন্দের সিগনেচার ফ্র্যাগরেন্স থাকুক সব সময় হাতের কাছে।',img:'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1100&q=85',cta:'Explore bestsellers ↗'}
];let slideIndex=0;function setSlide(i){slideIndex=i;const s=slides[i];document.getElementById('heroEyebrow').textContent=s.eyebrow;document.getElementById('heroTitle').innerHTML=s.title;document.getElementById('heroDesc').textContent=s.desc;document.getElementById('heroImage').src=s.img;document.getElementById('heroCta').textContent=s.cta;document.querySelectorAll('#heroDots .dot').forEach((d,j)=>d.classList.toggle('active',i===j))}document.querySelectorAll('#heroDots .dot').forEach((d,i)=>d.addEventListener('click',()=>setSlide(i)));setInterval(()=>setSlide((slideIndex+1)%slides.length),6000);
renderProducts();renderQuickBuy();renderCart();renderWishlist();renderRecentlyViewed();
document.body.classList.add('reveal-ready');
const revealTargets=document.querySelectorAll('.section,.trustbar,.offerband,.newsletter,.footerGrid');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.08});
 revealTargets.forEach(el=>revealObserver.observe(el));
}
window.addEventListener('scroll',()=>{
 const doc=document.documentElement,max=doc.scrollHeight-window.innerHeight;
 const progress=max>0?(window.scrollY/max)*100:0;
 document.getElementById('readingProgress').style.width=progress+'%';
},{passive:true});


// Gift wrapping is an optional local-demo add-on.
const giftWrapInput=document.getElementById('giftWrap');
if(giftWrapInput)giftWrapInput.addEventListener('change',updateCheckoutTotal);
const baseUpdateCheckoutTotal=updateCheckoutTotal;
updateCheckoutTotal=function(){
 const items=getCheckoutItems();
 const subtotal=items.reduce((a,x)=>a+productPrice(products.find(p=>p.id===x.id),x.size)*x.qty,0);
 const delivery=document.getElementById('deliverySelect')?.value==='outside'?120:70;
 const gift=giftWrapInput?.checked?50:0;
 const target=document.getElementById('checkoutTotal');
 if(target)target.textContent=money(subtotal+delivery+gift);
 const mode=document.getElementById('checkoutMode');
 if(mode)mode.textContent=(directItems?'Direct purchase · আপনার নির্বাচিত পণ্যটি সরাসরি অর্ডার হচ্ছে।':'Cart checkout · আপনার ব্যাগের সব পণ্য অর্ডার হচ্ছে।')+(gift?' · Gift wrap included':'');
};
function openScentFinder(){document.getElementById('scentFinderModal').classList.add('open');document.body.style.overflow='hidden'}
function closeScentFinder(){document.getElementById('scentFinderModal').classList.remove('open');document.body.style.overflow=''}
const scentQuiz={mood:null,occasion:null};
function chooseQuiz(button,group){
 const root=button.parentElement;root.querySelectorAll('.quizChoice').forEach(b=>b.classList.toggle('selected',b===button));
 scentQuiz[group]=button.dataset[group];
}
function getScentMatch(){
 if(!scentQuiz.mood||!scentQuiz.occasion){toast('দয়া করে দুটি প্রশ্নের উত্তর দিন।');return}
 const matching={
  fresh:products.filter(p=>/fresh|aquatic|citrus/i.test(p.type+' '+p.notes)),
  sweet:products.filter(p=>/sweet|floral|vanilla|fruity/i.test(p.type+' '+p.notes)),
  woody:products.filter(p=>/woody|amber|aromatic|bold/i.test(p.type+' '+p.notes)),
  warm:products.filter(p=>/warm|spicy|gourmand|amber/i.test(p.type+' '+p.notes))
 };
 let result=matching[scentQuiz.mood]||[];
 if(scentQuiz.occasion==='daily')result=result.filter(p=>p.travel).concat(result.filter(p=>!p.travel));
 const p=result[0]||products[0];
 const box=document.getElementById('scentQuizResult');
 box.innerHTML=`<div class="kicker">YOUR MATCH</div><h3 style="font:24px 'Playfair Display';margin:7px 0">${p.name}</h3><p style="font-size:12px;color:var(--muted)">${p.desc}</p><p style="font-size:11px"><b>Notes:</b> ${p.notes}</p><button class="btn btn-dark" onclick="closeScentFinder();openDetail(${p.id})">Explore this fragrance ↗</button>`;
 box.classList.add('show');
}
function openOrderHistory(){
 const records=loadStore('oryn_orders',[]);
 const root=document.getElementById('orderHistoryList');
 root.innerHTML=records.length?records.slice().reverse().map(o=>`<div class="historyItem"><b>${o.order}</b><br>${o.date}<br>${o.items}<br><b>${o.total}</b> · ${o.status}</div>`).join(''):'<div class="empty">এখনো কোনো demo order reference সংরক্ষিত নেই।</div>';
 document.getElementById('orderHistoryModal').classList.add('open');document.body.style.overflow='hidden';
}
function closeOrderHistory(){document.getElementById('orderHistoryModal').classList.remove('open');document.body.style.overflow=''}
