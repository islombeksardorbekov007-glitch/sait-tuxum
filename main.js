var T={
 en:{call:"Call",title:"Eggs from the farm, still fresh.",lead:"White and brown eggs, collected every morning and sold at honest prices. Come to the shop or call us to order.",prices:"See prices",order:"Order by phone",ph:"Prices",pp:"Call us for today’s prices."},
 uz:{call:"Qo‘ng‘iroq",title:"Fermadan kelgan tuxum, hali ham yangi.",lead:"Oq va jigarrang tuxumlar har tong yig‘iladi va halol narxlarda sotiladi. Do‘konga keling yoki buyurtma berish uchun qo‘ng‘iroq qiling.",prices:"Narxlarni ko‘rish",order:"Telefon orqali buyurtma",ph:"Narxlar",pp:"Bugungi narxlarni bilish uchun qo‘ng‘iroq qiling."},
 ru:{call:"Позвонить",title:"Яйца с фермы, всё ещё свежие.",lead:"Белые и коричневые яйца, собранные каждое утро и проданные по честным ценам. Приходите в магазин или позвоните, чтобы заказать.",prices:"Смотреть цены",order:"Заказать по телефону",ph:"Цены",pp:"Позвоните, чтобы узнать сегодняшние цены."}
};
var X={
en:{ph:"Prices",pp:"Choose what you need with the + and − buttons. The total updates as you go.",n1:"White eggs, large",n2:"Brown farm eggs",n3:"Brown eggs, small box",n4:"Quail eggs",u30:"Tray of 30",u10:"Box of 10",u20:"Pack of 20",tot:"Your order total",cta:"Call to order",tgo:"Order on Telegram",note:"Prices are in Uzbek so’m and may change. Call to confirm the price for today.",ah:"About our shop",ai:"We sell eggs from healthy, free-walking hens. Every egg is checked by hand before it goes on the shelf.",a1:"Fresh every day",a1t:"New eggs arrive from the farm each morning.",a2:"Wholesale and retail",a2t:"One tray for your family or many trays for a café or bakery.",a3:"Delivery on request",a3t:"Call us and we will tell you when we can bring your order.",a4:"Good to know",a4t:"Keep eggs in a cool place, away from strong smells. Fresh eggs stay good for weeks in the fridge.",rh:"Ready to order?",rp:"Call or write to us on Telegram at the same number. We answer questions about prices, sizes and delivery.",wt:"Write on Telegram",open:"Open every day. Come early for the freshest eggs.",foot:"© 2026 Fresh Egg Shop · Uzbekistan",cur:"so’m",alt:"A hen standing next to a basket full of fresh eggs"},
uz:{ph:"Narxlar",pp:"Kerakli miqdorni + va − tugmalari bilan tanlang. Jami summa o‘zgarib boradi.",n1:"Oq tuxum, katta",n2:"Jigarrang fermer tuxumi",n3:"Jigarrang tuxum, kichik quti",n4:"Bedana tuxumi",u30:"30 talik tray",u10:"10 talik quti",u20:"20 talik paket",tot:"Buyurtma jami",cta:"Qo‘ng‘iroq qilib buyurtma berish",tgo:"Telegram orqali buyurtma",note:"Narxlar so‘mda ko‘rsatilgan va o‘zgarishi mumkin. Bugungi narxni bilish uchun qo‘ng‘iroq qiling.",ah:"Do‘konimiz haqida",ai:"Biz sog‘lom, erkin yuradigan tovuqlarning tuxumini sotamiz. Har bir tuxum javonga qo‘yilishidan oldin qo‘lda tekshiriladi.",a1:"Har kuni yangi",a1t:"Yangi tuxumlar har tong fermadan keladi.",a2:"Ulgurji va chakana",a2t:"Oilangiz uchun bitta tray yoki kafe va novvoyxona uchun ko‘p tray.",a3:"So‘rov bo‘yicha yetkazib berish",a3t:"Qo‘ng‘iroq qiling, buyurtmangizni qachon olib kela olishimizni aytamiz.",a4:"Bilib qo‘ying",a4t:"Tuxumni salqin joyda, o‘tkir hidlardan uzoqda saqlang. Yangi tuxum muzlatgichda haftalar davomida yaxshi turadi.",rh:"Buyurtma berishga tayyormisiz?",rp:"Shu raqamga qo‘ng‘iroq qiling yoki Telegramda yozing. Narxlar, o‘lchamlar va yetkazib berish haqida javob beramiz.",wt:"Telegramda yozish",open:"Har kuni ochiqmiz. Eng yangi tuxum uchun erta keling.",foot:"© 2026 Fresh Egg Shop · O‘zbekiston",cur:"so‘m",alt:"Yangi tuxumlar savati yonida turgan tovuq"},
ru:{ph:"Цены",pp:"Выберите нужное количество кнопками + и −. Итог обновляется сразу.",n1:"Белые яйца, крупные",n2:"Коричневые фермерские яйца",n3:"Коричневые яйца, малая коробка",n4:"Перепелиные яйца",u30:"Лоток 30 шт.",u10:"Коробка 10 шт.",u20:"Упаковка 20 шт.",tot:"Итого по заказу",cta:"Позвонить и заказать",tgo:"Заказать в Telegram",note:"Цены указаны в узбекских сумах и могут меняться. Позвоните, чтобы уточнить цену на сегодня.",ah:"О нашем магазине",ai:"Мы продаём яйца от здоровых кур свободного выгула. Каждое яйцо проверяется вручную перед тем, как попасть на полку.",a1:"Свежие каждый день",a1t:"Новые яйца поступают с фермы каждое утро.",a2:"Опт и розница",a2t:"Один лоток для семьи или много лотков для кафе или пекарни.",a3:"Доставка по запросу",a3t:"Позвоните, и мы скажем, когда сможем привезти ваш заказ.",a4:"Полезно знать",a4t:"Храните яйца в прохладном месте, вдали от резких запахов. Свежие яйца хранятся в холодильнике неделями.",rh:"Готовы заказать?",rp:"Позвоните или напишите нам в Telegram на тот же номер. Ответим на вопросы о ценах, размерах и доставке.",wt:"Написать в Telegram",open:"Открыты каждый день. Приходите пораньше за самыми свежими яйцами.",foot:"© 2026 Fresh Egg Shop · Узбекистан",cur:"сум",alt:"Курица рядом с корзиной свежих яиц"}
};
for(var k in X)Object.assign(T[k],X[k]);
var P=[4000,4000,2500,2500],Q=[0,0,0,0];
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function refresh(){var l=root.lang,c=T[l].cur,s=0;
  document.querySelectorAll(".card").forEach(function(el,i){el.querySelector(".pr").textContent=fmt(P[i])+" "+c;el.querySelector(".q").textContent=Q[i];s+=P[i]*Q[i]});
  document.getElementById("sum").textContent=fmt(s)+" "+c;
  document.getElementById("hen").setAttribute("aria-label",T[l].alt)}
document.querySelectorAll(".card").forEach(function(el,i){el.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){Q[i]=Math.max(0,Q[i]+(b.dataset.d==="+"?1:-1));refresh()})})});
var root=document.documentElement, themeBtn=document.getElementById("theme");
function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
function setLang(l){
  if(!T[l])l="en";
  root.lang=l;
  document.querySelectorAll("[data-i]").forEach(function(el){el.textContent=T[l][el.dataset.i]});
  document.querySelectorAll("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.lang===l)});
  refresh();
  store("lang",l);
}
function isDark(){
  var t=root.getAttribute("data-theme");
  if(t)return t==="dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function paint(){themeBtn.textContent=isDark()?"☀":"☾"}
document.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.lang)})});
themeBtn.addEventListener("click",function(){var n=isDark()?"light":"dark";root.setAttribute("data-theme",n);store("theme",n);paint()});
var st=load("theme"); if(st==="dark"||st==="light")root.setAttribute("data-theme",st);
paint();
setLang(load("lang")||"en");