/* Referral tracker: beds each intern has sent in and beds that signed. Monday sends each one in as the form is submitted; the reviewers mark what signed. */
window.AmicusRefs = (function () {
  'use strict';
  var A = window.AMX, esc = A.esc, db = A.db, NOW = firebase.database.ServerValue.TIMESTAMP, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], SENT = '#3987e5', SIGN = '#199e70';
  var css = '.rf{color:#f4f1ed;font:400 15px/1.5 "DM Sans",sans-serif}.rf *{box-sizing:border-box}.rf-card{background:#161616;border:1px solid #2f2d2b;border-radius:14px;padding:18px 20px;margin-bottom:16px}.rf h3{display:block;margin:0 0 10px;font:700 17px/1.3 "DM Sans",sans-serif}.rf-n{display:flex;gap:34px;margin-bottom:14px;color:#a39c93;font-size:13.5px}.rf-n b{display:block;font-size:30px;line-height:1.15;color:#fff}.rf-key{display:flex;gap:16px;font-size:13px;color:#c9c2b9;margin:0 0 6px}.rf-key i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:-1px}.rf h3 small{font-weight:400;font-size:13px;color:#a39c93;margin-left:10px}.rf-f{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between;margin:0 0 16px}.rf-ch{display:flex;flex-wrap:wrap;gap:8px}.rf .rf-ch button{min-height:38px;padding:6px 15px;border-radius:99px;background:none;border:1px solid #45413d;color:#c9c2b9}.rf .rf-ch button[aria-pressed=true]{background:#ffcc80;border-color:#ffcc80;color:#241600}.rf button:focus-visible,.rf select:focus-visible,.rf input:focus-visible{outline:2px solid #4a90d9;outline-offset:2px}.rf-f label{display:flex;align-items:center;gap:10px;font-size:14px;color:#c9c2b9}.rf-f select{margin:0;width:auto;min-width:150px}.rf-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:0 16px;align-items:start}.rf-b{display:grid;grid-template-columns:110px minmax(0,1fr) 88px;gap:12px;align-items:center;padding:9px 0;border-top:1px solid #2a2826;font-size:14px}.rf-b b{font-weight:600;overflow-wrap:anywhere}.rf-b small{display:block;font-weight:400;color:#a39c93}.rf-b span{text-align:right;color:#c9c2b9;font-size:13px;font-variant-numeric:tabular-nums}.rf-t{display:grid;gap:2px}.rf-t i{display:block;height:9px;border-radius:0 4px 4px 0}.rf th.tx,.rf td.tx{text-align:left}.rf td select.sg{border-color:#199e70;color:#a5d6a7;font-weight:600}.rf td select{min-height:34px;padding:4px 8px;font-size:13px;min-width:140px}.rf svg{display:block;width:100%;max-width:720px;height:auto}.rf svg text{font:12px "DM Sans",sans-serif;fill:#a39c93}.rf svg text.v{fill:#f4f1ed;font-weight:600}.rf svg g:hover rect.h{fill:rgba(255,255,255,.05)}'
    + '.rf form{display:grid;grid-template-columns:1fr 84px auto;gap:10px;align-items:end}.rf form label{font-size:13px;font-weight:600;color:#c9c2b9;margin:0}.rf form .mk{grid-column:1/-1}.rf input,.rf select{display:block;width:100%;min-height:42px;margin-top:4px;padding:8px 11px;border:1px solid #3b3835;border-radius:9px;background:#121212;color:#f4f1ed;font:400 15px "DM Sans",sans-serif}.rf button{min-height:42px;padding:8px 18px;border-radius:9px;border:1px solid #ffcc80;background:#ffcc80;color:#241600;font:600 14px "DM Sans",sans-serif;cursor:pointer}.rf button.x{min-height:32px;padding:4px 10px;background:none;border-color:#45413d;color:#c9c2b9;font-size:13px}.rf .err{grid-column:1/-1;margin:0;color:#ff9d94;font-size:14px}.rf .err:empty{display:none}'
    + '.rf .w{overflow-x:auto}.rf table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.rf th,.rf td{padding:9px 8px;border-top:1px solid #2a2826;text-align:right;font-size:14px}.rf thead th{border:0;color:#a39c93;font-size:12.5px;font-weight:600}.rf th:first-child,.rf td:first-child{text-align:left}.rf td small{display:block;color:#a39c93}.rf td input{width:66px;min-height:36px;margin:0 0 0 auto;text-align:right}.rf .ok{color:#a5d6a7;font-weight:600}.rf .mut{color:#a39c93;font-size:14px;margin:0}.rf summary{cursor:pointer;font-weight:600;padding:9px 0;border-top:1px solid #2a2826;display:flex;justify-content:space-between;gap:12px}.rf summary span{font-weight:400;color:#c9c2b9;font-variant-numeric:tabular-nums}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function sum(l, f) { return l.reduce(function (n, x) { return n + (+x[f] || 0); }, 0); }
  function day(t) { var d = new Date(t || Date.now()); return MON[d.getMonth()] + ' ' + d.getDate(); }
  function mk(m) { return (A.MARKETS.filter(function (x) { return x[0] === m; })[0] || ['', m || ''])[1]; }
  /* the leasing season: December through June. From July on it still shows the one that just ended, until the next December */
  function season() { var n = new Date(), y = n.getMonth() === 11 ? n.getFullYear() : n.getFullYear() - 1; return { a: new Date(y, 11, 1).getTime(), b: new Date(y + 1, 6, 1).getTime(), y: y, name: 'Dec ' + y + ' to June ' + (y + 1) }; }
  function inSeason(l) { var s = season(); return l.filter(function (x) { var t = x.at || Date.now(); return t >= s.a && t < s.b; }); }
  function nums(l) { var q = l.filter(function (x) { return !x.beds; }).length; return '<div class="rf-n"><div><b>' + l.length + '</b>referral' + (l.length === 1 ? '' : 's') + '</div><div><b>' + sum(l, 'beds') + '</b>beds sent in</div><div><b>' + sum(l, 'signed') + '</b>beds signed</div></div>' + (q ? '<p class="mut" style="margin:-4px 0 12px">' + q + (q === 1 ? ' referral doesn’t' : ' referrals don’t') + ' have a bed count yet, so ' + (q === 1 ? 'it counts' : 'they count') + ' as 0 beds.</p>' : ''); }
  var KEY = '<p class="rf-key"><span><i style="background:' + SENT + '"></i>Sent in</span><span><i style="background:' + SIGN + '"></i>Signed</span></p>';
  /* beds by the month each referral came in */
  function chart(l) {
    var s = season(), M = [], i, W = 80, w; for (i = 0; i < 7; i++) { var d = new Date(s.y, 11 + i, 1); M.push({ k: d.getFullYear() * 12 + d.getMonth(), n: MON[d.getMonth()], a: 0, b: 0 }); } w = M.length * W;
    l.forEach(function (x) { var d = new Date(x.at || Date.now()), k = d.getFullYear() * 12 + d.getMonth(), m = M.filter(function (y) { return y.k === k; })[0]; if (m) { m.a += +x.beds || 0; m.b += +x.signed || 0; } });
    var top = Math.max.apply(null, M.map(function (m) { return Math.max(m.a, m.b); }).concat(4)), H = 130, y0 = 160;
    function bar(x, v, c) { var h = v / top * H; return !v ? '' : '<path fill="' + c + '" d="M' + x + ' ' + y0 + 'v-' + Math.max(0, h - 4) + 'q0 -4 4 -4h16q4 0 4 4V' + y0 + 'z"/><text class="v" x="' + (x + 12) + '" y="' + (y0 - h - 6) + '" text-anchor="middle">' + v + '</text>'; }
    return KEY + '<svg viewBox="0 0 ' + w + ' 186" role="img" aria-label="Beds by month: ' + M.map(function (m) { return m.n + ', ' + m.a + ' sent in, ' + m.b + ' signed'; }).join('; ') + '"><line x1="0" x2="' + w + '" y1="' + y0 + '" y2="' + y0 + '" stroke="#3b3835"/>' + M.map(function (m, i) { var x = i * W; return '<g><title>' + m.n + ': ' + m.a + ' sent in, ' + m.b + ' signed</title><rect class="h" x="' + x + '" y="0" width="' + W + '" height="' + y0 + '" fill="transparent"/>' + bar(x + 15, m.a, SENT) + bar(x + 41, m.b, SIGN) + '<text x="' + (x + W / 2) + '" y="180" text-anchor="middle">' + m.n + '</text></g>'; }).join('') + '</svg>';
  }
  /* one line per intern or market, longest first */
  function bars(G) {
    var top = Math.max.apply(null, G.map(function (g) { return Math.max(sum(g.l, 'beds'), sum(g.l, 'signed')); }).concat(1));
    return G.map(function (g) { var a = sum(g.l, 'beds'), b = sum(g.l, 'signed'), line = function (v, c) { return '<i style="width:' + (v / top * 100) + '%;background:' + c + '"></i>'; }; return '<div class="rf-b"><b>' + esc(g.n) + '<small>' + g.l.length + ' referral' + (g.l.length === 1 ? '' : 's') + '</small></b><div class="rf-t" aria-hidden="true">' + line(a, SENT) + line(b, SIGN) + '</div><span>' + a + ' sent in<br>' + b + ' signed</span></div>'; }).join('');
  }
  function bad(e) { console.error('Referrals', e); return /permission/i.test(String(e && (e.code || e.message))) ? 'The tracker isn’t switched on yet. Tell Jake.' : 'That didn’t save. Check your connection and try again.'; }

  /* Monday can say "Unsure", which counts as 0 until someone fills it in; the same Monday item never counts twice */
  function rows(v) { var seen = {}; return Object.keys(v || {}).map(function (k) { var x = v[k] || {}; return Object.assign({}, x, { id: k, raw: String(x.beds || ''), beds: Math.min(40, parseInt(x.beds, 10) || 0) }); }).filter(function (x) { if (!x.name) return false; if (x.item && seen[x.item]) return false; if (x.item) seen[x.item] = 1; return true; }).sort(function (a, b) { return (b.at || 0) - (a.at || 0); }); }
  function key(n) { return String(n || '').trim().toLowerCase(); }
  /* Marking a lead signed: owners and executives everywhere, market heads in their markets, supervisors for their own interns.
     Bed counts, matching and removing: owners everywhere, market heads in their markets. The database rules say the same */
  function head(x) { return A.admin() || (A.me.type === 'market' && !!(A.me.markets.all || A.me.markets[x.mk])); }
  function kid(x) { return Object.keys(A.people).filter(function (i) { var p = A.people[i]; return p.role === 'intern' && p.sup === A.me.pid && p.name === x.by; })[0] || ''; }
  function signs(x) { return head(x) || A.me.type === 'exec' || !!kid(x); }
  function intern(root, me) {
    var l = [];
    root.innerHTML = '<div class="rf-card"><h3>Your referrals<small>' + season().name + '</small></h3><div data-top></div></div><div class="rf-card" data-rows></div>';
    function draw() { var s = inSeason(l); root.querySelector('[data-top]').innerHTML = nums(s) + chart(s); root.querySelector('[data-rows]').innerHTML = !l.length ? '<p class="mut">Referrals you send in show up here.</p>' : '<div class="w"><table><thead><tr><th>Name</th><th>Sent</th><th>Beds</th><th>Status</th></tr></thead><tbody>' + l.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td>' + day(x.at) + '</td><td>' + (x.beds || esc(x.raw) || 'Unsure') + '</td><td' + (x.signed ? ' class="ok"' : '') + '>' + (x.signed ? 'Signed, ' + x.signed : 'Not yet') + '</td></tr>'; }).join('') + '</tbody></table></div><p class="mut" style="margin-top:10px">It says Signed once the lease is fully executed.</p>'; }
    draw(); db.ref('refin').orderByChild('by').equalTo(me.name).on('value', function (s) { l = rows(s.val()); draw(); }, function (e) { root.querySelector('[data-rows]').innerHTML = '<p class="mut">' + bad(e) + '</p>'; });
  }
  /* everyone but interns: the markets they can see come from A.refs(); only the reviewers get boxes to fill in */
  function staff(root) {
    var see = A.refs(), l = [], parts = {}, off = {}, who = ''; if (!see.length) { root.innerHTML = ''; return; }
    try { off = JSON.parse(localStorage.getItem('amicus_refoff') || '{}') || {}; } catch (e) { }
    var can = head;
    function draw() {
      if (root.contains(document.activeElement) && /INPUT|SELECT/.test(document.activeElement.tagName)) return;
      var P = A.taggable('all').filter(function (p) { return p.role === 'intern'; }), known = function (x) { return P.some(function (p) { return key(p.name) === key(x.by); }); };
      if (see.every(function (m) { return off[m[0]]; })) off = {};
      var on = see.filter(function (m) { return !off[m[0]]; }), all = inSeason(l), mine = all.filter(function (x) { return !off[x.mk]; }), names = {};
      P.forEach(function (p) { if (on.some(function (m) { return A.inMk(p, m[0]); })) names[key(p.name)] = p.name; }); mine.forEach(function (x) { if (key(x.by) && !names[key(x.by)]) names[key(x.by)] = x.by; });
      if (who && !names[who]) who = '';
      var s = mine.filter(function (x) { return !who || key(x.by) === who; }), big = function (a, b) { return sum(b.l, 'beds') - sum(a.l, 'beds') || b.l.length - a.l.length || a.n.localeCompare(b.n); };
      var GI = Object.keys(names).filter(function (k) { return !who || k === who; }).map(function (k) { return { n: names[k], l: s.filter(function (x) { return key(x.by) === k; }) }; }).sort(big), blank = s.filter(function (x) { return !key(x.by); }); if (blank.length) GI.push({ n: 'No name given', l: blank });
      var GM = on.map(function (m) { return { n: m[1], l: s.filter(function (x) { return x.mk === m[0]; }) }; }).sort(big), edit = s.some(can), sg = s.some(signs);
      root.innerHTML = '<div class="rf-f">' + (see.length > 1 ? '<div class="rf-ch" role="group" aria-label="Markets shown"><button type="button" data-rall aria-pressed="' + (on.length === see.length) + '">All</button>' + see.map(function (m) { return '<button type="button" data-rmk="' + m[0] + '" aria-pressed="' + (on.length < see.length && !off[m[0]]) + '">' + esc(m[1]) + '</button>'; }).join('') + '</div>' : '<b>' + esc(see[0][1]) + '</b>') + '<label>Intern<select data-rwho><option value="">Everyone</option>' + Object.keys(names).sort().map(function (k) { return '<option value="' + esc(k) + '"' + (k === who ? ' selected' : '') + '>' + esc(names[k]) + '</option>'; }).join('') + '</select></label></div>'
        + '<div class="rf-card"><h3>Beds from intern referrals<small>' + season().name + '</small></h3>' + nums(s) + chart(s) + '</div>'
        + '<div class="rf-2"><div class="rf-card"><h3>By intern</h3>' + (GI.length ? KEY + bars(GI) : '<p class="mut">No interns here yet.</p>') + '</div>' + (on.length > 1 ? '<div class="rf-card"><h3>By market</h3>' + KEY + bars(GM) + '</div>' : '') + '</div>'
        + '<div class="rf-card"><h3>Every referral</h3>' + (!s.length ? '<p class="mut">None yet.</p>' : '<div class="w"><table><thead><tr><th>Name</th><th class="tx">Intern</th><th>Beds</th><th class="tx">Status</th>' + (edit ? '<th></th>' : '') + '</tr></thead><tbody>' + s.map(function (x) {
          var i = esc(x.id), n = esc(x.name), c = can(x); return '<tr><td>' + n + '<small>' + day(x.at) + ' · ' + esc(mk(x.mk)) + (x.signedBy ? ' · Status by ' + esc(x.signedBy) : '') + '</small></td><td class="tx">' + (esc(x.by) || '<span class="mut">No name given</span>')
            + (c && !known(x) ? '<select data-by="' + i + '" aria-label="Intern who sent ' + n + '"><option value="">Match to an intern</option>' + P.filter(function (p) { return A.inMk(p, x.mk); }).map(function (p) { return '<option>' + esc(p.name) + '</option>'; }).join('') + '</select>' : '') + '</td>'
            + (c ? '<td><input type="number" min="0" max="40" value="' + (x.beds || '') + '" placeholder="?" data-b="' + i + '" aria-label="Beds, ' + n + '"></td>' : '<td>' + (x.beds || esc(x.raw) || 'Unsure') + '</td>')
            + '<td class="tx">' + (signs(x) ? '<select data-s="' + i + '" class="' + (x.signed ? 'sg' : '') + '" aria-label="Status, ' + n + '"><option value="0">Not signed</option><option value="1"' + (x.signed ? ' selected' : '') + '>Signed</option></select>' + (x.signed ? '<small>' + x.signed + (x.beds ? ' of ' + x.beds : '') + ' beds</small>' : '') : x.signed ? '<span class="ok">Signed</span><small>' + x.signed + (x.beds ? ' of ' + x.beds : '') + ' beds</small>' : 'Not signed') + '</td>'
            + (edit ? '<td>' + (c ? '<button type="button" class="x" data-rx="' + i + '" aria-label="Remove ' + n + '">Remove</button>' : '') + '</td>' : '') + '</tr>'; }).join('') + '</tbody></table></div>')
        + (sg && s.length ? '<p class="mut" style="margin-top:10px">Pick Signed once the lease is fully executed.</p>' : '') + (l.length > all.length ? '<p class="mut" style="margin-top:10px">' + (l.length - all.length) + ' from outside December to June not shown.</p>' : '') + '</div>';
    }
    root.addEventListener('change', function (e) {
      if ('rwho' in e.target.dataset) { who = e.target.value; e.target.blur(); draw(); root.querySelector('[data-rwho]').focus(); return; }
      var d = e.target.dataset, id = d.s || d.b || d.by; if (!id) return; var x = l.filter(function (y) { return y.id === id; })[0], u = {}, v = Math.max(0, parseInt(e.target.value, 10) || 0), say; e.target.blur(); if (!x) return;
      if (d.by) { if (!e.target.value) return; u.by = e.target.value; say = 'Matched to ' + u.by; }
      else if (d.b) { v = Math.min(40, v); u.beds = String(v); if ((x.signed || 0) > v) u.signed = v; say = v + ' beds'; }
      else {
        if (v) { v = prompt('Is the lease for ' + x.name + ' fully executed? If so, how many beds signed?', x.beds || ''); if (v === null) { draw(); return; } v = parseInt(v, 10) || 0; if (v < 1 || v > 40) { alert('Enter how many beds signed, from 1 to 40.'); draw(); return; } }
        else if (!confirm('Change ' + x.name + ' back to not signed?')) { draw(); return; }
        u.signed = v; u.signedAt = NOW; u.signedBy = A.me.name; if (v > x.beds) u.beds = String(v); if (!head(x) && A.me.type !== 'exec') u.sp = kid(x); say = v ? 'Signed, ' + v + ' bed' + (v === 1 ? '' : 's') : 'Back to not signed';
      }
      db.ref('refin/' + id).update(u).then(function () { A.log('Updated a referral', x.by, x.mk, say); draw(); }, function (y) { alert(bad(y)); draw(); });
    });
    root.addEventListener('click', function (e) {
      var m = e.target.closest('[data-rmk]'), a = e.target.closest('[data-rall]');
      if (m || a) { var k = m && m.dataset.rmk; if (a) off = {}; else if (!Object.keys(off).length) see.forEach(function (x) { if (x[0] !== k) off[x[0]] = 1; }); else if (off[k]) delete off[k]; else off[k] = 1; try { localStorage.setItem('amicus_refoff', JSON.stringify(off)); } catch (z) { } if (document.activeElement) document.activeElement.blur(); draw(); var f = root.querySelector(a ? '[data-rall]' : '[data-rmk="' + k + '"]'); if (f) f.focus(); return; }
      var b = e.target.closest('[data-rx]'); if (!b) return; var x = l.filter(function (y) { return y.id === b.dataset.rx; })[0]; if (x && confirm('Remove ' + x.name + ' from the tracker? It stays in Monday.')) db.ref('refin/' + x.id).remove().then(function () { A.log('Removed a referral', x.by, x.mk, x.name); }, function (y) { alert(bad(y)); });
    });
    function take(k, v) { parts[k] = v || {}; var o = {}; Object.keys(parts).forEach(function (p) { Object.assign(o, parts[p]); }); l = rows(o); draw(); }
    function no(e) { root.innerHTML = '<div class="rf-card"><p class="mut">' + (/permission/i.test(String(e && (e.code || e.message))) ? 'Referrals aren’t switched on yet. The new database rules still need to be published.' : 'Referrals didn’t load. Check your connection and reload.') + '</p></div>'; console.error('Referrals', e); }
    if (A.refsAll()) db.ref('refin').on('value', function (s) { take('all', s.val()); }, no); else see.forEach(function (m) { db.ref('refin').orderByChild('mk').equalTo(m[0]).on('value', function (s) { take(m[0], s.val()); }, no); });
    A.onPeople(draw); draw();
  }
  function mount(root) { A.ready.then(function (me) { root.classList.add('rf'); (me.role === 'intern' ? intern : staff)(root, me); }); }
  return { mount: mount };
})();
