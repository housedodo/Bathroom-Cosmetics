{
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// ---------- Language: Swedish is the original, English is looked up by the Swedish text ----------
const EN={'Ansikte':'Face',
'Smink och doft':'Makeup and scent',
'Hår och kropp':'Hair and body',
'Gammal, dags att slänga':'Old, time to throw out',
'Använd inom {}':'Use within {}',
'Sista dagen i dag':'Last day today',
'Håller {} till':'Good for {} more',
'Gammal men oöppnad, kolla den':'Old but unopened, check it',
'Oöppnad':'Unopened',
'dag':'day',
'dagar':'days',
'månad':'month',
'månader':'months',
'år':'year',
'år*':'years',
'{} månader':'{} months',
'Du har loggats ut. Ladda om sidan för att logga in igen.':'You have been signed out. Reload the page to sign in again.',
'Ingen kontakt med skåpet. Kolla internet och försök igen.':'Can\'t reach the cabinet. Check your internet and try again.',
'Webbläsaren har slut på utrymme. Prova en mindre bild.':'The browser is out of space. Try a smaller picture.',
'Kunde inte spara':'Couldn\'t save',
'Kunde inte hämta':'Couldn\'t load',
'Kunde inte öppna skåpet':'Couldn\'t open the cabinet',
'okänt fel':'unknown error',
'Öppnade':'Opened','Oöppnade':'Unopened','Uppdatera':'Update',
'Släng {}':'Toss {}','Välj typ':'Choose type','Inget här':'Nothing here',
'{} % kvar':'{} % left',
'Släng':'Toss',
'Snart':'Soon',
'Tomt här! Tryck på +':'Empty! Tap +',
'Papperskorgen, {} produkter':'Bin, {} products',
'Lägg tillbaka {}':'Put back {}',
'Ta bort {} för alltid':'Delete {} for good',
'Tom!':'Empty!',
'Ta bort?':'Delete?',
'Den har redan tagits bort.':'It has already been removed.',
'Färg {}':'Colour {}',
'Ta bort bilden':'Remove picture',
'Namn':'Name',
'Det datumet har inte varit än.':'That date hasn\'t happened yet.',
'Den kan inte vara öppnad innan den köptes.':'It can\'t be opened before it was bought.',
'Datum på förpackningen …':'Date on the package …',
'Lägst pris':'Lowest price',
'Butik eller länk':'Shop or link',
'Butik {}':'Shop {}',
'Pris {} i kronor':'Price {} in kronor',
'Öppna butiken':'Open the shop',
'Butik':'Shop',
'Slut!':'Used up!',
'Slängd!':'Thrown out!',
'På plats!':'All set!',
'Bilden gick inte att läsa.':'Couldn\'t read the picture.',
'Kontrollera siffrorna en gång till.':'Check the digits once more.',
'Den finns redan!':'You already have it!',
'Letar …':'Looking …',
'Ny för mig! Ge den ett namn.':'New to me! Give it a name.',
'Hittade inget. Prova färre ord.':'Nothing found. Try fewer words.',
'Från Open Beauty Facts':'From Open Beauty Facts',
'Sökningen svarar inte just nu. Prova igen om en stund.':'Search isn\'t answering right now. Try again in a while.',
'Startar kameran …':'Starting the camera …',
'Kameran är inte tillåten. Skriv siffrorna i stället.':'The camera isn\'t allowed. Type the digits instead.',
'Kameran startar inte. Skriv siffrorna i stället.':'The camera won\'t start. Type the digits instead.',
'Skannern gick inte att ladda. Skriv siffrorna i stället.':'The scanner didn\'t load. Type the digits instead.',
'Läser bilden …':'Reading the picture …',
'Ser ingen streckkod. Prova närmare.':'Can\'t see a barcode. Try closer.',
'Hej {}!':'Hi {}!',
'Märke':'Brand',
'Typ':'Type',
'Köpt':'Bought',
'Öppnad':'Opened',
'Månader efter öppning':'Months after opening',
'Bäst före':'Best before',
'Procent kvar':'Percent left',
'Butiker':'Shops',
'Borta':'Gone',
'Streckkod':'Barcode',
'Slut':'Used up',
'Slängd':'Thrown out',
'Badrumsskåpet':'Bathroom Cabinet',
'Försök igen':'Try again',
'Meny':'Menu',
'Lägg till produkt':'Add product',
'Produkt':'Product',
'Stäng':'Close',
'Ändra form och färg':'Change shape and colour',
'Hur mycket är kvar':'How much is left',
'Ta eller välj bild':'Take or choose a picture',
'Form':'Shape',
'Färg':'Colour',
'Produktnamn':'Product name',
'Håller':'Lasts',
'+ Butik':'+ Shop',
'Hitta lägsta pris':'Find lowest price',
'Ställ in i skåpet':'Put in the cabinet',
'Ny produkt':'New product',
'Välj en bild i stället':'Choose a picture instead',
'Namn eller siffrorna på streckkoden':'Name or barcode digits',
'Sök produkt':'Search product',
'Sök':'Search',
'Skanna':'Scan',
'Själv':'By hand',
'Papperskorg':'Bin',
'Papperskorgen':'Bin',
'Byt namn':'Change name',
'Ladda ner listan':'Download list',
'Logga ut':'Sign out',
'Börja om':'Start over',
'Vad heter du?':'What\'s your name?',
'Ditt namn':'Your name',
'Klar':'Done',
'Ångra':'Undo',
'Lägg på hemskärmen':'Add to Home Screen',
'Öppna sidan i Safari på din iPhone':'Open this page in Safari on your iPhone',
'Tryck på Dela':'Tap Share',
'Finns den inte? Tryck på ••• först':'Not there? Tap ••• first',
'Välj Lägg till på hemskärmen':'Choose Add to Home Screen',
'Ansiktskräm':'Face cream',
'Serum':'Serum',
'Rengöring':'Cleanser',
'Solskydd':'Sunscreen',
'Mascara':'Mascara',
'Läppstift':'Lipstick',
'Foundation':'Foundation',
'Puder':'Powder',
'Parfym':'Perfume',
'Handkräm':'Hand cream',
'Schampo':'Shampoo',
'Kroppslotion':'Body lotion',
'Deodorant':'Deodorant'};
let lang='sv';try{if(localStorage.getItem('lang')==='en')lang='en'}catch{}
const T=(s,v)=>((lang==='en'&&EN[s])||s.replace('*','')).replace('{}',()=>v);
const dec=n=>String(n).replace('.',lang==='en'?'.':',');
const COLORS=['#ff9db5','#ffc08a','#ffe08a','#a6dcc4','#a3c9f7','#cbb2f2','#f07f96','#e6bd9e'];
const SHELVES=['Ansikte','Smink och doft','Hår och kropp'];
const PAO=[3,6,9,12,18,24,30,36];
const ICONS={x:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 4v16M4 12h16"/>',menu:'<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',brush:'<path d="M14 4l6 6-8 8-6-6zM6 12c-3 1-2 5-4 7 4 2 9 1 10-1"/>',camera:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>',out:'<path d="M8 16L17 7M9 7h8v8"/>',jar:'<rect x="6" y="3" width="12" height="5" rx="1.500"/><path d="M7 8h10a3 3 0 0 1 2 3v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-7a3 3 0 0 1 2-3zM5 14h14"/>',again:'<path d="M19 12a7 7 0 1 1-2-5l2 2M19 4v5h-5"/>',back:'<path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 5 5"/>',
heart:'<path d="M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11.500z"/>',all:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',bars:'<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4M7 8v8M10 8v8M13 8v8M17 8v8"/>',find:'<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>',pen:'<path d="M4 20l1-5L16 4l4 4L9 19z"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
// name, shelf, typical months after opening, container shape, cap markup. Shapes share one 80 x 140 canvas.
const KINDS={
 cream:['Ansiktskräm',0,12,'M10 104q0-8 8-8h44q8 0 8 8v28q0 8-8 8H18q-8 0-8-8z','<rect x="8" y="80" width="64" height="18" rx="4"/>'],
 serum:['Serum',0,6,'M22 86q0-9 9-9h18q9 0 9 9v46q0 8-8 8H30q-8 0-8-8z','<rect x="30" y="58" width="20" height="19" rx="2"/><rect x="33" y="32" width="14" height="30" rx="7"/>'],
 cleanser:['Rengöring',0,12,'M16 56q0-12 12-12h24q12 0 12 12v76q0 8-8 8H24q-8 0-8-8z','<rect x="28" y="26" width="24" height="18" rx="3"/>'],
 sun:['Solskydd',0,12,'M18 34h44l-6 84H24z','<rect x="26" y="118" width="28" height="22" rx="3"/><rect x="16" y="26" width="48" height="9" rx="2"/>'],
 mascara:['Mascara',1,6,'M30 80h20v54q0 6-6 6h-8q-6 0-6-6z','<path d="M30 80V30q0-8 8-8h4q8 0 8 8v50z"/>'],
 lipstick:['Läppstift',1,24,'M31 82V56q2-12 18-16v42z','<rect x="29" y="82" width="22" height="16"/><rect x="25" y="97" width="30" height="43" rx="3"/>'],
 foundation:['Foundation',1,12,'M20 74q0-8 8-8h24q8 0 8 8v60q0 6-6 6H26q-6 0-6-6z','<rect x="29" y="34" width="22" height="32" rx="3"/>'],
 powder:['Puder',1,24,'M8 108a32 32 0 0 1 64 0 32 32 0 0 1-64 0z','<rect x="33" y="70" width="14" height="9" rx="3"/>'],
 perfume:['Parfym',1,36,'M12 80q0-8 8-8h40q8 0 8 8v52q0 8-8 8H20q-8 0-8-8z','<rect x="34" y="62" width="12" height="10"/><rect x="27" y="42" width="26" height="22" rx="3"/>'],
 hand:['Handkräm',2,12,'M18 44h44l-6 76H24z','<rect x="27" y="120" width="26" height="20" rx="3"/><rect x="16" y="36" width="48" height="9" rx="2"/>'],
 shampoo:['Schampo',2,12,'M16 64q0-14 14-14h20q14 0 14 14v68q0 8-8 8H24q-8 0-8-8z','<rect x="29" y="32" width="22" height="18" rx="3"/>'],
 lotion:['Kroppslotion',2,12,'M15 66q0-12 12-12h26q12 0 12 12v66q0 8-8 8H23q-8 0-8-8z','<rect x="33" y="44" width="14" height="10"/><rect x="37" y="28" width="6" height="17"/><path d="M20 26q0-7 7-7h22q5 0 5 5v6H20z"/>'],
 deo:['Deodorant',2,12,'M22 58q0-8 8-8h20q8 0 8 8v74q0 8-8 8H30q-8 0-8-8z','<path d="M24 50V34q0-8 8-8h16q8 0 8 8v16z"/>']};
// Where each container's face sits, and how big it is
const FACE={cream:[118,1],serum:[112,.8],cleanser:[98,1],sun:[78,1],mascara:[112,.5],lipstick:[121,.72],foundation:[106,.95],powder:[110,1.15],perfume:[108,1.1],hand:[84,1],shampoo:[100,1],lotion:[102,1],deo:[98,.85]};
const MOUTH={ok:'<path d="M-4 4q4 5 8 0"/>',soon:'<circle cy="6" r="2"/>',toss:'<path d="M-5 7q2.500-4 5 0t5 0"/>'};
const face=(k,s)=>{const[y,z]=FACE[k]||FACE.cream;return `<g transform="translate(40 ${y}) scale(${z})" fill="none" stroke="#5c2a48" stroke-width="2" stroke-linecap="round"><g fill="#ff7f9f" stroke="none" opacity=".65"><circle cx="-13" cy="4" r="3.500"/><circle cx="13" cy="4" r="3.500"/></g>${s=='toss'?'<path d="M-11-3l5 5m0-5l-5 5M6-3l5 5m0-5l-5 5"/>':'<g fill="#5c2a48" stroke="none"><circle cx="-8" r="2.600"/><circle cx="8" r="2.600"/></g><g fill="#fff" stroke="none"><circle cx="-7.200" cy="-.9" r=".9"/><circle cx="8.800" cy="-.9" r=".9"/></g>'}${MOUTH[s]}</g>`};
// Top and bottom of the part that can be filled
const span80=k=>k=='lipstick'?[40,82]:k=='powder'?[76,140]:[+KINDS[k][3].match(/M[\d.]+ ([\d.]+)/)[1]-12,k=='sun'?118:k=='hand'?120:140];
let uid=0;
const art=x=>{const kind=KINDS[x.kind]?x.kind:'cream',k=KINDS[kind],c=COLORS[x.color]||COLORS[0],n='c'+uid++,[a,z]=span80(kind),h=(z-a)*x.left/100;
 return `<svg viewBox="0 0 80 140" aria-hidden="true"><clipPath id="${n}"><path d="${k[3]}"/></clipPath><path d="${k[3]}" fill="#fff"/><g clip-path="url(#${n})"><rect y="${z-h}" width="80" height="${h}" fill="${c}"/><rect x="24" width="5" height="140" fill="#fff" opacity=".55"/></g><path d="${k[3]}" fill="none" stroke="color-mix(in srgb,${c} 60%,#5c2a48)" stroke-width="2.500" stroke-linejoin="round"/><g fill="color-mix(in srgb,${c} 78%,#5c2a48)">${k[4]}</g>${face(kind,state(x).s)}</svg>`};
const pic=x=>src(x)?`<span class="pic"><img src="${esc(src(x))}" alt="" draggable="false"><s style="height:${100-x.left}%"></s></span>`:art(x);

// Dates are handled as local yyyy-mm-dd strings
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)};
const addM=(s,m)=>{const d=day(s),n=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(n,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const today=()=>iso(new Date()), gap=(a,b)=>Math.round((day(b)-day(a))/864e5);
const span=n=>{n=Math.abs(n);const c=n<45?[n,T('dag'),T('dagar')]:n<700?[Math.round(n/30.4),T('månad'),T('månader')]:[Math.round(n/36.5)/10,T('år'),T('år*')];return `${dec(c[0])} ${c[0]==1?c[1]:c[2]}`};

// Earliest of the printed date and the after-opening date; unopened products fall back to 30 months from purchase
function state(x){
 const c=[];if(x.best)c.push(x.best);if(x.opened)c.push(addM(x.opened,+x.pao));
 if(c.length){const d=gap(today(),c.sort()[0]);return d<0?{s:'toss',t:T('Gammal, dags att slänga')}:d<=60?{s:'soon',t:d?T('Använd inom {}',span(d)):T('Sista dagen i dag')}:{s:'ok',t:T('Håller {} till',span(d))}}
 if(x.bought)return gap(today(),addM(x.bought,30))<0?{s:'soon',t:T('Gammal men oöppnad, kolla den')}:{s:'ok',t:T('Oöppnad')};
 return{s:'ok',t:''}}

// Known shops open a search on their own site
const SHOPS={'Lyko':'lyko.com','KICKS':'kicks.se','Apotea':'apotea.se','Apotek Hjärtat':'apotekhjartat.se','Åhléns':'ahlens.se','Sephora':'sephora.se'};
const google=(x,site,extra='')=>`https://www.google.com/search?hl=${lang}&gl=se${extra}&q=${encodeURIComponent((site?`site:${site} `:'')+[x.brand,x.name].filter(Boolean).join(' '))}`;
const shopLink=(x,a)=>/^https?:\/\//i.test(a.u)?a.u:SHOPS[a.n]?google(x,SHOPS[a.n]):'';

// ---------- Data: the Worker's API, or a demo saved in this browser when the file is opened directly ----------
const cloud=location.protocol!=='file:';
const uuid=()=>'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(+c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>+c/4).toString(16));
let me=null,items=[],only='',type='',picking=false,undo=null,timer,pending=0,stale=false,version=0,named=true;
// cur is the product in the open sheet, draft means it is not in the cabinet yet, typed holds text not saved yet
let cur=null,draft=false,typed={},wait=0;
const sample=()=>{const t=today(),m=(n,o=0)=>{const d=day(addM(t,-n));d.setDate(d.getDate()-o);return iso(d)};
 const S=(id,name,brand,kind,size,b,o,left,color,p=[])=>({id,name,brand,kind,size,shelf:KINDS[kind][1],bought:b,opened:o,left,color,pao:KINDS[kind][2],best:'',photo:'',priced:b,
  shops:['Kemikaliebutik','Nätapotek','Varuhus'].map((n,i)=>({n,p:p[i],u:''})).filter(s=>s.p)});
 return[S('s1','Fyllig dagkräm','Solveig','cream','50 ml',m(5),m(4),55,0,[249,215,295]),S('s2','C-vitaminserum','Lumen Lab','serum','30 ml',m(6),m(4,14),40,1,[0,189,235]),S('s3','Mild rengöring','Lumen Lab','cleanser','200 ml',m(3),m(2),70,4,[119,98]),S('s4','Solfluid SPF 50','Playa','sun','50 ml',m(17),m(16),35,2,[149,129]),
 S('s5','Volymmascara','Noor','mascara','9 ml',m(6),m(5,6),30,5,[139,0,165]),S('s6','Rött läppstift','Noor','lipstick','4 g',m(14),m(13),65,6,[179]),S('s7','Lätt foundation','Maison Fig','foundation','30 ml',m(8),m(7),15,7,[0,349,395]),S('s8','Fikonparfym','Maison Fig','perfume','50 ml',m(20),m(19),45,3,[0,0,845]),
 S('s9','Handkräm','Solveig','hand','75 ml',m(25),m(24),60,0,[49,39.9,69]),S('s10','Vårdande schampo','Tide','shampoo','250 ml',m(3),m(2,10),10,4,[79,69]),S('s11','Kroppslotion','Tide','lotion','400 ml',m(4),m(3),80,3,[99]),S('s12','Deodorant','Playa','deo','50 ml',m(1),'',100,5,[55,48])]};

const KEY='bathroom-app-demo';
const local={
 async load(){me={name:'Anna'};let v;try{v=JSON.parse(localStorage.getItem(KEY))}catch{}items=Array.isArray(v)?v:sample()},
 keep(){localStorage.setItem(KEY,JSON.stringify(items))},
 async put(){this.keep()},async del(){this.keep()},
 async upload(p){return p.data}};
// Access answers with a redirect to its sign-in page when the session has run out
async function call(method,path,body){
 const blob=body instanceof Blob;
 const r=await fetch('/api/'+path,{method,redirect:'manual',signal:AbortSignal.timeout(20000),headers:body?{'Content-Type':blob?'image/jpeg':'application/json'}:{},body:!body?undefined:blob?body:JSON.stringify(body)});
 const b=r.headers.get('X-Build');if(b)$('update').hidden=b===document.documentElement.dataset.build;
 if(r.type==='opaqueredirect'||r.status===401||r.status===403)throw new Error('SIGNED_OUT');
 if(!r.ok)throw new Error('fel '+r.status);
 return r}
const remote={
 async load(){
  const r=await call('GET','state'+(version?'?since='+version:''));if(r.status===204)return false;
  const s=await r.json();version=s.version;named=s.named;me={name:s.name};
  items=s.items.map(x=>({...x.data,id:x.id}))},
 put(x){const{id,...data}=x;return call('PUT','items/'+id,{data})},
 del(x){return call('DELETE','items/'+x.id)},
 async upload(p){const id=uuid();await call('PUT','photos/'+id,p.blob);return id}};
const store=cloud?remote:local;
const src=x=>cloud&&x.photo?'/api/photos/'+x.photo:x.photo;
const why=e=>e?.message==='SIGNED_OUT'?T('Du har loggats ut. Ladda om sidan för att logga in igen.'):!navigator.onLine||e?.name==='TimeoutError'||/fetch|network|load failed/i.test(e?.message||'')?T('Ingen kontakt med skåpet. Kolla internet och försök igen.'):/quota/i.test(e?.name+e?.message)?T('Webbläsaren har slut på utrymme. Prova en mindre bild.'):T('Kunde inte spara')+': '+(e?.message||T('okänt fel'));

async function refresh(quiet){
 if(pending){stale=true;return}
 try{const news=await store.load();if(pending)stale=true;else if(news!==false)draw()}
 catch(e){
  if(e.message==='SIGNED_OUT'&&!document.querySelector('dialog[open]'))return location.reload();
  if(!quiet)toast(why(e).replace(T('Kunde inte spara'),T('Kunde inte hämta')))}}
// Shows the change at once, then saves it. If saving fails the stored version comes back.
async function change(fn){pending++;let good=true;
 try{await fn()}catch(e){good=false;stale=cloud;version=0;toast(why(e))}
 pending--;if(!pending&&stale){stale=false;refresh()}return good}
const put=x=>{const i=items.findIndex(y=>y.id===x.id);if(i<0)items.push(x);else items[i]=x;draw();return change(()=>store.put(x))};
const del=x=>{items=items.filter(y=>y.id!==x.id);draw();return change(()=>store.del(x))};

function toast(t,fn){clearTimeout(timer);undo=fn||null;const e=$('toast');e.firstChild.textContent=t;e.lastChild.hidden=!fn;
 ([...document.querySelectorAll('dialog[open]')].at(-1)||document.body).append(e);e.hidden=false;timer=setTimeout(()=>e.hidden=true,6000)}
$('toast').lastChild.onclick=()=>{const f=undo;$('toast').hidden=true;f?.()};
const get=id=>items.find(x=>x.id===id);

// ---------- The cabinet ----------
// One type to choose, drawn with its name
const shape=(k,on,color)=>`<button data-k="${k}" aria-pressed="${on}">${art({kind:k,color,left:70})}<span>${T(KINDS[k][0])}</span></button>`;
function draw(){
 const live=items.filter(x=>!x.gone),kinds={open:live.filter(x=>x.opened),new:live.filter(x=>!x.opened),old:live.filter(x=>state(x).s==='toss')};
 // Opened and unopened are only worth choosing between when there are some of each
 const both=kinds.open.length&&kinds.new.length,chips=[...(both?[['open',T('Öppnade')],['new',T('Oöppnade')]]:[]),...(kinds.old.length?[['old',T('Släng {}',kinds.old.length)]]:[])];
 if(!chips.some(c=>c[0]===only))only='';
 $('chips').innerHTML=chips.map(([k,t])=>`<button data-only="${k}" aria-pressed="${k===only}">${t}</button>`).join('');
 // The type is saved apart from the name, so renamed products are still found
 const have=Object.keys(KINDS).filter(k=>live.some(x=>x.kind===k));if(have.length<2)picking=false;if(!picking||!have.includes(type))type='';
 $('typeB').hidden=have.length<2;$('typeB').setAttribute('aria-expanded',picking);
 $('types').hidden=!picking;if(picking){const at=$('types').scrollLeft;$('types').innerHTML=have.map(k=>shape(k,k===type,live.find(x=>x.kind===k).color)).join('');$('types').scrollLeft=at}
 const show=(only?kinds[only]:live).filter(x=>!type||x.kind===type);
 $('cab').innerHTML=SHELVES.map((n,i)=>{const l=show.filter(x=>x.shelf==i);if((only||type)&&!l.length)return'';
  return `<section class="row" aria-label="${T(n)}">${l.map(x=>{const s=state(x);return `<button class="item" data-id="${esc(x.id)}" aria-label="${esc(x.name)}, ${T('{} % kvar',+x.left)}. ${s.t}">${s.s==='ok'?'':`<span class="flag ${s.s}">${s.s==='toss'?T('Släng'):T('Snart')}</span>`}${pic(x)}<span>${esc(x.name)}</span></button>`}).join('')}${!live.length&&i===1?'<p id="hint">'+T('Tomt här! Tryck på +')+'</p>':''}</section>`}).join('')||`<p id="none">${T('Inget här')}</p>`;
 const g=items.filter(x=>x.gone).sort((a,b)=>a.gone.on<b.gone.on?1:-1);
 $('bin').setAttribute('aria-label',T('Papperskorgen, {} produkter',g.length));
 $('bin').innerHTML=`<svg viewBox="0 0 78 100" aria-hidden="true"><path d="M8 26h62l-7 74H15z" fill="#a3c9f7"/><rect x="3" y="16" width="72" height="13" rx="6.500" fill="#7fb0ec"/><rect x="29" y="6" width="20" height="11" rx="5" fill="#7fb0ec"/><g transform="translate(39 58)"><g fill="#5c2a48"><circle cx="-9" r="3"/><circle cx="9" r="3"/></g><path d="M-5 5q5 6 10 0" stroke="#5c2a48" stroke-width="2.500" fill="none" stroke-linecap="round"/></g></svg>${g.length?`<b>${g.length}</b>`:''}`;
 $('trashIn').innerHTML=g.map(x=>`<div class="gone">${pic(x)}<b>${esc(x.name)}</b><button class="ico" data-back="${esc(x.id)}" aria-label="${T('Lägg tillbaka {}',esc(x.name))}">${ic('back')}</button><button class="ico" data-del="${esc(x.id)}" aria-label="${T('Ta bort {} för alltid',esc(x.name))}">${ic('x')}</button></div>`).join('')||`<p>${T('Tom!')}</p>`}

$('typeB').onclick=()=>{picking=!picking;draw()};
$('types').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(k){type=type===k?'':k;draw();$('types').querySelector(`[data-k=${k}]`)?.focus({preventScroll:true})}};
$('chips').onclick=e=>{const k=e.target.closest('[data-only]')?.dataset.only;if(k){only=only===k?'':k;draw();$('chips').querySelector(`[data-only=${k}]`)?.focus()}};
$('cab').addEventListener('click',e=>{const x=get(e.target.closest('[data-id]')?.dataset.id);if(x)openSheet(x)});
$('bin').onclick=()=>$('trash').showModal();
$('trashIn').addEventListener('click',e=>{const b=e.target.closest('button'),x=b&&get(b.dataset.back||b.dataset.del);if(!x)return;
 if(b.dataset.back){const{gone,...y}=x;put(y)}
 else if(b.dataset.sure)del(x);else{b.dataset.sure=1;b.className='btn hot';b.textContent=T('Ta bort?')}});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target.tagName==='DIALOG'&&e.target.id!=='who')e.target.closest('dialog').close()});

