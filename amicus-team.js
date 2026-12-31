/* "My work" (my.html), "People and access" (people.html) and "Activity" (activity.html) */
window.AmicusTeam = (function () {
  'use strict';
  var A = window.AMX, esc = A.esc, db = A.db, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function day(s) { var d = new Date(s + 'T12:00:00'); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function t12(t) { if (!t) return ''; var h = +t.slice(0, 2), m = t.slice(3, 5); return (h % 12 || 12) + (m === '00' ? '' : ':' + m) + (h < 12 ? 'am' : 'pm'); }
  function url(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  function mk(id) { return !id ? '' : id === 'all' ? 'All Portfolios' : (A.MARKETS.filter(function (m) { return m[0] === id; })[0] || ['', id])[1]; }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }
  function toast(m, bad) { document.querySelectorAll('.t-toast').forEach(function (x) { x.remove(); }); var t = el('<div class="t-toast' + (bad ? ' bad' : '') + '" role="status">' + esc(m) + '</div>'); document.body.appendChild(t); setTimeout(function () { t.remove(); }, bad ? 7000 : 3500); }
  function fail(what) { return function (e) { console.error(e); toast(what + ' Check your connection and try again.', true); }; }
  function dialog(h) { var d = el('<dialog class="t-dlg">' + h + '</dialog>'); document.body.appendChild(d); d.addEventListener('click', function (e) { if (e.target.closest('[data-x]')) d.close(); }); d.addEventListener('close', function () { d.remove(); }); d.showModal(); return d; }
  function init(n) { return '<i class="t-av">' + esc((n || '?').charAt(0).toUpperCase()) + '</i>'; }

  /* ================= My work ================= */
  function mountMy(root) {
    A.ready.then(function (me) {
      var tasks = {}, evs = {}, subs = {}, team = {}, tsubs = {}, today = iso(new Date()), boss = A.can('assign'), look = boss || A.can('seetasks'), refs = me.role === 'intern' || boss;
      var cals = A.MARKETS.filter(function (m) { return A.can('seecal', m[0]); });
      root.innerHTML = '<div class="w-grid"><div class="w-main"><h1>Hi ' + esc(me.name) + '</h1><p class="w-sub" data-sub></p><div data-req></div><section data-tasks aria-label="My tasks"><p class="t-mut">Loading…</p></section><section><h2>My events</h2><div data-events><p class="t-mut">Loading…</p></div></section></div>'
        + '<aside class="w-side"><div data-clock></div><section class="w-card"><h2>My calendar</h2><div data-mine></div>' + (cals.length ? '<p class="t-cals">' + cals.map(function (m) { return '<a href="' + esc(A.calHref(m[0])) + '">' + m[1] + ' calendar</a>'; }).join('') + '</p>' : '') + '</section></aside></div>'
        + (look ? '<section data-team class="aa dark"></section>' : '') + (refs ? '<section class="w-refs"><h2>Referrals</h2><div data-ref></div><div data-track></div></section>' : '');
      var $ = function (s) { return root.querySelector(s); };
      if (window.AmicusClock) { AmicusClock.mount($('[data-clock]')); AmicusClock.requests($('[data-req]')); }
      if (refs && window.AmicusRefs) AmicusRefs.mount($('[data-track]'));
      function due(t) { if (!t.due) return ''; var late = !t.done && t.due < today; return '<span class="' + (late ? 't-late' : '') + '">' + (late ? 'Overdue: ' : t.due === today ? 'Due today: ' : 'Due ') + day(t.due) + '</span>'; }
      function taskRow(t) {
        var X = window.AmicusAssign, or = X.origin(t), sub = [due(t), esc(mk(t.market)), t.byName ? 'From ' + esc(t.byName) : '', or].filter(Boolean).join(' · '), l = url(t.wlink), kit = X.kit(t) + X.eventLink(t), id = esc(t.id);
        return '<article class="w-task' + (t.done ? ' done' : '') + '"' + (/^#[0-9a-f]{6}$/i.test(t.color || '') ? ' style="border-left:4px solid ' + t.color + '"' : '') + '><label><input type="checkbox" data-done="' + id + '"' + (t.done ? ' checked' : '') + '><span>' + (t.cat ? '<em class="w-cat">' + esc((t.icon ? t.icon + ' ' : '') + t.cat) + '</em>' : '') + '<strong>' + esc(t.title) + '</strong><small>' + sub + '</small></span></label><div class="w-body">' + (t.notes ? '<p>' + esc(t.notes) + '</p>' : '') + (kit ? '<div class="w-acts">' + kit + '</div>' : '')
          + '<div class="w-in"><label for="wl_' + id + '">🔗 Link</label><input type="url" id="wl_' + id + '" data-wl="' + id + '" maxlength="2000" placeholder="Paste link…" value="' + esc(t.wlink) + '">' + (l ? '<a target="_blank" rel="noopener" href="' + esc(l) + '">Open ↗</a>' : '<span></span>') + '<label for="wn_' + id + '">Notes</label><textarea id="wn_' + id + '" data-wn="' + id + '" rows="1" maxlength="3000" placeholder="Add a note…">' + esc(t.wnote) + '</textarea></div></div></article>';
      }
      function order(o) { return Object.keys(o || {}).map(function (k) { return Object.assign({ id: k }, o[k]); }).filter(function (t) { return t.title; }).sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.due || '9').localeCompare(b.due || '9') || (a.created || 0) - (b.created || 0); }); }
      /* --- a small calendar of just their own things, and ways to copy them into their own calendar app --- */
      var mon = today.slice(0, 7), sel = today;
      function hrs(e) { var s = (e.staff || {})[me.pid] || {}, sh = e.shifts || []; return [1, 2, 3].filter(function (k) { return s.on && s.on['s' + k] && sh[k - 1]; }).map(function (k) { return sh[k - 1]; }); }
      function mineAll() {
        var out = [];
        Object.keys(evs).forEach(function (k) { var e = evs[k]; if (!e || !e.title || e.deleted) return; var r = ((e.staff || {})[me.pid] || {}).role, w = hrs(e), base = { kind: 'ev', key: k, title: e.title, start: e.start, end: e.end || e.start, loc: e.location || '', note: [r ? 'You: ' + r : '', e.notes || '', url(e.toolkit) ? 'Toolkit: ' + url(e.toolkit) : '', url(e.media) ? 'Media: ' + url(e.media) : ''].filter(Boolean).join('\n'), mk: k.split('|')[0] };
          if (w.length) w.forEach(function (x, i) { out.push(Object.assign({}, base, { id: k + '-' + i, from: x.from, to: x.to, end: base.start })); }); else out.push(Object.assign(base, { id: k, from: e.allDay ? '' : e.startTime || '', to: e.allDay ? '' : e.endTime || '' })); });
        order(tasks).forEach(function (t) { if (t.due) out.push({ kind: 'task', id: 'task-' + t.id, title: t.title, start: t.due, end: t.due, from: '', to: '', loc: '', note: [t.notes, url(t.link)].filter(Boolean).join('\n'), mk: t.market, done: t.done }); });
        return out.sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : (a.from || '') < (b.from || '') ? -1 : 1; });
      }
      function next(d) { var x = new Date(d + 'T12:00:00'); x.setDate(x.getDate() + 1); return iso(x); }
      function span(x) { var c = function (v) { return v.replace(/[-:]/g, ''); }; if (!x.from) return [c(x.start), c(next(x.end))]; var to = x.to; if (!to) { var h = +x.from.slice(0, 2) + 1; to = h > 23 ? '23:59' : ('0' + h).slice(-2) + x.from.slice(2); } return [c(x.start) + 'T' + c(x.from) + '00', c(x.end) + 'T' + c(to) + '00']; }
      function google(x) { return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(x.title) + '&dates=' + span(x).join('/') + '&details=' + encodeURIComponent(x.note) + '&location=' + encodeURIComponent(x.loc); }
      function icsText(l) {
        function c(v) { return String(v || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
        function fold(v) { var o = '', b = 0; Array.from(v).forEach(function (ch) { var n = new TextEncoder().encode(ch).length; if (b + n > 73) { o += '\r\n '; b = 1; } o += ch; b += n; }); return o; }
        var st = new Date().toISOString().replace(/[-:]|\.\d+/g, ''), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Amicus Properties//My work//EN'];
        l.forEach(function (x) { var s = span(x), v = x.from ? ':' : ';VALUE=DATE:'; L.push('BEGIN:VEVENT', 'UID:' + (x.id + '-' + me.pid).replace(/[^\w.-]/g, '-') + '@amicus-properties.com', 'DTSTAMP:' + st, 'DTSTART' + v + s[0], 'DTEND' + v + s[1], 'SUMMARY:' + c((x.kind === 'task' ? 'Task: ' : '') + x.title)); if (x.loc) L.push('LOCATION:' + c(x.loc)); if (x.note) L.push('DESCRIPTION:' + c(x.note)); L.push('END:VEVENT'); });
        return L.concat('END:VCALENDAR').map(fold).join('\r\n') + '\r\n';
      }
      function drawMine() {
        var host = $('[data-mine]'); if (!host) return; var all = mineAll(), y = +mon.slice(0, 4), m = +mon.slice(5) - 1, first = new Date(y, m, 1, 12), n = new Date(y, m + 1, 0).getDate(), cells = '', LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        for (var i = 0; i < first.getDay(); i++) cells += '<span></span>';
        for (var d = 1; d <= n; d++) { var k = mon + '-' + ('0' + d).slice(-2), on = all.filter(function (x) { return x.start <= k && x.end >= k; }), ev = on.some(function (x) { return x.kind === 'ev'; }), ts = on.filter(function (x) { return x.kind === 'task'; }); cells += '<button type="button" data-day="' + k + '" class="' + (k === today ? 'now' : '') + '" aria-pressed="' + (k === sel) + '" aria-label="' + day(k) + (on.length ? ', ' + on.length + (on.length === 1 ? ' item' : ' items') : '') + '">' + d + '<i>' + (ev ? '<b class="e"></b>' : '') + (ts.length ? '<b class="' + (ts.every(function (x) { return x.done; }) ? 'd' : 't') + '"></b>' : '') + '</i></button>'; }
        var picked = all.filter(function (x) { return x.start <= sel && x.end >= sel; }), up = all.filter(function (x) { return x.end >= today && !x.done; });
        host.innerHTML = '<div class="t-cal"><div class="t-calbox"><div class="t-calnav"><button type="button" data-mo="-1" aria-label="Previous month">‹</button><strong aria-live="polite">' + LONG[m] + ' ' + y + '</strong><button type="button" data-mo="1" aria-label="Next month">›</button></div><div class="t-days">' + ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(function (x) { return '<small>' + x + '</small>'; }).join('') + cells + '</div><p class="t-key"><b class="e"></b>Event <b class="t"></b>Task <b class="d"></b>Task done</p></div>'
          + '<div><h3>' + day(sel) + '</h3>' + (picked.length ? picked.map(function (x) { return '<div class="t-task' + (x.done ? ' done' : '') + '"><div><strong>' + esc(x.title) + '</strong><small>' + [x.kind === 'task' ? 'Task' : 'Event', x.from ? t12(x.from) + (x.to ? '–' + t12(x.to) : '') : '', esc(mk(x.mk)), esc(x.loc)].filter(Boolean).join(' · ') + '</small></div>' + (x.done ? '' : '<a class="t-link" target="_blank" rel="noopener" href="' + esc(google(x)) + '">Add to Google</a>') + '</div>'; }).join('') : '<p class="t-mut">Nothing of yours this day.</p>')
          + '<div class="t-sync"><button type="button" class="t-btn" data-ics' + (up.length ? '' : ' disabled') + '>Add everything to my calendar</button><p class="t-mut">Downloads a file. Open it for Apple Calendar or Outlook. For Google, use Settings, then Import.</p></div></div></div>';
      }
      /* don't redraw over something they're typing; catch up once they leave the box */
      var later = false, hold = false; function typing() { var a = document.activeElement; return !!a && a.matches && a.matches('[data-wl],[data-wn]') && root.contains(a); }
      root.addEventListener('focusout', function () { setTimeout(function () { if (later && !hold && !typing()) { later = false; drawTasks(); } }, 0); });
      function drawTasks() {
        if (hold || typing()) { later = true; return; }
        var l = order(tasks), wk = Date.now() - 7 * 864e5, open = l.filter(function (t) { return !t.done; }), done = l.filter(function (t) { return t.done; }), fresh = done.filter(function (t) { return (t.doneAt || 0) >= wk; }), old = done.filter(function (t) { return (t.doneAt || 0) < wk; });
        var d0 = new Date(today + 'T12:00:00'); d0.setDate(d0.getDate() + (7 - d0.getDay()) % 7); var sun = iso(d0), G = [['Overdue', function (t) { return t.due && t.due < today; }], ['Today', function (t) { return t.due === today; }], ['This week', function (t) { return t.due > today && t.due <= sun; }], ['Later', function (t) { return t.due > sun; }], ['No due date', function (t) { return !t.due; }]];
        $('[data-tasks]').innerHTML = '<h2>My tasks' + (l.length ? ' <small>' + open.length + ' to do</small>' : '') + '</h2>' + (!open.length ? '<p class="' + (fresh.length ? 't-all' : 't-mut') + '">' + (fresh.length ? 'All done. Nice work!' : 'Nothing to do right now.') + '</p>' : G.map(function (g) { var x = open.filter(g[1]); return x.length ? '<h3 class="w-g' + (g[0] === 'Overdue' ? ' late' : '') + '">' + g[0] + ' <small>' + x.length + '</small></h3>' + x.map(taskRow).join('') : ''; }).join(''))
          + (fresh.length ? '<h3 class="w-g">Done this week <small>' + fresh.length + '</small></h3>' + fresh.map(taskRow).join('') : '') + (old.length ? '<details><summary>Finished earlier (' + old.length + ')</summary>' + old.map(taskRow).join('') + '</details>' : '');
        var od = open.filter(function (t) { return t.due && t.due < today; }).length, td = open.filter(function (t) { return t.due === today; }).length; $('[data-sub]').textContent = !open.length ? 'You’re caught up.' : [td ? td + ' due today' : '', od ? od + ' overdue' : ''].filter(Boolean).join(', ') || 'Nothing due today.';
        drawMine(); window.AmicusAssign.party('mine', open.length + fresh.length, fresh.length);
      }
      var openMore = {};
      function drawEvents() {
        drawMine();
        var l = Object.keys(evs).map(function (k) { return evs[k] && Object.assign({ mk: k.split('|')[0] }, evs[k]); }).filter(function (e) { return e && e.title && !e.deleted; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });
        var up = l.filter(function (e) { return (e.end || e.start) >= today; }), old = l.filter(function (e) { return (e.end || e.start) < today; }).reverse();
        /* their own time goes on top; under it, who works each shift */
        function clock(x) { return t12(x.from) + '–' + t12(x.to); }
        function where(e, dates) {
          var st = e.staff || {}, w = hrs(e), role = (st[me.pid] || {}).role, whole = !e.allDay && e.startTime ? t12(e.startTime) + (e.endTime ? '–' + t12(e.endTime) : '') : '';
          return '<p class="t-when"><b>' + day(e.start) + (e.end && e.end !== e.start ? ' to ' + day(e.end) : '') + '</b><span>' + (w.length ? 'You: ' + w.map(clock).join(' and ') : whole || 'All day') + '</span>' + (role ? '<em>' + esc(role) + '</em>' : '') + '<small>' + esc(mk(e.mk)) + '</small></p>';
        }
        function shifts(e) {
          var st = e.staff || {}, sh = (e.shifts || []).filter(Boolean), l = Object.keys(e.people || {}).filter(A.name).sort(function (a, b) { return (a === me.pid ? 0 : 1) - (b === me.pid ? 0 : 1) || A.name(a).localeCompare(A.name(b)); }), on = function (i, k) { return st[i] && st[i].on && st[i].on['s' + k] && sh[k - 1]; };
          var who = function (x) { return x.length ? x.map(function (i) { return (i === me.pid ? '<b>You</b>' : esc(A.name(i))) + (st[i] && st[i].role ? ' (' + esc(st[i].role) + ')' : ''); }).join(', ') : '<span class="t-mut">No one yet</span>'; };
          var row = function (h, sub, x, mine) { return '<div class="' + (mine ? 'me' : '') + '"><dt>' + h + (sub ? '<small>' + sub + '</small>' : '') + '</dt><dd>' + who(x) + '</dd></div>'; };
          if (!sh.length) return l.length ? '<dl class="t-shifts">' + row('Working', '', l, false) + '</dl>' : '';
          var none = l.filter(function (i) { return ![1, 2, 3].some(function (k) { return on(i, k); }); });
          return '<dl class="t-shifts">' + sh.map(function (x, n) { return row('Shift ' + (n + 1), clock(x), l.filter(function (i) { return on(i, n + 1); }), !!on(me.pid, n + 1)); }).join('') + (none.length ? row('No shift picked', '', none, none.indexOf(me.pid) > -1) : '') + '</dl>' + (!e.allDay && e.startTime ? '<p class="t-mut">The whole event runs ' + t12(e.startTime) + (e.endTime ? '–' + t12(e.endTime) : '') + '.</p>' : '');
        }
        function card(e) {
          var tk = url(e.toolkit), md = url(e.media), ph = url(e.photos), a = function (u, n) { return u ? '<a class="t-btn" target="_blank" rel="noopener" href="' + esc(u) + '">' + n + '</a>' : ''; }, links = a(tk, 'Toolkit') + a(md, 'Media') + a(ph, 'Event photos');
          return '<article class="t-ev">' + where(e) + '<strong>' + esc(e.title) + '</strong>' + (e.location ? '<p>📍 ' + esc(e.location) + '</p>' : '') + (e.notes ? '<p>' + esc(e.notes) + '</p>' : '') + shifts(e) + (links ? '<div class="w-acts">' + links + '</div>' : '')
            + (e.more && e.more.length ? '<details data-more="' + esc(e.mk + e.series) + '"' + (openMore[e.mk + e.series] ? ' open' : '') + '><summary>' + e.more.length + ' more date' + (e.more.length > 1 ? 's' : '') + ' like this</summary>' + e.more.map(function (x) { return '<div class="t-again">' + where(x) + (x.title !== e.title ? '<strong>' + esc(x.title) + '</strong>' : '') + (x.location !== e.location && x.location ? '<p>📍 ' + esc(x.location) + '</p>' : '') + shifts(x) + '</div>'; }).join('') + '</details>' : '') + '</article>';
        }
        /* a repeating event is one card for the next date, with the later dates folded inside */
        var first = {}; up = up.filter(function (e) { if (!e.series) return true; var k = e.mk + e.series; if (first[k]) { first[k].more.push(e); return false; } e.more = []; first[k] = e; return true; });
        $('[data-events]').innerHTML = (up.length ? up.map(card).join('') : '<p class="t-mut">You’re not on any upcoming events.</p>') + (old.length ? '<details><summary>Past events (' + old.length + ')</summary>' + old.map(card).join('') + '</details>' : '');
        root.querySelectorAll('[data-more]').forEach(function (d) { d.ontoggle = function () { openMore[d.dataset.more] = d.open; }; });
      }
      db.ref('tasks/' + me.pid).on('value', function (s) { tasks = s.val() || {}; drawTasks(); }, fail('Your tasks didn’t load.'));
      db.ref('tagged/' + me.pid).on('value', function (s) {
        var v = s.val() || {}, want = {}; Object.keys(v).forEach(function (m) { Object.keys(v[m] || {}).forEach(function (i) { want[m + '|' + i] = 1; }); });
        Object.keys(subs).forEach(function (k) { if (!want[k]) { subs[k].off(); delete subs[k]; delete evs[k]; } });
        Object.keys(want).forEach(function (k) { if (subs[k]) return; var r = subs[k] = db.ref('portfolios/calendar-' + k.split('|')[0] + '/events/' + k.slice(k.indexOf('|') + 1)); r.on('value', function (q) { evs[k] = q.val(); drawEvents(); }, function () { delete evs[k]; delete subs[k]; drawEvents(); }); });
        drawEvents();
      }, fail('Your events didn’t load.'));
      root.addEventListener('change', function (e) {
        var d = e.target.dataset, wid = d.wl || d.wn;
        if (wid) { var o = Object.assign({ id: wid }, tasks[wid]), v = e.target.value.trim(), q = d.wl ? { wlink: url(v) } : { wnote: v }; if (d.wl && v && !q.wlink) { toast('Links start with https://. Copy the whole link and paste it again.', true); return; } hold = true; setTimeout(function () { hold = false; if (later && !typing()) { later = false; drawTasks(); } }, 300); window.AmicusAssign.setOwn(me.pid, o, q).then(function () { var w = A.diff(d.wl ? { wlink: 'Link' } : { wnote: 'Notes' }, o, q); if (w) A.log('Added to task', o.title, o.market, w); toast('Saved'); }, fail('That didn’t save.')); return; }
        if (d.done) { var u = { done: e.target.checked, doneAt: e.target.checked ? Date.now() : null }; window.AmicusAssign.setDone(me.pid, d.done, tasks[d.done], u.done).then(function () { A.log(u.done ? 'Finished task' : 'Reopened task', (tasks[d.done] || {}).title, (tasks[d.done] || {}).market); }).catch(fail('That didn’t save.')); }
      });

      /* --- assigning --- */
      function canTask(p) { if (p.role === 'none') return false; if (me.role === 'admin') return true; return p.role === 'intern' && A.MARKETS.some(function (m) { return (A.can('assign', m[0]) || A.can('seetasks', m[0])) && A.inMk(p, m[0]); }); }
      function crew() { return A.taggable('all').filter(canTask); }
      var port = ''; try { port = localStorage.getItem('amicus_teammk') || ''; } catch (e) { } if (!A.MARKETS.some(function (m) { return m[0] === port; })) port = '';
      function drawTeam() {
        if (!look) return; var X = window.AmicusAssign, pick = X.allInt(); if (!pick) port = ''; var c = crew(), give = c.filter(function (p) { return markets(p).length; }), rows = c.filter(function (p) { return p.id !== me.pid; }).map(function (p) { return [p, order(team[p.id]).filter(function (t) { return (!port || t.market === port) && X.vis(Object.assign({}, t, { pid: p.id })); })]; });
        rows.forEach(function (x) { X.party('team-' + x[0].id, x[1].length, x[1].filter(function (t) { return t.done; }).length); });
        $('[data-team]').innerHTML = '<div class="aa-box" style="max-width:none"><div class="aa-head"><h2>' + (X.allInt() ? 'Tasks for the team' : 'Tasks you assigned') + '</h2>' + (give.length ? '<button type="button" class="aa-btn" data-new>Assign a task</button>' : '') + '</div>' + (pick ? '<label class="t-port">Portfolio<select data-port><option value="">All portfolios</option>' + A.MARKETS.map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === port ? ' selected' : '') + '>' + m[1] + '</option>'; }).join('') + '</select></label>' : '') + X.chips(port) + (rows.some(function (x) { return x[1].length; }) ? rows.map(function (x) { var l = x[1], n = l.filter(function (t) { return t.done; }).length; return !l.length ? '' : '<h4 class="aa-who">' + esc(x[0].name) + '<small>' + (l.length - n) + ' open, ' + n + ' done</small></h4>' + l.filter(function (t) { return !t.done || (t.doneAt || 0) > Date.now() - 7 * 864e5; }).map(function (t) { return X.row(t.market, Object.assign({}, t, { pid: x[0].id }), true, true); }).join(''); }).join('') : '<p class="aa-mut">' + (port ? 'Nothing assigned in ' + esc(mk(port)) + '.' : c.length ? 'Nothing assigned.' : me.role === 'admin' ? 'Add people first, then you can assign them tasks.' : 'No interns in your market yet. Jake or Courtney can add them.') + '</p>') + '</div>';
      }
      function watch() { crew().forEach(function (p) { if (tsubs[p.id]) return; tsubs[p.id] = 1; db.ref('tasks/' + p.id).on('value', function (s) { team[p.id] = s.val(); drawTeam(); }, function (e) { console.error(e); }); }); drawTeam(); }
      if (look) { A.onPeople(watch); watch(); window.AmicusAssign.onChange(drawTeam); }
      function markets(p) { return A.MARKETS.filter(function (m) { return A.can('assign', m[0]) && A.inMk(p, m[0]); }); }
      function taskForm(pid, t) { window.AmicusAssign.form(t ? { pid: pid, task: t } : {}); }
      root.addEventListener('change', function (e) { if (!('port' in e.target.dataset)) return; port = e.target.value; try { localStorage.setItem('amicus_teammk', port); } catch (x) { } drawTeam(); root.querySelector('[data-port]').focus(); });
      root.addEventListener('change', function (e) { var k = e.target.dataset.aaDone; if (!k) return; var q = k.split('|'), y = e.target.checked, tt = (team[q[0]] || {})[q[1]] || {}; window.AmicusAssign.setDone(q[0], q[1], tt, y).then(function () { A.log(y ? 'Finished task' : 'Reopened task', tt.title, tt.market, 'For ' + A.name(q[0])); }, function (x) { e.target.checked = !y; fail('That didn’t save.')(x); }); });
      root.addEventListener('click', function (e) { var b = e.target.closest('[data-aa-edit]'), dy = e.target.closest('[data-day]'), mo = e.target.closest('[data-mo]'); if (dy) { sel = dy.dataset.day; drawMine(); var f0 = root.querySelector('[data-day="' + sel + '"]'); if (f0) f0.focus(); return; } if (mo) { var q0 = new Date(+mon.slice(0, 4), +mon.slice(5) - 1 + +mo.dataset.mo, 1, 12); mon = iso(q0).slice(0, 7); drawMine(); root.querySelector('[data-mo="' + mo.dataset.mo + '"]').focus(); return; } if (e.target.closest('[data-ics]')) { var up = mineAll().filter(function (x) { return x.end >= today && !x.done; }), a0 = document.createElement('a'); a0.href = URL.createObjectURL(new Blob([icsText(up)], { type: 'text/calendar;charset=utf-8' })); a0.download = 'Amicus my work.ics'; document.body.appendChild(a0); a0.click(); a0.remove(); setTimeout(function () { URL.revokeObjectURL(a0.href); }, 30000); return; } if (e.target.closest('[data-new]')) taskForm(); else if (b) { var p = b.dataset.aaEdit.split('|'); taskForm(p[0], Object.assign({ id: p[1] }, team[p[0]][p[1]])); } });

      /* --- referrals: a Monday form shown in the page; Monday sends the name and beds back to the tracker under it --- */
      function monday(v) { v = String(v || ''); var m = v.match(/src=["']([^"']+)["']/); v = (m ? m[1] : v).trim().replace(/&amp;/g, '&'); try { var u = new URL(v); if (u.protocol !== 'https:' || !/(^|\.)monday\.com$|^wkf\.ms$/.test(u.hostname)) return ''; if (u.hostname === 'forms.monday.com' && /^\/forms\/(?!embed\/)/.test(u.pathname)) u.pathname = u.pathname.replace('/forms/', '/forms/embed/'); return u.href; } catch (e) { return ''; } }
      var forms = {}, refMk = '', shown = null;
      var myMk = A.MARKETS.filter(function (m) { return me.role === 'intern' ? A.inMk(me, m[0]) : A.can('assign', m[0]); });
      /* opens the form with the person's name already in it (the Monday question that listens for "intern") */
      function named(u) { try { var x = new URL(u); x.searchParams.set('intern', me.name); return x.href; } catch (e) { return u; } }
      function drawRef() {
        var has = myMk.filter(function (m) { return forms[m[0]]; }); if (!has.some(function (m) { return m[0] === refMk; })) refMk = has.length ? has[0][0] : '';
        var src = refMk ? named(forms[refMk]) : '', key = src + '|' + has.map(function (m) { return m[0]; }).join(); if (key === shown) return; shown = key; /* don't reload a half-filled form */
        $('[data-refform]').innerHTML = (has.length > 1 ? '<label class="t-pick">Market<select data-refmk>' + has.map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === refMk ? ' selected' : '') + '>' + m[1] + '</option>'; }).join('') + '</select></label>' : '')
          + (src ? '<div class="t-fbox' + (refMk === 'binghamton' ? ' short' : '') + '"><div class="t-fbar"><b>' + esc(mk(refMk)) + ' referral form</b><button type="button" class="t-btn" data-full>Full screen</button></div><iframe class="t-form" title="' + esc(mk(refMk)) + ' referral form" src="' + esc(src) + '"></iframe></div>' : '<div class="t-ph"><strong>Referral form coming soon</strong><p>You’ll be able to send in referrals right here.</p></div>');
      }
      if (!refs) return;
      $('[data-ref]').innerHTML = '<div data-refform></div>' + (A.admin() ? '<details><summary>Set up each market’s form</summary><form data-form>' + A.MARKETS.map(function (m) { return '<label class="t-reflink">' + m[1] + '<input name="f_' + m[0] + '" placeholder="Monday form link"></label>'; }).join('') + '<button class="t-btn pri">Save forms</button></form></details>' : '');
      /* full screen covers the page without reloading the form, so nothing typed is lost */
      function full(y) { var b = $('.t-fbox'); if (!b) return; b.classList.toggle('full', y); document.documentElement.style.overflow = y ? 'hidden' : ''; var k = b.querySelector('[data-full]'); k.textContent = y ? 'Close full screen' : 'Full screen'; k.focus(); }
      $('[data-ref]').addEventListener('click', function (e) { if (e.target.closest('[data-full]')) full(!$('.t-fbox').classList.contains('full')); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.t-fbox.full')) full(false); });
      $('[data-ref]').addEventListener('change', function (e) { if (e.target.dataset.refmk !== undefined) { refMk = e.target.value; drawRef(); } });
      var f = $('[data-form]');
      if (f) f.onsubmit = function (e) {
        e.preventDefault(); var up = {}, ch = [], bad = '';
        A.MARKETS.forEach(function (m) { var v = f['f_' + m[0]].value.trim(), u = monday(v); if (v && !u) bad = bad || m[1]; if ((u || '') !== (forms[m[0]] || '')) ch.push(m[1]); up[m[0]] = u || null; });
        if (bad) { toast('The ' + bad + ' link isn’t a Monday form link. Copy it from the form’s Share menu in Monday.', true); return; }
        if (!ch.length) { toast('Nothing to change'); return; }
        db.ref('settings/referralForms').set(up).then(function () { A.log('Set the referral form', ch.join(', ')); toast('Referral forms saved'); }, fail('The form links didn’t save.'));
      };
      drawRef();
      /* a link like my.html#forms=lehigh.abc,binghamton.def fills the boxes in; an admin still has to press Save */
      var hf = f && location.hash.match(/^#forms=([\w.,-]+)$/); if (hf) { history.replaceState(null, '', location.pathname); root.querySelector('[data-ref] details').open = true; }
      db.ref('settings/referralForms').on('value', function (s) { var v = s.val() || {}; forms = {}; A.MARKETS.forEach(function (m) { forms[m[0]] = monday(v[m[0]]); if (f && document.activeElement !== f['f_' + m[0]]) f['f_' + m[0]].value = forms[m[0]].replace('/forms/embed/', '/forms/'); }); drawRef(); if (hf) { hf[1].split(',').forEach(function (x) { var q = x.split('.'); if (f['f_' + q[0]] && /^[a-f0-9]{20,}$/.test(q[1] || '')) f['f_' + q[0]].value = 'https://forms.monday.com/forms/' + q[1] + '?r=use1'; }); hf = null; f.scrollIntoView({ block: 'center' }); f.querySelector('.pri').focus(); toast('Form links are filled in. Press Save forms.'); } }, function (e) { console.error(e); });
    });
  }

  /* ================= People and access (master admins) ================= */
  var PERMS = [['seecal', 'See the calendar'], ['seeweek', 'See checklists and progress'], ['cal', 'Change the calendar'], ['check', 'Check off daily tasks'], ['assign', 'Assign tasks to interns'], ['seetasks', 'See everyone’s assignments'], ['daily', 'Change the daily tabs']];
  var TYPES = [['admin', 'Owner', 'Everything, in every market, plus people and activity.', PERMS.map(function (p) { return p[0]; })], ['market', 'Market admin', 'Sees their markets, changes the calendar, checks off tasks, assigns interns.', ['seecal', 'seeweek', 'cal', 'check', 'assign']], ['exec', 'Executive viewer', 'Sees checklists, progress and calendars. Changes nothing.', ['seecal', 'seeweek']], ['calview', 'Calendar viewer', 'Sees the calendar only. Changes nothing.', ['seecal']], ['intern', 'Intern', 'Sees their own tasks and events. Checks off their tasks and adds their own link or notes. Can’t change events or tasks.', []], ['none', 'Name only', 'Can be put on events. No login.', []]];
  function roleOf(type) { return type === 'admin' || type === 'intern' || type === 'none' ? type : 'member'; }
  function list(s) { return !s ? '' : s.all ? 'all markets' : A.MARKETS.filter(function (m) { return s[m[0]]; }).map(function (m) { return m[1]; }).join(', '); }
  function summary(p) { if (p.role === 'admin') return 'Everything'; return PERMS.map(function (x) { var l = A.viewer(p) && A.edits(x[0]) ? '' : list(p.perms && p.perms[x[0]]); return l ? x[1] + ': ' + l : ''; }).filter(Boolean).join('; '); }
  function mountPeople(root) {
    A.ready.then(function (me) {
      if (!A.admin()) return; var logins = {}, loaded = false, saved = {}, changed = {}, open = {}, PW = 'portfolios/jake-passwords/';
      root.innerHTML = '<div class="t-head"><h1>People and access</h1><div class="t-row"><button class="t-btn" data-import>Import a list</button><button class="t-btn" data-roles>Edit roles</button><button class="t-btn pri" data-add>Add a person</button></div></div><input type="file" accept=".json,application/json" hidden data-file><div data-imp></div><div data-list><p class="t-mut">Loading…</p></div>';
      /* Passwords you or Courtney set are kept where only master admins can read them. One a person picks is kept there too; the screen where they pick it tells them so. */
      function chosen(p) { var s = saved[p.id]; return !!s && ((s.fresh && !p.newpw) || (changed[p.id] || 0) > (s.at || 0) + (s.own ? 60000 : 0)); }
      function pwLine(p) {
        if (p.role === 'none') return ''; if (p.id === 'jake') return '<small>Password: set by email link</small>'; var s = saved[p.id];
        if (chosen(p) || !s || !s.pw) return p.newpw ? '<small>Password: waiting. They pick a new one next time they open the site, and it shows here.</small>' : '<small>Password: not saved yet. It shows here next time they sign in. <button type="button" class="t-show" data-ask="' + p.id + '" aria-label="Have ' + esc(p.name) + ' pick a new password">Have them pick a new one now</button></small>';
        return '<small>Password: ' + (open[p.id] ? '<code class="t-pw">' + esc(s.pw) + '</code>' : '••••••••') + ' <button type="button" class="t-show" data-show="' + p.id + '" aria-label="' + (open[p.id] ? 'Hide' : 'Show') + ' ' + esc(p.name) + '’s password">' + (open[p.id] ? 'Hide' : 'Show') + '</button>' + (p.newpw ? ' · works once, then they pick their own' : s.signin ? ' · what they last signed in with' : s.own ? ' · they chose this one' : '') + '</small>';
      }
      var gopen = {};
      function personRow(p) { return '<div class="t-task">' + init(p.name) + '<div><strong>' + esc(p.name) + '</strong><small>' + esc((A.title(p) ? A.title(p) + ' · ' : '') + (p.role === 'admin' ? 'All markets' : list(p.markets) || 'No market') + (p.role === 'intern' ? ' · Supervisor: ' + (A.name(p.sup) || 'not picked') : '')) + '</small>' + (p.role === 'admin' ? '' : '<small>' + esc(summary(p)) + '</small>') + pwLine(p) + '</div><button class="t-btn" data-p="' + p.id + '">Edit</button></div>'; }
      function draw() {
        if (!loaded) return; var l = A.taggable('all');
        root.querySelector('[data-list]').innerHTML = TYPES.map(function (r) { var g = l.filter(function (p) { return (p.type || p.role) === r[0]; }), G = r[0] === 'intern' ? A.groups(g) : { one: g, groups: [] }; return g.length ? '<h2>' + r[1] + '</h2>' + G.one.map(personRow).join('') + G.groups.map(function (x) { return '<details class="t-grp" data-g="' + esc(x.k) + '"' + (gopen[x.k] ? ' open' : '') + '><summary>' + esc(x.n) + ' (' + x.l.length + ')</summary>' + x.l.map(personRow).join('') + '</details>'; }).join('') : ''; }).join('');
        root.querySelectorAll('[data-g]').forEach(function (d) { d.ontoggle = function () { gopen[d.dataset.g] = d.open; }; });
      }
      /* roles: what each person does on the team, and what people can be on an event */
      function rolesForm() {
        var P = A.taggable('all'), T = {}, E = A.eventRoles.map(function (n) { return { was: n, n: n }; }), R = [], n0 = 0;
        P.forEach(function (p) { var k = A.title(p); if (!k) return; var x = R.filter(function (y) { return y.n.toLowerCase() === k.toLowerCase(); })[0]; if (!x) R.push(x = { n: k, on: {} }); x.on[p.id] = 1; }); R.sort(function (a, b) { return a.n.localeCompare(b.n); });
        var d = dialog('<form><h2>Edit roles</h2><h3>Team roles</h3><p class="t-mut">Interns who share a role are grouped into one button.</p><div data-tr></div><button type="button" class="t-btn" data-tadd>Add a team role</button><h3>Event roles</h3><p class="t-mut">The choices for each person in Event Staffing, in order. Renaming one also changes it on events that use it.</p><div data-er></div><button type="button" class="t-btn" data-eadd>Add an event role</button><p class="t-err" role="alert"></p><div class="t-act"><span></span><button type="button" class="t-btn" data-x>Cancel</button><button class="t-btn pri" data-save>Save</button></div></form>'), f = d.querySelector('form'), er = d.querySelector('.t-err');
        function tr() { f.querySelector('[data-tr]').innerHTML = R.map(function (x, i) { var c = Object.keys(x.on).length; return '<div class="t-role"><div><input data-tn="' + i + '" maxlength="30" aria-label="Team role name" placeholder="Role, like Marketing" value="' + esc(x.n) + '"><button type="button" class="t-btn" data-tx="' + i + '" aria-label="Remove ' + esc(x.n || 'role') + '">Remove</button></div><details data-td="' + i + '"' + (x.open ? ' open' : '') + '><summary>' + (c ? P.filter(function (p) { return x.on[p.id]; }).map(function (p) { return esc(p.name); }).join(', ') : 'Pick who has this role') + '</summary><div class="t-pick">' + P.map(function (p) { return '<label class="t-ck"><input type="checkbox" data-tp="' + i + '" value="' + esc(p.id) + '"' + (x.on[p.id] ? ' checked' : '') + '> ' + esc(p.name) + '</label>'; }).join('') + '</div></details></div>'; }).join('') || '<p class="t-mut">None yet.</p>'; f.querySelectorAll('[data-td]').forEach(function (x) { x.ontoggle = function () { R[+x.dataset.td].open = x.open; }; }); }
        function ev() { f.querySelector('[data-er]').innerHTML = E.map(function (x, i) { return '<div class="t-role"><div><input data-en="' + i + '" maxlength="30" aria-label="Event role name" placeholder="Role, like Photographer" value="' + esc(x.n) + '"><button type="button" class="t-btn" data-eu="' + i + '" aria-label="Move ' + esc(x.n || 'role') + ' up"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="t-btn" data-ex="' + i + '" aria-label="Remove ' + esc(x.n || 'role') + '">Remove</button></div></div>'; }).join(''); }
        tr(); ev();
        f.addEventListener('input', function (e) { var q = e.target.dataset; if (q.tn) R[+q.tn].n = e.target.value; if (q.en) E[+q.en].n = e.target.value; });
        /* one role each: ticking someone here takes them out of the others */
        f.addEventListener('change', function (e) { var q = e.target.dataset, id = e.target.value; if (!q.tp) return; if (e.target.checked) { R.forEach(function (x) { delete x.on[id]; }); R[+q.tp].on[id] = 1; } else delete R[+q.tp].on[id]; tr(); var b = Array.from(f.querySelectorAll('[data-tp="' + q.tp + '"]')).filter(function (x) { return x.value === id; })[0]; if (b) b.focus(); });
        f.addEventListener('click', function (e) { var q = (e.target.closest('button') || {}).dataset || {}; if ('tadd' in q) { R.push({ n: '', on: {}, open: true }); tr(); f.querySelector('[data-tn="' + (R.length - 1) + '"]').focus(); } else if (q.tx) { R.splice(+q.tx, 1); tr(); } else if ('eadd' in q) { E.push({ was: '', n: '' }); ev(); f.querySelector('[data-en="' + (E.length - 1) + '"]').focus(); } else if (q.ex) { E.splice(+q.ex, 1); ev(); } else if (q.eu) { E.splice(+q.eu - 1, 0, E.splice(+q.eu, 1)[0]); ev(); } });
        f.onsubmit = function (e) {
          e.preventDefault(); er.textContent = ''; var names = function (l) { return l.map(function (x) { return x.n.trim().toLowerCase(); }); }, dup = function (l) { return names(l).some(function (x, i, a) { return a.indexOf(x) !== i; }); };
          if (names(R).concat(names(E)).indexOf('') > -1) { er.textContent = 'Name every role, or remove the blank one.'; return; } if (dup(R) || dup(E)) { er.textContent = 'Two roles have the same name.'; return; } if (!E.length) { er.textContent = 'Keep at least one event role.'; return; }
          var up = {}, log = []; P.forEach(function (p) { var x = R.filter(function (y) { return y.on[p.id]; })[0], n = x ? x.n.trim() : ''; if (n !== A.title(p)) { up['access/people/' + p.id + '/title'] = n; log.push(p.name + ': ' + (n || 'no role')); } });
          var el2 = E.map(function (x) { return x.n.trim(); }), ren = {}; E.forEach(function (x) { if (x.was && x.was !== x.n.trim()) ren[x.was] = x.n.trim(); }); if (JSON.stringify(el2) !== JSON.stringify(A.eventRoles)) { up['settings/eventRoles'] = el2; log.push('Event roles: ' + el2.join(', ')); }
          if (!log.length) { d.close(); return; } var b = f.querySelector('[data-save]'); b.disabled = true;
          (Object.keys(ren).length ? Promise.all(A.MARKETS.map(function (m) { return m[0]; }).concat('all').map(function (m) { var k = 'portfolios/calendar-' + m + '/events'; return db.ref(k).once('value').then(function (s) { var v = s.val() || {}; Object.keys(v).forEach(function (i) { var st = (v[i] || {}).staff || {}; Object.keys(st).forEach(function (p) { var o = (st[p] || {}).role; if (o && Object.prototype.hasOwnProperty.call(ren, o)) up[k + '/' + i + '/staff/' + p + '/role'] = ren[o]; }); }); }); })) : Promise.resolve()).then(function () { return db.ref().update(up); }).then(function () { d.close(); A.log('Changed roles', '', '', log.join('; ')); toast('Roles saved'); }, function (x) { b.disabled = false; er.textContent = 'That didn’t save. Check your connection and try again.'; console.error(x); });
        };
      }
      root.addEventListener('click', function (e) { if (e.target.closest('[data-roles]')) rolesForm(); });
      if (location.hash === '#roles') { var wait = setInterval(function () { if (loaded && Object.keys(A.people).length) { clearInterval(wait); rolesForm(); } }, 100); }
      db.ref('access/logins').on('value', function (s) { logins = s.val() || {}; loaded = true; draw(); }, fail('Logins didn’t load.')); A.onPeople(draw);
      db.ref(PW).on('value', function (s) { saved = s.val() || {}; draw(); }, fail('Passwords didn’t load.'));
      db.ref('activity').limitToLast(3000).on('value', function (s) { changed = {}; s.forEach(function (x) { var v = x.val(); if (v && v.what === 'Changed their password') changed[v.pid] = Math.max(changed[v.pid] || 0, v.at || 0); }); draw(); }, function (e) { console.error(e); });

      /* one person: make the login if there's a password, then save everything together */
      function store(id, rec, pw) {
        return (pw ? A.makeLogin(rec.user, pw) : Promise.resolve(null)).then(function (c) {
          var u = {}; u['access/people/' + id] = rec;
          if (c || rec.role === 'none') Object.keys(logins).forEach(function (k) { if (logins[k] === id) u['access/logins/' + k] = null; });
          if (c) { u['access/logins/' + c.uid] = id; u['usernames/' + rec.user] = c.n; u[PW + id] = { pw: pw, fresh: !!rec.newpw, at: firebase.database.ServerValue.TIMESTAMP }; }
          else if (rec.role === 'none') u[PW + id] = null; else if (saved[id] && saved[id].pw && !!rec.newpw !== !!saved[id].fresh && (rec.newpw || (A.people[id] || {}).newpw)) u[PW + id + '/fresh'] = !!rec.newpw;
          return db.ref().update(u);
        });
      }
      function form(id) {
        var isNew = !id, p = id ? A.people[id] : { name: '', type: 'intern', role: 'intern', markets: {}, perms: {} }, own = id === 'jake', self = id === me.pid, type0 = p.type || p.role, cols = [['all', 'All']].concat(A.MARKETS);
        var d = dialog('<form><h2>' + (isNew ? 'Add a person' : 'Edit ' + esc(p.name)) + '</h2><label>First name<input name="name" required maxlength="40" value="' + esc(p.name) + '"></label><label>Role<input name="title" list="tRoles" maxlength="30" placeholder="Finance, Marketing, Leasing…" value="' + esc(A.title(p)) + '"></label><datalist id="tRoles">' + A.taggable('all').map(A.title).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('') + '</datalist><fieldset><legend>Access</legend>' + TYPES.map(function (r) { return '<label class="t-radio"><input type="radio" name="type" value="' + r[0] + '"' + (r[0] === type0 ? ' checked' : '') + (self || own ? ' disabled' : '') + '><span><b>' + r[1] + '</b><small>' + r[2] + '</small></span></label>'; }).join('') + '</fieldset><fieldset data-mk><legend>Markets</legend>' + cols.map(function (m) { return '<label class="t-ck"><input type="checkbox" name="m_' + m[0] + '"' + (p.markets && p.markets[m[0]] ? ' checked' : '') + '> ' + (m[0] === 'all' ? 'All markets' : m[1]) + '</label>'; }).join('') + '</fieldset><label data-sup>Supervisor<select name="sup"><option value="">Not picked yet</option>' + A.taggable('all').filter(function (x) { return x.role !== 'intern' && x.role !== 'none' && x.id !== id; }).map(function (x) { return '<option value="' + x.id + '"' + (x.id === p.sup ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select><small style="display:block;font-weight:400;color:#a39c93;margin-top:4px">Gets their time change requests, along with Jake and Courtney.</small></label><details data-fine><summary>Fine-tune what they can see and do</summary><p class="t-mut" data-look hidden>This kind of access only looks. To let someone make changes, pick Market admin.</p><div class="t-gridwrap"><table class="t-perm"><thead><tr><td></td>' + cols.map(function (m) { return '<th>' + m[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + PERMS.map(function (x) { return '<tr><th>' + x[1] + '</th>' + cols.map(function (m) { return '<td><input type="checkbox" name="p_' + x[0] + '_' + m[0] + '" aria-label="' + x[1] + ', ' + m[1] + '"></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>' + (own ? '<p class="t-mut">Jake’s password is changed from the name menu, or with the email link on the sign-in screen.</p>' : '<div data-pw><label>' + (isNew ? 'Password' : 'New password (leave blank to keep the current one)') + '<input name="pw" autocomplete="off" minlength="6"></label><p class="t-mut" data-as></p><label class="t-ck wide"><input type="checkbox" name="fresh"' + (p.newpw ? ' checked' : '') + '> Ask them to choose their own at next sign-in</label></div>') + '<p class="t-err" role="alert"></p><div class="t-act">' + (isNew || self || own ? '' : '<button type="button" class="t-btn danger" data-del>Remove</button>') + '<span></span><button type="button" class="t-btn" data-x>Cancel</button><button class="t-btn pri" data-save>Save</button></div></form>');
        var f = d.querySelector('form'), er = d.querySelector('.t-err'), $ = function (s) { return d.querySelector(s); };
        function type() { var r = f.querySelector('[name=type]:checked'); return r ? r.value : type0; }
        function box(x, m) { return f['p_' + x + '_' + m]; }
        function load() { PERMS.forEach(function (x) { cols.forEach(function (m) { box(x[0], m[0]).checked = !!(p.perms && p.perms[x[0]] && p.perms[x[0]][m[0]]); }); }); }
        function preset() { var on = TYPES.filter(function (r) { return r[0] === type(); })[0][3]; PERMS.forEach(function (x) { cols.forEach(function (m) { box(x[0], m[0]).checked = on.indexOf(x[0]) > -1 && f['m_' + m[0]].checked; }); }); }
        function sync() { var r = type(); $('[data-mk]').hidden = r === 'admin'; $('[data-fine]').hidden = r === 'admin' || r === 'none'; $('[data-sup]').hidden = r !== 'intern'; if ($('[data-pw]')) { $('[data-pw]').hidden = r === 'none'; $('[data-as]').textContent = f.name.value.trim() || p.user ? 'Signs in as ' + (p.user ? p.name : f.name.value.trim()) + '. Capital letters in the name don’t matter; in the password they do.' : ''; }
          A.MARKETS.forEach(function (m) { f['m_' + m[0]].disabled = f.m_all.checked; }); var look = A.viewer({ role: roleOf(r), type: r }); PERMS.forEach(function (x) { var no = look && A.edits(x[0]); f.querySelector('[name=p_' + x[0] + '_all]').closest('tr').hidden = no; cols.forEach(function (m) { var b = box(x[0], m[0]); if (no) b.checked = false; b.disabled = no || (m[0] !== 'all' && box(x[0], 'all').checked); }); }); $('[data-look]').hidden = !look || r === 'none'; }
        f.addEventListener('change', function (e) { if (e.target.name === 'type' || /^m_/.test(e.target.name)) preset(); sync(); }); f.addEventListener('input', sync);
        if (isNew) preset(); else load(); sync();
        if ($('[data-del]')) $('[data-del]').onclick = function () { if (!confirm('Remove ' + p.name + '? They lose access right away, and their tasks are deleted.')) return; var u = {}; u['access/people/' + id] = null; u['tasks/' + id] = null; u['tagged/' + id] = null; u['clockreq/' + id] = null; u[PW + id] = null; Object.keys(logins).forEach(function (k) { if (logins[k] === id) u['access/logins/' + k] = null; }); db.ref().update(u).then(function () { d.close(); A.log('Removed person', p.name); toast(p.name + ' removed'); }, fail('That didn’t save.')); };
        f.onsubmit = function (e) {
          e.preventDefault(); er.textContent = ''; var ty = type(), role = roleOf(ty), name = f.name.value.trim(), user = p.user || A.slug(name), pid = id || user, marks = {}, perms = {}, pw = own || role === 'none' ? '' : f.pw.value, has = Object.keys(logins).some(function (k) { return logins[k] === id; });
          if (!user) { er.textContent = 'Use letters or numbers in the name.'; return; }
          if (isNew && (A.people[pid] || user === 'jake')) { er.textContent = 'There’s already a ' + name + '. Add an initial, like “' + name + ' R”.'; return; }
          if (role === 'admin' || f.m_all.checked) marks.all = true; else A.MARKETS.forEach(function (x) { if (f['m_' + x[0]].checked) marks[x[0]] = true; });
          if (!Object.keys(marks).length) { er.textContent = 'Pick at least one market.'; return; }
          if (role !== 'none' && !own && !has && !pw) { er.textContent = 'Give them a password so they can sign in.'; return; }
          if (pw && pw.length < 6) { er.textContent = 'Passwords need at least 6 characters.'; return; }
          if (role === 'member' || role === 'intern') PERMS.forEach(function (x) { cols.forEach(function (m) { var b = box(x[0], m[0]); if (b.checked && (m[0] === 'all' || !box(x[0], 'all').checked)) (perms[x[0]] = perms[x[0]] || {})[m[0]] = true; }); });
          var rec = { name: name, user: user, type: ty, role: role, markets: marks, perms: perms, title: f.title.value.trim() }; if (role === 'intern' && f.sup.value) rec.sup = f.sup.value; if (!own && role !== 'none' && f.fresh.checked) rec.newpw = true;
          $('[data-save]').disabled = true;
          store(pid, rec, pw).then(function () { d.close(); A.log(isNew ? 'Added person' : 'Changed access for', name, '', (rec.title ? rec.title + '; ' : '') + (role === 'none' ? 'Name only' : summary(rec)) + (pw && !isNew ? '; new password' : '')); toast('Saved'); }, function (x) { $('[data-save]').disabled = false; er.textContent = x && x.code === 'auth/weak-password' ? 'That password is too weak. Use at least 6 characters.' : 'That didn’t save. Check your connection and try again.'; console.error(x); });
        };
      }

      /* people added before passwords were kept: try each one from the file, and keep it only if it still works */
      function fillIn(ps) {
        var need = ps.filter(function (p) { var k = A.slug(p.name); return p.password && A.people[k] && k !== 'jake' && !(saved[k] && saved[k].pw); }), box = root.querySelector('[data-imp]'), i = 0, n = 0, bad = 0;
        if (!need.length) { toast('Everyone in that file is already here.'); return; }
        box.innerHTML = '<div class="t-ev"><strong>Everyone is already here</strong><p>Checking which passwords in the file still work, so you can see them here.</p><p class="t-mut" role="status" data-st></p></div>';
        (function next() {
          if (i >= need.length) { box.innerHTML = ''; toast(bad ? 'Couldn’t check ' + bad + ' of them. Import the same file again in a few minutes.' : n + ' of ' + need.length + ' passwords saved. Anyone left out has a different one now.', !!bad); return; }
          var p = need[i++], k = A.slug(p.name); box.querySelector('[data-st]').textContent = p.name + ' (' + i + ' of ' + need.length + ')…';
          A.checkLogin(A.people[k].user, p.password).then(function (ok) { if (!ok) return; n++; return db.ref(PW + k).set({ pw: p.password, fresh: !!A.people[k].newpw, at: firebase.database.ServerValue.TIMESTAMP }); }).catch(function (e) { console.error(e); bad++; }).then(next);
        })();
      }

      /* bring in a whole team from the file Claude made; people already here are left alone */
      function importList(data) {
        var ps = (data && data.people || []).filter(function (p) { return p && p.name && A.slug(p.name) && p.type && p.markets; }), fresh = ps.filter(function (p) { return !A.people[A.slug(p.name)] && A.slug(p.name) !== 'jake'; }), box = root.querySelector('[data-imp]');
        if (!ps.length) { toast('That file doesn’t have a list of people in it.', true); return; }
        if (!fresh.length) { fillIn(ps); return; }
        box.innerHTML = '<div class="t-ev"><strong>Add ' + fresh.length + ' people?</strong>' + fresh.map(function (p) { return '<p><b>' + esc(p.name) + '</b> <span class="t-mut">' + esc(TYPES.filter(function (r) { return r[0] === p.type; })[0][1] + ', ' + list(p.markets)) + '</span></p>'; }).join('') + '<label class="t-ck wide"><input type="checkbox" data-own> Ask everyone to choose their own password at first sign-in</label><div class="t-act"><button class="t-btn pri" data-go>Add them</button><button class="t-btn" data-no>Cancel</button></div><p class="t-err" role="status"></p></div>';
        box.querySelector('[data-no]').onclick = function () { box.innerHTML = ''; };
        box.querySelector('[data-go]').onclick = function () {
          var own = box.querySelector('[data-own]').checked, st = box.querySelector('.t-err'), i = 0, bad = []; this.disabled = true;
          (function next() {
            if (i >= fresh.length) { box.innerHTML = ''; toast(bad.length ? 'Added, except ' + bad.join(', ') + '. Import the same file again to retry them.' : 'All ' + fresh.length + ' people added', !!bad.length); return; }
            var p = fresh[i++], user = A.slug(p.name), rec = { name: p.name, user: user, type: p.type, role: roleOf(p.type), markets: p.markets, perms: p.perms || {} }; if (own) rec.newpw = true;
            st.textContent = 'Adding ' + p.name + ' (' + i + ' of ' + fresh.length + ')…';
            store(user, rec, p.password).then(function () { A.log('Added person', p.name, '', summary(rec)); }, function (e) { console.error(e); bad.push(p.name); }).then(next);
          })();
        };
      }
      root.querySelector('[data-file]').onchange = function () { var file = this.files[0]; this.value = ''; if (!file) return; file.text().then(function (x) { importList(JSON.parse(x)); }).catch(function () { toast('That file couldn’t be read. Choose the .json file.', true); }); };
      root.addEventListener('click', function (e) { var b = e.target.closest('[data-ask]'); if (!b) return; var id = b.dataset.ask, n = A.name(id); if (!confirm('Next time ' + n + ' opens the site, they’ll enter their current password and pick a new one. You’ll see the new one here. Go ahead?')) return; db.ref('access/people/' + id + '/newpw').set(true).then(function () { A.log('Asked for a new password', n); toast(n + ' picks a new one next time'); }, fail('That didn’t save.')); });
      root.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'), sh = e.target.closest('[data-show]'); if (sh) { var k = sh.dataset.show; open[k] = !open[k]; draw(); var t = root.querySelector('[data-show="' + k + '"]'); if (t) t.focus(); } else if (e.target.closest('[data-add]')) form(); else if (e.target.closest('[data-import]')) root.querySelector('[data-file]').click(); else if (b) form(b.dataset.p); });
    });
  }

  /* ================= Activity (master admins) ================= */
  function mountActivity(root) {
    A.ready.then(function () {
      if (!A.admin()) return; var n = 200, rows = [], who = '', where = '', q = '', ref = null;
      root.innerHTML = '<h1>Activity</h1><p class="t-mut">Who changed what, newest first. Updates live.</p><div class="t-filters"><label>Person<select data-who></select></label><label>Market<select data-where><option value="">All</option><option value="all">All Portfolios</option>' + A.MARKETS.map(function (m) { return '<option value="' + m[0] + '">' + m[1] + '</option>'; }).join('') + '</select></label><label>Search<input type="search" data-q placeholder="Event, task or person"></label></div><div data-log><p class="t-mut">Loading…</p></div>';
      var $ = function (s) { return root.querySelector(s); };
      function draw() {
        var seen = {}; rows.forEach(function (r) { seen[r.name] = 1; }); A.taggable('all').forEach(function (p) { if (p.role !== 'none') seen[p.name] = 1; });
        $('[data-who]').innerHTML = '<option value="">Everyone</option>' + Object.keys(seen).sort().map(function (x) { return '<option' + (x === who ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('');
        var l = rows.filter(function (r) { return (!who || r.name === who) && (!where || r.mk === where) && (!q || (r.name + ' ' + r.what + ' ' + r.item + ' ' + (r.detail || '')).toLowerCase().indexOf(q) > -1); }), last = '';
        $('[data-log]').innerHTML = (l.length ? l.map(function (r) { var t = new Date(r.at), d = iso(t), h = ''; if (d !== last) { last = d; h = '<h2>' + (d === iso(new Date()) ? 'Today' : day(d)) + '</h2>'; } return h + '<div class="t-task t-act-row"><time>' + t.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '</time>' + init(r.name) + '<div><span><b>' + esc(r.name) + '</b>' + (r.via ? ' (from ' + esc(r.via) + ')' : '') + ' ' + esc(r.what.charAt(0).toLowerCase() + r.what.slice(1)) + ' <strong class="in">' + esc(r.item) + '</strong></span>' + (r.mk || r.detail ? '<small>' + esc([mk(r.mk), r.detail].filter(Boolean).join(' · ')) + '</small>' : '') + '</div></div>'; }).join('') : '<p class="t-mut">' + (rows.length ? 'Nothing matches.' : 'No changes yet. They’ll show up here as people work.') + '</p>') + (rows.length >= n ? '<button class="t-btn" data-more>Show older</button>' : '');
      }
      function load() { if (ref) ref.off(); ref = db.ref('activity').limitToLast(n); ref.on('value', function (s) { rows = []; s.forEach(function (c) { var v = c.val(); if (v && v.at && v.name) rows.unshift(v); }); draw(); }, fail('Activity didn’t load.')); }
      load(); A.onPeople(draw);
      root.addEventListener('change', function (e) { if (e.target.matches('[data-who]')) who = e.target.value; if (e.target.matches('[data-where]')) where = e.target.value; draw(); });
      $('[data-q]').oninput = function () { q = this.value.trim().toLowerCase(); draw(); };
      root.addEventListener('click', function (e) { if (e.target.closest('[data-more]')) { n += 300; load(); } });
    });
  }
  return { mountMy: mountMy, mountPeople: mountPeople, mountActivity: mountActivity };
})();
