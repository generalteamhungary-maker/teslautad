/* teslautad.hu – angol felület a szerződés-aláíró (/szerzodes/) és az átadás-átvételi (/atadas/) oldalhoz.
 * ?lang=en (vagy a jobb felső gomb) → a felület angolul; a szerződés magyar marad (azt kell aláírni), mellette angol fordítás (tájékoztató jellegű).
 * A kézi szótárban nem szereplő szövegeket a háttér (Apps Script LanguageApp) fordítja, gyorsítótárral. */
(function(){
  var API = "https://script.google.com/macros/s/AKfycbwQNnW1ONUPZkB6spL5CF-x4Gve3JAKf_u77R5g5Vf3FLrQbZ1pRbSwfE6ZpbBBxADu/exec";
  var qs; try { qs = new URLSearchParams(location.search); } catch(e) { return; }
  var L = qs.get("lang");
  try { if (L) localStorage.setItem("tbLang", L); else L = localStorage.getItem("tbLang"); } catch(e) {}
  if (!L) L = /^hu/i.test(navigator.language || "hu") ? "hu" : "en";
  var EN = L === "en";

  // ---- nyelvváltó gomb ----
  function toggle(){
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("data-noi18n", "1");
    b.textContent = EN ? "🇭🇺 Magyar" : "🇬🇧 English";
    b.style.cssText = "position:fixed;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:9999;border:0;border-radius:999px;padding:10px 14px;font:600 14px/1 -apple-system,Segoe UI,Roboto,Arial,sans-serif;background:#171a20;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer";
    b.addEventListener("click", function(){ var u = new URL(location.href); u.searchParams.set("lang", EN ? "hu" : "en"); location.href = u.toString(); });
    document.body.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", toggle); else toggle();
  if (!EN) return;
  document.documentElement.lang = "en";
  (function(){ var st = document.createElement("style"); st.textContent = 'html[lang="en"] .sg-docx>summary::after{content:"Open ▾"!important}html[lang="en"] .sg-docx[open]>summary::after{content:"Close ▴"!important}'; (document.head || document.documentElement).appendChild(st); })();

  var D = {
    // közös
    "Azonosító":"Booking ID","Bérlő":"Renter","Autó":"Car","Időszak":"Rental period","Segítség:":"Help:","Aláírás":"Signature",
    "Aláírás törlése":"Clear signature","Betöltés…":"Loading…","Mentés…":"Saving…","Mégse":"Cancel","Bezárás":"Close",
    "Hálózati hiba":"Network error","Helyadat lekérése…":"Getting your location…","a böngésző nem támogatja":"not supported by your browser",
    "a böngészőben elutasította":"you declined it in your browser","nem engedélyezte":"not allowed","A PDF betöltése…":"Loading the PDF…",
    "Nem sikerült megnyitni – az e-mailben is megtalálja.":"Could not open it – you will also find it in your email.",
    // szerződés-aláírás
    "Bérleti szerződés aláírása":"Sign the rental contract","Szerződés betöltése…":"Loading the contract…",
    "A foglalás adataival kitöltött szerződés – a Bérbeadó aláírása már rajta van. Olvassa el, és írja alá a képernyőn (kb. 3 perc). Az aláírás után azonnal megkapja a díjbekérőt.":
      "The contract is pre-filled with your booking details and already signed by the Lessor. Please read it and sign it on screen (about 3 minutes). You will receive the payment request right after signing.",
    "A szerződés szövege":"The contract",
    "Kérjük, olvassa el. Ha a saját adataiban elírást talál, javítsa ki itt; más kérdésben írjon az info@teslautad.hu címre, vagy hívjon: +36 70 627 67 06.":
      "Please read it. If any of your personal details are wrong, correct them here; for anything else, email info@teslautad.hu or call +36 70 627 67 06.",
    "✎ Adataim javítása":"✎ Correct my details","Adatok javítása":"Correct details","Mentés és a szerződés frissítése":"Save and update the contract",
    "Teljes szerződésszöveg":"Full contract text (Hungarian – this is what you sign)","A szerződésszöveg SHA-256 kivonata:":"SHA-256 hash of the contract text:",
    "Okmányok fotója":"Photos of your documents","(nem kötelező)":"(optional)",
    "Ha most feltölti, gyorsabb az átvétel – de nem kötelező: ha nem szeretné, az autó átvételekor mutassa be az eredeti okmányokat. Jól olvasható, tükröződésmentes kép legyen.":
      "Uploading them now makes the pickup faster, but it is optional: you can also show the original documents when you pick up the car. Please make sure the photos are sharp and without glare.",
    "Írja be a nevét, majd írja alá ujjal vagy egérrel a mezőben.":"Type your full name, then sign in the box with your finger or mouse.",
    "Teljes név":"Full name","Ide írja alá":"Sign here",
    "A szerződést elolvastam, a tartalmát megértettem, és az":"I have read and understood the contract and accept it together with the",
    "-fel együtt elfogadom. Tudomásul veszem, hogy a szerződés az aláírásommal létrejön, a foglalás az első esedékes összeg beérkezésével válik véglegessé, és kiszállításnál a Bérbeadó a 15. pont szerint visszaigazolja vagy egyezteti az átadás idejét és helyét.":
      " (General Terms). I understand that the contract is concluded by my signature, the booking becomes final when the first payment due arrives, and for delivery the Lessor confirms or agrees the time and place of handover as set out in section 15.",
    "ÁSZF":"ÁSZF",
    "Az aláírás igazolására megosztom a helyadatomat (ajánlott). Az aláírási naplóba ettől függetlenül bekerül az időpont, az IP-cím és az eszköz típusa – lásd az":
      "To verify my signature, I share my location (recommended). The signature log records the time, IP address and device type in any case – see the",
    "adatkezelési tájékoztatót":"privacy notice","Szerződés aláírása":"Sign the contract",
    "Kérjük, jelölje be, hogy elfogadja a szerződést.":"Please tick the box to accept the contract.","Kérjük, írja alá a mezőben.":"Please sign in the box.",
    "Írja be a nevét.":"Please type your name.","Aláírás rögzítése…":"Saving your signature…","Okmányok mentése…":"Saving your documents…",
    "Aláírt szerződés (PDF) készítése…":"Creating the signed contract (PDF)…","Díjbekérő kiállítása…":"Issuing the payment request…","E-mail küldése…":"Sending the email…",
    "Mindjárt kész…":"Almost done…","Köszönjük, a szerződést aláírta":"Thank you, you have signed the contract",
    "Az aláírt szerződést (PDF) e-mailben elküldtük.":"We have emailed you the signed contract (PDF).","⬇ Szerződés letöltése (PDF)":"⬇ Download the contract (PDF)",
    "Letöltés előkészítése…":"Preparing the download…","Nem sikerült letölteni – az e-mailben is megtalálja.":"Download failed – you will also find it in your email.",
    "Nem sikerült betölteni a szerződést":"Could not load the contract","Elmentve – a szerződés frissült. Kérjük, nézze át újra.":"Saved – the contract has been updated. Please check it again.",
    "Nem történt változás.":"Nothing changed.","Nem sikerült menteni.":"Could not save.","Hálózati hiba, próbálja újra.":"Network error, please try again.",
    "Hálózati hiba. Ellenőrizze a kapcsolatot, és próbálja újra.":"Network error. Please check your connection and try again.",
    "A helyadatot nem engedélyezte – enélkül is aláírhat.":"Location not allowed – you can sign without it.",
    "A böngészője nem támogatja a helymeghatározást – enélkül is aláírhat.":"Your browser does not support location – you can sign without it.",
    "A képet nem sikerült beolvasni. Próbáljon másik fotót.":"Could not read the image. Please try another photo.",
    "Hiányos link. Kérjük, a visszaigazoló e-mailben kapott gombbal nyissa meg.":"Incomplete link. Please open it with the button in your confirmation email.",
    "A szerződést most nem sikerült betölteni. Kérjük, próbálja újra pár perc múlva.":"The contract could not be loaded right now. Please try again in a few minutes.",
    "Kedvezményezett:":"Beneficiary:","Számlaszám:":"Account number:","Közlemény:":"Payment reference:","Esedékes:":"Due:","Díjbekérő":"Payment request",
    // átadás-átvétel (bérlői oldal)
    "Átadás-átvételi jegyzőkönyv":"Handover report","Átadási jegyzőkönyv":"Pickup report","Visszavételi jegyzőkönyv":"Return report","Jegyzőkönyv betöltése…":"Loading the report…",
    "A vezetőoldali első saroktól indulva, az óramutató járásával megegyezően sétálja körbe az autót – a képeket ebben a sorrendben kérjük, így nem kell oda-vissza járkálnia. Végül üljön be a vezetőülésbe.":
      "Start at the driver's side front corner and walk around the car clockwise – the photos are requested in this order, so you don't have to walk back and forth. Finally, sit in the driver's seat.",
    "Fotó készítése":"Take photo","Újrafotózás":"Retake photo","Tovább →":"Next →","← Előző":"← Back","Feltöltés újra":"Upload again","Nem töltődött fel":"Not uploaded",
    "fotó nem töltődött fel – feltöltés újra":"photo(s) not uploaded – upload again","Fotók:":"Photos:","Felülnézeti ábra: ide álljon":"Top view: stand here",
    "Átadáskor":"At pickup","Most ✓":"Now ✓","Kép feldolgozása…":"Processing the photo…","Feltöltés…":"Uploading…",
    "Ha karcot, horpadást, foltot lát, fotózza közelről is, és írja mellé, hol van.":"If you see a scratch, dent or stain, take a close-up photo too and note where it is.",
    "📷 Részletfotó hozzáadása":"📷 Add a detail photo","Hol van? pl. jobb hátsó ajtó, karc":"Where is it? e.g. right rear door, scratch",
    "Km-óra állása (km)":"Odometer (km)","Töltöttség (%)":"Battery level (%)","Hatótáv a kijelzőn (km, nem kötelező)":"Range shown on the display (km, optional)",
    "pl. 154 320":"e.g. 154 320","pl. 80":"e.g. 80","A kijelzőről olvassa le (a 18–19. fotón is látszik).":"Read it from the display (it is also visible on photos 18–19).",
    "Külső tisztaság":"Exterior cleanliness","Belső tisztaság":"Interior cleanliness","Enyhén koszos":"Slightly dirty","Tartozékok az autóban":"Accessories in the car",
    "Látható sérülések, megjegyzések":"Visible damage, notes","Helyszín":"Location","Helyszín (ha eltér)":"Location (if different)","pl. Törökbálint, Supercharger":"e.g. Törökbálint, Supercharger",
    "Az átadás időpontja":"Time of pickup","A visszavétel időpontja":"Time of return","Adja meg az időpontot.":"Please enter the time.","Adja meg a km-óra állását.":"Please enter the odometer reading.",
    "Töltött Superchargeren a bérlés alatt?":"Did you charge at a Supercharger during the rental?","Igen, töltöttem Superchargeren":"Yes, I charged at a Supercharger",
    "Nem töltöttem Superchargeren":"No, I did not charge at a Supercharger","Kérjük, jelölje, töltött-e Superchargeren a bérlés alatt.":"Please tell us whether you charged at a Supercharger.",
    "Ennél az autónál a Supercharger-töltés díja a bérlőt terheli: a Tesla számláját a kaucióból rendezzük.":"For this car, Supercharger charging is paid by the renter: we settle Tesla's invoice from the deposit.",
    "Okmányfotók":"Document photos","Hiányzó okmányfotó:":"Missing document photo:","Hiányzó fotó:":"Missing photo:",
    "A szerződéskötéskor nem töltötte fel az okmányait. Online átvételnél a személyi igazolvány és a jogosítvány fotója kötelező (a lakcímkártyáé nem). A fotók csak a Bérbeadóhoz kerülnek.":
      "You did not upload your documents when signing the contract. For an online pickup, photos of your ID card and driving licence are required (the address card is not). The photos are only sent to the Lessor.",
    "A bérlő aláírása":"Renter's signature","A bérlő neve":"Renter's name","Írja be a bérlő nevét.":"Please type the renter's name.",
    "A bérlő írja be a nevét, és írja alá ujjal a mezőben.":"Type your name and sign in the box with your finger.","Kérjük, a bérlő írja alá a mezőben.":"Please sign in the box.",
    "Elfogadom, hogy a jegyzőkönyv és a fotók az autó visszaadáskori állapotát rögzítik.":"I accept that the report and the photos record the condition of the car at return.",
    "Kérjük, jelölje be az elfogadó nyilatkozatot.":"Please tick the acceptance statement.","A helyszín igazolására megosztom a helyadatot (ajánlott).":"To verify the location, I share my location (recommended).",
    "A helyadatot nem engedélyezte – enélkül is lezárható.":"Location not allowed – you can still complete the report.","A böngésző nem támogatja a helymeghatározást.":"Your browser does not support location.",
    "Jegyzőkönyv lezárása":"Complete the report","Feldolgozás…":"Processing…","Adatok és aláírás feltöltése…":"Uploading data and signature…",
    "Fotók ellenőrzése a tárhelyen…":"Checking the photos…","Fotók azonosítása (ujjlenyomat-kivonatok)…":"Fingerprinting the photos…","Összevetés az átadáskori adatokkal…":"Comparing with the pickup data…",
    "PDF jegyzőkönyv összeállítása a fotókkal…":"Building the PDF report with the photos…","PDF mentése…":"Saving the PDF…","E-mail küldése Önnek és a bérbeadónak…":"Sending the email to you and the Lessor…",
    "Mindjárt kész, köszönjük a türelmét…":"Almost done, thank you for your patience…","Még töltődnek fel fotók – várjon néhány másodpercet.":"Photos are still uploading – please wait a few seconds.",
    "Még töltődnek fel okmányfotók – várjon néhány másodpercet.":"Document photos are still uploading – please wait a few seconds.",
    "Hálózati hiba. Ellenőrizze a kapcsolatot, és próbálja újra (a fotók megmaradtak).":"Network error. Please check your connection and try again (your photos are kept).",
    "Köszönjük, az átadás rögzítve":"Thank you, the pickup has been recorded","Köszönjük, a visszavétel rögzítve":"Thank you, the return has been recorded",
    "Köszönjük, a jegyzőkönyv elkészült":"Thank you, the report is complete","Mindkét jegyzőkönyv elkészült":"Both reports are complete",
    "Visszaadáskor ugyanezt a linket nyissa meg – akkor a visszavételi jegyzőkönyv jön.":"When you return the car, open this same link – it will then show the return report.",
    "📄 Jegyzőkönyv megnyitása (PDF)":"📄 Open the report (PDF)","Átadás-átvételi fotók":"Handover photos","Fotók betöltése…":"Loading photos…","Fotók megtekintése →":"View photos →",
    "Átadáskori fotók megtekintése":"View the pickup photos","Megtett távolság:":"Distance driven:","Visszavételkor":"At return","Átadás:":"Pickup:","Rögzítve:":"Recorded:",
    "Nem sikerült megnyitni a jegyzőkönyvet":"Could not open the report","Ehhez a foglaláshoz még nem készült átadás-átvételi jegyzőkönyv.":"No handover report has been created for this booking yet.",
    "A jegyzőkönyvet most nem sikerült betölteni. Kérjük, próbálja újra pár perc múlva.":"The report could not be loaded right now. Please try again in a few minutes.",
    "Hiányos link. Kérjük, az e-mailben kapott gombbal nyissa meg.":"Incomplete link. Please open it with the button in your email.",
    "A bérlő még nem írta alá a bérleti szerződést. Először írassa alá vele:":"The rental contract has not been signed yet. Please sign it first:","szerződés megnyitása":"open the contract",
    "Fotók körbejárva":"Walk-around photos","A képet nem sikerült beolvasni.":"Could not read the image.","A képet nem sikerült beolvasni. Próbálja újra.":"Could not read the image. Please try again.",
    "Feltöltési hiba – adja hozzá újra":"Upload error – please add it again","Nem töltődött fel":"Not uploaded","Visszajár:":"Refunded:",
    "Ha a szerződéskötéskor nem töltötte fel, itt pótolhatja az okmányfotókat (nem kötelező).":"If you did not upload them when signing, you can add your document photos here (optional).",
    "Visszaadás módja":"Return method",
    " Koppintson egy okmányra: lefotózhatja, vagy a telefonján már meglévő képet is kiválaszthat (Fotótár / Fájlok).":" Tap a document: you can take a photo or choose an existing picture from your phone (Photo Library / Files).","Átutalással":"By bank transfer"
  };
  // részszavak (összefűzött üzenetekhez) – hosszabbak elöl
  var P = [
    ["Átvétel: ", "Pickup: "], ["Visszaadás: ", "Return: "], [" km-óra ", " odometer "], ["km-óra", "odometer"], ["töltöttség", "battery"], ["Töltöttség", "Battery"],
    ["átadáskor", "at pickup"], [" most ", " now "], ["Fotók: ", "Photos: "], ["(kb. 20–40 mp)", "(about 20–40 s)"], [" mp", " s"],
    [" fotó nem töltődött fel – feltöltés újra", " photo(s) not uploaded – upload again"], ["folyamatban", "in progress"],
    ["(fotó vagy PDF)", "(photo or PDF)"], ["Hiányzó fájl:", "Missing file:"], ["Helyadat rögzítve (±", "Location recorded (±"],
    ["Személyi igazolvány", "ID card"], ["személyi igazolvány", "ID card"], ["Jogosítvány", "Driving licence"], ["jogosítvány", "driving licence"],
    ["Lakcímkártya", "Address card"], ["lakcímkártya", "address card"], ["előlap", "front"], ["hátlap", "back"], ["előoldal", "front"], ["hátoldal", "back"],
    ["hétfő", "Monday"], ["kedd", "Tuesday"], ["szerda", "Wednesday"], ["csütörtök", "Thursday"], ["péntek", "Friday"], ["szombat", "Saturday"], ["vasárnap", "Sunday"],
    ["jan.", "Jan"], ["febr.", "Feb"], ["márc.", "Mar"], ["ápr.", "Apr"], ["máj.", "May"], ["jún.", "Jun"], ["júl.", "Jul"], ["aug.", "Aug"], ["szept.", "Sep"], ["okt.", "Oct"], ["nov.", "Nov"], ["dec.", "Dec"]
  ].sort(function(a, b){ return b[0].length - a[0].length; });
  var HU = /[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]|\b(és|nem|vagy|az|egy|kérjük|fotó|autó|bérlő|átadás)\b/i;
  var CK = "tbI18n|"; function cGet(s){ try { return sessionStorage.getItem(CK + s); } catch(e) { return null; } }
  function cSet(s, t){ try { sessionStorage.setItem(CK + s, t); } catch(e) {} }

  var Q = {}, qt = null, ORIG = new WeakMap();
  function phr(s){ var o = s; P.forEach(function(p){ if (o.indexOf(p[0]) >= 0) o = o.split(p[0]).join(p[1]); }); return o; }
  function tr(s){
    var k = String(s).trim(); if (!k) return s;
    var pre = s.slice(0, s.indexOf(k)), post = s.slice(s.indexOf(k) + k.length);
    if (D[k]) return pre + D[k] + post;
    var c = cGet(k); if (c) return pre + c + post;
    var p = phr(k);
    if (!HU.test(p)) return pre + p + post;
    if (k.length < 1500) { Q[k] = 1; schedule(); }
    return pre + p + post;
  }
  window.tbTr = tr;
  function schedule(){ if (qt) return; qt = setTimeout(flush, 250); }
  function flush(){
    qt = null; var keys = Object.keys(Q).slice(0, 60); keys.forEach(function(k){ delete Q[k]; }); if (!keys.length) return;
    fetch(API, {method:"POST", headers:{"Content-Type":"text/plain;charset=utf-8"}, body: JSON.stringify({action:"tr", texts: keys})})
      .then(function(r){ return r.json(); }).then(function(j){
        if (!j || !j.ok) return;
        keys.forEach(function(k, i){ if (j.texts[i]) cSet(k, j.texts[i]); });
        walk(document.body);
      }).catch(function(){});
    if (Object.keys(Q).length) schedule();
  }
  function skip(el){
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      if (e.nodeType !== 1) continue;
      var t = e.tagName; if (t === "SCRIPT" || t === "STYLE" || t === "TEXTAREA" || t === "NOSCRIPT") return true;
      if (e.hasAttribute("data-noi18n") || e.id === "sgDoc" || e.id === "sgId" || e.id === "sgName" || e.id === "sgDocEnBody") return true;
    }
    return false;
  }
  function doText(n){
    var cur = n.nodeValue; if (!cur || !cur.trim()) return;
    var o = ORIG.get(n);
    if (o && o.out === cur) cur = o.src;          // már fordított: az eredetiből fordítunk újra (hátha megjött a szerver-fordítás)
    var out = tr(cur);
    ORIG.set(n, {src: cur, out: out});
    if (out !== n.nodeValue) n.nodeValue = out;
  }
  function doAttr(el){
    ["placeholder", "aria-label", "title"].forEach(function(a){
      var v = el.getAttribute && el.getAttribute(a); if (!v || !HU.test(v)) return;
      el.setAttribute(a, tr(v).trim());
    });
  }
  var busy = false;
  function walk(root){
    if (!root || skip(root.nodeType === 1 ? root : root.parentElement)) return;
    busy = true;
    try {
      if (root.nodeType === 3) { doText(root); return; }
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n = root;
      while (n) {
        if (n.nodeType === 1) { if (skip(n)) { n = nextOutside(w, n); continue; } doAttr(n); }
        else doText(n);
        n = w.nextNode();
      }
    } finally { busy = false; }
  }
  function nextOutside(w, n){ var s = w.nextSibling(); while (!s) { if (!w.parentNode()) return null; s = w.nextSibling(); } return s; }
  var mo = new MutationObserver(function(ms){
    if (busy) return;
    ms.forEach(function(m){
      if (m.type === "characterData") walk(m.target);
      else m.addedNodes.forEach(function(x){ walk(x); });
    });
  });
  var oa = window.alert; window.alert = function(m){ return oa.call(window, tr(String(m))); };

  // ---- a szerződés angol fordítása (csak tájékoztató; az aláírandó szöveg a magyar) ----
  function contractEn(){
    var doc = document.getElementById("sgDoc"), box = document.getElementById("sgDocX");
    if (!doc || !box || document.getElementById("sgDocEn")) return;
    var id = qs.get("id"), k = qs.get("k"); if (!id || !k) return;
    var d = document.createElement("details"); d.className = "sg-docx"; d.id = "sgDocEn"; d.open = true; d.setAttribute("data-noi18n", "1");
    d.innerHTML = '<summary>English translation of the contract (for information only)</summary>' +
      '<p style="margin:10px 0;padding:10px 12px;border-radius:10px;background:#fff6e5;color:#6b4a00;font-size:14px;line-height:1.45">The contract is concluded in Hungarian: you sign the Hungarian text above. This English version is an automatic translation provided for your information only – in case of any difference, the Hungarian text prevails.</p>' +
      '<div class="sg-doc" id="sgDocEnBody">Loading the English translation…</div>';
    box.parentNode.insertBefore(d, box.nextSibling);
    var lead = document.createElement("p"); lead.className = "sg-lead"; lead.setAttribute("data-noi18n", "1");
    lead.style.cssText = "margin:10px 0 0;font-weight:600";
    lead.textContent = "Tip: open \"Full contract text\" to see the Hungarian original you are signing; the English translation is shown below it.";
    box.parentNode.insertBefore(lead, box);
    var load = function(){
      fetch(API + "?action=contractEn&id=" + encodeURIComponent(id) + "&k=" + encodeURIComponent(k))
        .then(function(r){ return r.json(); }).then(function(j){
          document.getElementById("sgDocEnBody").innerHTML = j && j.ok ? j.html : "The translation is not available right now. Please read the Hungarian contract, or ask us: info@teslautad.hu · +36 70 627 67 06.";
        }).catch(function(){ document.getElementById("sgDocEnBody").textContent = "The translation could not be loaded. Please try again later."; });
    };
    load();
    new MutationObserver(function(){ load(); }).observe(doc, {childList: true});   // adatjavítás után frissül
  }
  function start(){
    walk(document.body);
    mo.observe(document.body, {childList: true, subtree: true, characterData: true});
    var t = setInterval(function(){ var d = document.getElementById("sgDoc"); if (d && d.innerHTML.trim()) { clearInterval(t); contractEn(); } }, 500);
    setTimeout(function(){ clearInterval(t); }, 120000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