// ---------- One product: everything is changed by touching it ----------
function openSheet(x,isNew){cur={...x,shops:x.shops.map(a=>({...a}))};draft=!!isNew;typed={};
 $('name').value=draft&&!x.name?'':x.name;$('brand').value=x.brand||'';$('look').hidden=!draft||!!x.photo;$('acts').hidden=draft;$('keep').hidden=!draft;
 paintShops();paint();if(!$('sheet').open){$('sheet').showModal();$('sheet').scrollTop=0;$('stage').focus({preventScroll:true})}}
// Saves one change on top of the newest version, so edits from the person's other phone or tablet are kept
function set(patch){
 if(draft){Object.assign(cur,patch);paint();return}
 const now=get(cur.id);if(!now||now.gone){$('sheet').close();toast(T('Den har redan tagits bort.'));return}
 cur={...now,...typed,...patch};typed={};clearTimeout(wait);paint();return put(cur)}
const later=patch=>{Object.assign(cur,patch);if(draft)return;Object.assign(typed,patch);clearTimeout(wait);wait=setTimeout(()=>set({}),900)};
$('sheet').addEventListener('close',()=>{if(!draft&&cur&&Object.keys(typed).length&&get(cur.id)){clearTimeout(wait);put({...get(cur.id),...typed});typed={}}});

