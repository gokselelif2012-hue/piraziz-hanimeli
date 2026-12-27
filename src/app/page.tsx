
"use client";
import { useMemo, useState } from "react";

type Product = { id:number; name:string; price:number|null; unit:string; category:string; detail?:string; image:string; tag?:string };

const phone = "905055152545";
const instagramUrl = "https://www.instagram.com/piraziz_hanimeli?knvt=dGR0cWFjZWZubnls";
const money = (n:number) => new Intl.NumberFormat("tr-TR").format(n) + " TL";

const products:Product[] = [
 {id:1,name:"İçli Köfte",price:1000,unit:"kg",category:"Yöresel Lezzetler",detail:"1 kg yaklaşık 22–23 adet",image:"/images/icli-kofte.png",tag:"EL EMEĞİ"},
 {id:2,name:"Mantı",price:650,unit:"kg",category:"Yöresel Lezzetler",image:"/images/manti-cig.png",tag:"EV YAPIMI"},
 {id:3,name:"Yaprak Sarması",price:650,unit:"kg",category:"Yöresel Lezzetler",image:"/images/yaprak-sarmasi.png",tag:"ÇOK SEVİLEN"},
 {id:4,name:"Su Böreği",price:1500,unit:"tepsi",category:"Börek & Hamur İşleri",image:"/images/su-boregi.png",tag:"TEPSİ SİPARİŞİ"},
 {id:5,name:"Tepsi Tatlı",price:2000,unit:"tepsi",category:"Tatlılar",detail:"Tatlı çeşitlerimiz mevcuttur. Güncel çeşitler için WhatsApp’tan bilgi alabilirsiniz.",image:"/images/tepsi-tatlisi.png",tag:"ÇEŞİTLERİ MEVCUT"},
 {id:6,name:"Yufka",price:600,unit:"50 adet",category:"Börek & Hamur İşleri",image:"/images/yufka.png"},
 {id:7,name:"Erişte",price:400,unit:"kg",category:"Yöresel Lezzetler",image:"/images/eriste.png"},
 {id:8,name:"Tatlı & Tuzlu Kurabiye",price:650,unit:"kg",category:"Tatlılar",image:"/images/kurabiye.png"},
 {id:9,name:"Burma Tatlı",price:2000,unit:"",category:"Tatlılar",image:"/images/burma-tatli.png",tag:"EL YAPIMI"},
 {id:10,name:"Bülbül Yuvası",price:2000,unit:"",category:"Tatlılar",image:"/images/bulbul-yuvasi.png",tag:"EL YAPIMI"},
 {id:11,name:"Cevizli Baklava",price:2000,unit:"",category:"Tatlılar",image:"/images/cevizli-baklava.png",tag:"EL YAPIMI"},
 {id:12,name:"Fındıklı Baklava",price:2000,unit:"",category:"Tatlılar",image:"/images/findikli-baklava.png",tag:"EL YAPIMI"}
];

const categories = [
 {name:"Yöresel Lezzetler",image:"/images/icli-kofte.png",filter:"Yöresel Lezzetler"},
 {name:"Börek & Hamur İşleri",image:"/images/su-boregi.png",filter:"Börek & Hamur İşleri"},
 {name:"Tatlı & Kurabiyeler",image:"/images/kurabiye.png",filter:"Tatlılar"}
];

const filters = ["Tümü","Yöresel Lezzetler","Börek & Hamur İşleri","Tatlılar"];

