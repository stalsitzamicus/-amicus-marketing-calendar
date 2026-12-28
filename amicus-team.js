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
      var tasks = {}, evs = {}, subs = {}, team = {}, tsubs = {}, today = iso(new Date()), boss = A.can('assign'), look = boss || A.can('seetasks'), refs = me.role === 'intern' || boss, pick = '';
      var cals = A.MARKETS.filter(function (m) { return A.can('seecal', m[0]); });
      root.innerHTML = '<h1>Hi ' + esc(me.name) + '</h1>' + (cals.length ? '<p class="t-cals">' + cals.map(function (m) { return '<a href="' + m[0] + '-calendar.html">' + m[1] + ' calendar</a>'; }).join('') + '</p>' : '') + '<div class="t-grid"><section><h2>My tasks</h2><div data-tasks><p class="t-mut">Loading…</p></div></section><section><h2>My events</h2><div data-events><p class="t-mut">Loading…</p></div></section></div>' + (look ? '<section data-team></section>' : '') + (refs ? '<section><h2>Referrals</h2><div data-ref></div></section>' : '');
      var $ = function (s) { return root.querySelector(s); };
      function due(t) { if (!t.due) return ''; var late = !t.done && t.due < today; return '<span class="' + (late ? 't-late' : '') + '">' + (late ? 'Overdue: ' : t.due === today ? 'Due today: ' : 'Due ') + day(t.due) + '</span>'; }
      function taskRow(t, mine, pid) {
        var l = url(t.link), sub = [due(t), esc(mk(t.market)), mine ? (t.byName ? 'From ' + esc(t.byName) : '') : ''].filter(Boolean).join(' · ');
        return '<div class="t-task' + (t.done ? ' done' : '') + '">' + (mine ? '<label><input type="checkbox" data-done="' + t.id + '"' + (t.done ? ' checked' : '') + '><span>' : '<div class="t-st">' + (t.done ? '✓' : '') + '</div><div>') + '<strong>' + esc(t.title) + '</strong><small>' + sub + '</small>' + (t.notes ? '<p>' + esc(t.notes) + '</p>' : '') + (mine ? '</span></label>' : '</div>') + (l ? '<a class="t-link" target="_blank" rel="noopener" href="' + esc(l) + '">Open link</a>' : '') + (mine || !A.can('assign', t.market) ? '' : '<button class="t-btn" data-edit="' + pid + '|' + t.id + '">Edit</button>') + '</div>';
      }
      function order(o) { return Object.keys(o || {}).map(function (k) { return Object.assign({ id: k }, o[k]); }).filter(function (t) { return t.title; }).sort(function (a, b) { return (a.done ? 1 : 0) - (b.done ? 1 : 0) || (a.due || '9').localeCompare(b.due || '9') || (a.created || 0) - (b.created || 0); }); }
      function drawTasks() { var l = order(tasks), open = l.filter(function (t) { return !t.done; }), done = l.filter(function (t) { return t.done; }); $('[data-tasks]').innerHTML = (open.length ? open.map(function (t) { return taskRow(t, true); }).join('') : '<p class="t-mut">Nothing to do right now.</p>') + (done.length ? '<details><summary>Done (' + done.length + ')</summary>' + done.map(function (t) { return taskRow(t, true); }).join('') + '</details>' : ''); }
      function drawEvents() {
        if (document.activeElement && document.activeElement.dataset && document.activeElement.dataset.photo) return;
        var l = Object.keys(evs).map(function (k) { return evs[k] && Object.assign({ mk: k.split('|')[0] }, evs[k]); }).filter(function (e) { return e && e.title && !e.deleted; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; });
        var up = l.filter(function (e) { return (e.end || e.start) >= today; }), old = l.filter(function (e) { return (e.end || e.start) < today; }).reverse();
        function card(e) { var st = e.staff || {}, sh = e.shifts || [], hrs = function (i) { return [1, 2, 3].filter(function (k) { return st[i] && st[i].on && st[i].on['s' + k] && sh[k - 1]; }).map(function (k) { return 'Shift ' + k + ' (' + t12(sh[k - 1].from) + '–' + t12(sh[k - 1].to) + ')'; }).join(', '); }, n = Object.keys(e.people || {}).filter(A.name).map(function (i) { return A.name(i) + (st[i] && st[i].role ? ' (' + st[i].role + ')' : ''); }), mine = [(st[me.pid] || {}).role, hrs(me.pid)].filter(Boolean).join(', '), tk = url(e.toolkit), ph = url(e.photos); return '<article class="t-ev"><small>' + day(e.start) + (e.end && e.end !== e.start ? ' to ' + day(e.end) : '') + (!e.allDay && e.startTime ? ', ' + t12(e.startTime) + (e.endTime ? '–' + t12(e.endTime) : '') : '') + ' · ' + esc(mk(e.mk)) + '</small><strong>' + esc(e.title) + '</strong>' + (e.location ? '<p>📍 ' + esc(e.location) + '</p>' : '') + (e.notes ? '<p>' + esc(e.notes) + '</p>' : '') + (mine ? '<p class="t-you">You: ' + esc(mine) + '</p>' : '') + '<p class="t-mut">Event staffing: ' + esc(n.join(', ')) + '</p>' + (tk ? '<a class="t-link" target="_blank" rel="noopener" href="' + esc(tk) + '">Open event toolkit</a>' : '') + ('<label class="t-photo">Post-event photos<input type="url" data-photo="' + esc(e.mk + '|' + e.id) + '" placeholder="Paste OneDrive link to event photos…" value="' + esc(ph) + '"></label>') + '</article>'; }
        $('[data-events]').innerHTML = (up.length ? up.map(card).join('') : '<p class="t-mut">You’re not on any upcoming events.</p>') + (old.length ? '<details><summary>Past events (' + old.length + ')</summary>' + old.map(card).join('') + '</details>' : '');
      }
      db.ref('tasks/' + me.pid).on('value', function (s) { tasks = s.val() || {}; drawTasks(); }, fail('Your tasks didn’t load.'));
      db.ref('tagged/' + me.pid).on('value', function (s) {
        var v = s.val() || {}, want = {}; Object.keys(v).forEach(function (m) { Object.keys(v[m] || {}).forEach(function (i) { want[m + '|' + i] = 1; }); });
        Object.keys(subs).forEach(function (k) { if (!want[k]) { subs[k].off(); delete subs[k]; delete evs[k]; } });
        Object.keys(want).forEach(function (k) { if (subs[k]) return; var r = subs[k] = db.ref('portfolios/calendar-' + k.split('|')[0] + '/events/' + k.slice(k.indexOf('|') + 1)); r.on('value', function (q) { evs[k] = q.val(); drawEvents(); }, function () { delete evs[k]; delete subs[k]; drawEvents(); }); });
        drawEvents();
      }, fail('Your events didn’t load.'));
      root.addEventListener('change', function (e) {
        var d = e.target.dataset;
        if (d.done) { var u = { done: e.target.checked, doneAt: e.target.checked ? Date.now() : null }; db.ref('tasks/' + me.pid + '/' + d.done).update(u).then(function () { A.log(u.done ? 'Finished task' : 'Reopened task', (tasks[d.done] || {}).title, (tasks[d.done] || {}).market); }).catch(fail('That didn’t save.')); }
        if (d.photo) { var v = e.target.value.trim(); if (v && !url(v)) { toast('Paste a full link that starts with https://', true); return; } var k = d.photo; db.ref('portfolios/calendar-' + k.split('|')[0] + '/events/' + k.slice(k.indexOf('|') + 1) + '/photos').set(v).then(function () { A.log(v ? 'Set the photo link on event' : 'Removed the photo link on event', (evs[k] || {}).title, k.split('|')[0], v); toast(v ? 'Photo link saved' : 'Photo link removed'); }, fail('That link didn’t save.')); }
        if (d.pick !== undefined) { pick = e.target.value; drawTeam(); }
      });

      /* --- assigning --- */
      function canTask(p) { if (p.role === 'none') return false; if (me.role === 'admin') return true; return p.role === 'intern' && A.MARKETS.some(function (m) { return (A.can('assign', m[0]) || A.can('seetasks', m[0])) && A.inMk(p, m[0]); }); }
      function crew() { return A.taggable('all').filter(canTask); }
      function drawTeam() {
        if (!look) return; var c = crew(), give = c.filter(function (p) { return markets(p).length; });
        $('[data-team]').innerHTML = '<div class="t-head"><h2>Team tasks</h2>' + (give.length ? '<button class="t-btn pri" data-new>Assign a task</button>' : '') + '</div>' + (c.length ? '<label class="t-pick">Show<select data-pick><option value="">Everyone</option>' + c.map(function (p) { return '<option value="' + p.id + '"' + (p.id === pick ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></label>' : '<p class="t-mut">' + (me.role === 'admin' ? 'Add people first, then you can assign them tasks.' : 'No interns in your market yet. Jake or Courtney can add them.') + '</p>')
          + c.filter(function (p) { return !pick || p.id === pick; }).map(function (p) { var l = order(team[p.id]).filter(function (t) { return A.can('assign', t.market) || A.can('seetasks', t.market); }), o = l.filter(function (t) { return !t.done; }).length; if (!l.length && !pick) return ''; return '<div class="t-person"><h3>' + init(p.name) + esc(p.name) + ' <small>' + (l.length ? o + ' open, ' + (l.length - o) + ' done' : 'no tasks yet') + '</small></h3>' + l.map(function (t) { return taskRow(t, false, p.id); }).join('') + '</div>'; }).join('');
      }
      function watch() { crew().forEach(function (p) { if (tsubs[p.id]) return; tsubs[p.id] = 1; db.ref('tasks/' + p.id).on('value', function (s) { team[p.id] = s.val(); drawTeam(); }, function (e) { console.error(e); }); }); drawTeam(); }
      if (look) A.onPeople(watch), watch();
      function markets(p) { return A.MARKETS.filter(function (m) { return A.can('assign', m[0]) && A.inMk(p, m[0]); }); }
      function taskForm(pid, t) {
        var isNew = !t, c = crew().filter(function (p) { return markets(p).length; }); if (pick && !c.some(function (p) { return p.id === pick; })) pid = pid || c[0].id; t = t || { title: '', notes: '', due: '', link: '' }; pid = pid || pick || c[0].id;
        var d = dialog('<form><h2>' + (isNew ? 'Assign a task' : 'Edit task') + '</h2><label>For<select name="who"' + (isNew ? '' : ' disabled') + '>' + c.map(function (p) { return '<option value="' + p.id + '"' + (p.id === pid ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select></label><label>Task<input name="title" required maxlength="200" value="' + esc(t.title) + '"></label><div class="t-two"><label>Due<input type="date" name="due" value="' + esc(t.due) + '"></label><label>Market<select name="market"></select></label></div><label>Details<textarea name="notes" rows="3" maxlength="3000">' + esc(t.notes) + '</textarea></label><label>Link<input type="url" name="link" placeholder="https://" value="' + esc(t.link) + '"></label><div class="t-act">' + (isNew ? '' : '<button type="button" class="t-btn danger" data-del>Delete</button>') + '<span></span><button type="button" class="t-btn" data-x>Cancel</button><button class="t-btn pri">' + (isNew ? 'Assign' : 'Save') + '</button></div></form>');
        var f = d.querySelector('form'); function ms() { var p = c.filter(function (x) { return x.id === f.who.value; })[0]; f.market.innerHTML = markets(p).map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === t.market ? ' selected' : '') + '>' + m[1] + '</option>'; }).join(''); } ms(); f.who.onchange = ms;
        f.onsubmit = function (e) { e.preventDefault(); var id = t.id || uid('t_'), o = { title: f.title.value.trim(), notes: f.notes.value.trim(), due: f.due.value, link: url(f.link.value), market: f.market.value, by: t.by || me.pid, byName: t.byName || me.name, created: t.created || Date.now(), done: !!t.done }; if (t.doneAt) o.doneAt = t.doneAt; if (!o.title) return; db.ref('tasks/' + f.who.value + '/' + id).set(o).then(function () { d.close(); A.log(isNew ? 'Assigned task' : 'Changed task', o.title, o.market, 'For ' + A.name(f.who.value) + (o.due ? ', due ' + day(o.due) : '') + (isNew ? '' : '; ' + A.diff({ title: 'Title', due: 'Due', notes: 'Details', link: 'Link', market: 'Market' }, t, o))); toast(isNew ? 'Task assigned to ' + A.name(f.who.value) : 'Task saved'); }, fail('The task didn’t save.')); };
        var x = d.querySelector('[data-del]'); if (x) x.onclick = function () { if (confirm('Delete “' + t.title + '”?')) db.ref('tasks/' + pid + '/' + t.id).remove().then(function () { d.close(); A.log('Deleted task', t.title, t.market, 'Was for ' + A.name(pid)); toast('Task deleted'); }, fail('The task wasn’t deleted.')); };
      }
      root.addEventListener('click', function (e) { var b = e.target.closest('[data-edit]'); if (e.target.closest('[data-new]')) taskForm(); else if (b) { var p = b.dataset.edit.split('|'); taskForm(p[0], Object.assign({ id: p[1] }, team[p[0]][p[1]])); } });

      /* --- referrals: a Monday form shown in the page; nothing is stored on this site --- */
      function monday(v) { v = String(v || ''); var m = v.match(/src=["']([^"']+)["']/); v = (m ? m[1] : v).trim().replace(/&amp;/g, '&'); try { var u = new URL(v); if (u.protocol !== 'https:' || !/(^|\.)monday\.com$|^wkf\.ms$/.test(u.hostname)) return ''; if (u.hostname === 'forms.monday.com' && /^\/forms\/(?!embed\/)/.test(u.pathname)) u.pathname = u.pathname.replace('/forms/', '/forms/embed/'); return u.href; } catch (e) { return ''; } }
      var forms = {}, refMk = '', shown = null;
      var myMk = A.MARKETS.filter(function (m) { return me.role === 'intern' ? A.inMk(me, m[0]) : A.can('assign', m[0]); });
      /* opens the form with the person's name already in it (the Monday question that listens for "intern") */
      function named(u) { try { var x = new URL(u); x.searchParams.set('intern', me.name); return x.href; } catch (e) { return u; } }
      function drawRef() {
        var has = myMk.filter(function (m) { return forms[m[0]]; }); if (!has.some(function (m) { return m[0] === refMk; })) refMk = has.length ? has[0][0] : '';
        var src = refMk ? named(forms[refMk]) : '', key = src + '|' + has.map(function (m) { return m[0]; }).join(); if (key === shown) return; shown = key; /* don't reload a half-filled form */
        $('[data-refform]').innerHTML = (has.length > 1 ? '<label class="t-pick">Market<select data-refmk>' + has.map(function (m) { return '<option value="' + m[0] + '"' + (m[0] === refMk ? ' selected' : '') + '>' + m[1] + '</option>'; }).join('') + '</select></label>' : '')
          + (src ? '<iframe class="t-form" title="' + esc(mk(refMk)) + ' referral form" src="' + esc(src) + '"></iframe><a class="t-link" target="_blank" rel="noopener" href="' + esc(src.replace('/forms/embed/', '/forms/')) + '">Open the form in its own tab</a>' : '<div class="t-ph"><strong>Referral form coming soon</strong><p>You’ll be able to send in referrals right here.</p></div>');
      }
      if (!refs) return;
      $('[data-ref]').innerHTML = '<div data-refform></div>' + (A.admin() ? '<details><summary>Set up each market’s form</summary><form data-form>' + A.MARKETS.map(function (m) { return '<label class="t-reflink">' + m[1] + '<input name="f_' + m[0] + '" placeholder="Monday form link"></label>'; }).join('') + '<button class="t-btn pri">Save forms</button></form></details>' : '');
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
      db.ref('settings/referralForms').on('value', function (s) { var v = s.val() || {}; forms = {}; A.MARKETS.forEach(function (m) { forms[m[0]] = monday(v[m[0]]); if (f && document.activeElement !== f['f_' + m[0]]) f['f_' + m[0]].value = forms[m[0]].replace('/forms/embed/', '/forms/'); }); drawRef(); }, function (e) { console.error(e); });
    });
  }

  /* ================= People and access (master admins) ================= */
  var PERMS = [['seecal', 'See the calendar'], ['seeweek', 'See checklists and progress'], ['cal', 'Change the calendar'], ['check', 'Check off daily tasks'], ['assign', 'Assign tasks to interns'], ['seetasks', 'See everyone’s assignments'], ['daily', 'Change the daily tabs']];
  var TYPES = [['admin', 'Master admin', 'Everything, in every market, plus people and activity.', PERMS.map(function (p) { return p[0]; })], ['market', 'Market admin', 'Sees their markets, changes the calendar, checks off tasks, assigns interns.', ['seecal', 'seeweek', 'cal', 'check', 'assign']], ['exec', 'Executive viewer', 'Sees checklists, progress and calendars. Changes nothing.', ['seecal', 'seeweek']], ['calview', 'Calendar viewer', 'Sees the calendar only.', ['seecal']], ['intern', 'Intern', 'Sees their own tasks, events they’re on, and referrals.', []], ['none', 'Name only', 'Can be put on events. No login.', []]];
  function roleOf(type) { return type === 'admin' || type === 'intern' || type === 'none' ? type : 'member'; }
  function list(s) { return !s ? '' : s.all ? 'all markets' : A.MARKETS.filter(function (m) { return s[m[0]]; }).map(function (m) { return m[1]; }).join(', '); }
  function summary(p) { if (p.role === 'admin') return 'Everything'; return PERMS.map(function (x) { var l = list(p.perms && p.perms[x[0]]); return l ? x[1] + ': ' + l : ''; }).filter(Boolean).join('; '); }
  function mountPeople(root) {
    A.ready.then(function (me) {
      if (!A.admin()) return; var logins = {}, loaded = false, saved = {}, changed = {}, open = {}, PW = 'portfolios/jake-passwords/';
      root.innerHTML = '<div class="t-head"><h1>People and access</h1><div class="t-row"><button class="t-btn" data-import>Import a list</button><button class="t-btn pri" data-add>Add a person</button></div></div><input type="file" accept=".json,application/json" hidden data-file><div data-imp></div><div data-list><p class="t-mut">Loading…</p></div>';
      /* Passwords you or Courtney set are kept where only master admins can read them. One a person picks for themselves is never saved. */
      function chosen(p) { var s = saved[p.id]; return !!s && ((s.fresh && !p.newpw) || (changed[p.id] || 0) > (s.at || 0)); }
      function pwLine(p) {
        if (p.role === 'none') return ''; if (p.id === 'jake') return '<small>Password: set by email link</small>'; var s = saved[p.id];
        if (chosen(p) || (!s && changed[p.id])) return '<small>Password: they chose their own</small>'; if (!s) return '<small>Password: not saved here</small>';
        return '<small>Password: ' + (open[p.id] ? '<code class="t-pw">' + esc(s.pw) + '</code>' : '••••••••') + ' <button type="button" class="t-show" data-show="' + p.id + '" aria-label="' + (open[p.id] ? 'Hide' : 'Show') + ' ' + esc(p.name) + '’s password">' + (open[p.id] ? 'Hide' : 'Show') + '</button>' + (p.newpw ? ' · works once, then they pick their own' : '') + '</small>';
      }
      function tidy() { if (!loaded || !Object.keys(A.people).length) return; var u = {}; Object.keys(saved).forEach(function (k) { var p = A.people[k]; if (saved[k].pw && (!p || chosen(Object.assign({ id: k }, p)))) u[k + '/pw'] = null; }); if (Object.keys(u).length) db.ref(PW).update(u).catch(function (e) { console.error(e); }); }
      function draw() { if (!loaded) return; tidy(); var l = A.taggable('all'); root.querySelector('[data-list]').innerHTML = TYPES.map(function (r) { var g = l.filter(function (p) { return (p.type || p.role) === r[0]; }); return g.length ? '<h2>' + r[1] + '</h2>' + g.map(function (p) { return '<div class="t-task">' + init(p.name) + '<div><strong>' + esc(p.name) + '</strong><small>' + esc(p.role === 'admin' ? 'All markets' : list(p.markets) || 'No market') + '</small>' + (p.role === 'admin' ? '' : '<small>' + esc(summary(p)) + '</small>') + pwLine(p) + '</div><button class="t-btn" data-p="' + p.id + '">Edit</button></div>'; }).join('') : ''; }).join(''); }
      db.ref('access/logins').on('value', function (s) { logins = s.val() || {}; loaded = true; draw(); }, fail('Logins didn’t load.')); A.onPeople(draw);
      db.ref(PW).on('value', function (s) { saved = s.val() || {}; draw(); }, fail('Passwords didn’t load.'));
      db.ref('activity').limitToLast(3000).on('value', function (s) { changed = {}; s.forEach(function (x) { var v = x.val(); if (v && v.what === 'Changed their password') changed[v.pid] = Math.max(changed[v.pid] || 0, v.at || 0); }); draw(); }, function (e) { console.error(e); });

      /* one person: make the login if there's a password, then save everything together */
      function store(id, rec, pw) {
        return (pw ? A.makeLogin(rec.user, pw) : Promise.resolve(null)).then(function (c) {
          var u = {}; u['access/people/' + id] = rec;
          if (c || rec.role === 'none') Object.keys(logins).forEach(function (k) { if (logins[k] === id) u['access/logins/' + k] = null; });
          if (c) { u['access/logins/' + c.uid] = id; u['usernames/' + rec.user] = c.n; u[PW + id] = { pw: pw, fresh: !!rec.newpw, at: firebase.database.ServerValue.TIMESTAMP }; }
          else if (rec.role === 'none') u[PW + id] = null; else if (rec.newpw && saved[id] && saved[id].pw) u[PW + id + '/fresh'] = true;
          return db.ref().update(u);
        });
      }
      function form(id) {
        var isNew = !id, p = id ? A.people[id] : { name: '', type: 'intern', role: 'intern', markets: {}, perms: {} }, own = id === 'jake', self = id === me.pid, type0 = p.type || p.role, cols = [['all', 'All']].concat(A.MARKETS);
        var d = dialog('<form><h2>' + (isNew ? 'Add a person' : 'Edit ' + esc(p.name)) + '</h2><label>First name<input name="name" required maxlength="40" value="' + esc(p.name) + '"></label><fieldset><legend>Access</legend>' + TYPES.map(function (r) { return '<label class="t-radio"><input type="radio" name="type" value="' + r[0] + '"' + (r[0] === type0 ? ' checked' : '') + (self || own ? ' disabled' : '') + '><span><b>' + r[1] + '</b><small>' + r[2] + '</small></span></label>'; }).join('') + '</fieldset><fieldset data-mk><legend>Markets</legend>' + cols.map(function (m) { return '<label class="t-ck"><input type="checkbox" name="m_' + m[0] + '"' + (p.markets && p.markets[m[0]] ? ' checked' : '') + '> ' + (m[0] === 'all' ? 'All markets' : m[1]) + '</label>'; }).join('') + '</fieldset><details data-fine><summary>Fine-tune what they can see and do</summary><div class="t-gridwrap"><table class="t-perm"><thead><tr><td></td>' + cols.map(function (m) { return '<th>' + m[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + PERMS.map(function (x) { return '<tr><th>' + x[1] + '</th>' + cols.map(function (m) { return '<td><input type="checkbox" name="p_' + x[0] + '_' + m[0] + '" aria-label="' + x[1] + ', ' + m[1] + '"></td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>' + (own ? '<p class="t-mut">Jake’s password is changed from the name menu, or with the email link on the sign-in screen.</p>' : '<div data-pw><label>' + (isNew ? 'Password' : 'New password (leave blank to keep the current one)') + '<input name="pw" autocomplete="off" minlength="6"></label><p class="t-mut" data-as></p><label class="t-ck wide"><input type="checkbox" name="fresh"> Ask them to choose their own at next sign-in</label></div>') + '<p class="t-err" role="alert"></p><div class="t-act">' + (isNew || self || own ? '' : '<button type="button" class="t-btn danger" data-del>Remove</button>') + '<span></span><button type="button" class="t-btn" data-x>Cancel</button><button class="t-btn pri" data-save>Save</button></div></form>');
        var f = d.querySelector('form'), er = d.querySelector('.t-err'), $ = function (s) { return d.querySelector(s); };
        function type() { var r = f.querySelector('[name=type]:checked'); return r ? r.value : type0; }
        function box(x, m) { return f['p_' + x + '_' + m]; }
        function load() { PERMS.forEach(function (x) { cols.forEach(function (m) { box(x[0], m[0]).checked = !!(p.perms && p.perms[x[0]] && p.perms[x[0]][m[0]]); }); }); }
        function preset() { var on = TYPES.filter(function (r) { return r[0] === type(); })[0][3]; PERMS.forEach(function (x) { cols.forEach(function (m) { box(x[0], m[0]).checked = on.indexOf(x[0]) > -1 && f['m_' + m[0]].checked; }); }); }
        function sync() { var r = type(); $('[data-mk]').hidden = r === 'admin'; $('[data-fine]').hidden = r === 'admin' || r === 'none'; if ($('[data-pw]')) { $('[data-pw]').hidden = r === 'none'; $('[data-as]').textContent = f.name.value.trim() || p.user ? 'Signs in as ' + (p.user ? p.name : f.name.value.trim()) + '. Capital letters in the name don’t matter; in the password they do.' : ''; }
          A.MARKETS.forEach(function (m) { f['m_' + m[0]].disabled = f.m_all.checked; }); PERMS.forEach(function (x) { A.MARKETS.forEach(function (m) { box(x[0], m[0]).disabled = box(x[0], 'all').checked; }); }); }
        f.addEventListener('change', function (e) { if (e.target.name === 'type' || /^m_/.test(e.target.name)) preset(); sync(); }); f.addEventListener('input', sync);
        if (isNew) preset(); else load(); sync();
        if ($('[data-del]')) $('[data-del]').onclick = function () { if (!confirm('Remove ' + p.name + '? They lose access right away, and their tasks are deleted.')) return; var u = {}; u['access/people/' + id] = null; u['tasks/' + id] = null; u['tagged/' + id] = null; u[PW + id] = null; Object.keys(logins).forEach(function (k) { if (logins[k] === id) u['access/logins/' + k] = null; }); db.ref().update(u).then(function () { d.close(); A.log('Removed person', p.name); toast(p.name + ' removed'); }, fail('That didn’t save.')); };
        f.onsubmit = function (e) {
          e.preventDefault(); er.textContent = ''; var ty = type(), role = roleOf(ty), name = f.name.value.trim(), user = p.user || A.slug(name), pid = id || user, marks = {}, perms = {}, pw = own || role === 'none' ? '' : f.pw.value, has = Object.keys(logins).some(function (k) { return logins[k] === id; });
          if (!user) { er.textContent = 'Use letters or numbers in the name.'; return; }
          if (isNew && (A.people[pid] || user === 'jake')) { er.textContent = 'There’s already a ' + name + '. Add an initial, like “' + name + ' R”.'; return; }
          if (role === 'admin' || f.m_all.checked) marks.all = true; else A.MARKETS.forEach(function (x) { if (f['m_' + x[0]].checked) marks[x[0]] = true; });
          if (!Object.keys(marks).length) { er.textContent = 'Pick at least one market.'; return; }
          if (role !== 'none' && !own && !has && !pw) { er.textContent = 'Give them a password so they can sign in.'; return; }
          if (pw && pw.length < 6) { er.textContent = 'Passwords need at least 6 characters.'; return; }
          if (role === 'member' || role === 'intern') PERMS.forEach(function (x) { cols.forEach(function (m) { var b = box(x[0], m[0]); if (b.checked && (m[0] === 'all' || !box(x[0], 'all').checked)) (perms[x[0]] = perms[x[0]] || {})[m[0]] = true; }); });
          var rec = { name: name, user: user, type: ty, role: role, markets: marks, perms: perms }; if (!own && role !== 'none' && (f.fresh.checked || (p.newpw && !pw))) rec.newpw = true;
          $('[data-save]').disabled = true;
          store(pid, rec, pw).then(function () { d.close(); A.log(isNew ? 'Added person' : 'Changed access for', name, '', (role === 'none' ? 'Name only' : summary(rec)) + (pw && !isNew ? '; new password' : '')); toast('Saved'); }, function (x) { $('[data-save]').disabled = false; er.textContent = x && x.code === 'auth/weak-password' ? 'That password is too weak. Use at least 6 characters.' : 'That didn’t save. Check your connection and try again.'; console.error(x); });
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