const tile=(d,none)=>{if(!d)return none;const t=day(d);return `${t.getDate()} ${t.toLocaleDateString(lang==='en'?'en-GB':'sv-SE',{month:'short'}).replace('.','')}<small>${t.getFullYear()}</small>`};
function paint(){const x=cur,s=state(x);
 level();$('mood').textContent=s.t;$('mood').className=s.s;
 $('dBought').innerHTML=tile(x.bought,'+');$('dOpened').innerHTML=tile(x.opened,'+');$('dPao').innerHTML=`${+x.pao}<small>${T('månader')}</small>`;$('dBest').innerHTML=tile(x.best,'+');
 for(const k of['bought','opened','best'])if($(k)!==document.activeElement||!$(k).value)$(k).value=x[k]||'';
 $('bought').max=$('opened').max=today();$('pao').value=x.pao;$('bestL').hidden=!x.best;$('paoL').hidden=false;
 $('kinds').innerHTML=Object.keys(KINDS).map(k=>shape(k,k===x.kind,x.color)).join('');
 $('dots').innerHTML=COLORS.map((c,i)=>`<button data-o="${i}" style="--c:${c}" aria-label="${T('Färg {}',i+1)}" aria-pressed="${i==x.color}"></button>`).join('')+(x.photo?'<button class="soft" id="noPic">'+T('Ta bort bilden')+'</button>':'');
 $('lookB').setAttribute('aria-expanded',!$('look').hidden);$('cheap').href=google(x,'','&tbm=shop');$('toss').classList.toggle('hot',s.s==='toss');
 $('name').placeholder=T(KINDS[x.kind]?.[0]||'Namn')}
