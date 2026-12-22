/* Amicus shared calendar: market page, mini calendar, owners' calendar, Outlook two-way sync.
   Events live in Firebase at portfolios/calendar-<market>. Settings: amicus-calendar-config.js */
window.AmicusCalendar=(function(){
'use strict';
var CFG=window.AMICUS_CAL_CONFIG||{markets:[]};
var SEED={lehigh:{"f26_zencoffeebegins_0901": {"id": "f26_zencoffeebegins_0901", "allDay": true, "title": "Zen Coffee Begins", "cat": "zen", "start": "2026-09-01", "end": "2026-09-01"}, "f26_zencoffee_0902": {"id": "f26_zencoffee_0902", "allDay": true, "title": "Zen Coffee", "cat": "zen", "start": "2026-09-02", "end": "2026-09-05"}, "f26_farmersmarket_0903": {"id": "f26_farmersmarket_0903", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-09-03", "end": "2026-09-03"}, "f26_mocosgrill_0905": {"id": "f26_mocosgrill_0905", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-09-05", "end": "2026-09-05"}, "f26_farmersmarket_0910": {"id": "f26_farmersmarket_0910", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-09-10", "end": "2026-09-10"}, "f26_zencoffee_0910": {"id": "f26_zencoffee_0910", "allDay": true, "title": "Zen Coffee", "cat": "zen", "start": "2026-09-10", "end": "2026-09-10"}, "f26_mocosgrill_0912": {"id": "f26_mocosgrill_0912", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-09-12", "end": "2026-09-12"}, "f26_farmersmarket_0917": {"id": "f26_farmersmarket_0917", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-09-17", "end": "2026-09-17"}, "f26_zencoffee_0917": {"id": "f26_zencoffee_0917", "allDay": true, "title": "Zen Coffee", "cat": "zen", "start": "2026-09-17", "end": "2026-09-17"}, "f26_desalesbbq_0918": {"id": "f26_desalesbbq_0918", "allDay": true, "title": "DeSales BBQ", "cat": "amicus", "start": "2026-09-18", "end": "2026-09-18"}, "f26_familyweekendtailg_0919": {"id": "f26_familyweekendtailg_0919", "allDay": true, "title": "Family Weekend Tailgate", "cat": "amicus", "start": "2026-09-19", "end": "2026-09-19"}, "f26_offcampustable_0920": {"id": "f26_offcampustable_0920", "allDay": true, "title": "Off Campus Table", "cat": "amicus", "start": "2026-09-20", "end": "2026-09-20"}, "f26_commonhourexams_0921": {"id": "f26_commonhourexams_0921", "allDay": true, "title": "Common Hour Exams", "cat": "academic", "start": "2026-09-21", "end": "2026-09-26"}, "f26_goosegiveaway_0923": {"id": "f26_goosegiveaway_0923", "allDay": true, "title": "Goose Giveaway", "cat": "giveaway", "start": "2026-09-23", "end": "2026-09-23"}, "f26_farmersmarket_0924": {"id": "f26_farmersmarket_0924", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-09-24", "end": "2026-09-24"}, "f26_zencoffee_0924": {"id": "f26_zencoffee_0924", "allDay": true, "title": "Zen Coffee", "cat": "zen", "start": "2026-09-24", "end": "2026-09-24"}, "f26_mocosgrill_0926": {"id": "f26_mocosgrill_0926", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-09-26", "end": "2026-09-26"}, "f26_commonhourexams_0928": {"id": "f26_commonhourexams_0928", "allDay": true, "title": "Common Hour Exams", "cat": "academic", "start": "2026-09-28", "end": "2026-10-01"}, "f26_farmersmarket_1001": {"id": "f26_farmersmarket_1001", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-10-01", "end": "2026-10-01"}, "f26_southsidecleanup_1004": {"id": "f26_southsidecleanup_1004", "allDay": true, "title": "Southside Cleanup", "cat": "amicus", "start": "2026-10-04", "end": "2026-10-04"}, "f26_farmersmarket_1008": {"id": "f26_farmersmarket_1008", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-10-08", "end": "2026-10-08"}, "f26_mocosgrill_1010": {"id": "f26_mocosgrill_1010", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-10-10", "end": "2026-10-10"}, "f26_pikappspikeballtou_1011": {"id": "f26_pikappspikeballtou_1011", "allDay": true, "title": "PiKapp Spikeball Tournament", "cat": "amicus", "start": "2026-10-11", "end": "2026-10-11"}, "f26_pacingbreaknoclass_1012": {"id": "f26_pacingbreaknoclass_1012", "allDay": true, "title": "Pacing Break (No Class)", "cat": "academic", "start": "2026-10-12", "end": "2026-10-12"}, "f26_farmersmarket_1015": {"id": "f26_farmersmarket_1015", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-10-15", "end": "2026-10-15"}, "f26_zensoftopening_1015": {"id": "f26_zensoftopening_1015", "allDay": true, "title": "Zen Soft Opening", "cat": "zen", "start": "2026-10-15", "end": "2026-10-15"}, "f26_pumpkincarving_1016": {"id": "f26_pumpkincarving_1016", "allDay": true, "title": "Pumpkin Carving", "cat": "amicus", "start": "2026-10-16", "end": "2026-10-16"}, "f26_mocosgrill_1017": {"id": "f26_mocosgrill_1017", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-10-17", "end": "2026-10-17"}, "f26_candygrams_1021": {"id": "f26_candygrams_1021", "allDay": true, "title": "Candy Grams", "cat": "giveaway", "start": "2026-10-21", "end": "2026-10-23"}, "f26_farmersmarket_1022": {"id": "f26_farmersmarket_1022", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-10-22", "end": "2026-10-22"}, "f26_mocosgrill_1024": {"id": "f26_mocosgrill_1024", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-10-24", "end": "2026-10-24"}, "f26_mollysnight_1024": {"id": "f26_mollysnight_1024", "allDay": true, "title": "Molly's Night", "cat": "amicus", "start": "2026-10-24", "end": "2026-10-24"}, "f26_trunkortreatgrill_1025": {"id": "f26_trunkortreatgrill_1025", "allDay": true, "title": "Trunk or Treat (grill)", "cat": "amicus", "start": "2026-10-25", "end": "2026-10-25"}, "f26_commonhourexams_1026": {"id": "f26_commonhourexams_1026", "allDay": true, "title": "Common Hour Exams", "cat": "academic", "start": "2026-10-26", "end": "2026-10-30"}, "f26_farmersmarket_1029": {"id": "f26_farmersmarket_1029", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-10-29", "end": "2026-10-29"}, "f26_footballgame_1031": {"id": "f26_footballgame_1031", "allDay": true, "title": "Football Game", "cat": "football", "start": "2026-10-31", "end": "2026-10-31"}, "f26_commonhourexams_1101": {"id": "f26_commonhourexams_1101", "allDay": true, "title": "Common Hour Exams", "cat": "academic", "start": "2026-11-01", "end": "2026-11-05"}, "f26_commonhourbags_1102": {"id": "f26_commonhourbags_1102", "allDay": true, "title": "Common Hour Bags", "cat": "giveaway", "start": "2026-11-02", "end": "2026-11-03"}, "f26_civicengagementnoc_1103": {"id": "f26_civicengagementnoc_1103", "allDay": true, "title": "Civic Engagement (No Class)", "cat": "academic", "start": "2026-11-03", "end": "2026-11-03"}, "f26_farmersmarket_1105": {"id": "f26_farmersmarket_1105", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-11-05", "end": "2026-11-05"}, "f26_goosegiveaway_1106": {"id": "f26_goosegiveaway_1106", "allDay": true, "title": "Goose Giveaway", "cat": "giveaway", "start": "2026-11-06", "end": "2026-11-06"}, "f26_internshipapplicat_1106": {"id": "f26_internshipapplicat_1106", "allDay": true, "title": "Internship Applications Open", "cat": "intern", "start": "2026-11-06", "end": "2026-11-06"}, "f26_mocosgrill_1107": {"id": "f26_mocosgrill_1107", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-11-07", "end": "2026-11-07"}, "f26_spraybedsheets_1111": {"id": "f26_spraybedsheets_1111", "allDay": true, "title": "Spray Bed Sheets", "cat": "giveaway", "start": "2026-11-11", "end": "2026-11-11"}, "f26_bedsheetpassout_1112": {"id": "f26_bedsheetpassout_1112", "allDay": true, "title": "Bed Sheet Pass-Out", "cat": "giveaway", "start": "2026-11-12", "end": "2026-11-13"}, "f26_farmersmarket_1112": {"id": "f26_farmersmarket_1112", "allDay": true, "title": "Farmers Market", "cat": "amicus", "start": "2026-11-12", "end": "2026-11-12"}, "f26_bedsheetjudging_1114": {"id": "f26_bedsheetjudging_1114", "allDay": true, "title": "Bed Sheet Judging", "cat": "giveaway", "start": "2026-11-14", "end": "2026-11-15"}, "f26_mocosgrill_1114": {"id": "f26_mocosgrill_1114", "allDay": true, "title": "Moco's Grill", "cat": "amicus", "start": "2026-11-14", "end": "2026-11-14"}, "f26_internshipapplicat_1115": {"id": "f26_internshipapplicat_1115", "allDay": true, "title": "Internship Applications Close", "cat": "intern", "start": "2026-11-15", "end": "2026-11-15"}, "f26_bedsheetpassout_1116": {"id": "f26_bedsheetpassout_1116", "allDay": true, "title": "Bed Sheet Pass-Out", "cat": "giveaway", "start": "2026-11-16", "end": "2026-11-16"}, "f26_bedsheetjudging_1119": {"id": "f26_bedsheetjudging_1119", "allDay": true, "title": "Bed Sheet Judging", "cat": "giveaway", "start": "2026-11-19", "end": "2026-11-19"}, "f26_bedsheetpolls_1119": {"id": "f26_bedsheetpolls_1119", "allDay": true, "title": "Bed Sheet Polls", "cat": "amicus", "start": "2026-11-19", "end": "2026-11-21"}, "f26_lelafgame_1121": {"id": "f26_lelafgame_1121", "allDay": true, "title": "Le-Laf Game", "cat": "football", "start": "2026-11-21", "end": "2026-11-21"}, "f26_lastinclassexams_1124": {"id": "f26_lastinclassexams_1124", "allDay": true, "title": "Last In-Class Exams", "cat": "academic", "start": "2026-11-24", "end": "2026-11-24"}, "f26_thanksgivingbreak_1125": {"id": "f26_thanksgivingbreak_1125", "allDay": true, "title": "Thanksgiving Break", "cat": "academic", "start": "2026-11-25", "end": "2026-11-25"}, "f26_blackfridaygiveawa_1127": {"id": "f26_blackfridaygiveawa_1127", "allDay": true, "title": "Black Friday Giveaway", "cat": "giveaway", "start": "2026-11-27", "end": "2026-11-27"}, "f26_internshipintervie_1130": {"id": "f26_internshipintervie_1130", "allDay": true, "title": "Internship Interviews", "cat": "intern", "start": "2026-11-30", "end": "2026-12-04"}, "f26_commonhourbags_1204": {"id": "f26_commonhourbags_1204", "allDay": true, "title": "Common Hour Bags", "cat": "giveaway", "start": "2026-12-04", "end": "2026-12-04"}, "f26_lastdayclasses_1204": {"id": "f26_lastdayclasses_1204", "allDay": true, "title": "Last Day Classes", "cat": "academic", "start": "2026-12-04", "end": "2026-12-04"}, "f26_commonhourbags_1207": {"id": "f26_commonhourbags_1207", "allDay": true, "title": "Common Hour Bags", "cat": "giveaway", "start": "2026-12-07", "end": "2026-12-11"}, "f26_readingday_1207": {"id": "f26_readingday_1207", "allDay": true, "title": "Reading Day", "cat": "academic", "start": "2026-12-07", "end": "2026-12-07"}, "f26_finalexams_1208": {"id": "f26_finalexams_1208", "allDay": true, "title": "Final Exams", "cat": "academic", "start": "2026-12-08", "end": "2026-12-16"}}};
var FB={apiKey:"AIzaSyAU63lFT6Hs71oAHVV0aAixOqxFrhA6asc",authDomain:"amicus-marketing.firebaseapp.com",databaseURL:"https://amicus-marketing-default-rtdb.firebaseio.com",projectId:"amicus-marketing",storageBucket:"amicus-marketing.firebasestorage.app",messagingSenderId:"926415834204",appId:"1:926415834204:web:c6824762be375a180dea99"};
var EDITORS=[['amicus_jake_v1','e7cf3ef4f17c3999a94f2c6f612e8a888e5b1026878e4e19398b23bd38ec221a','Jake'],['amicus_brooks_v1','7f56fbfae5ccd7d689e29409cf39ba4884511a326a70a77671326ec1ae73fd99','Brooks'],['amicus_courtney_v1','9f2ab5d949cfefa8592eb05d544229f5c93e827f29fe3ed46c921c3422ac7afe','Courtney']];
var CATS={academic:['Academic','#5E9C38'],giveaway:['Giveaway','#B0568F'],leasing:['Leasing Event','#3D85C6',1],goodwill:['Goodwill Event','#D9A400',1],other:['Other','#C0703A',1]};
/* the first version's types, now shown as "Other: ..." */
var OLD={amicus:'Amicus Event',zen:'Zen Café',football:'Football',intern:'Internships'};
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'],DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

/* ---------- helpers ---------- */
function p2(n){return (n<10?'0':'')+n;}
function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
function dt(s){return new Date(s+'T12:00:00');}
function add(s,n){var d=dt(s);d.setDate(d.getDate()+n);return iso(d);}
function days(a,b){return Math.round((dt(b)-dt(a))/864e5);}
function today(){return iso(new Date());}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');}
function url(u){u=String(u||'').trim();return /^https?:\/\//i.test(u)?u:'';}
function t12(t){if(!t)return'';var h=+t.slice(0,2),m=t.slice(3,5);return (h%12||12)+(m==='00'?'':':'+m)+(h<12?'am':'pm');}
function md(s){var d=dt(s);return MON[d.getMonth()].slice(0,3)+' '+d.getDate();}
function when(e){var a=DOW[dt(e.start).getDay()]+', '+md(e.start);if(e.end!==e.start)a+=' – '+DOW[dt(e.end).getDay()]+', '+md(e.end);if(!e.allDay&&e.startTime)a+=' · '+t12(e.startTime)+(e.endTime?'–'+t12(e.endTime):'');return a;}
function away(e){var n=days(today(),e.start);if(n<=0&&e.end>=today())return e.start===e.end||n===0?'Today':'Happening now';if(n===1)return'Tomorrow';if(n>1)return'In '+n+' days';return'Past';}
function cmp(a,b){return a.start<b.start?-1:a.start>b.start?1:(a.allDay?'':a.startTime||'')<(b.allDay?'':b.startTime||'')?-1:(a.allDay?'':a.startTime||'')>(b.allDay?'':b.startTime||'')?1:a.title<b.title?-1:1;}
function typed(e){if(OLD[e.cat])return Object.assign({},e,{cat:'other',catNote:OLD[e.cat]});return CATS[e.cat]?e:Object.assign({},e,{cat:'other'});}
function kind(e){var c=CATS[e.cat]||CATS.other;return c[0]+(c[2]&&e.catNote?': '+e.catNote:'');}
function tint(e){return (CATS[e.cat]||CATS.other)[1];}
function market(id){return CFG.markets.filter(function(m){return m.id===id;})[0];}
function uid(){return 'ev_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}return null;}
function who(){for(var i=0;i<EDITORS.length;i++)if(store(EDITORS[i][0])===EDITORS[i][1])return EDITORS[i][2];return null;}
function owner(){return who()==='Jake'||who()==='Brooks';}
function script(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=function(){no(new Error('Could not load '+src));};document.head.appendChild(s);});}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild;}
function toast(m,bad,undo){document.querySelectorAll('.amx-toast').forEach(function(x){x.remove();});var t=el('<div class="amx-toast'+(bad?' bad':'')+'" role="status">'+esc(m)+(undo?'<button>Undo</button>':'')+'</div>');document.body.appendChild(t);if(undo)t.querySelector('button').onclick=function(){t.remove();undo().then(function(){toast('Undone');},function(){toast('That could not be undone. Try again.',true);});};setTimeout(function(){t.remove();},bad?7000:undo?10000:3000);}
async function unlock(){
  if(who())return who();
  return new Promise(function(done){
    var d=dialog('<h3>Editor password</h3><p class="amx-muted">Use your Jake, Brooks or Courtney password. This device stays signed in.</p><form><input type="password" name="pw" aria-label="Editor password" autocomplete="current-password" autofocus><p class="amx-err" role="alert"></p><div class="amx-actions"><button type="button" data-x class="amx-btn">Cancel</button><button class="amx-btn pri">Unlock</button></div></form>',function(){done(who());});
    d.querySelector('form').onsubmit=async function(ev){ev.preventDefault();
      var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(this.pw.value.trim()));
      var h=Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0');}).join('');
      var hit=EDITORS.filter(function(e){return e[1]===h;})[0];
      if(hit){store(hit[0],h);d.close();}else{d.querySelector('.amx-err').textContent='That password didn’t match. Try again.';this.pw.select();}
    };
  });
}
function dialog(html,onclose,cls){
  var d=el('<dialog class="amx-dlg '+(cls||'')+'">'+html+'</dialog>');document.body.appendChild(d);
  d.addEventListener('click',function(e){if(e.target===d||(e.target.closest&&e.target.closest('[data-x]')))d.close();});
  d.addEventListener('close',function(){d.remove();if(onclose)onclose();});d.showModal();return d;
}

/* ---------- store: one live copy of each market's events ---------- */
var dbP=null;
function db(){return dbP||(dbP=(async function(){
  if(!window.firebase){await script('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');}
  if(!firebase.database){await script('https://www.gstatic.com/firebasejs/9.23.0/firebase-database-compat.js');}
  if(!firebase.apps.length)firebase.initializeApp(FB);
  return firebase.database();
})());}
var S={};
function sub(id,fn){
  var s=S[id]||(S[id]={ev:{},ready:false,err:null,fns:[]});s.fns.push(fn);
  if(s.fns.length===1){db().then(function(d){s.ref=d.ref('portfolios/calendar-'+id);
    s.ref.child('events').on('value',function(sn){var v=sn.val();
      if(!v&&SEED[id]&&!s.seeded){s.seeded=true;s.ref.transaction(function(c){return c&&c.v?undefined:Object.assign({},c||{},{v:1,events:SEED[id]});}).then(function(t){if(!t.committed){s.ready=true;emit(s);}}).catch(function(e){s.ev=SEED[id];fail(s,e);});return;}
      s.ev=v||{};s.ready=true;s.err=null;emit(s);
    },function(e){fail(s,e);});
  }).catch(function(e){fail(s,e);});}
  else if(s.ready||s.err)fn();
  return function(){s.fns=s.fns.filter(function(f){return f!==fn;});if(!s.fns.length)s.fns.push(function(){});};
}
function emit(s){s.fns.slice().forEach(function(f){f();});}
function fail(s,e){s.err='The live calendar database didn’t respond. Check your connection and reload.';s.ready=true;console.error('Amicus calendar',e);emit(s);}
function list(id){var s=S[id];if(!s)return[];return Object.keys(s.ev).map(function(k){return s.ev[k];}).filter(function(e){return e&&e.id&&e.start&&!e.deleted;}).map(function(e){return Object.assign({},typed(e),{end:e.end||e.start,market:id});}).sort(cmp);}
var changed=[];
function save(id,e){
  var o={id:e.id,title:(e.title||'').trim()||'Untitled event',cat:CATS[e.cat]?e.cat:'other',catNote:CATS[e.cat]&&CATS[e.cat][2]?(e.catNote||'').trim():'',start:e.start,end:e.end&&e.end>=e.start?e.end:e.start,allDay:!!e.allDay,startTime:e.allDay?'':e.startTime||'',endTime:e.allDay?'':e.endTime||'',location:(e.location||'').trim(),notes:(e.notes||'').trim(),updatedAt:Date.now(),updatedBy:who()||'Team'};
  if(e.toolkit!==undefined&&owner())o.toolkit=url(e.toolkit);
  return S[id].ref.child('events/'+e.id).update(o).then(function(){changed.forEach(function(f){f(id);});},function(x){toast('That change did not save. Check your connection and try again.',true);throw x;});
}
/* put an event back exactly as it was; keep the Outlook link only if that copy still exists */
function restore(id,old){return S[id].ref.child('events/'+old.id).transaction(function(c){var o=Object.assign({},old,{updatedAt:Date.now(),updatedBy:who()||'Team'});delete o.deleted;delete o.ol;if(c&&c.ol)o.ol=c.ol;return o;}).then(function(){changed.forEach(function(f){f(id);});});}
function raw(id,eid){var e=S[id].ev[eid];return e?JSON.parse(JSON.stringify(e)):null;}
function saveUndo(mk,e,msg){var old=raw(mk,e.id);return save(mk,e).then(function(){toast(msg,false,function(){return old?restore(mk,old):remove(mk,e.id);});});}
async function askDelete(e){if(!await unlock())return false;if(!confirm('Delete “'+e.title+'”? It will be removed from every calendar.'))return false;var old=raw(e.market,e.id);await remove(e.market,e.id);toast('Event deleted',false,function(){return restore(e.market,old);});return true;}
function remove(id,eid){return S[id].ref.child('events/'+eid).update({deleted:true,updatedAt:Date.now(),updatedBy:who()||'Team'}).then(function(){changed.forEach(function(f){f(id);});},function(x){toast('That event was not deleted. Try again.',true);throw x;});}

/* ---------- Outlook two-way sync (Microsoft Graph, runs in the signed-in browser) ---------- */
var OL=(function(){
  var G='https://graph.microsoft.com/v1.0',SCOPES=['Calendars.ReadWrite'];
  var PROP='String {7b0f3a52-6c1e-4d0a-9a55-2f1d8c3e7a10} Name AmicusEventId';
  /* type <-> Outlook category, e.g. "Leasing Event: Open house" (Outlook splits categories on , and ;) */
  function flat(s){return String(s||'').replace(/[,;\s]+/g,' ').trim();}
  function label(e){var c=CATS[e.cat]||CATS.other;return c[0]+(c[2]&&flat(e.catNote)?': '+flat(e.catNote):'');}
  function parse(x){var k;for(k in OLD)if(OLD[k]===x)return {cat:'other',catNote:x};for(k in CATS){if(CATS[k][0]===x)return {cat:k,catNote:''};if(CATS[k][2]&&x.indexOf(CATS[k][0]+': ')===0)return {cat:k,catNote:x.slice(CATS[k][0].length+2)};}return null;}
  var st={state:'off',msg:'',last:0},fns=[],pca=null,acct=null,timer=null,running=false,again=false,me=uid(),mine=[],hold=null;
  function set(s,m){st.state=s;st.msg=m||'';fns.forEach(function(f){f();});}
  function here(p){return new URL(p,location.href.split('#')[0]).href;}
  async function init(){
    if(pca)return pca;
    if(!window.msal)await script('msal-browser.min.js');
    var app=new msal.PublicClientApplication({auth:{clientId:CFG.outlookClientId,authority:'https://login.microsoftonline.com/'+CFG.outlookTenant,redirectUri:here('calendar-auth.html')},cache:{cacheLocation:'localStorage'}});
    await app.initialize();pca=app;acct=app.getAllAccounts()[0]||null;return app;
  }
  async function token(){
    try{return (await pca.acquireTokenSilent({scopes:SCOPES,account:acct})).accessToken;}
    catch(e){var x=new Error('signin');x.signin=true;throw x;}
  }
  async function g(method,path,body,tries){
    var r=await fetch(path.indexOf('http')===0?path:G+path,{method:method,headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json',Prefer:'outlook.timezone="'+tz()+'", outlook.body-content-type="text", IdType="ImmutableId"'},body:body?JSON.stringify(body):undefined});
    if((r.status===429||r.status===503||r.status===504)&&(tries||0)<4){await new Promise(function(k){setTimeout(k,1000*Math.min(30,+r.headers.get('Retry-After')||2*((tries||0)+1)));});return g(method,path,body,(tries||0)+1);}
    if(r.status===204)return null;
    if(!r.ok){var x=new Error('Outlook error '+r.status);x.status=r.status;if(r.status===401)x.signin=true;try{x.detail=(await r.json()).error.message;}catch(e){}throw x;}
    return r.json();
  }
  function tz(){return CFG.outlookTimeZone||'America/New_York';}
  async function all(path){var out=[],n=path;while(n){var r=await g('GET',n);out=out.concat(r.value);n=r['@odata.nextLink'];}return out;}
  function clean(s){return String(s||'').replace(/\r\n?/g,'\n').replace(/\u00a0/g,' ').replace(/[ \t]+\n/g,'\n').trim();}
  /* what counts as "the same event" on both sides */
  function fp(e){return JSON.stringify([clean(e.title),e.start,e.end||e.start,!!e.allDay,e.allDay?'':e.startTime||'',e.allDay?'':e.endTime||'',clean(e.location),e.online?'':clean(e.notes),label(e)]);}
  function fromOl(o){
    var a=o.start.dateTime,b=o.end.dateTime,c=(o.categories||[]).map(parse).filter(Boolean)[0]||{cat:'other',catNote:''},ad=!!o.isAllDay;
    var end=b.slice(0,10);if(ad)end=add(end,-1);
    if(end<a.slice(0,10))end=a.slice(0,10);
    var p=(o.singleValueExtendedProperties||[]).filter(function(x){return /AmicusEventId$/i.test(x.id);})[0];
    return {olId:o.id,amxId:p&&p.value,title:clean(o.subject)||'Untitled event',start:a.slice(0,10),end:end,allDay:ad,startTime:ad?'':a.slice(11,16),endTime:ad?'':b.slice(11,16),location:clean(o.location&&o.location.displayName),notes:o.isOnlineMeeting?'':clean(o.body&&o.body.content),online:!!o.isOnlineMeeting,cat:c.cat,catNote:c.catNote,mod:Date.parse(o.lastModifiedDateTime)||0,priv:o.sensitivity&&o.sensitivity!=='normal',cats:o.categories||[]};
  }
  function endParts(e){
    if(e.allDay)return add(e.end||e.start,1)+'T00:00:00';
    if(e.endTime)return (e.end||e.start)+'T'+e.endTime+':00';
    var h=+e.startTime.slice(0,2)+1,d=e.end||e.start;return h>23?add(d,1)+'T00'+e.startTime.slice(2)+':00':d+'T'+p2(h)+e.startTime.slice(2)+':00';
  }
  function toOl(e,remote){
    var o={subject:e.title,isAllDay:!!e.allDay,start:{dateTime:e.start+'T'+(e.allDay?'00:00':e.startTime||'09:00')+':00',timeZone:tz()},end:{dateTime:endParts(e),timeZone:tz()},location:{displayName:e.location||''},categories:[label(e)].concat(((remote&&remote.cats)||[]).filter(function(c){return !parse(c);}))};
    if(!(remote&&remote.online))o.body={contentType:'text',content:e.notes||''};
    if(!remote){o.showAs='free';o.isReminderOn=false;o.singleValueExtendedProperties=[{id:PROP,value:e.id}];}
    return o;
  }
  /* a timed event without an end gets one hour, on both sides, so the two copies match */
  function norm(e){e=Object.assign({},typed(e),{end:e.end||e.start,allDay:!!e.allDay});if(!e.allDay&&!e.startTime)e.startTime='09:00';if(!e.allDay&&!e.endTime){var x=endParts(e);e.end=x.slice(0,10);e.endTime=x.slice(11,16);}return e;}
  async function pool(jobs,n){var i=0,err=null;await Promise.all(Array.from({length:n},async function(){while(i<jobs.length&&!err){var j=jobs[i++];try{await j();}catch(e){err=e;}}}));if(err)throw err;}
  async function calendar(m,create){
    var cs=await all('/me/calendars?$top=100'),c=cs.filter(function(x){return x.name===m.outlookCalendar;})[0];
    if(!c&&create)c=await g('POST','/me/calendars',{name:m.outlookCalendar});return c;
  }
  function win(){return {a:add(today(),-365),b:add(today(),365*3)};}
  async function view(path){var w=win();return all(path+'/calendarView?startDateTime='+w.a+'T00:00:00&endDateTime='+w.b+'T00:00:00&$top=250&$select=id,subject,start,end,isAllDay,location,body,categories,isOnlineMeeting,isCancelled,sensitivity,lastModifiedDateTime&$expand=singleValueExtendedProperties($filter=id eq \''+encodeURIComponent(PROP)+'\')');}
  async function pass(m,decision){
    var s=S[m.id];if(!s||!s.ref||!s.ready||s.err)return;
    var lock=s.ref.child('sync/lock');
    var got=await lock.transaction(function(l){if(l&&l.by!==me&&l.until>Date.now())return;return {by:me,until:Date.now()+120000};});
    if(!got.committed)return;
    var beat=setInterval(function(){lock.set({by:me,until:Date.now()+120000});},30000);
    try{
      var snap=(await s.ref.child('events').once('value')).val()||{},w=win();
      var loc=Object.keys(snap).map(function(k){return snap[k];}).filter(function(e){return e&&e.id&&e.start&&(e.end||e.start)>=w.a&&e.start<w.b;});
      var mapped=loc.filter(function(e){return e.ol&&!e.deleted;});
      var cal=await calendar(m,!mapped.length||!!decision);
      var rem=cal?(await view('/me/calendars/'+cal.id)).filter(function(o){return !o.isCancelled;}).map(fromOl):[];
      var byId={},byAmx={};rem.forEach(function(r){byId[r.olId]=r;if(r.amxId)byAmx[r.amxId]=r;});
      var ref=function(id){return s.ref.child('events/'+id);};
      /* brake: a big disappearance in Outlook needs a person to confirm it */
      var gone=mapped.filter(function(e){return !byId[e.ol.id]&&!byAmx[e.id];});
      if(!decision&&(!cal||(gone.length>=8&&gone.length>mapped.length*0.3))){hold={m:m,n:gone.length};set('hold',gone.length+' events disappeared from Outlook at once');return 'hold';}
      hold=null;
      var jobs=[],used={};
      async function apply(e,r){ /* Outlook -> site, unless the site copy moved on meanwhile */
        var stamp=e?e.updatedAt||0:0,f=fp(r),id=e?e.id:uid();
        await ref(id).transaction(function(c){
          if(e&&(!c||(c.updatedAt||0)!==stamp))return;
          return Object.assign({},c||{},{id:id,title:r.title,start:r.start,end:r.end,allDay:r.allDay,startTime:r.startTime,endTime:r.endTime,location:r.location,notes:r.online?(c&&c.notes)||'':r.notes,cat:r.cat,catNote:c&&label(typed(c))===label(r)?typed(c).catNote||'':r.catNote,updatedAt:Date.now(),updatedBy:'Outlook',ol:{id:r.olId,base:f,online:r.online}});
        });
      }
      loc.forEach(function(raw){
        var e=norm(raw),r=(e.ol&&byId[e.ol.id])||byAmx[e.id];if(r)used[r.olId]=1;
        if(e.ol&&e.ol.online||r&&r.online)e.online=true;
        var lf=fp(e),base=e.ol&&e.ol.base;
        if(e.deleted){jobs.push(async function(){if(r)await g('DELETE','/me/events/'+r.olId).catch(function(x){if(x.status!==404)throw x;});if(r||e.ol)await ref(e.id).transaction(function(c){if(!c||c.deleted)return null;c=Object.assign({},c);delete c.ol;return c;});});return;}
        if(r&&r.priv){jobs.push(function(){return ref(e.id).remove();});return;}
        if(!r&&e.ol&&decision!=='restore'){ /* removed in Outlook */
          if(lf===base){jobs.push(function(){return ref(e.id).transaction(function(c){return c&&(c.updatedAt||0)===(raw.updatedAt||0)?null:undefined;});});return;}
        }
        if(!r){jobs.push(async function(){var o=await g('POST','/me/calendars/'+cal.id+'/events',toOl(e));await ref(e.id).transaction(function(c){return c?Object.assign({},c,{ol:{id:o.id,base:lf,online:false}}):undefined;});});return;}
        var rf=fp(r);
        if(lf===rf){if(base!==rf||e.ol.id!==r.olId)jobs.push(function(){return ref(e.id).child('ol').set({id:r.olId,base:rf,online:r.online});});return;}
        var localNew=lf!==base,remoteNew=rf!==base;
        if(remoteNew&&(!localNew||r.mod>(e.updatedAt||0))){jobs.push(function(){return apply(raw,r);});return;}
        jobs.push(async function(){var o=await g('PATCH','/me/events/'+r.olId,toOl(e,r));await ref(e.id).child('ol').set({id:o.id||r.olId,base:lf,online:r.online});});
      });
      rem.forEach(function(r){if(!used[r.olId]&&!r.priv)jobs.push(function(){return apply(null,r);});});
      await pool(jobs,3);
    }finally{clearInterval(beat);await lock.transaction(function(l){return l&&l.by!==me?undefined:null;}).catch(function(){});}
  }
  async function run(decision){
    if(!acct||(hold&&!decision))return;
    if(running){again=true;return;}
    running=true;set('sync');
    try{
      var held=false;
      for(var i=0;i<CFG.markets.length;i++){var m=CFG.markets[i];if(m.live&&m.outlookCalendar&&S[m.id]){if(await pass(m,decision)==='hold')held=true;}}
      if(wantMine)await loadMine();
      if(!held){st.last=Date.now();set('on');}
    }catch(e){console.error('Outlook sync',e);if(e.signin)set('signin');else set('error',e.detail||e.message);}
    running=false;if(again){again=false;run();}
  }
  /* Jake's own meetings: held in memory only, never written to the shared database */
  var wantMine=false;
  async function loadMine(){
    var a=add(today(),-60),b=add(today(),180);
    mine=(await all('/me/calendarView?startDateTime='+a+'T00:00:00&endDateTime='+b+'T00:00:00&$top=250&$select=id,subject,start,end,isAllDay,location,categories,isCancelled,webLink')).filter(function(o){return !o.isCancelled;}).map(function(o){var e=fromOl(o);return {id:'mine_'+o.id,title:e.title,start:e.start,end:e.end,allDay:e.allDay,startTime:e.startTime,endTime:e.endTime,location:e.location,market:'__mine',web:o.webLink};}).sort(cmp);
  }
  function start(){if(timer)return;timer=setInterval(function(){if(!document.hidden)run();},60000);window.addEventListener('focus',function(){run();});var t;changed.push(function(){clearTimeout(t);t=setTimeout(run,1200);});run();}
  return {
    st:st,on:function(f){fns.push(f);},configured:function(){return !!CFG.outlookClientId;},
    mine:function(){return mine;},hold:function(){return hold;},
    showMine:async function(v){wantMine=v;if(!v){mine=[];return;}if(acct)await run();},
    resume:async function(){if(!CFG.outlookClientId||who()!=='Jake')return;try{await init();if(store('amicus_ol_on')!=='1')return;if(acct)start();else set('signin');}catch(e){set('error',e.message);}},
    connect:async function(){
      try{if(!pca)await init();var r=await pca.loginPopup({scopes:SCOPES,prompt:acct?undefined:'select_account',loginHint:acct?acct.username:undefined});acct=r.account;store('amicus_ol_on','1');if(timer)run();else start();}
      catch(e){console.error(e);if(/cancel/i.test(e.errorCode||'')){return;}set('error',/popup/i.test(e.errorCode||'')?'Your browser blocked the Microsoft window. Allow pop-ups for this site and try again.':'Microsoft sign-in did not finish. '+(e.errorMessage||''));}
    },
    disconnect:function(){store('amicus_ol_on','0');clearInterval(timer);location.reload();},
    sync:function(){return run();},decide:function(d){return run(d);}
  };
})();

/* Outlook status pill + panel */
function olPill(host){
  function draw(){
    if(who()!=='Jake'){host.innerHTML='';return;}
    var s=OL.st.state,t={off:'Connect Outlook',sync:'Syncing Outlook…',on:'Outlook synced',signin:'Reconnect Outlook',error:'Outlook needs attention',hold:'Outlook paused'}[s];
    host.innerHTML='<button class="amx-pill '+s+'"><i></i>'+t+'</button>';
    host.firstChild.onclick=function(){if(OL.configured()&&(s==='off'||s==='signin'))OL.connect();else panel();};
  }
  function panel(){
    var s=OL.st.state,h=OL.hold(),b;
    if(!OL.configured())b='<h3>Outlook isn’t set up yet</h3><p>The website needs a Microsoft client ID. Follow the setup guide, then paste the ID into <b>amicus-calendar-config.js</b>.</p><div class="amx-actions"><button class="amx-btn pri" data-x>Got it</button></div>';
    else if(s==='hold')b='<h3>'+h.n+' events disappeared from Outlook</h3><p>Syncing is paused so nothing is lost by accident. Which copy is right?</p><div class="amx-actions col"><button class="amx-btn pri" data-d="restore">Put them back in Outlook</button><button class="amx-btn danger" data-d="accept">Delete them from the website too</button><button class="amx-btn" data-x>Decide later</button></div>';
    else if(s==='error')b='<h3>Outlook didn’t sync</h3><p>'+esc(OL.st.msg)+'</p><div class="amx-actions"><button class="amx-btn" data-x>Close</button><button class="amx-btn pri" data-r>Sign in again</button></div>';
    else b='<h3>Outlook is connected</h3><p>The Lehigh calendar and <b>'+esc(market('lehigh').outlookCalendar)+'</b> in your Outlook stay matched while this site is open in your browser.</p><p class="amx-muted">'+(OL.st.last?'Last synced '+new Date(OL.st.last).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}):'')+'</p><div class="amx-actions"><button class="amx-btn" data-off>Disconnect</button><button class="amx-btn pri" data-s>Sync now</button></div>';
    var d=dialog(b);
    d.addEventListener('click',function(e){var x=e.target.dataset;if(x.d){if(x.d==='accept'&&!confirm('Delete '+h.n+' events from the website?'))return;d.close();OL.decide(x.d);}else if('s' in x){d.close();OL.sync();}else if('off' in x)OL.disconnect();else if('r' in x){d.close();OL.connect();}});
  }
  OL.on(draw);draw();return draw;
}

/* ---------- event window: view and edit ---------- */
function openEvent(e,edit,isNew,back){
  if(e.market==='__mine'){dialog('<p class="amx-kick">Your Outlook · only you can see this</p><h3>'+esc(e.title)+'</h3><p>'+esc(when(e))+'</p>'+(e.location?'<p class="amx-muted">'+esc(e.location)+'</p>':'')+'<div class="amx-actions"><button class="amx-btn" data-x>Close</button>'+(url(e.web)?'<a class="amx-btn pri" target="_blank" rel="noopener" href="'+esc(url(e.web))+'">Open in Outlook</a>':'')+'</div>');return;}
  if(!edit){
    var d=dialog((back?'<button class="amx-back" data-b>‹ Back</button>':'')+'<p class="amx-kick" style="--c:'+tint(e)+'"><i></i>'+esc(kind(e))+' · '+esc(market(e.market).name)+'</p><h3>'+esc(e.title)+'</h3><p>'+esc(when(e))+' <span class="amx-muted">· '+away(e)+'</span></p>'+info(e)+photoRow(e)+toolRow(e)+'<div class="amx-actions"><button class="amx-btn" data-x autofocus>Close</button><button class="amx-btn danger" data-del>Delete</button><button class="amx-btn pri" data-e>Edit</button></div>');
    if(back)d.querySelector('[data-b]').onclick=function(){d.close();back();};
    d.querySelector('[data-del]').onclick=function(){askDelete(e).then(function(y){if(y)d.close();},function(){});};
    wirePhotos(d);
    d.querySelector('[data-e]').onclick=async function(){d.close();if(await unlock()){redrawAll();openEvent(e,true,false,function(){reopen(e,back);});}else openEvent(e,false,false,back);};return;
  }
  var live=CFG.markets.filter(function(m){return m.live;});
  var f=dialog('<form><button type="button" class="amx-back" data-b>‹ Back</button><h3>'+(isNew?'New event':'Edit event')+'</h3>'
    +(isNew&&live.length>1?'<label>Market<select name="market">'+live.map(function(m){return '<option value="'+m.id+'"'+(m.id===e.market?' selected':'')+'>'+m.name+'</option>';}).join('')+'</select></label>':'')
    +'<label>Title<input name="title" required maxlength="200" value="'+esc(e.title)+'" autofocus></label>'
    +'<label>Type<select name="cat">'+Object.keys(CATS).map(function(k){return '<option value="'+k+'"'+(k===e.cat?' selected':'')+'>'+CATS[k][0]+'</option>';}).join('')+'</select></label><label class="amx-which"><span></span><input name="catNote" maxlength="80" value="'+esc(e.catNote)+'"></label>'
    +'<div class="amx-two"><label>Starts<input type="date" name="start" required value="'+esc(e.start)+'"></label><label>Ends<input type="date" name="end" required value="'+esc(e.end)+'"></label></div>'
    +'<label class="amx-check"><input type="checkbox" name="allDay"'+(e.allDay?' checked':'')+'> All day</label>'
    +'<div class="amx-two amx-times"><label>From<input type="time" name="startTime" value="'+esc(e.startTime||'09:00')+'"></label><label>To<input type="time" name="endTime" value="'+esc(e.endTime||'10:00')+'"></label></div>'
    +'<label>Location<input name="location" maxlength="200" value="'+esc(e.location)+'"></label>'
    +'<label>Event details<textarea name="notes" rows="4" maxlength="4000">'+esc(e.notes)+'</textarea></label>'
    +(owner()?'<label>Event toolkit link<input type="url" name="toolkit" placeholder="Paste OneDrive link to the toolkit…" value="'+esc(url(e.toolkit))+'"></label>':'')
    +'<p class="amx-err" role="alert"></p><div class="amx-actions">'+(isNew?'':'<button type="button" class="amx-btn danger" data-del>Delete</button>')+'<span class="amx-gap"></span><button type="button" class="amx-btn" data-x>Cancel</button><button class="amx-btn pri">Save</button></div></form>');
  var q=f.querySelector('form'),tm=f.querySelector('.amx-times'),len=days(e.start,e.end),prev=e.start;
  function snap(){return JSON.stringify(Array.from(new FormData(q)));}
  function which(){var c=CATS[q.cat.value],w=f.querySelector('.amx-which');w.hidden=!c[2];w.firstChild.textContent=c[0]+': what is it?';}q.cat.onchange=which;which();
  var start0=snap();
  function leave(){if(snap()!==start0&&!confirm('Leave without saving your changes?'))return false;f.close();return true;}
  f.querySelector('[data-b]').onclick=function(){if(leave()&&back)back();};
  f.addEventListener('cancel',function(ev){if(snap()!==start0&&!confirm('Leave without saving your changes?'))ev.preventDefault();});
  function tog(){tm.hidden=q.allDay.checked;}q.allDay.onchange=tog;tog();
  q.start.onchange=function(){if(this.value){q.end.value=add(this.value,Math.max(0,q.end.value?days(prev,q.end.value):len));prev=this.value;}};
  q.onsubmit=function(ev){ev.preventDefault();var er=f.querySelector('.amx-err');
    if(CATS[q.cat.value][2]&&!q.catNote.value.trim()){er.textContent='Fill in what kind of '+CATS[q.cat.value][0].toLowerCase()+' this is.';q.catNote.focus();return;}
    if(q.toolkit&&q.toolkit.value.trim()&&!url(q.toolkit.value)){er.textContent='The toolkit link must start with https://';return;}
    if(q.end.value<q.start.value){er.textContent='The end date is before the start date.';return;}
    if(!q.allDay.checked&&(!q.startTime.value||!q.endTime.value)){er.textContent='Add a start and end time, or tick All day.';return;}
    if(!q.allDay.checked&&q.end.value===q.start.value&&q.endTime.value<=q.startTime.value){er.textContent='The end time is before the start time.';return;}
    saveUndo(q.market?q.market.value:e.market,{id:e.id,title:q.title.value,cat:q.cat.value,catNote:q.catNote.value,start:q.start.value,end:q.end.value,allDay:q.allDay.checked,startTime:q.startTime.value,endTime:q.endTime.value,location:q.location.value,notes:q.notes.value,toolkit:q.toolkit?q.toolkit.value:undefined},isNew?'Event added':'Changes saved').then(function(){f.close();if(back)back();},function(){});
  };
  var del=f.querySelector('[data-del]');if(del)del.onclick=function(){askDelete(e).then(function(y){if(y)f.close();},function(){});};
}
function reopen(e,back){var n=list(e.market).filter(function(x){return x.id===e.id;})[0];if(n)openEvent(n,false,false,back);else if(back)back();}
function newEvent(mk,day,back){openEvent({id:uid(),market:mk,title:'',cat:'leasing',catNote:'',start:day,end:day,allDay:true,location:'',notes:'',photos:''},true,true,back);}
function info(e){return '<div class="amx-info">'+(e.location?'<p>📍 '+esc(e.location)+'</p>':'')+(e.notes?'<p class="amx-notes">'+esc(e.notes)+'</p>':'<p class="amx-muted">No event details yet.</p>')+'</div>';}
function linkRow(e,f,label,ph){var u=url(e[f]);return '<label class="amx-photo">'+label+'<span><input type="url" data-link="'+f+'" data-id="'+esc(e.id)+'" data-m="'+esc(e.market)+'" placeholder="'+ph+'" value="'+esc(u)+'">'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open ↗</a>':'')+'</span></label>';}
function photoRow(e){return linkRow(e,'photos','Post-event photos','Paste OneDrive link to event photos…');}
/* owners add the toolkit; everyone else can open it */
function toolRow(e){if(owner())return linkRow(e,'toolkit','Event toolkit','Paste OneDrive link to the toolkit…');var u=url(e.toolkit);return '<div class="amx-photo">Event toolkit<span>'+(u?'<a target="_blank" rel="noopener" href="'+esc(u)+'">Open toolkit ↗</a>':'No toolkit yet.')+'</span></div>';}
function wirePhotos(root){root.addEventListener('change',function(ev){var t=ev.target,f=t.dataset&&t.dataset.link;if(!f||(f==='toolkit'&&!owner()))return;var v=t.value.trim(),n=f==='toolkit'?'Toolkit':'Photo';if(v&&!url(v)){toast('Paste a full link that starts with https://',true);return;}
  S[t.dataset.m].ref.child('events/'+t.dataset.id+'/'+f).set(v).then(function(){var a=t.parentNode.querySelector('a');if(a&&!v)a.remove();else if(v){if(!a){a=el('<a target="_blank" rel="noopener">Open ↗</a>');t.parentNode.appendChild(a);}a.href=v;}toast(v?n+' link saved':n+' link removed');},function(){toast('That link did not save. Try again.',true);});});}

/* ---------- month grid ---------- */
function monthGrid(y,m,evs,color,edit){
  var first=iso(new Date(y,m,1,12)),s=add(first,-dt(first).getDay()),n=Math.ceil((dt(first).getDay()+new Date(y,m+1,0).getDate())/7),T=today(),L=3,h='<div class="amx-dow">'+DOW.map(function(d){return '<span>'+d+'</span>';}).join('')+'</div>';
  for(var w=0;w<n;w++){
    var a=add(s,w*7),b=add(a,6),wk=evs.filter(function(e){return e.start<=b&&e.end>=a;}).sort(function(x,z){return (days(z.start,z.end)>0)-(days(x.start,x.end)>0)||cmp(x,z);}),lanes=[],more=[0,0,0,0,0,0,0],bars='';
    wk.forEach(function(e){
      var c0=Math.max(0,days(a,e.start)),c1=Math.min(6,days(a,e.end)),l=0;
      while(lanes[l]&&lanes[l].some(function(r){return r[0]<=c1&&r[1]>=c0;}))l++;
      (lanes[l]=lanes[l]||[]).push([c0,c1]);
      if(l>=L){for(var i=c0;i<=c1;i++)more[i]++;return;}
      bars+='<button class="amx-ev'+(e.start<a?' cl':'')+(e.end>b?' cr':'')+(e.end<T?' past':'')+(e.market==='__mine'?' mine':'')+'" style="--c:'+color(e)+';grid-column:'+(c0+1)+'/'+(c1+2)+';grid-row:'+(l+2)+'" data-ev="'+esc(e.market+'|'+e.id)+'"'+(edit&&e.market!=='__mine'?' draggable="true"':'')+' title="'+esc(e.title+' · '+when(e))+'">'+(!e.allDay&&e.startTime?'<b>'+t12(e.startTime)+'</b> ':'')+esc(e.title)+'</button>';
    });
    var cells='';
    for(var d=0;d<7;d++){var x=add(a,d),cnt=wk.filter(function(e){return e.start<=x&&e.end>=x;});
      cells+='<div class="amx-day'+(dt(x).getMonth()!==m?' out':'')+(x===T?' today':'')+'" data-day="'+x+'" style="grid-column:'+(d+1)+'"><button class="amx-num" data-open="'+x+'" aria-label="'+md(x)+', '+cnt.length+' events">'+dt(x).getDate()+'</button><span class="amx-dots">'+cnt.slice(0,4).map(function(e){return '<i style="background:'+color(e)+'"></i>';}).join('')+'</span></div>';
      if(more[d])bars+='<button class="amx-more" data-open="'+x+'" style="grid-column:'+(d+1)+';grid-row:'+(L+2)+'">+'+more[d]+' more</button>';}
    h+='<div class="amx-week">'+cells+bars+'</div>';
  }
  return '<div class="amx-grid'+(edit?' editing':'')+'">'+h+'</div>';
}
function dayList(day,evs,mk,canAdd){
  if(mk)evs=evs.filter(function(e){return e.market==='__mine';}).concat(CFG.markets.reduce(function(a,m){return m.live&&evs.some(function(e){return e.market===m.id;})?a.concat(list(m.id)):a;},[])).sort(cmp);
  var again=function(){dayList(day,evs,mk,canAdd);};
  var l=evs.filter(function(e){return e.start<=day&&e.end>=day;});
  var d=dialog('<h3>'+DOW[dt(day).getDay()]+', '+MON[dt(day).getMonth()]+' '+dt(day).getDate()+'</h3>'+(l.length?l.map(function(e){return row(e);}).join(''):'<p class="amx-muted">Nothing on this day.</p>')+'<div class="amx-actions"><button class="amx-btn" data-x>Close</button>'+(canAdd?'<button class="amx-btn pri" data-n>Add event</button>':'')+'</div>');
  d.addEventListener('click',function(x){var b=x.target.closest('[data-ev]');if(b){d.close();hit(b.dataset.ev,evs,canAdd,again);}else if('n' in x.target.dataset){d.close();newEvent(mk,day,again);}});
}
function hit(key,evs,edit,back){var e=evs.filter(function(x){return x.market+'|'+x.id===key;})[0];if(e)openEvent(e,edit,false,back);}
function hitDel(key,evs){var e=evs.filter(function(x){return x.market+'|'+x.id===key;})[0];if(e)askDelete(e).catch(function(){});}
function row(e){var c=e.market==='__mine'?['Your Outlook','#8AA0B8']:[esc(kind(e)),tint(e)];return '<button class="amx-row" style="--c:'+c[1]+'" data-ev="'+esc(e.market+'|'+e.id)+'"><span class="amx-date"><b>'+dt(e.start).getDate()+'</b>'+MON[dt(e.start).getMonth()].slice(0,3)+'</span><span><strong>'+esc(e.title)+'</strong><small>'+(e.end!==e.start||!e.allDay?esc(when(e)):DOW[dt(e.start).getDay()]+' · '+c[0])+'</small></span><em>'+away(e)+'</em></button>';}
function big(e){var c=[esc(kind(e)),tint(e)],k=esc(e.market+'|'+e.id);return '<article class="amx-big" style="--c:'+c[1]+'"><div class="amx-bigdate"><small>'+DOW[dt(e.start).getDay()]+'</small><b>'+dt(e.start).getDate()+'</b><small>'+MON[dt(e.start).getMonth()].slice(0,3)+'</small></div><div class="amx-bigbody"><p class="amx-kick"><i></i>'+c[0]+' · '+away(e)+'</p><h3><button data-ev="'+esc(e.market+'|'+e.id)+'">'+esc(e.title)+'</button></h3><p>'+esc(when(e))+'</p>'+info(e)+photoRow(e)+toolRow(e)+'<div class="amx-actions"><button class="amx-btn danger" data-cdel="'+k+'">Delete</button><button class="amx-btn" data-cedit="'+k+'">Edit</button></div></div></article>';}
/* everything in the next 7 days, plus a pointer to what follows when that is empty */
function week(evs){var T=today(),E=add(T,7),up=evs.filter(function(e){return e.end>=T;}),w=up.filter(function(e){return e.start<=E;}),n=up[0];
  return w.length?w.map(row).join(''):'<p class="amx-muted">Nothing in the next 7 days.</p>'+(n?'<h5>After that</h5>'+row(n):'');}
var redraws=[];function redrawAll(){redraws.forEach(function(f){f();});}
function busy(root){var a=document.activeElement;return a&&root.contains(a)&&a.tagName==='INPUT';}
function wireGrid(root,get){
  var drag=null;
  root.addEventListener('click',function(x){
    var g=get(),b=x.target.closest('[data-ev]');if(b){hit(b.dataset.ev,g.evs,g.edit);return;}
    var o=x.target.closest('[data-open]');if(o){dayList(o.dataset.open,g.evs,g.mk,g.edit);return;}
    var c=x.target.closest('.amx-day');if(c&&g.edit)newEvent(g.mk,c.dataset.day);
  });
  root.addEventListener('dragstart',function(x){var b=x.target.closest&&x.target.closest('[data-ev]');if(!b)return;var r=b.getBoundingClientRect(),g=get(),e=g.evs.filter(function(v){return v.market+'|'+v.id===b.dataset.ev;})[0];if(!e)return;
    var wk=b.parentNode.querySelector('.amx-day').dataset.day,vis=e.start>wk?e.start:wk,cw=b.parentNode.getBoundingClientRect().width/7;drag={e:e,grab:add(vis,Math.floor((x.clientX-r.left)/cw))};x.dataTransfer.effectAllowed='move';x.dataTransfer.setData('text/plain',e.title);setTimeout(function(){root.classList.add('amx-dragging');},0);});
  root.addEventListener('dragover',function(x){var c=drag&&x.target.closest('.amx-day');if(c){x.preventDefault();root.querySelectorAll('.drop').forEach(function(n){n.classList.remove('drop');});c.classList.add('drop');}});
  root.addEventListener('drop',function(x){var c=drag&&x.target.closest('.amx-day');if(!c)return;x.preventDefault();var n=days(drag.grab,c.dataset.day),e=drag.e;if(n)saveUndo(e.market,Object.assign({},e,{start:add(e.start,n),end:add(e.end,n)}),'Moved to '+md(add(e.start,n))).catch(function(){});});
  root.addEventListener('dragend',function(){drag=null;root.classList.remove('amx-dragging');root.querySelectorAll('.drop').forEach(function(n){n.classList.remove('drop');});});
}
function nav(d){return '<div class="amx-nav"><button data-go="-1" aria-label="Previous month">‹</button><h2 aria-live="polite">'+MON[d.m]+' <span>'+d.y+'</span></h2><button data-go="1" aria-label="Next month">›</button><button class="amx-btn" data-go="0">Today</button></div>';}
function go(d,n){if(n===0){var t=new Date();d.y=t.getFullYear();d.m=t.getMonth();}else{d.m+=n;if(d.m<0){d.m=11;d.y--;}if(d.m>11){d.m=0;d.y++;}}}
function legend(){return '<div class="amx-legend">'+Object.keys(CATS).map(function(k){return '<span><i style="background:'+CATS[k][1]+'"></i>'+CATS[k][0]+'</span>';}).join('')+'</div>';}
function now(){var t=new Date();return {y:t.getFullYear(),m:t.getMonth()};}

/* ---------- market calendar ---------- */
function mountMarket(root,o){
  css();var id=o.market,d=now(),edit=false,evs=[],pastOpen=false;
  root.classList.add('amx','light');
  root.innerHTML='<div class="amx-bar"><div data-nav></div><div class="amx-tools"><span data-ol></span><button class="amx-btn" data-edit></button></div></div><p class="amx-note" role="alert" hidden></p><div class="amx-top"><div data-cal></div><aside class="amx-rail"><h4>Next 7 days</h4><div class="amx-scroll" data-rail></div></aside></div><div data-leg></div><section class="amx-coming" data-coming></section>';
  var $=function(s){return root.querySelector(s);},pill=olPill($('[data-ol]'));$('[data-leg]').innerHTML=legend();
  function draw(){
    var s=S[id];if(!s||!s.ready){$('[data-cal]').innerHTML='<p class="amx-muted amx-load">Loading the calendar…</p>';return;}
    evs=list(id);var T=today(),up=evs.filter(function(e){return e.end>=T;}),old=evs.filter(function(e){return e.end<T;}).reverse();
    var n=$('.amx-note');n.hidden=!s.err;n.textContent=s.err||'';
    $('[data-nav]').innerHTML=nav(d);
    $('[data-edit]').textContent=edit?'Done editing':'Edit';$('[data-edit]').classList.toggle('pri',edit);
    $('[data-cal]').innerHTML=monthGrid(d.y,d.m,evs,tint,edit)+(edit?'<p class="amx-hint">Click a day to add an event, click an event to change it, or drag it to another day.</p>':'');
    $('[data-rail]').innerHTML=week(evs);
    if(!busy($('[data-coming]'))){$('[data-coming]').innerHTML='<h2>Coming up</h2>'+(up.length?up.map(big).join(''):'<div class="amx-empty"><p>No upcoming '+esc(market(id).name)+' events on the calendar.</p><button class="amx-btn pri" data-new>Add an event</button></div>')
      +(old.length?'<details'+(pastOpen?' open':'')+'><summary>Past events ('+old.length+')</summary>'+old.map(big).join('')+'</details>':'');
      var dt_=$('details');if(dt_)dt_.ontoggle=function(){pastOpen=this.open;};}
    pill();scroll();
  }
  /* scrolling hands over from the small side list to the large cards */
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function scroll(){
    if(!root.isConnected){window.removeEventListener('scroll',scroll);return;}
    var wide=window.innerWidth>820,vh=window.innerHeight,top=$('[data-coming]').getBoundingClientRect().top,k=calm||!wide?1:Math.max(0,Math.min(1,(vh-top)/(vh*0.45)));
    $('.amx-rail').style.opacity=calm||!wide?1:1-k*0.75;$('[data-coming]').style.setProperty('--k',k);
  }
  window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
  wireGrid(root,function(){return {evs:evs,edit:edit,mk:id};});wirePhotos(root);
  root.addEventListener('click',async function(x){
    var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();return;}
    if(x.target.closest('[data-edit]')){if(edit)edit=false;else if(await unlock())edit=true;draw();return;}
    var ce=x.target.closest('[data-cedit]'),cd=x.target.closest('[data-cdel]');
    if(ce){if(await unlock()){redrawAll();hit(ce.dataset.cedit,evs,true);}return;}
    if(cd){hitDel(cd.dataset.cdel,evs);return;}
    if(x.target.closest('[data-new]')&&await unlock()){edit=true;draw();newEvent(id,today());}
  });
  redraws.push(draw);sub(id,draw);draw();OL.resume();
}

/* ---------- mini calendar for the market landing page ---------- */
function mountMini(root,o){
  css();var d=now();root.classList.add('amx','dark','amx-mini');
  function draw(){
    var s=S[o.market],evs=s&&s.ready?list(o.market):[],T=today(),f=iso(new Date(d.y,d.m,1,12)),a=add(f,-dt(f).getDay()),n=Math.ceil((dt(f).getDay()+new Date(d.y,d.m+1,0).getDate())/7)*7,h='';
    for(var i=0;i<n;i++){var x=add(a,i),e=evs.filter(function(v){return v.start<=x&&v.end>=x;});h+='<span class="'+(dt(x).getMonth()!==d.m?'out ':'')+(x===T?'today':'')+'"'+(e.length?' title="'+esc(e.map(function(v){return v.title;}).join(', '))+'"':'')+'>'+dt(x).getDate()+(e.length?'<i style="background:'+tint(e[0])+'"></i>':'')+'</span>';}
    var u=evs.filter(function(v){return v.end>=T;})[0];
    root.innerHTML='<div class="amx-minihead"><b>'+MON[d.m]+' '+d.y+'</b><button data-go="-1" aria-label="Previous month">‹</button><button data-go="1" aria-label="Next month">›</button></div><a class="amx-minigrid" href="'+esc(o.href)+'" aria-label="Open the full '+esc(market(o.market).name)+' calendar">'+['S','M','T','W','T','F','S'].map(function(z){return '<em>'+z+'</em>';}).join('')+h+'</a><a class="amx-mininext" href="'+esc(o.href)+'">'+(u?'<span><b>'+esc(u.title)+'</b> · '+away(u)+'</span>':'<span>'+(s&&s.err?'Calendar offline':'Open calendar')+'</span>')+' →</a>';
  }
  root.addEventListener('click',function(x){var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();}});
  sub(o.market,draw);draw();
}

/* ---------- scrollable upcoming list, for the landing page and weekly checklists ---------- */
function mountUpcoming(root,o){
  css();var evs=[];root.classList.add('amx',o.theme||'dark','amx-up');
  function draw(){
    var s=S[o.market],T=today(),E=add(T,7),box=root.querySelector('.amx-scroll'),y=box?box.scrollTop:0,h;
    if(!s||!s.ready)h='<p class="amx-muted">Loading…</p>';
    else if(s.err)h='<p class="amx-muted">'+esc(s.err)+'</p>';
    else{evs=list(o.market).filter(function(e){return e.end>=T;});var w=evs.filter(function(e){return e.start<=E;}),l=evs.filter(function(e){return e.start>E;});
      h='<h5>Next 7 days</h5>'+(w.length?w.map(row).join(''):'<p class="amx-muted">Nothing in the next 7 days.</p>')+(l.length?'<h5>Later</h5>'+l.map(row).join(''):'');}
    root.innerHTML='<div class="amx-uphead"><h4>Upcoming events</h4><a href="'+esc(o.href)+'">Full calendar →</a></div><div class="amx-scroll" tabindex="0" role="region" aria-label="Upcoming events">'+h+'</div>';
    root.querySelector('.amx-scroll').scrollTop=y;
  }
  root.addEventListener('click',function(x){var b=x.target.closest('[data-ev]');if(b)hit(b.dataset.ev,evs,false);});
  redraws.push(draw);sub(o.market,draw);draw();OL.resume();
}

/* ---------- owners' calendar: every market, toggled ---------- */
function mountOwners(root){
  css();root.classList.add('amx','dark');var d=now(),edit=false,evs=[],on={};
  try{on=JSON.parse(store('amicus_cal_on')||'{}');}catch(e){}
  CFG.markets.forEach(function(m){if(on[m.id]===undefined)on[m.id]=true;});
  function gate(){
    if(who())return start();
    root.innerHTML='<div class="amx-empty"><p>This calendar is for owners. Enter your Jake, Brooks or Courtney password to open it.</p><button class="amx-btn pri">Unlock</button></div>';
    root.querySelector('button').onclick=async function(){if(await unlock())start();};
  }
  function start(){
    root.innerHTML='<div class="amx-bar"><div data-nav></div><div class="amx-tools"><span data-ol></span><button class="amx-btn" data-add>+ Add event</button><button class="amx-btn" data-edit></button></div></div><p class="amx-note" role="alert" hidden></p><div class="amx-own"><aside class="amx-side"><h4>Markets</h4><div data-tog></div><h4>Next 7 days</h4><div class="amx-scroll" data-rail></div></aside><div data-cal></div></div>';
    var $=function(s){return root.querySelector(s);},pill=olPill($('[data-ol]'));
    var col=function(e){return e.market==='__mine'?'#8AA0B8':market(e.market).color;};
    function draw(){
      var live=CFG.markets.filter(function(m){return m.live;});
      evs=[];live.forEach(function(m){if(on[m.id])evs=evs.concat(list(m.id));});if(on.__mine)evs=evs.concat(OL.mine());evs.sort(cmp);
      var er=live.map(function(m){return S[m.id]&&S[m.id].err;}).filter(Boolean)[0],n=$('.amx-note');n.hidden=!er;n.textContent=er||'';
      $('[data-nav]').innerHTML=nav(d);$('[data-edit]').textContent=edit?'Done editing':'Editor mode';$('[data-edit]').classList.toggle('pri',edit);$('[data-add]').hidden=!edit;
      $('[data-tog]').innerHTML=CFG.markets.map(function(m){return '<label class="amx-tog'+(m.live?'':' soon')+'" style="--c:'+m.color+'"><input type="checkbox" data-t="'+m.id+'"'+(m.live&&on[m.id]?' checked':'')+(m.live?'':' disabled')+'><i></i><span>'+m.name+'</span>'+(m.live?'':'<small>After trial</small>')+'</label>';}).join('')
        +(who()==='Jake'?'<label class="amx-tog" style="--c:#8AA0B8"><input type="checkbox" data-t="__mine"'+(on.__mine?' checked':'')+'><i></i><span>My Outlook</span><small>Only you</small></label>':'');
      $('[data-cal]').innerHTML=monthGrid(d.y,d.m,evs,col,edit)+(edit?'<p class="amx-hint">Click a day to add an event, click an event to change it, or drag it to another day.</p>':'');
      $('[data-rail]').innerHTML=week(evs);
      pill();
    }
    root.addEventListener('change',function(x){var t=x.target.dataset.t;if(!t)return;on[t]=x.target.checked;store('amicus_cal_on',JSON.stringify(on));
      if(t==='__mine'){if(on.__mine&&OL.st.state!=='on'&&OL.st.state!=='sync'){toast('Connect Outlook first to see your own meetings.');}OL.showMine(on.__mine).then(draw);}draw();});
    var first=function(){return (CFG.markets.filter(function(m){return m.live&&on[m.id];})[0]||CFG.markets.filter(function(m){return m.live;})[0]).id;};
    wireGrid($('[data-cal]'),function(){return {evs:evs,edit:edit,mk:first()};});
    $('[data-rail]').addEventListener('click',function(x){var b=x.target.closest('[data-ev]');if(b)hit(b.dataset.ev,evs,edit);});
    root.addEventListener('click',function(x){var b=x.target.closest('[data-go]');if(b){go(d,+b.dataset.go);draw();}else if(x.target.closest('[data-edit]')){edit=!edit;draw();}else if(x.target.closest('[data-add]'))newEvent(first(),today());});
    redraws.push(draw);OL.on(draw);CFG.markets.forEach(function(m){if(m.live)sub(m.id,draw);});draw();
    if(who()==='Jake'){if(on.__mine)OL.showMine(true);OL.resume();}
  }
  gate();
}

/* ---------- styles ---------- */
var cssDone=false;
function css(){if(cssDone)return;cssDone=true;var s=document.createElement('style');s.textContent=".amx{--bg:#fff;--fg:#201a14;--mut:#75695d;--line:#e6dfd6;--soft:#f7f3ed;--acc:#7a4a12;--on:#fff;font-family:'DM Sans',sans-serif;color:var(--fg);font-size:14px;line-height:1.45}\n.amx.dark{--bg:#171717;--fg:#f4f1ed;--mut:#a39c93;--line:#2e2c2a;--soft:#201f1e;--acc:#ffcc80;--on:#241600}\n.amx *,.amx-dlg *{box-sizing:border-box}.amx p,.amx h2,.amx h3,.amx h4,.amx h5{margin:0}.amx button,.amx-dlg button{font:inherit;color:inherit;cursor:pointer}\n.amx [hidden],.amx-dlg [hidden]{display:none!important}.amx :focus-visible,.amx-dlg :focus-visible{outline:2px solid #4a90d9;outline-offset:1px}\n.amx-muted{color:var(--mut)}.amx-load{padding:60px 0;text-align:center}\n.amx-bar{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:14px}.amx-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.amx-nav{display:flex;align-items:center;gap:6px}.amx-nav h2{font:700 24px 'Playfair Display',serif;min-width:200px;text-align:center;white-space:nowrap}.amx-nav h2 span{opacity:.55}\n.amx-nav button[aria-label]{width:36px;height:36px;border:1px solid var(--line);border-radius:50%;background:var(--bg);font-size:20px;line-height:1}\n.amx-btn{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:6px 14px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font-weight:600!important;font-size:13px!important;text-decoration:none;white-space:nowrap}\n.amx .amx-btn.pri,.amx-dlg .amx-btn.pri{background:var(--acc);border-color:var(--acc);color:var(--on)}.amx-dlg .amx-btn.danger{color:#b3261e;border-color:#e4b9b5}\n.amx-pill{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:6px 14px;border-radius:99px;border:1px solid var(--line);background:var(--bg);font-weight:600!important;font-size:13px!important}.amx-pill i{width:8px;height:8px;border-radius:50%;background:#9a9a9a}.amx-pill.on i{background:#3aa655}.amx-pill.sync i{background:#3d85c6}.amx-pill.signin i,.amx-pill.hold i{background:#e0a020}.amx-pill.error i{background:#d64545}\n.amx-note{background:#fdecea;color:#8c1d18;border-radius:10px;padding:10px 14px;margin-bottom:14px!important}\n.amx-top{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:20px;align-items:start}.amx-rail{position:sticky;top:16px}\n.amx-rail,.amx-side{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:14px}\n.amx h4{font-size:13px;font-weight:700;margin:2px 4px 8px}.amx h5{font-size:12px;color:var(--mut);margin:14px 4px 6px}.amx-rail .amx-muted,.amx-side .amx-muted{padding:0 4px}\n.amx-grid{background:var(--bg);border:1px solid var(--line);border-radius:14px;overflow:hidden}\n.amx-dow,.amx-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.amx-dow span{padding:9px 0;text-align:center;font-size:12px;font-weight:600;color:var(--mut)}\n.amx-week{grid-template-rows:32px repeat(3,23px) 21px;border-top:1px solid var(--line);position:relative}\n.amx-day{grid-row:1/-1;border-left:1px solid var(--line);padding:4px}.amx-day:first-child{border-left:0}.amx-day.out{background:var(--soft)}.amx-day.out .amx-num{opacity:.45}\n.editing .amx-day{cursor:copy}.editing .amx-day:hover{background:var(--soft)}.amx-day.drop{box-shadow:inset 0 0 0 2px var(--acc)}\n.amx .amx-num{width:25px;height:25px;border:0;background:none;border-radius:50%;font-size:12px;font-weight:600;padding:0}.amx-day.today .amx-num{background:var(--acc);color:var(--on);opacity:1}\n.amx-dots{display:none}\n.amx .amx-ev{z-index:1;margin:1px 3px;padding:0 7px;height:21px;border:0;border-left:3px solid var(--c);border-radius:5px;background:color-mix(in srgb,var(--c) 20%,var(--bg));text-align:left;font-size:12px;font-weight:600;line-height:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.amx .amx-ev:hover{background:color-mix(in srgb,var(--c) 38%,var(--bg))}.amx .amx-ev.past{opacity:.72}.amx .amx-ev.cl{border-left:0;margin-left:0;border-radius:0 5px 5px 0}.amx .amx-ev.cr{margin-right:0;border-radius:5px 0 0 5px}.amx .amx-ev.cl.cr{border-radius:0}.amx .amx-ev.mine{background:none;box-shadow:inset 0 0 0 1px var(--c)}\n.amx-ev[draggable]{cursor:grab!important}.amx-dragging .amx-ev{pointer-events:none}\n.amx .amx-more{z-index:1;border:0;background:none;font-size:11px;font-weight:600;color:var(--mut);text-align:left;padding:0 8px}\n.amx-hint{color:var(--mut);font-size:13px;margin-top:10px!important}\n.amx-legend{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 4px 0;font-size:12px;color:var(--mut)}.amx-legend i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px}\n.amx-row{display:flex;align-items:center;gap:11px;width:100%;padding:8px 6px;border:0;border-radius:9px;background:none;text-align:left}.amx-row:hover{background:var(--soft)}\n.amx-date{flex:0 0 42px;padding:4px 0;border-radius:8px;text-align:center;font-size:11px;background:color-mix(in srgb,var(--c) 20%,var(--bg))}.amx-date b{display:block;font-size:16px;line-height:1.1}\n.amx-row>span:nth-child(2){flex:1;min-width:0}.amx-row strong{display:block;font-size:13px;overflow-wrap:anywhere}.amx-row small{color:var(--mut);font-size:12px}.amx-row em{font-style:normal;font-size:11px;color:var(--mut);white-space:nowrap}\n.amx-coming{--k:1;margin-top:44px}.amx-coming>h2{font:700 26px 'Playfair Display',serif;margin-bottom:16px}\n.amx-big{display:flex;gap:22px;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:22px;margin-bottom:14px;transform:scale(calc(.84 + .16*var(--k)));transform-origin:100% 0;opacity:calc(.25 + .75*var(--k))}\n.amx-bigdate{flex:0 0 84px;align-self:flex-start;padding:10px 0;border-radius:12px;text-align:center;background:color-mix(in srgb,var(--c) 20%,var(--bg))}.amx-bigdate b{display:block;font:700 34px/1.1 'Playfair Display',serif}.amx-bigdate small{font-size:13px}\n.amx-bigbody{flex:1;min-width:0}.amx-big h3{font:700 23px/1.25 'Playfair Display',serif;margin:3px 0 4px}.amx-big h3 button{border:0;background:none;padding:0;text-align:left;font:inherit}.amx-big h3 button:hover{text-decoration:underline}\n.amx-kick{font-size:12px;font-weight:600;color:var(--mut)}.amx-kick i{display:inline-block;width:9px;height:9px;border-radius:3px;background:var(--c);margin-right:7px}.amx-notes{white-space:pre-wrap;overflow-wrap:anywhere;margin-top:8px!important}\n.amx-info{margin-top:10px}.amx-info p{margin:0 0 4px!important}.amx-photo{display:block;margin-top:14px;font-size:12px;font-weight:600;color:var(--mut)}.amx-photo span{display:flex;gap:10px;align-items:center;margin-top:4px}.amx-dlg .amx-photo a,.amx-photo a{color:var(--acc);white-space:nowrap;font-weight:700}\n.amx input[type=url],.amx-dlg input:not([type=checkbox]),.amx-dlg select,.amx-dlg textarea{width:100%;min-height:38px;padding:8px 11px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--fg);font:500 14px 'DM Sans',sans-serif}\n.amx-coming details{margin-top:24px}.amx-coming summary{cursor:pointer;font-weight:600;padding:10px 0;margin-bottom:8px}.amx-coming details .amx-big{padding:16px;transform:none;opacity:1}.amx-coming details h3{font-size:18px}\n.amx-empty{text-align:center;padding:36px 20px;background:var(--bg);border:1px dashed var(--line);border-radius:16px}.amx-empty p{margin-bottom:14px!important}\n.amx-own{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}.amx-side h4:not(:first-child){margin-top:20px}\n.amx-tog{display:flex;align-items:center;gap:10px;padding:7px 4px;cursor:pointer}.amx-tog input{position:absolute;opacity:0}.amx-tog i{width:18px;height:18px;border-radius:5px;border:2px solid var(--c);display:grid;place-items:center;flex:none}.amx-tog input:checked+i{background:var(--c)}.amx-tog input:checked+i:after{content:'✓';font:700 12px/1 sans-serif;color:#111}.amx-tog input:focus-visible+i{outline:2px solid #4a90d9;outline-offset:2px}.amx-tog span{flex:1}.amx-tog small{color:var(--mut)}.amx-tog.soon{cursor:default}.amx-tog.soon span,.amx-tog.soon i{opacity:.45}\n.amx-mini{width:268px;padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.28)!important;border:1px solid rgba(255,255,255,.14);font-size:12px}\n.amx-minihead{display:flex;align-items:center;gap:2px;margin-bottom:4px}.amx-minihead b{flex:1;font-size:13px}.amx-minihead button{width:28px;height:28px;border:0;background:none;font-size:18px;line-height:1}\n.amx-minigrid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;color:inherit;text-decoration:none;border-radius:8px}.amx-minigrid:hover{background:rgba(255,255,255,.05)}.amx-minigrid em{font-style:normal;color:var(--mut);font-size:11px;padding:2px 0}.amx-minigrid span{position:relative;height:25px;line-height:20px}.amx-minigrid .out{opacity:.35}.amx-minigrid .today:before{content:'';position:absolute;left:50%;top:0;width:20px;height:20px;margin-left:-10px;border-radius:50%;box-shadow:0 0 0 1.5px var(--acc)}.amx-minigrid i{position:absolute;bottom:0;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%}\n.amx-mininext{display:flex;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.12);color:var(--acc);text-decoration:none}.amx-mininext span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.amx-dlg{--bg:#fff;--fg:#201a14;--mut:#75695d;--line:#ddd4c9;--soft:#f7f3ed;--acc:#7a4a12;--on:#fff;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:22px;border:0;border-radius:16px;background:var(--bg);color:var(--fg);font:400 14px/1.45 'DM Sans',sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.4)}\n.amx-dlg::backdrop{background:rgba(0,0,0,.5)}.amx-dlg h3{font:700 22px/1.25 'Playfair Display',serif;margin:0 0 10px}.amx-dlg p{margin:0 0 8px}.amx-dlg form>label,.amx-two label{display:block;font-size:12px;font-weight:600;color:var(--mut);margin-bottom:11px}.amx-dlg label>input:not([type=checkbox]),.amx-dlg label>select,.amx-dlg label>textarea{margin-top:4px}\n.amx-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.amx-dlg .amx-check{display:flex!important;align-items:center;gap:8px;font-size:14px!important;color:var(--fg)!important}.amx-check input{width:18px;height:18px}\n.amx-actions{display:flex;gap:8px;justify-content:flex-end;margin-top:16px}.amx-actions.col{flex-direction:column}.amx-gap{flex:1}.amx-err{color:#b3261e;font-size:13px;min-height:1px}\n.amx-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99998;max-width:90vw;background:#201a14;color:#fff;padding:11px 18px;border-radius:10px;font:600 14px 'DM Sans',sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)}.amx-toast.bad{background:#8c1d18}\n@media(max-width:820px){.amx-top,.amx-own{grid-template-columns:minmax(0,1fr)}.amx-rail{position:static}.amx-own [data-cal]{order:-1}}\n@media(max-width:600px){.amx-nav h2{min-width:0;font-size:20px;padding:0 4px}.amx-week{display:grid;grid-template-rows:54px}.amx-ev,.amx-more{display:none!important}.amx-day{text-align:center;padding:4px 0}.amx-dots{display:flex;justify-content:center;gap:3px;margin-top:3px}.amx-dots i{width:6px;height:6px;border-radius:50%}.amx .amx-num{width:32px;height:32px;font-size:14px}.amx-big{flex-direction:column;gap:12px;padding:16px}.amx-bigdate{flex:none;width:100%;display:flex;gap:8px;justify-content:center;align-items:baseline;padding:6px}.amx-bigdate b{font-size:22px}}\n.amx .amx-btn.danger{color:#b3261e;border-color:#e4b9b5}.amx-back{border:0;background:none;padding:4px 8px 8px 0;margin:-6px 0 2px;font-weight:600!important;color:var(--acc)!important}.amx-which span{display:block}\n.amx-toast button{margin-left:16px;border:0;background:none;color:#ffcc80;font:700 14px 'DM Sans',sans-serif;cursor:pointer;text-decoration:underline}.amx-toast{z-index:100000}\n.amx-scroll{max-height:430px;overflow-y:auto;overscroll-behavior:contain}\n.amx-up{display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:18px 14px 12px;min-height:0}.amx-uphead{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.amx-uphead h4{margin:0 6px 4px}.amx-uphead a{color:var(--acc);font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap}.amx-up h5{margin:8px 6px 4px}.amx-up p{padding:0 6px}\n";document.head.appendChild(s);}
return {mountMarket:mountMarket,mountMini:mountMini,mountUpcoming:mountUpcoming,mountOwners:mountOwners};
})();
