// Ürünler yonetim.html panelinden eklenir.
const URL_="https://sdlvnedrcarypgbpzoon.supabase.co", KEY="sb_publishable_YVwgeGK0zcZlZD_-r1GTEg_WSyPJ4h6";
let URUNLER=[],yuklendi=false;
const getir=async()=>{const r=await fetch(URL_+"/rest/v1/urun?select=*&order=marka",{headers:{apikey:KEY}});if(!r.ok)throw 0;URUNLER=await r.json();yuklendi=true};
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const gorsel=u=>{if(!u.foto)return el("i",u.marka[0]);const i=el("img");i.src=u.foto;i.alt=u.marka+" "+u.ad;return i};
const oku=()=>{try{return JSON.parse(localStorage.getItem("sepet"))||{}}catch(e){return{}}};
const yaz=s=>{try{localStorage.setItem("sepet",JSON.stringify(s))}catch(e){}};
const ALT={
 "Kedi":["Kedi Maması","Kedi Kumu","Kedi Bakım Ürünleri","Kedi Tuvaletleri","Kedi Mama ve Su Kabı","Kedi Oyuncakları","Kedi Ödül Grubu"],
 "Köpek":["Köpek Maması","Köpek Bakım Ürünleri","Köpek Tasmaları","Köpek Mama ve Su Kabı","Köpek Oyuncakları","Köpek Ödül Grubu"],
 "Kuş":["Kuş Yemi","Kuş Oyuncakları","Kuş Vitaminleri","Kuş Kafesleri"]
};