// The picture and its level; range gives where full and empty are, in percent of the picture's height
const range=()=>src(cur)?[2,98]:span80(cur.kind).map(v=>v/1.4);
function level(){$('fig').innerHTML=pic(cur);const[a,z]=range(),f=$('fig').firstElementChild;$('knob').style.top=(a+(z-a)*(100-cur.left)/100)/100*(src(cur)?224:238)+'px';$('knob').textContent='↕ '+cur.left+' %';$('stage').setAttribute('aria-valuenow',cur.left);$('stage').setAttribute('aria-valuetext',T('{} % kvar',cur.left))}
{let on=false,from;const move=e=>{const r=$('fig').firstElementChild.getBoundingClientRect(),[a,z]=range(),y=(e.clientY-r.top)/r.height*100;cur.left=Math.max(0,Math.min(100,Math.round((z-y)/(z-a)*20)*5));level()};
$('stage').addEventListener('pointerdown',e=>{if(e.button)return;on=true;from=cur.left;$('stage').setPointerCapture(e.pointerId);move(e)});
$('stage').addEventListener('pointermove',e=>{if(on)move(e)});
$('stage').addEventListener('pointerup',()=>{if(on){on=false;if(cur.left!==from)set({left:cur.left})}});
$('stage').addEventListener('pointercancel',()=>{if(on){on=false;cur.left=from;level()}})}
$('stage').onkeydown=e=>{const d={ArrowUp:5,ArrowRight:5,ArrowDown:-5,ArrowLeft:-5,Home:-100,End:100}[e.key];if(d){e.preventDefault();set({left:Math.max(0,Math.min(100,cur.left+d))})}};

