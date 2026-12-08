// string methodlari

// length

// for (let i=0; i<str.length; i++){
//     console.log(str[i])
// }

// String () ""

// methodlari string method

// let hi = "hello";

// hi = "assalomu alaykum";

// console.log(hi[3]);

// string methodlari

// method malum bir yonalishda ishlatiladigan funksiya
// va method malum bir objectga yoki malumot turiga boglanib ishlaydi ular oxrida doim qavs boladi

// topUpperCase() - bu method stringni katta harflarga o'zgartiradi
// toLowerCase() - bu method stringni kichik harflarga o'zgartiradi
// includes() - ichida bormi deb soraydi va true false qaytaradi
// CharAt() - index kiritiladi va osha indexdagi elementni olib beradi
// indexOf() - elementni qaysi indexda turganini qaytaradi
// LastIndexOf() - elementni qaysi indexda turganini qaytaradi
// concat() - stringlarni birlashtradi
// repeat() - ichiga olingan qiymat boyicha stringni takrorlaydi
// slice() - ikkta parametrni oladi ikkinchisini orasini kesib beradi
// replace() - ornini almashtrib beradi
// trim() - bosh joylarni olib tashlaydi

// let parol = "admin123";
// console.log(parol.includes("a"));
// console.log(parol.charAt(1));
// console.log(parol.indexOf("m"));
// console.log(parol.concat("g"));
// console.log(parol.replace("123", "321"));

///========================================================================================================================///

//                                                           Uyga vazifa

//                                             String Metodlari va Sikllar Bo‘yicha Masalalar

// 1. Unli harflarni sanash
// Berilgan let ism = "Abdulloh Buxoriy"; matnida nechta unli harf ( a, e, i, o, u ) borligini
// hisoblovchi dastur tuzing. Katta va kichik harflarni birdek hisobga oling ( for , if , includes() ,
// toLowerCase() ).

// let ism = "Abdulloh Buxoriy";
// let unlilar = "aeiou";
// let soni = 0;
// ism = ism.toLowerCase();
// for (let i = 0; i < ism.length; i++){
//     if (unlilar.includes(ism[i])) {
//         soni++;
//     }
// }
// console.log("unli harflar soni:", soni);

// 2. Bo‘sh joylarni tozalash va katta harfga o‘tkazish
// " salom dunyo " matnining boshi va oxiridagi ortiqcha bo‘sh joylarni olib tashlang hamda barcha
// harflarni katta harfga o‘tkazib konsolga chiqaring ( trim() , toUpperCase() ).

// let matn = " salom dunyo ";
// matn = matn.trim();
// matn = matn.toUpperCase();
// console.log(matn);

// 3. "a" harfi necha marta uchrashishini topish
// "JavaScript dasturlash tili" matnida kichik "a" harfi necha marta qatnashganini for sikli va
// charAt() metodi yordamida aniqlang.

// let matn = "JavaScript dasturlash tili";
// let sanoq = 0;
// for (let i = 0; i < matn.length; i++) {
//     if (matn.charAt(i) == "a") {
//         sanoq++;
//     }
// }
// console.log("matndagi a lar soni:", sanoq);

// 4. Matn boshlanishi va tugashini tekshirish
// "https://najottalim.uz" manzili "https://" bilan boshlanishini va ".uz" bilan tugashini
// tekshiring. Agar ikkala shart ham bajarilsa "Xavfsiz uz sayt" , aks holda "Boshqa manzil" yozuvini
// chiqaring ( startsWith() , endsWith() ).

// let matn = "https://najottalim.uz";
// if (matn.startsWith("https://") && matn.endsWith(".uz")) {
//     console.log("Xavfsiz uz sayt");
// } else {
//    console.log("Boshqa manzil");
// }

// 5. So‘zni almashtirish va qismini kesib olish
// "Men Python organaman" matnidagi "Python" so‘zini "JavaScript" so‘ziga almashtiring, so‘ngra
// hosil bo‘lgan matndan faqat "JavaScript" so‘zini kesib olib alohida chiqaring ( replace() ,
// indexOf() , slice() ).

// let matn1 = "Men Python organaman";
// let ozgarish = matn1.replace("Python", "JavaScript");
// console.log("ozgargan matn:", ozgarish);
// let boshlanish = ozgarish.indexOf("JavaScript");
// let tugash = boshlanish + "JavaScript".length;

// let kesish = ozgarish.slice(boshlanish, tugash);
// console.log("kesilgan natija:", kesish);

// 6. Har bir belgini indeksi bilan chiqarish
// "JS" yoki istalgan so‘zning har bir belgisini o‘z indeksi bilan birga alohida qatorda chiqaring (masalan:
// 0: J , 1: S ).


// let matn = prompt("matn kriting:");
// for (let i = 0; i < matn.length; i++){

//     console.log(matn.charAt(i), ":", i);
// }


// 7. Birinchi va oxirgi indeksni topish
// "assalom alaykum ustoz" matnida "a" harfi birinchi va oxirgi marta qaysi indekslarda uchraganini
// aniqlang va bu ikki indeks yig‘indisini hisoblang ( indexOf() , lastIndexOf() ).

// let matn = "assalom alaykum ustoz";
// let birinchi = matn.indexOf("a");
// let oxirgi = matn.lastIndexOf("a");
// let yigindi = birinchi + oxirgi;

// console.log("birinchi a indeksi:", birinchi);
// console.log("oxirgi a indeksi:", oxirgi);
// console.log("indekslar yig'indisi:", yigindi);

// 8. Matnni takrorlash va birlashtirish
// "Ha! " so‘zini 3 marta takrorlang va natijani "Ketdik!" so‘zi bilan birlashtirib bitta yaxlit matn hosil
// qiling ( repeat() , concat() ).

// let matn1 = "Ha! ";
// let matn2 = "Ketdik!";
// let kopaytma = matn1.repeat(3);
// console.log( "kopaytma:",kopaytma);
// let yigindi = kopaytma.concat(matn2);
// console.log("yigindi:", yigindi);

// 9. Bo‘sh joylarsiz yangi matn yasash
// for sikli va if shart operatori yordamida "Salom bolalar" matnidagi barcha bo‘sh joylarni ( " " )
// tashlab ketib, yangi string hosil qiling.

// let matn = "Salom bolalar";
// let yangiMatn = "";
// for (let i = 0; i < matn.length; i++){
//     if (matn[i] !== " ") {
//         yangiMatn += matn[i];

//     }
// }
// console.log("Yangi Matn:",yangiMatn);

// 10. Mantiqiy qiymatni matnga o‘tkazib tekshirish
// let kirishRuxsati = false; o‘zgaruvchisini matn (string) ko‘rinishiga o‘tkazing va uning uzunligi 5 ta
// belgidan katta yoki kichikligini if/else orqali tekshiring ( toString() , length ).

// let kirishRuxsati = false;
// let otkazish = kirishRuxsati.toString();

// if ( otkazish.length < 5) {
//     console.log("uzunligi 5 ta belgidan kichik:");
// } else {
//     console.log("uzunligi 5 ta belgidan katta:");
// }