function NavIcon({name}:{name:string}) {
 const common={width:17,height:17,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round" as const,strokeLinejoin:"round" as const,"aria-hidden":true as const};
 switch(name){
  case "home": return <svg {...common}><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-7h6v7"/></svg>;
  case "products": return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="12" r="1"/><circle cx="7" cy="17" r="1"/></svg>;
  case "categories": return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
  case "about": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>;
  case "contact": return <svg {...common}><path d="M5 4h3l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2v3c0 1-1 2-2 2C9 20 4 15 3 6c0-1 1-2 2-2Z"/></svg>;
  case "instagram": return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>;
  case "search": return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>;
  case "cart": return <svg {...common}><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>;
  default:return null;
 }
}

export default function Home() {
 const [cart,setCart] = useState<Record<number,number>>({});
 const [category,setCategory] = useState("Tümü");
 const [cartOpen,setCartOpen] = useState(false);
 const [search,setSearch] = useState("");

 const visibleProducts = useMemo(
  ()=>products.filter(p=>(category==="Tümü"||p.category===category)&&p.name.toLocaleLowerCase("tr-TR").includes(search.toLocaleLowerCase("tr-TR"))),
  [category,search]
 );

 const cartItems = products.filter(p=>(cart[p.id]||0)>0);
 const count = Object.values(cart).reduce((a,b)=>a+b,0);
 const total = cartItems.reduce((sum,p)=>sum+(p.price||0)*cart[p.id],0);

 function changeQty(id:number,amount:number){
  setCart(old=>{
   const next={...old};
   const qty=(next[id]||0)+amount;
   if(qty<=0)delete next[id];
   else next[id]=qty;
   return next;
  });
 }

 function openWhatsApp(message="Merhaba, Piraziz Hanımeli hakkında bilgi almak istiyorum."){
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
 }

 function orderOnWhatsApp(){
  if(!cartItems.length)return;

  const lines=cartItems.map(p=>`• ${p.name} — ${cart[p.id]} ${p.unit||"adet"} — ${p.price?money(p.price*cart[p.id]):"Fiyat bilgisi alınacak"}`);

  const message=[
   "Merhaba, Piraziz Hanımeli'nden sipariş vermek istiyorum.",
   "",
   ...lines,
   "",
   `Ara toplam: ${money(total)}`,
   ...(cartItems.some(p=>p.price===null)?["Fiyatı ayrıca sorulacak ürünler için bilgi rica ederim."]:[]),
   "Sipariş detayları için yardımcı olabilir misiniz?"
  ].join("\n");

  openWhatsApp(message);
 }

 function selectCategory(filter:string){
  setCategory(filter);
  document.getElementById("urunler")?.scrollIntoView({behavior:"smooth"});
 }

 return <main className="site-main">

  <div className="announcement">
   <span>✦ EL EMEĞİ · EV YAPIMI · DOĞAL LEZZETLER ✦</span>
   <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">WhatsApp üzerinden bize ulaşın</a>
  </div>

  <header className="site-header">
   <a className="brand" href="#anasayfa">
    <img className="brand-logo" src="/images/logo.png" alt="Piraziz Hanımeli"/>
    <span className="brand-copy"><strong>Piraziz<br/>Hanımeli</strong><small>EV YAPIMI LEZZETLER</small></span>
   </a>

   <nav className="main-nav" aria-label="Ana menü">
    <a className="nav-active" href="#anasayfa"><NavIcon name="home"/><span>Ana Sayfa</span></a>
    <a href="#urunler"><NavIcon name="products"/><span>Ürünler</span></a>
    <a href="#kategoriler"><NavIcon name="categories"/><span>Kategoriler</span></a>
    <a href="#hikayemiz"><NavIcon name="about"/><span>Hakkımızda</span></a>
    <a href="#iletisim"><NavIcon name="contact"/><span>İletişim</span></a>
    <a href={instagramUrl} target="_blank" rel="noopener noreferrer"><NavIcon name="instagram"/><span>Instagram</span></a>
   </nav>

   <div className="header-actions">
    <label className="search-box">
     <input value={search} onChange={e=>{setSearch(e.target.value);document.getElementById("urunler")?.scrollIntoView({behavior:"smooth"});}} placeholder="Ürün ara..."/>
     <NavIcon name="search"/>
    </label>
    <button className="cart-trigger" onClick={()=>setCartOpen(true)}>
     <NavIcon name="cart"/><span>Sepetim</span><b>{count}</b>
    </button>
   </div>
  </header>

  <section className="hero" id="anasayfa">
   <img className="hero-full-image" src="/images/hero.jpg" alt="Piraziz Hanımeli ev yapımı lezzetler"/>
   <a className="hero-hotspot hero-products-hotspot" href="#urunler" aria-label="Ürünleri incele" title="Ürünleri incele"/>
   <a className="hero-hotspot hero-whatsapp-hotspot" href={`https://wa.me/${phone}?text=${encodeURIComponent("Merhaba, Piraziz Hanımeli ürünleri hakkında bilgi almak istiyorum.")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ile sipariş" title="WhatsApp ile sipariş"/>
  </section>

  <section className="benefit-row">
   <div><b>✧</b><span>Doğal ve katkısız<br/>içerik</span></div>
   <div><b>♡</b><span>Ev yapımı geleneksel<br/>tarifler</span></div>
   <div><b>❋</b><span>Taze ve güvenilir<br/>ürünler</span></div>
   <div><b>✦</b><span>Kolay WhatsApp<br/>siparişi</span></div>
  </section>

  <section className="category-section" id="kategoriler">
   <div className="section-heading"><span>✧</span><h2>Ürün Kategorilerimiz</h2><span>✧</span></div>
   <p className="section-subtitle">Sofranıza yakışan ev yapımı lezzetleri keşfedin.</p>
   <div className="category-tiles">
    {categories.map(item=><button key={item.name} onClick={()=>selectCategory(item.filter)}>
     <img src={item.image} alt={item.name}/>
     <b>{item.name}</b>
    </button>)}
   </div>
  </section>

  <section className="products-section" id="urunler">
   <div className="section-heading"><span>✧</span><h2>Hanımeli Lezzetleri</h2><span>✧</span></div>
   <p className="section-subtitle">Her biri özenle, sevgiyle ve ev tadında hazırlandı.</p>

   <div className="filter-row">
    {filters.map(c=><button key={c} className={category===c?"filter active":"filter"} onClick={()=>setCategory(c)}>{c}</button>)}
   </div>

   <div className="product-grid">
    {visibleProducts.map(p=><article className="product-card" key={p.id}>
     <div className="product-image">
      <img src={p.image} alt={p.name}/>
      <span>{p.tag||"EL YAPIMI"}</span>
      <button className="quick-add" aria-label={`${p.name} sepete ekle`} onClick={()=>p.price===null?openWhatsApp(`Merhaba, ${p.name} fiyatı hakkında bilgi alabilir miyim?`):changeQty(p.id,1)}>+</button>
     </div>

     <div className="product-details">
      <small>{p.category}</small>
      <h3>{p.name}</h3>
      {p.detail&&<p>{p.detail}</p>}

      <div className="product-foot">
       <div>
        {p.price===null
         ?<strong className="ask-price">Fiyat için sorunuz</strong>
         :<><strong>{money(p.price)}</strong>{p.unit&&<small> / {p.unit}</small>}</>
        }
       </div>
       <button onClick={()=>p.price===null?openWhatsApp(`Merhaba, ${p.name} fiyatı hakkında bilgi alabilir miyim?`):changeQty(p.id,1)}>
        {p.price===null?"Fiyat Al":"Sepete Ekle"}
       </button>
      </div>

      {cart[p.id]?<div className="quantity">
       <button onClick={()=>changeQty(p.id,-1)}>−</button>
       <b>{cart[p.id]} adet</b>
       <button onClick={()=>changeQty(p.id,1)}>+</button>
      </div>:null}
     </div>
    </article>)}

    {visibleProducts.length===0&&<p className="no-results">Aradığınız ürünü bulamadık.</p>}
   </div>
  </section>

  <section className="story-banner" id="hikayemiz">
   <div className="story-copy">
    <small><span>✦</span> BİZİM MUTFAĞIMIZDAN <span>✦</span></small>
    <h2>Bir tutam sevgi,<br/><em>bolca el emeği.</em></h2>
    <p>Geleneksel lezzetleri ev sıcaklığıyla hazırlıyor, sofralarınıza özenle taşıyoruz.</p>
    <a className="gold-button" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">BİZE ULAŞIN <span>→</span></a>
   </div>

   <div className="story-art" aria-hidden="true">
    <div className="story-art-halo"></div>
    <div className="story-seal">
     <span className="seal-leaf">❧</span>
     <span className="seal-heart">♡</span>
     <strong>Sevgiyle<br/>Hazırlandı</strong>
     <small>PİRAZİZ HANIMELİ</small>
    </div>
    <div className="story-art-caption">EV YAPIMI · DOĞAL · ÖZENLİ</div>
   </div>
  </section>

  <section className="instagram-banner">
   <div className="instagram-brand-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
   </div>
   <div className="instagram-copy">
    <small><span>✦</span> BİZİ TAKİP EDİN</small>
    <h2>Mutfağımız Instagram’da</h2>
    <p>Yeni lezzetlerimizi, günlük hazırlıklarımızı ve özel siparişlerimizi keşfedin.</p>
   </div>
   <a className="instagram-profile" href={instagramUrl} target="_blank" rel="noopener noreferrer">
    <span className="instagram-handle">@piraziz_hanimeli</span>
    <span className="instagram-follow">TAKİP ET <b>↗</b></span>
   </a>
  </section>

  <footer id="iletisim">
   <div className="footer-main">
    <div className="footer-brand">
     <div className="brand">
      <img className="brand-logo" src="/images/logo.png" alt=""/>
      <span className="brand-copy"><strong>Piraziz<br/>Hanımeli</strong><small>EV YAPIMI LEZZETLER</small></span>
     </div>
     <p>El emeğiyle hazırlanan, ev sıcaklığında doğal lezzetler.</p>
    </div>

    <div>
     <h4>KEŞFEDİN</h4>
     <a href="#anasayfa">Ana Sayfa</a>
     <a href="#urunler">Ürünlerimiz</a>
     <a href="#hikayemiz">Hakkımızda</a>
    </div>

    <div>
     <h4>İLETİŞİM</h4>
     <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">WhatsApp üzerinden sipariş verin</a>
     <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram: @piraziz_hanimeli ↗</a>
     <span>Siparişler WhatsApp üzerinden alınır.</span>
    </div>
   </div>

   <div className="copyright">© {new Date().getFullYear()} Piraziz Hanımeli · Sevgiyle hazırlandı.</div>
  </footer>

  {cartOpen&&<div className="cart-backdrop" onClick={()=>setCartOpen(false)}>
   <aside className="cart-panel" onClick={e=>e.stopPropagation()}>
    <div className="cart-heading">
     <div><small>PİRAZİZ HANIMELİ</small><h2>Sepetim <span>({count})</span></h2></div>
     <button onClick={()=>setCartOpen(false)}>✕</button>
    </div>

    {cartItems.length===0
     ?<p className="empty-cart">Sepetiniz henüz boş.<br/>Lezzetlerimizi keşfetmeye başlayın.</p>
     :<>
      {cartItems.map(p=><div className="cart-line" key={p.id}>
       <div>
        <strong>{p.name}</strong>
        <small>{cart[p.id]} × {p.price?money(p.price):"Fiyat sorunuz"}</small>
       </div>
       <div className="quantity">
        <button onClick={()=>changeQty(p.id,-1)}>−</button>
        <b>{cart[p.id]}</b>
        <button onClick={()=>changeQty(p.id,1)}>+</button>
       </div>
      </div>)}

      <div className="cart-total">
       <span>Toplam</span>
       <strong>{money(total)}</strong>
      </div>

      <button className="checkout-button" onClick={orderOnWhatsApp}>WhatsApp'tan Sipariş Ver →</button>
     </>
    }
   </aside>
  </div>}

 </main>;
}