$('lookB').onclick=()=>{$('look').hidden=!$('look').hidden;paint();if(!$('look').hidden)$('kinds').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})};
$('kinds').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;const at=$('kinds').scrollLeft;set({kind:k,shelf:KINDS[k][1],pao:KINDS[k][2]});$('kinds').scrollLeft=at};
$('dots').onclick=e=>{const o=e.target.dataset.o;if(o!==undefined)set({color:+o});else if(e.target.id==='noPic')set({photo:''})};
$('name').oninput=()=>{const n=$('name').value.trim();if(n||draft)later({name:n})};
$('brand').oninput=()=>later({brand:$('brand').value.trim()});
for(const i of['name','brand'])$(i).onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
for(const k of['bought','opened','best']){
 $(k).onclick=()=>{try{$(k).showPicker()}catch{}};
 $(k).onchange=()=>{const v=$(k).value,n={...cur,[k]:v};
  if(k!=='best'&&v>today()){$(k).value=cur[k]||'';return toast(T('Det datumet har inte varit än.'))}
  if(n.bought&&n.opened&&n.opened<n.bought){$(k).value=cur[k]||'';return toast(T('Den kan inte vara öppnad innan den köptes.'))}
  set({[k]:v})}}
$('pao').innerHTML=PAO.map(n=>`<option value="${n}">${n} månader</option>`).join('')+'<option value="best">Datum på förpackningen …</option>';
$('pao').onchange=()=>{if($('pao').value==='best'){$('pao').value=cur.pao;$('bestL').hidden=false;$('dBest').textContent='+';$('best').focus();try{$('best').showPicker()}catch{}}else set({pao:+$('pao').value})};

