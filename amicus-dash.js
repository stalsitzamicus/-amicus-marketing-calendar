/* Jake tab: one switcher for every portfolio and every intern. Reads only; changes happen on the calendar and My work pages. */
(function () {
  'use strict';
  var A = window.AMX, root = document.getElementById('jdApp'); if (!A || !root) return;
  var W = window.AMICUS, esc = A.esc, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var KEY = 'amicus_jd_pick', pick = 'm:lehigh', cals = {}, tasks = {}, wk = {}, on = {}, bad = {};
  try { pick = localStorage.getItem(KEY) || pick; } catch (e) { }
  var css = '#jdApp .jd-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}#jdApp .jd-row>b{width:78px;font-size:13px;color:#b5aea5;font-weight:600}#jdApp .jd-chips{display:flex;flex-wrap:wrap;gap:8px;flex:1}'
    + '#jdApp button{min-height:36px;padding:6px 14px;border-radius:99px;border:1px solid #45413d;background:#161616;color:#fff;font:600 13.5px "DM Sans",sans-serif;cursor:pointer}#jdApp button[aria-pressed=true]{background:#ffcc80;border-color:#ffcc80;color:#241600}'
    + '#jdApp .jd-card{background:#161616;border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:20px 22px;margin-top:16px}#jdApp .jd-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px}#jdApp h3{font:700 22px "Playfair Display",serif}#jdApp .jd-links{display:flex;gap:16px;flex-wrap:wrap}#jdApp a{color:#ffcc80;font-weight:600;font-size:13.5px}'
    + '#jdApp .jd-nums{display:flex;flex-wrap:wrap;gap:12px 34px;margin:16px 0 4px}#jdApp .jd-nums strong{display:block;font-size:24px;line-height:1.2}#jdApp .jd-nums span{font-size:13px;color:#b5aea5}#jdApp .jd-late strong{color:#ff9d94}'
    + '#jdApp h4{font-size:14px;margin:20px 0 6px}#jdApp ul{list-style:none}#jdApp li{padding:10px 0;border-top:1px solid rgba(255,255,255,.09);font-size:14.5px}#jdApp li small{display:block;font-size:13px;color:#b5aea5;margin-top:2px}#jdApp li small.jd-late{color:#ff9d94}#jdApp li.jd-done{color:#a5d6a7}#jdApp .jd-mut{color:#a39c93;font-size:14px}'
    + '@media(max-width:560px){#jdApp .jd-row>b{width:100%}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function day(s) { var d = new Date(s + 'T12:00:00'); return DOW[d.getDay()] + ', ' + MON[d.getMonth()] + ' ' + d.getDate(); }
  function now() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function t12(t) { if (!t) return ''; var h = +t.slice(0, 2), m = t.slice(3, 5); return (h % 12 || 12) + (m === '00' ? '' : ':' + m) + (h < 12 ? 'am' : 'pm'); }
  function label(m) { return m === 'all' ? 'All Portfolios' : (A.MARKETS.filter(function (x) { return x[0] === m; })[0] || ['', m])[1]; }
  function interns() { return A.taggable('all').filter(function (p) { return p.role === 'intern'; }); }
  function vals(o) { return Object.keys(o || {}).map(function (k) { return Object.assign({ id: k }, o[k]); }).filter(function (x) { return x.title && !x.deleted; }); }
  function events(m) { return vals(cals[m]).map(function (e) { e.mk = m; return e; }); }
  function byStart(a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; }
  function byDue(a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || ((a.due || '9') < (b.due || '9') ? -1 : 1); }
  function num(n, t, c) { return '<div' + (c ? ' class="' + c + '"' : '') + '><strong>' + n + '</strong><span>' + t + '</span></div>'; }
  function late(t) { return !t.done && t.due && t.due < now(); }
  function many(n, one, more) { return n === 1 ? one : more; }
  function list(l, none, f) { return l.length ? '<ul>' + l.map(f).join('') + '</ul>' : '<p class="jd-mut">' + none + '</p>'; }
  function taskLi(t, who) { return '<li' + (t.done ? ' class="jd-done"' : '') + '>' + (t.done ? '✓ ' : '') + esc(t.title) + '<small' + (late(t) ? ' class="jd-late"' : '') + '>' + [who, t.done ? 'Done' : t.due ? (late(t) ? 'Overdue, was due ' : 'Due ') + day(t.due) : 'No due date', who ? '' : esc(label(t.market))].filter(Boolean).join(' · ') + '</small></li>'; }
  function role(e, p) { var s = (e.staff || {})[p] || {}, sh = e.shifts || []; return [s.role ? esc(s.role) : ''].concat([1, 2, 3].filter(function (k) { return s.on && s.on['s' + k] && sh[k - 1]; }).map(function (k) { return 'Shift ' + k + ', ' + t12(sh[k - 1].from) + '–' + t12(sh[k - 1].to); })).filter(Boolean).join(' · '); }
  function staff(e) { return Object.keys(e.people || {}).filter(A.name).sort(function (a, b) { function L(p) { return /^lead$/i.test(((e.staff || {})[p] || {}).role || '') ? 0 : 1; } return L(a) - L(b) || A.name(a).localeCompare(A.name(b)); }).map(function (p) { var s = (e.staff || {})[p] || {}; return esc(A.name(p)) + (s.role ? ' (' + esc(s.role) + ')' : ''); }).join(', '); }
  /* newest weekly checklist this market has had, up to this week */
  function lastWeek(m) { var w = Object.keys((W && W.PLAN[m]) || {}).filter(function (x) { return x <= W.currentWeek(); }).sort().pop(); return w ? { w: w, key: m + '-' + w, total: W.PLAN[m][w], now: w === W.currentWeek() } : null; }
  function market(m) {
    var ev = events(m).filter(function (e) { return (e.end || e.start) >= now(); }).sort(byStart), L = lastWeek(m), v = L && wk[L.key], pr = '', T = [];
    interns().forEach(function (p) { vals(tasks[p.id]).forEach(function (t) { if (t.market === m) T.push(Object.assign({ who: esc(p.name) }, t)); }); }); T.sort(byDue);
    var open = T.filter(function (t) { return !t.done; }), od = open.filter(late).length;
    if (L) { var s = v && v.summary, tot = s && s.total || L.total, dn = Math.min(tot, s && s.total ? s.done || 0 : Object.keys(v && v.checked || {}).filter(function (k) { return v.checked[k]; }).length); pr = num(Math.round(dn / tot * 100) + '%', (L.now ? 'of this week’s checklist' : 'of the last checklist') + ', ' + W.short(L.w)); }
    return '<div class="jd-top"><h3>' + esc(label(m)) + '</h3><div class="jd-links"><a href="' + m + '.html">Open portfolio</a><a href="' + m + '-calendar.html">Open calendar</a></div></div><div class="jd-nums">' + (pr || num('–', 'no weekly checklists yet')) + num(ev.length, many(ev.length, 'upcoming event', 'upcoming events')) + num(open.length, many(open.length, 'open intern task', 'open intern tasks')) + (od ? num(od, 'overdue', 'jd-late') : '') + '</div>'
      + '<h4>Next events</h4>' + list(ev.slice(0, 5), 'Nothing coming up on this calendar.', function (e) { return '<li>' + esc(e.title) + '<small>' + day(e.start) + ' · ' + (staff(e) || 'Nobody assigned') + '</small></li>'; })
      + '<h4>Intern tasks</h4>' + list(open.slice(0, 8), 'No open intern tasks here.', function (t) { return taskLi(t, t.who); });
  }
  function intern(p) {
    var T = vals(tasks[p.id]).sort(byDue), open = T.filter(function (t) { return !t.done; }), od = open.filter(late).length, E = [];
    Object.keys(cals).forEach(function (m) { events(m).forEach(function (e) { if ((e.people || {})[p.id]) E.push(e); }); });
    var up = E.filter(function (e) { return (e.end || e.start) >= now(); }).sort(byStart), past = E.length - up.length, dn = T.length - open.length;
    var ms = A.MARKETS.filter(function (m) { return A.inMk(p, m[0]); }).map(function (m) { return m[1]; }).join(', ');
    return '<div class="jd-top"><h3>' + esc(p.name) + (ms ? ' <span class="jd-mut" style="font-family:\'DM Sans\',sans-serif;font-weight:400">' + esc(ms) + '</span>' : '') + '</h3><div class="jd-links"><a href="my.html">Assign or edit tasks</a></div></div><div class="jd-nums">' + num(dn + ' of ' + T.length, 'tasks done') + (od ? num(od, 'overdue', 'jd-late') : '') + num(up.length, many(up.length, 'upcoming event', 'upcoming events')) + num(past, many(past, 'past event', 'past events')) + '</div>'
      + '<h4>Tasks</h4>' + list(T.slice(0, 15), 'No tasks assigned yet.', function (t) { return taskLi(t, ''); })
      + '<h4>Upcoming events</h4>' + list(up, 'Not on any upcoming events.', function (e) { var r = role(e, p.id); return '<li>' + esc(e.title) + '<small>' + day(e.start) + ' · ' + esc(label(e.mk)) + (r ? ' · ' + r : '') + '</small></li>'; });
  }
  function draw() {
    var I = interns(), cur = pick.slice(2), who = pick[0] === 'i' && I.filter(function (p) { return p.id === cur; })[0]; if (!who && pick[0] === 'i') { if (!Object.keys(A.people).length) return; pick = 'm:lehigh'; cur = 'lehigh'; }
    if (!A.MARKETS.some(function (m) { return m[0] === cur; }) && !who) { pick = 'm:lehigh'; cur = 'lehigh'; }
    var f = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.jd;
    function chip(id, n) { return '<button type="button" data-jd="' + esc(id) + '" aria-pressed="' + (id === pick) + '">' + esc(n) + '</button>'; }
    root.innerHTML = '<div class="jd-row"><b>Portfolios</b><div class="jd-chips">' + A.MARKETS.map(function (m) { return chip('m:' + m[0], m[1]); }).join('') + '</div></div><div class="jd-row"><b>Interns</b><div class="jd-chips">' + (I.length ? I.map(function (p) { return chip('i:' + p.id, p.name); }).join('') : '<span class="jd-mut">No interns yet. <a href="people.html">Add one</a> and they show up here.</span>') + '</div></div><div class="jd-card">' + (who ? intern(who) : market(cur)) + (Object.keys(bad).length ? '<p class="jd-mut" role="alert" style="margin-top:14px">Some of this didn’t load. Reload the page to try again.</p>' : '') + '</div>';
    if (f) { var b = Array.prototype.filter.call(root.querySelectorAll('[data-jd]'), function (x) { return x.dataset.jd === f; })[0]; if (b) b.focus(); }
  }
  function listen(path, bag, k) { if (on[path]) return; on[path] = 1; A.db.ref(path).on('value', function (s) { bag[k] = s.val() || {}; delete bad[path]; draw(); }, function (e) { console.error(e); bad[path] = 1; draw(); }); }
  root.addEventListener('click', function (e) { var b = e.target.closest('[data-jd]'); if (!b) return; pick = b.dataset.jd; try { localStorage.setItem(KEY, pick); } catch (x) { } draw(); });
  A.ready.then(function () {
    A.MARKETS.map(function (m) { return m[0]; }).concat('all').forEach(function (m) { listen('portfolios/calendar-' + m + '/events', cals, m); var L = m !== 'all' && lastWeek(m); if (L) listen('portfolios/' + L.key, wk, L.key); });
    A.onPeople(function () { interns().forEach(function (p) { listen('tasks/' + p.id, tasks, p.id); }); draw(); });
    draw();
  });
})();
