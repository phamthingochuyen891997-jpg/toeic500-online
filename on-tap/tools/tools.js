/* Hộp công cụ giáo viên · Ms. Ngọc Huyền · dùng chung cho các bài giảng
   Gọi tên ngẫu nhiên · đồng hồ nhanh · bút vẽ lên màn hình · bảng trắng · bảng điểm đội · đèn chiếu · đọc to chữ bôi đen
   Phím tắt: G gọi tên · D đồng hồ · B bút · W bảng trắng · S bảng điểm · L đèn chiếu · Esc đóng */
(function () {
  if (window.__gvTools) return; window.__gvTools = 1;
  var K = 'gvtools_' + (document.body.dataset.tools || location.pathname.replace(/\W+/g, '_')) + '_';
  var LS = { g: function (k, d) { try { var v = localStorage.getItem(K + k); return v ? JSON.parse(v) : d } catch (e) { return d } }, s: function (k, v) { try { localStorage.setItem(K + k, JSON.stringify(v)) } catch (e) {} } };
  var NAMES_KEY = 'gvtools_names'; // danh sách học viên dùng chung mọi bài giảng
  var names = (function () { try { return JSON.parse(localStorage.getItem(NAMES_KEY) || '[]') } catch (e) { return [] } })();
  var saveNames = function () { try { localStorage.setItem(NAMES_KEY, JSON.stringify(names)) } catch (e) {} };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) };

  var css = document.createElement('style');
  css.textContent = [
    '.gvt-fab{position:fixed;right:16px;bottom:16px;z-index:9000;display:flex;flex-direction:column;align-items:flex-end;gap:8px;font:600 15px "DM Sans","Segoe UI",system-ui,sans-serif}',
    '.gvt-fab>button{width:54px;height:54px;border-radius:50%;border:0;background:#c41f63;color:#fff;font-size:24px;box-shadow:0 8px 24px rgba(196,31,99,.35);cursor:pointer}',
    '.gvt-menu{display:none;flex-direction:column;gap:6px;background:#fff;color:#36141f;border:1px solid #f1cedb;border-radius:16px;padding:8px;box-shadow:0 12px 32px rgba(120,20,60,.18)}',
    '.gvt-menu.on{display:flex}.gvt-menu button{display:flex;gap:10px;align-items:center;justify-content:space-between;min-width:230px;min-height:42px;border:0;border-radius:10px;background:#fff7fa;color:inherit;font:inherit;padding:0 12px;cursor:pointer;text-align:left}',
    '.gvt-menu button:hover{background:#ffe3ee}.gvt-menu kbd{font:700 12px ui-monospace,monospace;background:#fff;border:1px solid #f1cedb;border-radius:6px;padding:1px 6px;color:#85596b}',
    '.gvt-ov{position:fixed;inset:0;z-index:9100;background:rgba(26,15,20,.55);display:grid;place-items:center;font-family:"DM Sans","Segoe UI",system-ui,sans-serif}',
    '.gvt-box{background:#fff;color:#36141f;border-radius:22px;padding:22px 24px;width:min(640px,94vw);max-height:90vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}',
    '.gvt-box h3{margin:0 0 10px;font:800 1.5rem "Playfair Display",Georgia,serif;color:#c41f63}',
    '.gvt-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}',
    '.gvt-b{min-height:44px;padding:0 16px;border:1px solid #f1cedb;border-radius:12px;background:#fff;color:#36141f;font:700 15px inherit;cursor:pointer}.gvt-b.pri{background:#c41f63;color:#fff;border-color:#c41f63}',
    '.gvt-big{font:800 clamp(2.6rem,9vw,5.5rem)/1.1 "Playfair Display",Georgia,serif;color:#c41f63;text-align:center;margin:14px 0;min-height:1.2em;word-break:break-word}',
    '.gvt-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.gvt-chips span{background:#fff7fa;border:1px solid #f1cedb;border-radius:999px;padding:3px 10px;font-size:.9em}.gvt-chips span.used{opacity:.4;text-decoration:line-through}',
    '.gvt-ta{width:100%;min-height:90px;border:1px solid #f1cedb;border-radius:12px;padding:8px 10px;font:inherit;resize:vertical}',
    '.gvt-clock{font:800 clamp(5rem,24vw,14rem)/1 "Playfair Display",Georgia,serif;color:#c41f63;text-align:center;font-variant-numeric:tabular-nums}.gvt-clock.warn{color:#e8590c}',
    '.gvt-bar{height:12px;border-radius:9px;background:#ffeef4;overflow:hidden;margin:12px 0}.gvt-bar i{display:block;height:100%;background:#c41f63}',
    '.gvt-canvas{position:fixed;inset:0;z-index:9050;cursor:crosshair;touch-action:none}.gvt-canvas.wb{background:#fff}',
    '.gvt-pen{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:9060;display:flex;gap:6px;align-items:center;background:#fff;border:1px solid #f1cedb;border-radius:999px;padding:6px 10px;box-shadow:0 8px 24px rgba(0,0,0,.15);font:600 14px "DM Sans",system-ui,sans-serif}',
    '.gvt-pen button{min-width:36px;height:36px;border-radius:999px;border:2px solid transparent;background:#fff7fa;cursor:pointer;font:inherit;padding:0 10px}.gvt-pen button.on{border-color:#36141f}',
    '.gvt-pen .sw{width:30px;min-width:30px;padding:0}',
    '.gvt-spot{position:fixed;inset:0;z-index:9040;pointer-events:none}',
    '.gvt-teams{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-top:8px}',
    '.gvt-team{border-radius:16px;padding:12px;text-align:center;border:2px solid #f1cedb}.gvt-team input{width:100%;border:0;background:transparent;font:800 1.05rem inherit;text-align:center;color:inherit}',
    '.gvt-team b{display:block;font:800 3rem "Playfair Display",Georgia,serif}',
    '.gvt-dock{position:fixed;left:16px;bottom:16px;z-index:8990;display:flex;gap:6px;flex-wrap:wrap;font:700 15px "DM Sans",system-ui,sans-serif}',
    '.gvt-dock span{background:#fff;border:1px solid #f1cedb;border-radius:999px;padding:6px 12px;box-shadow:0 6px 18px rgba(120,20,60,.15);cursor:pointer}',
    '.gvt-say{position:fixed;z-index:9070;background:#c41f63;color:#fff;border:0;border-radius:999px;padding:6px 12px;font:700 14px "DM Sans",system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.2);cursor:pointer}',
    'body.full .gvt-fab{opacity:.85}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- menu ---------- */
  var fab = document.createElement('div'); fab.className = 'gvt-fab';
  var TOOLS = [['🎲 Gọi tên ngẫu nhiên', 'G', pick], ['⏱ Đồng hồ nhanh', 'D', clockMenu], ['✏️ Bút vẽ lên màn hình', 'B', function () { pen(false) }], ['📝 Bảng trắng', 'W', function () { pen(true) }], ['🏆 Bảng điểm đội', 'S', teams], ['🔦 Đèn chiếu', 'L', spot]];
  fab.innerHTML = '<div class="gvt-menu" id="gvtMenu">' + TOOLS.map(function (t, i) { return '<button data-gvt="' + i + '">' + t[0] + '<kbd>' + t[1] + '</kbd></button>' }).join('') + '<button data-gvt="say">🔊 Bôi đen chữ tiếng Anh để đọc to</button></div><button id="gvtFab" aria-label="Công cụ giáo viên" title="Công cụ giáo viên">🧰</button>';
  document.body.appendChild(fab);
  var menu = fab.querySelector('#gvtMenu');
  fab.querySelector('#gvtFab').onclick = function () { menu.classList.toggle('on') };
  menu.onclick = function (e) { var b = e.target.closest('[data-gvt]'); if (!b) return; menu.classList.remove('on'); if (b.dataset.gvt === 'say') { toast('Bôi đen một từ hoặc câu tiếng Anh trên trang, rồi bấm nút 🔊 hiện ra.'); return } TOOLS[+b.dataset.gvt][2]() };
  var dock = document.createElement('div'); dock.className = 'gvt-dock'; document.body.appendChild(dock);

  var ov = null;
  function open(html) { close(); ov = document.createElement('div'); ov.className = 'gvt-ov'; ov.innerHTML = '<div class="gvt-box">' + html + '</div>'; ov.addEventListener('click', function (e) { if (e.target === ov) close() }); document.body.appendChild(ov); return ov }
  function close() { if (ov) { ov.remove(); ov = null } if (ck && ck.ov) { } }
  function toast(m) { var t = document.createElement('div'); t.textContent = m; t.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9200;background:#36141f;color:#fff;padding:10px 16px;border-radius:12px;font:600 15px "DM Sans",system-ui,sans-serif;max-width:90vw'; document.body.appendChild(t); setTimeout(function () { t.remove() }, 3200) }
  function beep(f, d) { try { var a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.frequency.value = f || 880; g.gain.value = .12; o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime + (d || .25)) } catch (e) {} }

  /* ---------- 1. gọi tên ngẫu nhiên ---------- */
  var used = LS.g('used', []);
  function pick() {
    var o = open('<h3>🎲 Gọi tên ngẫu nhiên</h3><div class="gvt-big" id="gvtName">' + (names.length ? 'Sẵn sàng?' : 'Thêm tên học viên bên dưới') + '</div>' +
      '<div class="gvt-row"><button class="gvt-b pri" id="gvtSpin">🎲 Quay</button><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="gvtNoRep" ' + (LS.g('norep', true) ? 'checked' : '') + '> Không gọi lại bạn đã gọi</label><button class="gvt-b" id="gvtReset">↺ Gọi lại từ đầu</button></div>' +
      '<div class="gvt-chips" id="gvtChips"></div>' +
      '<details style="margin-top:12px"' + (names.length ? '' : ' open') + '><summary style="cursor:pointer;font-weight:700">✏️ Danh sách học viên (mỗi dòng 1 tên, dùng chung cho mọi bài giảng)</summary><textarea class="gvt-ta" id="gvtList" placeholder="Dán danh sách lớp, mỗi dòng 1 tên">' + esc(names.join('\n')) + '</textarea><div class="gvt-row"><button class="gvt-b" id="gvtSave">💾 Lưu danh sách</button></div></details>' +
      '<div class="gvt-row"><span style="flex:1"></span><button class="gvt-b" data-x>Đóng</button></div>');
    var chips = function () { o.querySelector('#gvtChips').innerHTML = names.map(function (n) { return '<span class="' + (used.indexOf(n) >= 0 ? 'used' : '') + '">' + esc(n) + '</span>' }).join('') };
    chips();
    o.querySelector('[data-x]').onclick = close;
    o.querySelector('#gvtSave').onclick = function () { names = o.querySelector('#gvtList').value.split(/\n|,/).map(function (s) { return s.trim() }).filter(Boolean); names = names.filter(function (n, i) { return names.indexOf(n) === i }); saveNames(); used = used.filter(function (n) { return names.indexOf(n) >= 0 }); LS.s('used', used); chips(); o.querySelector('#gvtName').textContent = names.length ? 'Sẵn sàng?' : 'Thêm tên học viên bên dưới' };
    o.querySelector('#gvtReset').onclick = function () { used = []; LS.s('used', used); chips() };
    o.querySelector('#gvtNoRep').onchange = function (e) { LS.s('norep', e.target.checked) };
    o.querySelector('#gvtSpin').onclick = function () {
      if (!names.length) { o.querySelector('details').open = true; return }
      var norep = o.querySelector('#gvtNoRep').checked, pool = norep ? names.filter(function (n) { return used.indexOf(n) < 0 }) : names.slice();
      if (!pool.length) { used = []; pool = names.slice(); toast('Đã gọi hết lớp, bắt đầu vòng mới.') }
      var win = pool[Math.floor(Math.random() * pool.length)], el = o.querySelector('#gvtName'), n = 0, steps = 18;
      (function tick() { el.textContent = names[Math.floor(Math.random() * names.length)]; beep(500 + n * 30, .05); if (++n < steps) setTimeout(tick, 40 + n * 12); else { el.textContent = '🎉 ' + win; beep(988, .35); if (used.indexOf(win) < 0) used.push(win); LS.s('used', used); chips() } })();
    };
  }

  /* ---------- 2. đồng hồ nhanh ---------- */
  var ck = null;
  function clockMenu() {
    var o = open('<h3>⏱ Đồng hồ nhanh</h3><p style="margin:0;color:#85596b">Chiếu toàn màn hình, kêu bíp khi hết giờ. Đồng hồ thu nhỏ ở góc trái dưới khi bấm “Thu nhỏ”.</p><div class="gvt-row">' + [[15, '15 giây'], [30, '30 giây'], [60, '1 phút'], [120, '2 phút'], [180, '3 phút'], [300, '5 phút'], [600, '10 phút']].map(function (x) { return '<button class="gvt-b" data-s="' + x[0] + '">' + x[1] + '</button>' }).join('') + '</div><div class="gvt-row"><input type="number" min="1" max="60" id="gvtMin" placeholder="Phút" style="width:90px;min-height:44px;border:1px solid #f1cedb;border-radius:12px;padding:0 10px;font:inherit"><button class="gvt-b pri" id="gvtGo">▶ Bắt đầu</button><span style="flex:1"></span><button class="gvt-b" data-x>Đóng</button></div>');
    o.querySelector('[data-x]').onclick = close;
    o.querySelectorAll('[data-s]').forEach(function (b) { b.onclick = function () { runClock(+b.dataset.s) } });
    o.querySelector('#gvtGo').onclick = function () { var m = +o.querySelector('#gvtMin').value; if (m > 0) runClock(Math.round(m * 60)) };
  }
  function fmt(s) { s = Math.max(0, s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }
  function runClock(sec) {
    stopClock(); ck = { left: sec, total: sec, paused: false };
    var o = open('<div class="gvt-clock" id="gvtCk">' + fmt(sec) + '</div><div class="gvt-bar"><i id="gvtCkBar" style="width:100%"></i></div><div class="gvt-row" style="justify-content:center"><button class="gvt-b" id="gvtP">⏸ Tạm dừng</button><button class="gvt-b" id="gvtPlus">+30 giây</button><button class="gvt-b" id="gvtMini">🗕 Thu nhỏ</button><button class="gvt-b" id="gvtStop">✕ Dừng</button></div>');
    o.querySelector('.gvt-box').style.width = 'min(900px,96vw)';
    var draw = function () { var t = fmt(ck.left); var a = document.getElementById('gvtCk'); if (a) { a.textContent = ck.left > 0 ? t : '⏰ Hết giờ!'; a.classList.toggle('warn', ck.left <= 10) } var b = document.getElementById('gvtCkBar'); if (b) b.style.width = (100 * ck.left / ck.total) + '%'; var d = document.getElementById('gvtDockCk'); if (d) d.textContent = '⏱ ' + (ck.left > 0 ? t : 'Hết giờ!') };
    ck.iv = setInterval(function () { if (ck.paused) return; ck.left--; if (ck.left <= 3 && ck.left > 0) beep(660, .12); if (ck.left <= 0) { clearInterval(ck.iv); beep(988, .5); setTimeout(function () { beep(988, .5) }, 600); } draw() }, 1000);
    o.querySelector('#gvtP').onclick = function (e) { ck.paused = !ck.paused; e.target.textContent = ck.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng' };
    o.querySelector('#gvtPlus').onclick = function () { ck.left += 30; ck.total += 30; if (!ck.iv || ck.left === 30) { } draw() };
    o.querySelector('#gvtStop').onclick = function () { stopClock(); close() };
    o.querySelector('#gvtMini').onclick = function () { close(); var s = document.createElement('span'); s.id = 'gvtDockCk'; s.title = 'Bấm để phóng to'; s.onclick = function () { var l = ck.left, t = ck.total; s.remove(); clearInterval(ck.iv); runClock(l); ck.total = t }; dock.appendChild(s); draw() };
  }
  function stopClock() { if (ck) { clearInterval(ck.iv); ck = null } var d = document.getElementById('gvtDockCk'); if (d) d.remove() }

  /* ---------- 3–4. bút vẽ & bảng trắng ---------- */
  var cv = null, bar = null;
  function pen(white) {
    if (cv) { endPen(); if (cv === null && white === undefined) return }
    cv = document.createElement('canvas'); cv.className = 'gvt-canvas' + (white ? ' wb' : '');
    var dpr = window.devicePixelRatio || 1; cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; var g = cv.getContext('2d'); g.scale(dpr, dpr); g.lineCap = g.lineJoin = 'round';
    var col = white ? '#1e2240' : '#e11d48', size = 4, mode = 'pen', hist = [], drawing = false, last = null;
    document.body.appendChild(cv);
    bar = document.createElement('div'); bar.className = 'gvt-pen';
    var cols = ['#e11d48', '#2563eb', '#16a34a', '#f59e0b', '#1e2240'];
    bar.innerHTML = '<b style="padding:0 4px">' + (white ? '📝 Bảng trắng' : '✏️ Bút') + '</b>' + cols.map(function (c) { return '<button class="sw" data-c="' + c + '" style="background:' + c + '" aria-label="Màu"></button>' }).join('') +
      '<button data-m="hl" title="Bút dạ quang">🖍</button><button data-m="er" title="Tẩy">🧽</button><button data-z="2">Mảnh</button><button data-z="5">Đậm</button><button data-u title="Hoàn tác">↶</button><button data-cl title="Xoá hết">🗑</button><button data-x title="Đóng (Esc)">✕</button>';
    document.body.appendChild(bar);
    var mark = function () { bar.querySelectorAll('[data-c]').forEach(function (b) { b.classList.toggle('on', mode === 'pen' && b.dataset.c === col) }); bar.querySelector('[data-m="hl"]').classList.toggle('on', mode === 'hl'); bar.querySelector('[data-m="er"]').classList.toggle('on', mode === 'er') }; mark();
    bar.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
      if (d.c) { col = d.c; mode = 'pen' } else if (d.m) mode = mode === d.m ? 'pen' : d.m; else if (d.z) size = +d.z; else if (d.u !== undefined) { hist.pop(); redraw() } else if (d.cl !== undefined) { hist = []; redraw() } else if (d.x !== undefined) { endPen(); return } mark() };
    var redraw = function () { g.clearRect(0, 0, innerWidth, innerHeight); hist.forEach(stroke) };
    function stroke(s) { g.save(); g.globalCompositeOperation = s.m === 'er' ? 'destination-out' : 'source-over'; g.globalAlpha = s.m === 'hl' ? .35 : 1; g.strokeStyle = s.c; g.lineWidth = s.m === 'hl' ? 22 : s.m === 'er' ? 30 : s.z; g.beginPath(); s.p.forEach(function (q, i) { i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]) }); if (s.p.length === 1) g.lineTo(s.p[0][0] + .1, s.p[0][1]); g.stroke(); g.restore() }
    cv.addEventListener('pointerdown', function (e) { drawing = true; cv.setPointerCapture(e.pointerId); last = { c: mode === 'hl' ? '#facc15' : col, z: size, m: mode, p: [[e.clientX, e.clientY]] }; hist.push(last); stroke(last) });
    cv.addEventListener('pointermove', function (e) { if (!drawing) return; last.p.push([e.clientX, e.clientY]); redraw() });
    cv.addEventListener('pointerup', function () { drawing = false });
  }
  function endPen() { if (cv) cv.remove(); if (bar) bar.remove(); cv = bar = null }

  /* ---------- 5. bảng điểm đội ---------- */
  var T = LS.g('teams', [{ n: 'Đội 1', s: 0 }, { n: 'Đội 2', s: 0 }]);
  var TC = ['#ffe3ee', '#e0ecff', '#e3f6ea', '#fff4cc'];
  function teams() {
    var o = open('<h3>🏆 Bảng điểm đội</h3><div class="gvt-teams" id="gvtTeams"></div><div class="gvt-row"><button class="gvt-b" id="gvtAdd">+ Thêm đội</button><button class="gvt-b" id="gvtRm">− Bớt đội</button><button class="gvt-b" id="gvtZero">↺ Về 0</button><button class="gvt-b" id="gvtPin">📌 Ghim góc màn hình</button><span style="flex:1"></span><button class="gvt-b" data-x>Đóng</button></div>');
    var r = function () { var mx = Math.max.apply(null, T.map(function (t) { return t.s })); o.querySelector('#gvtTeams').innerHTML = T.map(function (t, i) { return '<div class="gvt-team" style="background:' + TC[i % 4] + '"><input value="' + esc(t.n) + '" data-tn="' + i + '" aria-label="Tên đội"><b>' + t.s + (t.s && t.s === mx ? ' 👑' : '') + '</b><div class="gvt-row" style="justify-content:center;margin:0"><button class="gvt-b" data-tm="' + i + ':-1">−1</button><button class="gvt-b pri" data-tm="' + i + ':1">+1</button><button class="gvt-b" data-tm="' + i + ':3">+3</button></div></div>' }).join(''); LS.s('teams', T); pinDraw() };
    r();
    o.onclick = function (e) { var b = e.target.closest('[data-tm]'); if (b) { var a = b.dataset.tm.split(':'); T[+a[0]].s += +a[1]; if (+a[1] > 0) beep(880, .12); r() } };
    o.oninput = function (e) { var i = e.target.dataset.tn; if (i !== undefined) { T[+i].n = e.target.value; LS.s('teams', T); pinDraw() } };
    o.querySelector('#gvtAdd').onclick = function () { if (T.length < 4) { T.push({ n: 'Đội ' + (T.length + 1), s: 0 }); r() } };
    o.querySelector('#gvtRm').onclick = function () { if (T.length > 2) { T.pop(); r() } };
    o.querySelector('#gvtZero').onclick = function () { T.forEach(function (t) { t.s = 0 }); r() };
    o.querySelector('#gvtPin').onclick = function () { LS.s('pin', !LS.g('pin', false)); pinDraw(); close() };
    o.querySelector('[data-x]').onclick = close;
  }
  function pinDraw() { var p = document.getElementById('gvtPinT'); if (!LS.g('pin', false)) { if (p) p.remove(); return } if (!p) { p = document.createElement('span'); p.id = 'gvtPinT'; p.title = 'Bấm để mở bảng điểm'; p.onclick = teams; dock.appendChild(p) } p.textContent = '🏆 ' + T.map(function (t) { return t.n + ' ' + t.s }).join(' · ') }
  pinDraw();

  /* ---------- 6. đèn chiếu ---------- */
  var sp = null;
  function spot() {
    if (sp) { sp.remove(); sp = null; return }
    sp = document.createElement('div'); sp.className = 'gvt-spot'; document.body.appendChild(sp);
    var r = 170, mv = function (x, y) { if (sp) sp.style.background = 'radial-gradient(circle ' + r + 'px at ' + x + 'px ' + y + 'px,transparent 0,transparent ' + (r - 4) + 'px,rgba(10,5,10,.72) ' + r + 'px)' };
    mv(innerWidth / 2, innerHeight / 2);
    addEventListener('pointermove', function h(e) { if (!sp) { removeEventListener('pointermove', h); return } mv(e.clientX, e.clientY) });
    addEventListener('wheel', function h(e) { if (!sp) { removeEventListener('wheel', h); return } if (e.altKey) { r = Math.max(80, Math.min(400, r - e.deltaY / 4)); mv(e.clientX, e.clientY) } }, { passive: true });
    toast('🔦 Đèn chiếu bật: di chuột để soi đúng chỗ cần chú ý. Bấm L hoặc Esc để tắt.');
  }

  /* ---------- 7. đọc to chữ bôi đen ---------- */
  var sayBtn = document.createElement('button'); sayBtn.className = 'gvt-say'; sayBtn.textContent = '🔊 Đọc to'; sayBtn.style.display = 'none'; document.body.appendChild(sayBtn);
  var selText = '';
  document.addEventListener('mouseup', function () { setTimeout(function () { var s = window.getSelection(), t = s ? String(s).trim() : ''; if (t && t.length < 400 && /[a-z]/i.test(t) && s.rangeCount) { var rc = s.getRangeAt(0).getBoundingClientRect(); selText = t; sayBtn.style.left = Math.min(innerWidth - 110, rc.left) + 'px'; sayBtn.style.top = Math.max(8, rc.top - 42) + 'px'; sayBtn.style.display = 'block' } else sayBtn.style.display = 'none' }, 10) });
  sayBtn.onmousedown = function (e) { e.preventDefault() };
  sayBtn.onclick = function () { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(selText); u.lang = 'en-US'; u.rate = .9; var v = speechSynthesis.getVoices().find(function (v) { return /^en[-_]US/i.test(v.lang) && /natural|samantha|google|aria|jenny/i.test(v.name) }) || speechSynthesis.getVoices().find(function (v) { return /^en/i.test(v.lang) }); if (v) u.voice = v; speechSynthesis.speak(u) } catch (e) {} sayBtn.style.display = 'none' };

  /* ---------- phím tắt ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.target.matches && e.target.matches('input,textarea,select,[contenteditable]')) return;
    if (e.key === 'Escape') { if (cv) { endPen(); e.stopImmediatePropagation(); return } if (sp) { sp.remove(); sp = null; return } if (ov) { if (ck && document.getElementById('gvtCk')) stopClock(); close() } menu.classList.remove('on'); return }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toLowerCase(), m = { g: pick, d: clockMenu, b: function () { cv ? endPen() : pen(false) }, w: function () { cv ? endPen() : pen(true) }, s: teams, l: spot }[k];
    if (m) { e.preventDefault(); e.stopImmediatePropagation(); m() }
  }, true);
})();