// ---------- Shops as price tags ----------
$('shopList').innerHTML=Object.keys(SHOPS).map(n=>`<option value="${n}">`).join('');
const price=s=>{const n=+s.replace(/\s|kr/gi,'').replace(',','.');return n>0?n:0};
function lowest(){const p=cur.shops.map(a=>a.p||1e9),m=Math.min(...p);document.querySelectorAll('.price').forEach((e,i)=>{e.classList.toggle('low',m<1e9&&p[i]===m&&p.filter(v=>v<1e9).length>1);const u=shopLink(cur,cur.shops[i]),a=e.querySelector('a');a.hidden=!u;if(u)a.href=u})}
function paintShops(){$('shops').innerHTML=cur.shops.map((a,i)=>`<div class="price"><i title="${T('Lägst pris')}">${ic('heart')}</i><input class="sn" id="sn${i}" list="shopList" value="${esc(a.n)}" placeholder="${T('Butik eller länk')}" aria-label="${T('Butik {}',i+1)}" autocomplete="off"><input class="sp" id="sp${i}" value="${a.p?esc(dec(a.p%1?a.p.toFixed(2):a.p)):''}" placeholder="0" inputmode="decimal" aria-label="${T('Pris {} i kronor',i+1)}">&nbsp;kr<a target="_blank" rel="noopener" aria-label="${T('Öppna butiken')}">${ic('out')}</a></div>`).join('');$('shopAdd').hidden=cur.shops.length>2;lowest()}
$('shopAdd').onclick=()=>{cur.shops=[...cur.shops,{n:'',p:0,u:''}];paintShops();$('sn'+(cur.shops.length-1)).focus()};
$('shops').addEventListener('input',e=>{const i=+e.target.id.slice(2),a={...cur.shops[i]};
 if(e.target.classList.contains('sp'))a.p=price(e.target.value);
 else{const v=e.target.value.trim();let u='';if(/^(https?:\/\/|www\.)\S+\.\S+/i.test(v))try{u=new URL(/^http/i.test(v)?v:'https://'+v)}catch{}
  if(u){a.u=u.href;a.n=u.hostname.replace(/^www\./,'')}else{a.n=v;a.u=''}}
 cur.shops=cur.shops.map((s,j)=>j===i?a:s);later({shops:cur.shops,priced:today()});lowest()});
$('shops').addEventListener('change',e=>{const i=+e.target.id.slice(2);if(e.target.classList.contains('sn'))e.target.value=cur.shops[i].n});
const tidy=x=>({...x,shops:x.shops.filter(a=>a.n||a.p).map(a=>({...a,n:a.n||T('Butik')}))});

async function gone(how){const x=get(cur.id);if(!x)return;$('sheet').close();const y=get(x.id);if(await put({...y,gone:{why:how,on:today()}}))toast(how==='used'?T('Slut!'):T('Slängd!'),()=>put(y))}
$('used').onclick=()=>gone('used');$('toss').onclick=()=>gone('tossed');
$('keep').onclick=async()=>{$('keep').disabled=true;const x=tidy({...cur,name:cur.name||T(KINDS[cur.kind][0])});
 const good=await put(x);$('keep').disabled=false;
 if(!good){items=items.filter(y=>y.id!==x.id);draw();return}
 if(cur.id===x.id){draft=false;$('sheet').close()}only='';picking=false;draw();toast(T('På plats!'),()=>del(x))};

// ---------- Pictures ----------
const shrink=f=>new Promise((done,no)=>{const u=URL.createObjectURL(f),i=new Image();
 i.onload=()=>{const k=Math.min(1,640/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?done({blob:b,data:c.toDataURL('image/jpeg',.8)}):no(new Error('image')),'image/jpeg',.8)};
 i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('image'))};i.src=u});
// The sheet may have been closed or saved while the picture was on its way
async function addPic(id,file){const p=await store.upload(await shrink(file));if(cur?.id===id&&$('sheet').open)set({photo:p});else if(get(id))put({...get(id),photo:p})}
$('photo').onchange=async e=>{const f=e.target.files[0],id=cur.id;e.target.value='';if(!f)return;try{await addPic(id,f)}catch(err){toast(err.message==='image'?T('Bilden gick inte att läsa.'):why(err))}};

