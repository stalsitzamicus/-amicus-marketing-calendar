/* Amicus sign-in and permissions. Loaded in the <head> of every page, right after the Firebase scripts.
   What each person may read or change is enforced by the database rules; this file handles the screens. */
window.AMX = (function () {
  'use strict';
  var OWNER = 'jstalsitz@amicus-properties.com';
  var CFG = { apiKey: "AIzaSyAU63lFT6Hs71oAHVV0aAixOqxFrhA6asc", authDomain: "amicus-marketing.firebaseapp.com", databaseURL: "https://amicus-marketing-default-rtdb.firebaseio.com", projectId: "amicus-marketing", storageBucket: "amicus-marketing.firebasestorage.app", messagingSenderId: "926415834204", appId: "1:926415834204:web:c6824762be375a180dea99" };
  var MARKETS = [['lehigh', 'Lehigh'], ['binghamton', 'Binghamton'], ['troy', 'Troy'], ['savannah', 'SCAD'], ['charleston', 'Charleston'], ['tulane', 'NOLA'], ['ohio', 'Ohio']];
  /* people sign in with their name; Firebase wants an email shape, so names become addresses that never receive mail */
  var BOX = '@login.amicus-properties.com';
  var HUB = 'amicus-marketing-hub.html', MY = 'my.html';
  /* older pages look for these on the device to decide which buttons to show */
  var OLD = { auth: '576998560b830406a1a75b58651422a9d5dd7e09bec82310f52dc3200920a029', mck: 'feab5ada73c8ac57a981125a41320b920d70d84c4450da7914d90500ca5dd58c', jake: 'e7cf3ef4f17c3999a94f2c6f612e8a888e5b1026878e4e19398b23bd38ec221a', brooks: '7f56fbfae5ccd7d689e29409cf39ba4884511a326a70a77671326ec1ae73fd99', courtney: '9f2ab5d949cfefa8592eb05d544229f5c93e827f29fe3ed46c921c3422ac7afe' };
  var A = { me: null, people: {}, MARKETS: MARKETS }, html = document.documentElement, page = decodeURIComponent(location.pathname.split('/').pop() || HUB), readyOk;
  A.ready = new Promise(function (r) { readyOk = r; });

  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } return null; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  A.esc = esc;
  function mail(e) { return String(e || '').trim().toLowerCase(); }
  A.slug = function (n) { return String(n || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };

  /* ---------- who can do what ---------- */
  A.admin = function () { return !!A.me && A.me.role === 'admin'; };
  /* each permission lists the markets it covers: {all:true} or {lehigh:true, ...} */
  /* viewers and interns look but never change anything, whatever boxes were ticked for them; the database rules say the same */
  var EDITS = { cal: 1, check: 1, assign: 1, daily: 1 };
  A.viewer = function (p) { return !!p && (p.role === 'intern' || p.role === 'none' || p.type === 'exec' || p.type === 'calview'); };
  A.edits = function (perm) { return !!EDITS[perm]; };
  function scope(p, perm, mk) { if (A.viewer(p)) { if (EDITS[perm]) return false; if (perm === 'seetasks' && p.role !== 'intern' && has(p, 'assign', mk)) return true; } return has(p, perm, mk); }
  function has(p, perm, mk) { var s = p && p.perms && p.perms[perm]; return !!s && (mk === undefined ? Object.keys(s).some(function (k) { return s[k]; }) : !!(s.all || (mk !== 'all' && s[mk]))); }
  A.can = function (perm, mk) { return A.admin() || scope(A.me, perm, mk); };
  A.sees = function (mk) { return mk === 'all' ? A.can('seecal') : A.can('seecal', mk); };
  function inMk(p, mk) { return !!p && (p.role === 'admin' || !!(p.markets && (p.markets.all || p.markets[mk]))); }
  A.inMk = inMk;
  /* people who can be tagged in a market: only those who belong to it */
  /* A person's role on the team, like Finance: Jake or Courtney set it in People and access. The first finance interns start with theirs. */
  var FIN = [3002528764, 784444204, 176431333, 3625738974];
  function hash(s) { var n = 5381; for (var i = 0; i < s.length; i++) n = (Math.imul(n, 33) + s.charCodeAt(i)) >>> 0; return n; }
  A.title = function (p) { return !p ? '' : typeof p.title === 'string' ? p.title : p.role === 'intern' && FIN.indexOf(hash(A.slug(p.name))) > -1 ? 'Finance' : ''; };
  /* interns who share a role become one group */
  A.groups = function (l) {
    var g = {}, out = [], one = []; l.forEach(function (p) { var k = p.role === 'intern' ? A.title(p) : ''; if (k) (g[k.toLowerCase()] = g[k.toLowerCase()] || { n: k, l: [] }).l.push(p); else if (p.role === 'intern') one.push(p); });
    Object.keys(g).sort().forEach(function (k) { if (g[k].l.length < 2) { one.push(g[k].l[0]); return; } out.push({ k: k, n: g[k].n + (/intern/i.test(g[k].n) ? '' : ' interns'), l: g[k].l }); });
    one.sort(function (a, b) { return a.name.localeCompare(b.name); }); return { one: one, groups: out, staff: l.filter(function (p) { return p.role !== 'intern'; }) };
  };
  /* the choices in a "who" menu: employees, interns, then each group */
  A.options = function (l, pick) {
    var G = A.groups(l), sec = function (n, x) { return !x.length ? '' : '<optgroup label="' + esc(n) + '">' + x.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === pick ? ' selected' : '') + '>' + esc(p.name) + (A.title(p) && p.role !== 'intern' ? ' (' + esc(A.title(p)) + ')' : '') + '</option>'; }).join('') + '</optgroup>'; };
    return sec('Employees', G.staff) + sec('Interns', G.one) + G.groups.map(function (g) { return sec(g.n, g.l); }).join('');
  };
  /* what someone can be on an event; owners change the list */
  A.EVROLES = ['Lead', 'Planner', 'Support']; A.eventRoles = A.EVROLES;
  A.taggable = function (mk) { return Object.keys(A.people).map(function (k) { return Object.assign({ id: k }, A.people[k]); }).filter(function (p) { return p.name && (mk === 'all' || inMk(p, mk)); }).sort(function (a, b) { return a.name.localeCompare(b.name); }); };
  A.name = function (id) { return A.people[id] ? A.people[id].name : ''; };
  function marketOf(p) { var m = MARKETS.filter(function (x) { return p.toLowerCase().replace(/^mck-/, '').indexOf(x[0]) === 0; })[0]; return m ? m[0] : null; }
  function anyWeek() { return A.can('seeweek'); }
  function allowed(p) {
    var m = marketOf(p); p = p.toLowerCase();
    if (p === MY) return true;
    if (A.admin()) return true;
    if (A.me.role === 'none' || /^(jake|people|activity|brooks)/.test(p)) return false;
    if (/^referrals/.test(p)) return A.refs().length > 0;
    if (/^hours/.test(p)) return !!A.hours();
    if (/^intern-tasks/.test(p)) return A.me.role !== 'intern';
    if (/^courtney/.test(p)) return has(A.me, 'seetasks', 'all') && A.can('seeweek', 'all');
    if (m) return /-calendar\.html$/.test(p) ? A.can('seecal', m) : A.can('seeweek', m);
    return anyWeek();
  }
  /* the Intern tasks page: on for Jake, Courtney and Alex unless switched; master admins switch it per person on the page itself */
  var SUP = {}; try { SUP = JSON.parse(ls('amicus_sup') || '{}') || {}; } catch (e) { }
  A.sup = function (pid) { pid = pid || (A.me && A.me.pid); if (pid === 'jake') return true; return SUP[pid] === undefined ? pid === 'courtney' || pid === 'alex' || pid === 'david' : !!SUP[pid]; };
  function supOn() { return !!A.me && A.me.role !== 'intern' && A.me.role !== 'none' && A.sup(); }
  /* whose hours someone sees: 'all', one market, or '' for nobody's. The database rules hold the same starting list */
  var HRS = {}; try { HRS = JSON.parse(ls('amicus_hrs') || '{}') || {}; } catch (e) { }
  A.hours = function (pid) { pid = pid || (A.me && A.me.pid); var p = A.people[pid] || (A.me && A.me.pid === pid ? A.me : {}); if (p.role === 'admin') return 'all'; if (p.role === 'intern' || p.role === 'none') return ''; var v = HRS[pid] || { david: 'all', alex: 'lehigh', vinny: 'binghamton', wolf: 'binghamton' }[pid]; return v && v !== 'none' ? v : ''; };
  /* referrals: owners and executive viewers see every market, everyone else but interns sees their own markets */
  A.refsAll = function () { return !!A.me && (A.admin() || A.me.type === 'exec' || A.me.pid === 'david' || (A.me.role !== 'intern' && A.me.role !== 'none' && !!A.me.markets.all)); };
  A.refs = function () { if (!A.me || A.me.role === 'intern' || A.me.role === 'none') return []; return MARKETS.filter(function (m) { return A.refsAll() || !!A.me.markets[m[0]]; }); };
  function firstCal() { var m = MARKETS.filter(function (x) { return A.can('seecal', x[0]); })[0]; return m ? m[0] + '-calendar.html' : null; }
  /* the big calendar on the home page, for everyone who can open it; people with only a calendar keep their market's own page */
  A.calHref = function (mk, ev) { var big = A.me && allowed(HUB); return (big ? HUB : (mk && mk !== 'all' ? mk : 'lehigh') + '-calendar.html') + (ev ? '#event=' + encodeURIComponent(ev) : big ? '#calendar' + (mk ? '=' + mk : '') : ''); };
  function toBig() { if (/^[a-z]+-calendar\.html$/i.test(page) && A.me && allowed(HUB)) { var h = location.hash.match(/^#event=(.+)$/); location.replace(A.calHref(marketOf(page), h ? decodeURIComponent(h[1]) : '')); } }
  A.ready.then(toBig);
  function home() { if (!A.me || A.admin()) return HUB; if (A.me.role === 'intern' || A.me.role === 'none') return MY; return anyWeek() ? HUB : firstCal() || MY; }
  A.home = home;

  function applyOldKeys() {
    var a = A.admin(), co = a && A.me.pid === 'courtney', m = marketOf(page), daily = !a && m && A.can('daily', m);
    ls('amicus_auth_v1', A.me.pid === 'mckinsey' && A.can('check', 'savannah') ? OLD.mck : OLD.auth);
    ls('amicus_jake_v1', (a && !co) || daily ? OLD.jake : null);
    ls('amicus_courtney_v1', a ? OLD.courtney : null);
    ls('amicus_brooks_v1', OLD.brooks);
  }
  function clearDevice() { ['amicus_me', 'amicus_auth_v1', 'amicus_jake_v1', 'amicus_courtney_v1', 'amicus_brooks_v1', 'amicus_ol_on', 'amicus_sup', 'amicus_hrs'].forEach(function (k) { ls(k, null); }); }

  /* ---------- screens ---------- */
  var st = document.createElement('style');
  st.textContent = 'html.amx-locked body>*:not(#amxLock){display:none!important}html.amx-locked,html.amx-locked body{background:#0f0f0f!important}#amxLock{position:fixed;inset:0;z-index:99999;background:#0f0f0f;color:#fff;display:flex;align-items:center;justify-content:center;font:400 15px/1.5 "DM Sans",sans-serif}#amxLock .card{width:min(400px,92vw);text-align:center;padding:38px 30px;border:1px solid rgba(255,255,255,.12);border-radius:16px;background:#161616;box-sizing:border-box}#amxLock h1{font:900 30px "Playfair Display",serif;margin:0 0 18px;color:#fff}#amxLock p{color:rgba(255,255,255,.68);margin:0 0 16px}#amxLock label{display:block;text-align:left;font-size:13px;font-weight:600;color:rgba(255,255,255,.75);margin-bottom:12px}#amxLock input{display:block;width:100%;box-sizing:border-box;margin-top:5px;padding:13px 14px;border-radius:10px;border:1px solid rgba(255,255,255,.22);background:#0f0f0f;color:#fff;font:400 16px "DM Sans",sans-serif}#amxLock button{width:100%;margin-top:8px;padding:13px;border:0;border-radius:10px;background:#fff;color:#0f0f0f;font:600 15px "DM Sans",sans-serif;cursor:pointer}#amxLock button.link{background:none;color:#ffcc80;padding:10px;text-decoration:underline;font-size:14px}#amxLock .err{color:#ff8a80;min-height:20px;margin:10px 0 0}#amxLock :focus-visible{outline:2px solid #ffcc80;outline-offset:2px}' +
    '#amxMe{position:fixed;left:14px;bottom:14px;z-index:9997;font:600 13px/1.2 "DM Sans",sans-serif}#amxMe>button{display:flex;align-items:center;gap:8px;min-height:40px;padding:6px 14px 6px 7px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:#1b1b1b;color:#fff;font:inherit;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.35)}#amxMe>button i{display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:#ffcc80;color:#241600;font-style:normal;font-weight:700}#amxMe nav{position:absolute;left:0;bottom:48px;min-width:190px;padding:6px;border-radius:12px;background:#1b1b1b;border:1px solid rgba(255,255,255,.16);box-shadow:0 10px 34px rgba(0,0,0,.5)}#amxMe nav[hidden],#amxMe nav a[hidden]{display:none}#amxMe nav a,#amxMe nav button{display:block;width:100%;box-sizing:border-box;text-align:left;padding:11px 12px;border:0;border-radius:8px;background:none;color:#fff;font:inherit;text-decoration:none;cursor:pointer}#amxMe nav a:hover,#amxMe nav button:hover{background:#2b2b2b}#amxMe :focus-visible{outline:2px solid #ffcc80}#amicusLogout{display:none!important}.amx-no{display:none!important}@media print{#amxMe{display:none}}';
  document.head.appendChild(st);
  function body(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }
  function lock(inner) {
    html.classList.add('amx-locked');
    body(function () { var w = document.getElementById('amxLock'); if (!w) { w = document.createElement('div'); w.id = 'amxLock'; document.body.appendChild(w); } w.innerHTML = '<div class="card"><h1>Amicus</h1>' + inner + '</div>'; if (lock.then) lock.then(w); });
  }
  function screen(inner, then) { lock.then = then; lock(inner); }
  var WHY = { 'auth/invalid-email': 'That doesn’t look like an email address.', 'auth/too-many-requests': 'Too many tries. Wait a few minutes, then try again.', 'auth/network-request-failed': 'No connection. Check your internet and try again.', 'auth/operation-not-allowed': 'Email sign-in isn’t switched on in Firebase yet.', 'auth/configuration-not-found': 'Email sign-in isn’t switched on in Firebase yet.', 'auth/user-disabled': 'This login has been turned off.' };
  A.why = function (e) { return WHY[e && e.code] || 'That name and password don’t match. Check both and try again.'; };
  function isMail(x) { return /@/.test(x); }

  /* a name maps to its current login; setting someone a new password gives them a fresh one behind the same name */
  function address(who) {
    who = String(who || '').trim(); if (isMail(who)) return Promise.resolve(mail(who));
    var s = A.slug(who); if (!s) return Promise.reject({ code: 'none' }); if (s === 'jake') return Promise.resolve(OWNER);
    return db.ref('usernames/' + s).once('value').then(function (x) { return s + '.' + (x.val() || 1) + BOX; });
  }
  /* Signing in keeps a copy of the password where only Jake and Courtney can read it (the sign-in screen says so). Never Jake's own, and not a one-time password. */
  var typed = '';
  function keepTyped(pid, p) {
    var pw = typed; typed = ''; if (!pw || pid === 'jake' || p.newpw) return Promise.resolve();
    var save = db.ref('portfolios/jake-passwords/' + pid).set({ pw: pw, own: true, signin: true, fresh: false, at: firebase.database.ServerValue.TIMESTAMP }).catch(function (e) { console.error('Password copy', e); });
    return Promise.race([save, new Promise(function (y) { setTimeout(y, 4000); })]);
  }
  function loginScreen(note) {
    screen('<p>' + (note || 'Sign in with your first name.') + '</p><form><label>Name<input name="who" autocomplete="username" autocapitalize="none" required></label><label>Password<input type="password" name="pw" autocomplete="current-password" required></label><p class="seen">Jake and Courtney can see the password you sign in with. Don’t use one you use anywhere else.</p><button>Sign in</button><p class="err" role="alert"></p></form><button type="button" class="link">Forgot your password?</button>', function (w) {
      var f = w.querySelector('form'), er = w.querySelector('.err'); f.who.value = ls('amicus_last_who') || '';
      f.onsubmit = function (e) { e.preventDefault(); er.textContent = ''; var b = f.querySelector('button'); b.disabled = true; ls('amicus_last_who', f.who.value.trim()); address(f.who.value).then(function (m) { typed = f.pw.value; return auth.signInWithEmailAndPassword(m, f.pw.value); }).catch(function (x) { typed = ''; b.disabled = false; er.textContent = A.why(x); }); };
      w.querySelector('.link').onclick = forgotScreen;
    });
  }
  function forgotScreen() {
    screen('<p>Ask Jake or Courtney to set you a new password.</p><p>Jake: send a link to your work email to choose yours.</p><button type="button" class="send">Email Jake a link</button><p class="err" role="alert"></p><button type="button" class="link">Back to sign in</button>', function (w) {
      var er = w.querySelector('.err');
      w.querySelector('.send').onclick = function () { var b = this; b.disabled = true; ownerLink().then(function () { ls('amicus_last_who', 'Jake'); loginScreen('Check Jake’s work email for a link to choose a password, then sign in here as Jake. It may land in spam.'); }, function (x) { b.disabled = false; er.textContent = WHY[x && x.code] || 'That didn’t send. Try again in a minute.'; }); };
      w.querySelector('.link').onclick = function () { loginScreen(); };
    });
  }
  function verifyScreen(u) {
    screen('<p>One more step: confirm that ' + esc(u.email) + ' is yours. Send yourself a link, click it, then come back here.</p><button type="button" class="send">Send the link</button><button type="button" class="go">I clicked it</button><p class="err" role="alert"></p><button type="button" class="link">Sign out</button>', function (w) {
      var er = w.querySelector('.err');
      w.querySelector('.send').onclick = function () { u.sendEmailVerification().then(function () { er.textContent = 'Sent. Check your email.'; }, function (x) { er.textContent = WHY[x.code] || 'That didn’t send. Try again in a minute.'; }); };
      w.querySelector('.go').onclick = function () { u.reload().then(function () { if (!auth.currentUser.emailVerified) { er.textContent = 'Not confirmed yet. Click the link in the email first.'; return; } return auth.currentUser.getIdToken(true).then(function () { location.reload(); }); }); };
      w.querySelector('.link').onclick = A.signOut;
    });
  }
  /* used at first sign-in when asked for, and any time from the name menu */
  function passwordForm(first) { return (first ? '<p>Welcome, ' + esc(A.me ? A.me.name : '') + '. Choose your own password to finish.</p>' : '<p>Choose a new password.</p>') + (A.me && A.me.pid === 'jake' ? '' : '<p class="seen"><b>' + (A.me && A.me.pid === 'courtney' ? 'Jake' : 'Jake and Courtney') + ' can see the password you pick here.</b> Don’t use one you use anywhere else.</p>') + '<form><label>' + (first ? 'Password you were given' : 'Current password') + '<input type="password" name="old" autocomplete="current-password" required></label><label>New password<input type="password" name="a" autocomplete="new-password" minlength="8" required></label><label>New password again<input type="password" name="b" autocomplete="new-password" required></label><button>Save password</button><p class="err" role="alert"></p></form><button type="button" class="link">' + (first ? 'Sign out' : 'Cancel') + '</button>'; }
  /* keep a copy of a password someone picked, where only master admins can read it (the screen says so). Never Jake's own. */
  function keep(pid, pw, first) {
    var u = {}; if (first) u['access/people/' + pid + '/newpw'] = null;
    if (pid !== 'jake') u['portfolios/jake-passwords/' + pid] = { pw: pw, own: true, fresh: false, at: firebase.database.ServerValue.TIMESTAMP };
    if (!Object.keys(u).length) return Promise.resolve();
    return db.ref().update(u).then(function () { return pid !== 'jake'; }, function (e) { console.error('Password copy', e); if (first) return db.ref('access/people/' + pid + '/newpw').remove(); });
  }
  function passwordScreen(first, done) {
    screen(passwordForm(first), function (w) {
      var f = w.querySelector('form'), er = w.querySelector('.err');
      w.querySelector('.link').onclick = first ? A.signOut : function () { open_(); };
      f.onsubmit = function (e) { e.preventDefault(); er.textContent = '';
        if (f.a.value.length < 8) { er.textContent = 'Use at least 8 characters.'; return; } if (f.a.value !== f.b.value) { er.textContent = 'The two new passwords don’t match.'; return; } if (f.a.value === f.old.value) { er.textContent = 'Pick one that’s different from the current password.'; return; }
        var u = auth.currentUser, b = f.querySelector('button'); b.disabled = true;
        u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, f.old.value)).then(function () { return u.updatePassword(f.a.value); }).then(function () { return done(f.a.value); }).then(null, function (x) { b.disabled = false; er.textContent = WHY[x.code] || 'The current password isn’t right.'; }); };
    });
  }
  function noAccess(name) {
    clearDevice();
    screen('<p>' + esc(name || 'This login') + ' doesn’t have access. Ask Jake or Courtney to add you.</p><button type="button" class="again">Try again</button><button type="button" class="link">Sign out</button>', function (w) { w.querySelector('.again').onclick = function () { location.reload(); }; w.querySelector('.link').onclick = A.signOut; });
  }

  /* ---------- Firebase ---------- */
  function app(name) { var a = firebase.initializeApp(CFG, name);/*TEST-HOOK*/ return a; }
  if (!window.firebase || !firebase.auth || !firebase.database) { lock('<p>The sign-in service didn’t load. Check your connection and reload the page.</p>'); return A; }
  app();
  var auth = firebase.auth(), db = firebase.database();
  A.db = db;
  /* a second, separate connection, so making logins never disturbs whoever is signed in */
  function aside(fn) { var a = app('aside' + Date.now() + Math.random()), au = a.auth(); function end() { return au.signOut().catch(function () { }).then(function () { return a.delete(); }).catch(function () { }); } return au.setPersistence('none').then(function () { return fn(au); }).then(function (v) { return end().then(function () { return v; }); }, function (e) { return end().then(function () { throw e; }); }); }
  function ownerLink() { return aside(function (au) { var a = new Uint8Array(24); crypto.getRandomValues(a); return au.createUserWithEmailAndPassword(OWNER, 'Aa1!' + Array.from(a).map(function (x) { return x.toString(36); }).join('')).catch(function (e) { if (e.code !== 'auth/email-already-in-use') throw e; }).then(function () { return au.sendPasswordResetEmail(OWNER); }); }); }
  /* make a login for a name; if that name was used before, move on to the next number */
  A.makeLogin = function (slug, password) {
    return db.ref('usernames/' + slug).once('value').then(function (s) {
      return aside(function (au) { function go(n) { return au.createUserWithEmailAndPassword(slug + '.' + n + BOX, password).then(function (c) { return { uid: c.user.uid, n: n }; }, function (e) { if (e.code === 'auth/email-already-in-use' && n < 60) return go(n + 1); throw e; }); } return go((s.val() || 0) + 1); });
    });
  };
  /* true if this password still opens the login; false if it has been changed */
  A.checkLogin = function (slug, password) {
    return db.ref('usernames/' + slug).once('value').then(function (s) { return aside(function (au) { return au.signInWithEmailAndPassword(slug + '.' + (s.val() || 1) + BOX, password).then(function () { return true; }, function (e) { if (/wrong-password|invalid-credential|invalid-login-credentials|user-not-found/.test(e.code) || /INVALID_LOGIN_CREDENTIALS/.test(e.message)) return false; throw e; }); }); });
  };
  A.signOut = function () { clearDevice(); return auth.signOut().then(function () { location.replace(HUB); }); };

  /* ---------- activity: who changed what, and when (only admins can read it; entries can't be edited) ---------- */
  A.log = function (what, item, mk, detail, via) {
    if (!A.me) return; var o = { at: firebase.database.ServerValue.TIMESTAMP, pid: A.me.pid, name: A.me.name, what: what, item: String(item || '').slice(0, 200) };
    if (mk) o.mk = mk; if (detail) o.detail = String(detail).slice(0, 600); if (via) o.via = via;
    var ref = db.ref('activity').push(); rawSet.call(ref, o).catch(function (e) { console.error('Activity', e); });
  };
  A.show = function (v) { return v === undefined || v === null || v === '' ? 'blank' : v === true ? 'yes' : v === false ? 'no' : String(v).slice(0, 90); };
  A.diff = function (names, a, b) { return Object.keys(names).filter(function (k) { return j(a[k]) !== j(b[k]) && !(!a[k] && !b[k]); }).map(function (k) { return names[k] + ': ' + A.show(a[k]) + ' → ' + A.show(b[k]); }).join('; '); };
  function j(x) { return JSON.stringify(x && typeof x === 'object' && !Object.keys(x).length ? null : x === undefined ? null : x); }

  /* Older pages save a whole checklist at once. Work out what really changed: record it, and for people
     who can only check things off, send just those parts. */
  var rawSet;
  (function () {
    var R = firebase.database.Reference.prototype, Q = firebase.database.Query.prototype, set = rawSet = R.set, update = R.update, on = Q.on, last = {};
    function path(r) { return decodeURIComponent(r.toString().replace(/^https?:\/\/[^\/]+\/?/, '').split('?')[0]).split('/'); }
    var CHECK = ['checked', 'manualGoals', 'manualBonus', 'taskQty', 'taskLinks', 'summary'], FILM = ['filmed', 'gathered', 'mediaLink'];
    var MED = { title: 'Title', type: 'Type', date: 'Date', mediaLink: 'Media link', oneDrive: 'OneDrive link', notes: 'Notes', editDone: 'Edited', storyPin: 'Story / PIN', posted: 'Posted', oneDriveDone: 'In OneDrive', gathered: 'Gathered', filmed: 'Filmed', monday: 'Monday', archived: 'Archived', postIG: 'Instagram', postYT: 'YouTube', postTT: 'TikTok', postGoogle: 'Google' };
    function plain(p) { return p.length === 2 && (p[0] === 'portfolios' || p[0] === 'media') && !!marketOf(p[1]); }
    function acting() { var u = navigator.userActivation; return !u || u.isActive; }
    function wk(k) { var m = k.match(/(\d{4})-(\d\d)-(\d\d)/); return m ? ' (week of ' + (+m[2]) + '/' + (+m[3]) + ')' : ''; }
    function taskName(u, v) { var t; try { t = window.effectiveTasks && window.effectiveTasks().filter(function (x) { return x.uid === u; })[0]; } catch (e) { } return (t && t.task) || (v && v.taskAdds && v.taskAdds[u] && v.taskAdds[u].task) || u.replace(/_/g, ' '); }
    function keys(a, b) { return Object.keys(Object.assign({}, a, b)).filter(function (k) { return j((a || {})[k]) !== j((b || {})[k]); }); }
    function note(p, old, v) {
      if (!acting() || !A.me) return; var m = marketOf(p[1]), w = wk(p[1]), out = [];
      if (p[0] === 'media' && (!Object.keys(old || {}).length || j(old.__seedVersion) !== j(v.__seedVersion) || j(old.__patches) !== j(v.__patches))) return; /* the page filling in its own starting list, not a person */
      if (p[0] === 'media') { keys(old, v).forEach(function (i) { if (i.indexOf('__') === 0) return; var a = (old || {})[i], b = (v || {})[i]; if (!a) out.push(['Added media', b.title, '']); else if (!b) out.push(['Deleted media', a.title, '']); else { var d = A.diff(MED, a, b); if (d) out.push([b.archived && !a.archived ? 'Archived media' : 'Changed media', b.title || a.title, d]); } }); }
      else {
        keys(old.checked, v.checked).forEach(function (u) { out.push([(v.checked || {})[u] ? 'Checked off' : 'Unchecked', taskName(u, v), '']); });
        keys(old.taskAdds, v.taskAdds).forEach(function (u) { var a = (old.taskAdds || {})[u], b = (v.taskAdds || {})[u]; out.push([a ? (b ? 'Changed daily task' : 'Removed daily task') : 'Added daily task', (b || a).task, a && b ? A.diff({ task: 'Title', detail: 'Detail', dayIso: 'Day' }, a, b) : '']); });
        keys(old.taskOverrides, v.taskOverrides).forEach(function (u) { var a = (old.taskOverrides || {})[u] || {}, b = (v.taskOverrides || {})[u] || {}; out.push([b.deleted && !a.deleted ? 'Removed daily task' : 'Changed daily task', b.task || taskName(u, v), b.deleted ? '' : A.diff({ task: 'Title', detail: 'Detail', dayIso: 'Day', link: 'Link box' }, a, b)]); });
        keys(old.taskLinks, v.taskLinks).forEach(function (u) { out.push(['Changed a task link', taskName(u, v), A.show((old.taskLinks || {})[u]) + ' → ' + A.show((v.taskLinks || {})[u])]); });
        ['manualGoals', 'manualBonus'].forEach(function (g) { keys(old[g], v[g]).forEach(function (k) { out.push(['Changed a goal count', k.replace(/_+/g, ' '), ((old[g] || {})[k] || 0) + ' → ' + ((v[g] || {})[k] || 0)]); }); });
        if (j(old.goalConfig) !== j(v.goalConfig)) out.push(['Changed the goals', 'Goals tab', '']);
        keys(old.taskVerify, v.taskVerify).forEach(function (u) { out.push(['Changed verification', taskName(u, v), '']); });
      }
      out.slice(0, 12).forEach(function (x) { A.log(x[0], (x[1] || 'Untitled') + w, m, x[2]); });
    }
    Q.on = function (t, cb) { var p = path(this.ref || this); if (t === 'value' && plain(p) && typeof cb === 'function') { var a = [].slice.call(arguments); a[1] = function (sn) { last[p.join('/')] = JSON.parse(JSON.stringify(sn.val() || {})); return cb.apply(this, arguments); }; return on.apply(this, a); } return on.apply(this, arguments); };
    R.set = function (v) {
      var p = path(this), m = plain(p) ? marketOf(p[1]) : null; if (!m) return set.apply(this, arguments);
      var old = last[p.join('/')] || {}, full = A.can('daily', m) || (p[1].indexOf('mck-') === 0 && A.can('check', m));
      if (full) { if (last[p.join('/')]) note(p, old, JSON.parse(JSON.stringify(v || {}))); return set.apply(this, arguments); }
      var up = {}, seen = JSON.parse(JSON.stringify(old));
      if (A.can('check', m) && v) {
        if (p[0] === 'portfolios') CHECK.forEach(function (k) { if (j(v[k]) !== j(old[k])) { up[k] = v[k] === undefined ? null : v[k]; seen[k] = up[k]; } });
        else Object.keys(v).forEach(function (i) { if (v[i] && old[i]) FILM.forEach(function (k) { if (j(v[i][k]) !== j(old[i][k])) { up[i + '/' + k] = v[i][k] === undefined ? null : v[i][k]; seen[i][k] = v[i][k]; } }); });
      }
      if (!Object.keys(up).length) return Promise.resolve();
      note(p, old, seen); return update.call(this, JSON.parse(JSON.stringify(up)));
    };
    R.update = function (u) { var p = path(this); if (p.length === 3 && p[0] === 'media' && marketOf(p[1]) && last['media/' + p[1]]) { var b = last['media/' + p[1]], one = {}, two = {}; one.__item = two.__item = 1; one[p[2]] = b[p[2]] || {}; two[p[2]] = Object.assign({}, b[p[2]], u); note(p.slice(0, 2), one, two); } return update.apply(this, arguments); };
  })();

  /* ---------- page furniture ---------- */
  /* calendar events and assigned tasks, on market pages and weekly checklists */
  function assigned() {
    var m = marketOf(page), p = page.toLowerCase(), week = /-20\d\d-\d\d-\d\d/.test(p); if (!m || !A.can('seeweek', m) || /^mck|-calendar|archive/.test(p) || (!week && p !== m + '.html') || document.getElementById('amxAssign')) return;
    var s = document.createElement('script'); s.id = 'amxAssign'; s.src = 'amicus-assign.js'; s.onload = function () { if (week) AmicusAssign.hookWeek(m); else AmicusAssign.mountWeek(m); }; document.head.appendChild(s);
  }
  /* a Home link beside "Back to <market>", for everyone who can open the hub */
  /* the market's calendar, in the colored bar at the top of each weekly checklist */
  function calLink() { var m = marketOf(page), t = document.querySelector('.header .top-row'); if (!m || !t || !/^[a-z]+-20\d\d-\d\d-\d\d\.html$/.test(page.toLowerCase()) || !A.can('seecal', m) || document.getElementById('amxCalLink')) return; var a = document.createElement('a'); a.id = 'amxCalLink'; a.href = A.calHref(m); a.textContent = '📅 Calendar'; a.style.cssText = 'margin-left:auto;align-self:center;padding:10px 18px;border-radius:99px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);color:#fff;font:600 15px "DM Sans",sans-serif;text-decoration:none;white-space:nowrap'; t.style.flexWrap = 'wrap'; t.appendChild(a); }
  function homeLink() {
    var b = document.querySelector('a.back'); if (!b) return; if ((b.getAttribute('href') || '').split('#')[0] === HUB) { b.textContent = '← Home'; return; } if (document.getElementById('amxHome') || !anyWeek()) return;
    var h = document.createElement('a'); h.id = 'amxHome'; h.className = b.className; h.href = HUB; h.textContent = 'Home'; h.style.marginLeft = '22px'; b.after(h);
  }
  function tidyLinks(root) {
    if (!A.me) return;
    (root || document).querySelectorAll('a[href]').forEach(function (a) { var h = a.getAttribute('href'); if (/^[^:?#\/]+\.html/.test(h)) a.classList.toggle('amx-no', !allowed(decodeURIComponent(h.split(/[?#]/)[0]))); });
    document.querySelectorAll('.portfolio-label').forEach(function (l) { var n = l.nextElementSibling; if (n && n.querySelector('a')) l.classList.toggle('amx-no', !n.querySelector('a:not(.amx-no)')); });
    document.querySelectorAll('.lockdot').forEach(function (x) { x.remove(); });
  }
  A.tidyLinks = tidyLinks;
  function chip() {
    if (document.getElementById('amxMe')) return;
    var d = document.createElement('div'); d.id = 'amxMe';
    d.innerHTML = '<nav hidden>' + (anyWeek() && page !== HUB ? '<a href="' + HUB + '">Hub</a>' : '') + '<a href="' + MY + '">My work</a><a href="intern-tasks.html" data-sup' + (supOn() ? '' : ' hidden') + '>Intern tasks</a>' + (!anyWeek() && firstCal() && page !== firstCal() ? '<a href="' + firstCal() + '">Calendar</a>' : '') + (A.refs().length ? '<a href="referrals.html">Referrals</a>' : '') + '<a href="hours.html" data-hrs' + (A.hours() ? '' : ' hidden') + '>Intern hours</a>' + (A.admin() ? '<a href="people.html">People and access</a><a href="activity.html">Activity</a>' : '') + '<button type="button" data-pw>Change password</button><button type="button" data-out>Sign out</button></nav><button type="button" aria-expanded="false"><i>' + esc(A.me.name.charAt(0).toUpperCase()) + '</i>' + esc(A.me.name) + '</button>';
    document.body.appendChild(d);
    var n = d.querySelector('nav'), b = d.lastChild;
    b.onclick = function (e) { e.stopPropagation(); n.hidden = !n.hidden; b.setAttribute('aria-expanded', !n.hidden); };
    document.addEventListener('click', function (e) { if (!n.hidden && !n.contains(e.target)) { n.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
    d.querySelector('[data-out]').onclick = A.signOut;
    d.querySelector('[data-pw]').onclick = function () { n.hidden = true; passwordScreen(false, function (pw) { return keep(A.me.pid, pw).then(function (kept) { A.log(kept ? 'Picked a new password' : 'Changed their password', ''); open_(); alert('Password changed.'); }); }); };
  }
  function open_() {
    html.classList.remove('amx-locked'); var w = document.getElementById('amxLock'); if (w) w.remove();
    body(function () { tidyLinks(); homeLink(); calLink(); assigned(); chip(); if (!A.admin() && window.unlockCourtney) window.unlockCourtney = function () { alert('Only Jake and Courtney can change this.'); }; });
  }

  /* ---------- start: use what this device knows at once, then confirm it with the database ---------- */
  var cached = null; try { cached = JSON.parse(ls('amicus_me') || 'null'); } catch (e) { }
  if (cached && cached.role && cached.name) { A.me = cached; applyOldKeys(); if (!allowed(page)) { html.classList.add('amx-locked'); location.replace(home()); } else open_(); }
  else { ['amicus_jake_v1', 'amicus_courtney_v1', 'amicus_brooks_v1'].forEach(function (k) { ls(k, null); }); html.classList.add('amx-locked'); }

  function norm(pid, p, email) { return { pid: pid, name: p.name || 'Me', role: p.role || 'none', type: p.type || '', markets: p.markets || {}, perms: p.perms || {}, owner: email === OWNER }; }
  function sorted(x) { return JSON.stringify(x, function (k, v) { return v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce(function (o, q) { o[q] = v[q]; return o; }, {}) : v; }); }
  function profile(pid, email) {
    db.ref('access/people/' + pid).on('value', function (sn) {
      var p = sn.val(); if (!p) { noAccess(A.me && A.me.name); return; }
      if (typed) { keepTyped(pid, p).then(function () { ready(p); }); return; }
      ready(p);
    }, function () { noAccess(A.me && A.me.name); });
    function ready(p) {
      var me = norm(pid, p, email);
      if (sorted(me) !== sorted(A.me)) { ls('amicus_me', JSON.stringify(me)); A.me = me; applyOldKeys(); if (allowed(page)) location.reload(); else location.replace(home()); return; }
      if (p.newpw) { passwordScreen(true, function (pw) { return keep(pid, pw, true); }); return; }
      open_(); readyOk(me);
      if (!A.listening) { A.listening = true;
        if (me.role === 'intern' || me.role === 'none') A.supLoaded = true; else { db.ref('settings/hoursSee').on('value', function (s) { HRS = s.val() || {}; ls('amicus_hrs', JSON.stringify(HRS)); var a = document.querySelector('#amxMe [data-hrs]'); if (a) a.hidden = !A.hours(); A.fns.forEach(function (f) { f(); }); }, function (e) { console.error(e); }); db.ref('settings/supDash').on('value', function (s) { SUP = s.val() || {}; A.supLoaded = true; ls('amicus_sup', JSON.stringify(SUP)); var a = document.querySelector('#amxMe [data-sup]'); if (a) a.hidden = !supOn(); A.fns.forEach(function (f) { f(); }); }, function (e) { console.error(e); A.supLoaded = true; A.fns.forEach(function (f) { f(); }); }); }
        db.ref('settings/eventRoles').on('value', function (s) { var v = s.val(), l = v ? Object.keys(v).map(function (k) { return v[k]; }).filter(function (x) { return x && typeof x === 'string'; }) : []; A.eventRoles = l.length ? l : A.EVROLES; A.fns.forEach(function (f) { f(); }); }, function (e) { console.error(e); });
        db.ref('access/people').on('value', function (s) { A.people = s.val() || {}; A.fns.forEach(function (f) { f(); }); }, function () { }); }
    }
  }
  A.fns = []; A.onPeople = function (f) { A.fns.push(f); if (Object.keys(A.people).length) f(); };
  auth.onAuthStateChanged(function (u) {
    if (!u) { clearDevice(); A.me = null; loginScreen(); return; }
    var email = mail(u.email), own = email === OWNER;
    if (own && !u.emailVerified) { verifyScreen(u); return; }
    db.ref('access/logins/' + u.uid).once('value').then(function (s) {
      if (s.exists()) return profile(s.val(), email);
      if (!own) return noAccess();
      return db.ref('access/people/jake').once('value').then(function (x) { var up = {}; if (!x.exists()) up['access/people/jake'] = { name: 'Jake', role: 'admin', markets: { all: true } }; up['access/logins/' + u.uid] = 'jake'; return db.ref().update(up); }).then(function () { profile('jake', email); });
    }).catch(function (e) { console.error('Amicus sign-in', e); noAccess(); });
  });
  return A;
})();
