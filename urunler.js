// Ürünlerini buradan düzenle.
// foto: GitHub'a yüklediğin resmin adı (örn. "royal.jpg"), fiyat: sadece sayı (örn. 450)
const URUNLER=[
 {id:"rc",kat:"Kedi",marka:"Royal Canin",ad:"Kedi maması",fiyat:0,foto:""},
 {id:"pp",kat:"Kedi",marka:"Pro Plan",ad:"Kedi maması",fiyat:0,foto:""},
 {id:"ps",kat:"Kedi",marka:"Proscience",ad:"Kedi maması",fiyat:0,foto:""},
 {id:"pf",kat:"Kedi",marka:"Pro Performance",ad:"Kedi maması",fiyat:0,foto:""}
];
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const gorsel=u=>{if(!u.foto)return el("i",u.marka[0]);const i=el("img");i.src=u.foto;i.alt=u.marka+" "+u.ad;return i};
const oku=()=>{try{return JSON.parse(localStorage.getItem("sepet"))||{}}catch(e){return{}}};
const yaz=s=>{try{localStorage.setItem("sepet",JSON.stringify(s))}catch(e){}};