// ---------- New product: scan, search or do it yourself ----------
let seq=0,found=[],stream=null,zx=null;
const say=(t,bad)=>{$('fMsg').textContent=t;$('fMsg').className=bad?'bad':'';$('fMsg').hidden=!t};
// EAN-8, UPC-A, EAN-13 and GTIN-14 share the same check digit, counted from the right
const validCode=s=>/^(\d{8}|\d{12,14})$/.test(s)&&[...s].reverse().reduce((t,d,i)=>t+d*(i%2?3:1),0)%10===0;
const normal=s=>s.length===12?'0'+s:s.length===14&&s[0]==='0'?s.slice(1):s;

function stopCam(){stream?.getTracks().forEach(t=>t.stop());stream=null;$('camV').srcObject=null;$('cam').hidden=true}
$('new').addEventListener('close',()=>{seq++;stopCam()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCam()});
const fresh=p=>{$('new').close();openSheet({id:uuid(),name:'',brand:'',size:'',kind:'cream',shelf:0,pao:12,color:Math.floor(Math.random()*COLORS.length),left:100,bought:today(),opened:'',best:'',photo:'',priced:'',code:'',shops:[],...p},true)};
$('add').onclick=()=>{if(!cloud)return fresh({});seq++;found=[];$('fList').innerHTML='';$('fq').value='';$('findF').hidden=true;$('ways').hidden=false;say('');$('new').showModal()};
$('wSelf').onclick=()=>fresh({});
$('wFind').onclick=()=>{seq++;stopCam();say('');$('findF').hidden=false;$('fq').focus()};
// What kind of product it is, guessed from its name and categories
const GUESS=[['mascara',/mascara/],['lipstick',/lipstick|läppstift|lip-?\s?gloss|rouges?-à-lèvres|lip-?\s?balm|läppbalsam/],['foundation',/foundation|concealer|fonds?-de-teint|bb.cream|cc.cream/],['deo',/deodorant|deo\b|antiperspirant|déodorant/],['sun',/sunscreen|sun-|\bsun\b|solskydd|solkräm|\bspf\b|solaire/],['shampoo',/shampoo|schampo|shampoing|conditioner|balsam|hair|hår/],['hand',/hand-?\s?cream|handkräm|\bhands?\b/],['perfume',/perfum|parfum|parfym|eau-?\s?de|cologne|fragrance/],['powder',/powder|puder|blush|rouge|bronzer/],['serum',/serum|sérum/],['cleanser',/cleans|toner|micell|rengöring|make-?up-remover|face-wash|ansiktsvatten/],['lotion',/body|lotion|shower|dusch|soap|tvål|bath|kropp/],['cream',/face|facial|ansikt|cream|kräm|cr[eè]me|moisturi/]];
const guess=t=>GUESS.find(([,re])=>re.test(t.toLowerCase()))?.[0];


async function pick(p,file){
 const k=p.kind||guess(p.name+' '+(p.tags||''))||'cream',id=uuid();
 fresh({id,name:p.name||'',brand:p.brand||'',size:p.size||'',code:p.code||'',kind:k,shelf:KINDS[k][1],pao:PAO.includes(p.pao)?p.pao:KINDS[k][2],...(p.color!==undefined&&{color:p.color})});
 if(p.photo||p.image)try{await addPic(id,await(await call('GET',p.photo?'photos/'+p.photo:'lookup/image?u='+encodeURIComponent(p.image))).blob())}catch{}}
async function find(q){
 const digits=q.replace(/[\s-]/g,''),isCode=/^\d{7,}$/.test(digits);found=[];$('fList').innerHTML='';
 if(isCode&&!validCode(digits))return say(T('Kontrollera siffrorna en gång till.'),true);
 if(!isCode&&q.length<2)return;
 const my=++seq,code=isCode?normal(digits):'';stopCam();
 if(isCode){
  // Something this person has logged before beats the public database
  const same=items.filter(x=>x.code===code),now=same.find(x=>!x.gone);
  if(now){$('new').close();openSheet(now);return toast(T('Den finns redan!'))}
  if(same.length)return pick(same.at(-1))}
 say(T('Letar …'));
 try{
  const list=(await(await call('GET',isCode?'lookup/barcode?code='+code:'lookup/search?q='+encodeURIComponent(q))).json()).products;if(my!==seq)return;
  if(isCode){if(list[0])return pick({...list[0],code});fresh({code});return toast(T('Ny för mig! Ge den ett namn.'))}
  found=list.slice(0,8);say(found.length?'':T('Hittade inget. Prova färre ord.'));
  $('fList').innerHTML=found.map((p,i)=>`<button type="button" data-p="${i}">${p.image?`<img loading="lazy" alt="" src="/api/lookup/image?u=${encodeURIComponent(p.image)}">`:''}<b>${esc(p.name)}</b>${esc(p.brand)}</button>`).join('')+(found.length?'<a href="https://world.openbeautyfacts.org" target="_blank" rel="noopener">'+T('Från Open Beauty Facts')+'</a>':'');
 }catch(e){if(my===seq)say(/^fel/.test(e.message)?T('Sökningen svarar inte just nu. Prova igen om en stund.'):why(e),true)}}
$('findF').onsubmit=e=>{e.preventDefault();$('fq').blur();find($('fq').value.trim())};
$('fList').addEventListener('click',e=>{const p=found[e.target.closest('[data-p]')?.dataset.p];if(p)pick(p)});
// The barcode reader is about 0.4 MB, so it is only loaded the first time someone scans
const reader=()=>zx||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='/zxing-3.1.9.js';s.onerror=()=>no(new Error('reader'));
  s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>'/zxing-3.1.9.wasm'}});ok(ZXingWASM)};document.head.append(s)}).catch(e=>{zx=null;throw e});
async function read(input){const z=await reader();
 for(const b of await z.readBarcodes(input,{formats:['EAN13','EAN8','UPCA'],tryHarder:true,maxNumberOfSymbols:4}))if(b.isValid&&validCode(b.text))return b.text;
 return''}

const hit=c=>{navigator.vibrate?.(60);find(c)};
$('wScan').onclick=async()=>{
 stopCam();found=[];$('fList').innerHTML='';$('findF').hidden=true;const my=++seq;say(T('Startar kameran …'));
 const typeIt=t=>{$('cam').hidden=true;$('findF').hidden=false;say(t,true)};
 let s;
 try{s=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:960}}})}
 catch(e){if(my===seq)typeIt(e?.name==='NotAllowedError'?T('Kameran är inte tillåten. Skriv siffrorna i stället.'):T('Kameran startar inte. Skriv siffrorna i stället.'));return}
 if(my!==seq||!$('new').open){s.getTracks().forEach(t=>t.stop());return}
 stream=s;const v=$('camV');v.srcObject=s;$('cam').hidden=false;say('');
 try{await v.play();await reader()}catch{if(my===seq){stopCam();typeIt(T('Skannern gick inte att ladda. Skriv siffrorna i stället.'))}return}
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
 while(my===seq&&stream===s){
  if(v.videoWidth){c.width=v.videoWidth;c.height=v.videoHeight;g.drawImage(v,0,0);
   let t='';try{t=await read(g.getImageData(0,0,c.width,c.height))}catch{}
   if(t&&my===seq&&stream===s)return hit(t)}
  await new Promise(r=>setTimeout(r,120))}};
$('camF').onchange=async e=>{const f=e.target.files[0];if(!f)return;e.target.value='';stopCam();const my=++seq;$('findF').hidden=false;say(T('Läser bilden …'));
 try{const t=await read(f);if(my!==seq)return;if(t)hit(t);else say(T('Ser ingen streckkod. Prova närmare.'),true)}
 catch{if(my===seq)say(T('Bilden gick inte att läsa.'),true)}};

// ---------- Menu, name and start ----------
$('csv').onclick=()=>{const c=s=>`"${String(s??'').replace(/"/g,'""')}"`,rows=[[T('Namn'),T('Märke'),T('Typ'),T('Köpt'),T('Öppnad'),T('Månader efter öppning'),T('Bäst före'),T('Procent kvar'),T('Butiker'),T('Borta'),T('Streckkod')],...items.map(x=>[x.name,x.brand,T(KINDS[x.kind]?.[0]||''),x.bought,x.opened,x.pao,x.best,x.left,x.shops.map(a=>`${a.n} ${a.p||''} ${a.u}`.trim()).join(' | '),x.gone?`${x.gone.why==='used'?T('Slut'):T('Slängd')} ${x.gone.on}`:'',x.code||''])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(c).join(';')).join('\r\n')],{type:'text/csv'}));a.download=`badrumsskap-${today()}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const screen=on=>{$('app').hidden=!on;$('stop').hidden=on};
const ask=()=>{$('menu').close();$('whoErr').hidden=true;$('myName').value=named?me.name:'';$('who').showModal()};
$('menuB').onclick=()=>{hello();$('steps').hidden=true;$('menu').showModal()};
$('rename').hidden=!cloud;$('rename').onclick=ask;$('out').textContent=cloud?'Logga ut':'Börja om';
$('whoF').onsubmit=async e=>{e.preventDefault();const n=$('myName').value.trim();if(!n)return;
 try{await call('PUT','me',{name:n});$('who').close();await refresh()}catch(err){$('whoErr').textContent=why(err);$('whoErr').hidden=false}};
async function enter(){
 try{await store.load()}catch(e){if(e.message==='SIGNED_OUT')return location.reload();screen(false);$('stopMsg').textContent=why(e).replace(T('Kunde inte spara'),T('Kunde inte öppna skåpet'));return}
 screen(true);draw();if(!named)ask()}
$('again').onclick=enter;
$('out').onclick=()=>{if(cloud)location.href='/cdn-cgi/access/logout';else{try{localStorage.removeItem(KEY)}catch{}$('menu').close();refresh()}};
for(const b of document.querySelectorAll('.ico[data-close]'))b.innerHTML=ic('x');
$('menuB').innerHTML=ic('menu');$('typeB').innerHTML=ic('jar');$('update').insertAdjacentHTML('afterbegin',ic('again'));$('add').innerHTML=ic('plus');$('lookB').innerHTML=ic('brush');$('photoL').insertAdjacentHTML('afterbegin',ic('camera'));
[['wScan','bars','Skanna','#ffe08a'],['wFind','find','Sök','#a3c9f7'],['wSelf','pen','Själv','#ffb3c6']].forEach(([i,n,t,c])=>{$(i).innerHTML=ic(n)+t;$(i).style.setProperty('--c',c)});
if(cloud){
 const look=()=>{if(!document.hidden&&!$('app').hidden)refresh(true)};
 setInterval(look,5000);document.addEventListener('visibilitychange',look)}
// The page's own texts are collected once, in Swedish, so the language can be switched back and forth
const texts=[];{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;
 if(n.nodeType===3){const s=n.data.trim();if(s&&n.parentNode.tagName!=='SCRIPT'&&!n.parentNode.dataset?.lang&&(EN[s]||/ månader$/.test(s)))texts.push([v=>n.data=v,s])}
 else for(const a of['aria-label','placeholder'])if(EN[n.getAttribute(a)])texts.push([v=>n.setAttribute(a,v),n.getAttribute(a)])}}
const hello=()=>$('hi').textContent=T('Hej {}!',me.name);
function speak(){document.documentElement.lang=lang;document.title=T('Badrumsskåpet');for(const[put,s]of texts)put(/^\d+ månader$/.test(s)?T('{} månader',parseInt(s)):T(s));
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===lang);if(me){draw();hello()}}
document.addEventListener('click',e=>{const l=e.target.closest('[data-lang]')?.dataset.lang;if(!l)return;lang=l;try{localStorage.setItem('lang',l)}catch{}speak()});
// Safari offers no way to do this from a button, so the button shows where to tap
$('home').hidden=!cloud||navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
$('home').onclick=()=>$('steps').hidden=!$('steps').hidden;
// Shown when a newer version of the app is online. Waits for changes still being saved.
$('update').onclick=async()=>{$('update').disabled=true;while(pending)await new Promise(r=>setTimeout(r,100));location.reload()};
speak();
enter();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/sw.js');
}
