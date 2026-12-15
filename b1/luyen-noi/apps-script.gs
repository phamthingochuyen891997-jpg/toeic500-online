/******************************************************************
 * SPEAK B1 · Ms. Ngọc Huyền — máy chủ chấm bài bằng Gemini
 * Dán toàn bộ file này vào Google Apps Script (script.google.com)
 * Chỉ cần sửa 2 dòng ngay dưới đây, rồi làm theo hướng dẫn.
 ******************************************************************/
const GEMINI_KEY   = 'DAN_KHOA_GEMINI_VAO_DAY';   // khoá lấy ở aistudio.google.com/apikey
const TEACHER_PASS = 'DAT_MAT_KHAU_GV';                 // mật khẩu vào trang giáo viên (tự đổi)

// Model sẽ thử lần lượt (Google hay đổi tên model, có sẵn dự phòng)
const MODELS = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.1-flash-lite', 'gemini-3.5-flash'];

/* ---------- Chạy 1 lần: tạo Google Sheet + thư mục ghi âm ---------- */
function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET_ID')) {
    const ss = SpreadsheetApp.create('Speak B1 · Kết quả luyện nói');
    const a = ss.getSheets()[0]; a.setName('Bai noi');
    a.appendRow(['Thời gian','Mã HS','Họ tên','Chủ đề','Dạng','Câu hỏi','Bài nói (chữ)','Điểm /10','Độ dài','Bố cục','Từ vựng','Ngữ pháp','Phát âm','Nhận xét AI','Chi tiết AI (JSON)','File ghi âm','Nhận xét của cô','ID']);
    a.setFrozenRows(1);
    const b = ss.insertSheet('Hoat dong');
    b.appendRow(['Thời gian','Mã HS','Họ tên','Loại','Chủ đề','Nội dung','Điểm']);
    b.setFrozenRows(1);
    p.setProperty('SHEET_ID', ss.getId());
  }
  if (!p.getProperty('FOLDER_ID')) {
    const f = DriveApp.createFolder('Speak B1 · File ghi âm học sinh');
    p.setProperty('FOLDER_ID', f.getId());
  }
  Logger.log('Sheet: https://docs.google.com/spreadsheets/d/' + p.getProperty('SHEET_ID'));
}

/* ---------- Thử khoá Gemini (bấm Chạy để kiểm tra) ---------- */
function testGemini() {
  const r = callGemini([{ text: 'Reply with the JSON {"ok": true}' }]);
  Logger.log(JSON.stringify(r));
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sheet(name) { return SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID')).getSheetByName(name); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.action === 'grade') return out(grade(d));
    if (d.action === 'save') return out(saveProgress(d));
    if (d.action === 'assign' || d.action === 'unassign') {
      if (d.pass !== TEACHER_PASS) return out({ error: 'Sai mật khẩu' });
      return out(d.action === 'assign' ? assign(d) : unassign(d.id));
    }
    if (d.action === 'suggest') return out(suggest(d));
    if (d.action === 'log') { logActivity(d); return out({ ok: true }); }
    if (d.action === 'logs') {
      const ev = (d.events || []).slice(0, 200);
      if (ev.length) {
        const rows = ev.map(x => [new Date(x.t || Date.now()), d.sid || '', d.name || '', x.type || '', x.topic || '', String(x.item || '').slice(0, 300), x.score || '']);
        const sh = sheet('Hoat dong'); sh.getRange(sh.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
      }
      return out({ ok: true, n: ev.length });
    }
    if (d.action === 'comment') {
      if (d.pass !== TEACHER_PASS) return out({ error: 'Sai mật khẩu' });
      const sh = sheet('Bai noi'), ids = sh.getRange(2, 18, Math.max(1, sh.getLastRow() - 1), 1).getValues();
      for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(d.id)) { sh.getRange(i + 2, 17).setValue(d.comment); return out({ ok: true }); }
      return out({ error: 'Không tìm thấy bài' });
    }
    return out({ error: 'unknown action' });
  } catch (err) { return out({ error: String(err) }); }
}

function doGet(e) {
  try {
    const a = e.parameter.action;
    if (a === 'ping') return out({ ok: true });
    if (a === 'load') return out(loadProgress(e.parameter.name, e.parameter.sid));
    if (a === 'assigned') return out({ list: assignedList() });
    if (a === 'list') {
      if (e.parameter.pass !== TEACHER_PASS) return out({ error: 'Sai mật khẩu' });
      return out({ rows: readRows('Bai noi', 600), acts: readRows('Hoat dong', 8000), assigns: assignedList(), prog: progAll() });
    }
    if (a === 'mine') {
      const sid = e.parameter.sid;
      const rows = readRows('Bai noi', 2000).filter(r => r[1] === sid && r[16]).map(r => ({ id: r[17], q: r[5], score: r[7], comment: r[16], t: r[0] }));
      return out({ rows });
    }
    return out({ error: 'unknown action' });
  } catch (err) { return out({ error: String(err) }); }
}

function readRows(name, max) {
  const sh = sheet(name), n = sh.getLastRow() - 1;
  if (n < 1) return [];
  const start = Math.max(2, sh.getLastRow() - max + 1);
  return sh.getRange(start, 1, sh.getLastRow() - start + 1, sh.getLastColumn()).getValues()
    .map(r => r.map(v => v instanceof Date ? v.toISOString() : v)).reverse();
}

function logActivity(d) {
  sheet('Hoat dong').appendRow([new Date(), d.sid || '', d.name || '', d.type || '', d.topic || '', String(d.item || '').slice(0, 300), d.score || '']);
}

/* ---------- Chấm bài ---------- */
function grade(d) {
  // 1) lưu file ghi âm
  let url = '', mime = (d.mime || 'audio/webm').split(';')[0];
  if (d.audio) {
    const ext = mime.indexOf('mp4') >= 0 ? 'm4a' : mime.indexOf('ogg') >= 0 ? 'ogg' : 'webm';
    const blob = Utilities.newBlob(Utilities.base64Decode(d.audio), mime, (d.name || 'hs') + ' - ' + (d.topic || '') + ' - ' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd-MM HHmm') + '.' + ext);
    const f = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('FOLDER_ID')).createFile(blob);
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (x) {}
    url = f.getUrl();
  }
  // 2) gọi Gemini
  const p3 = d.kind === 'p3', p1 = d.kind === 'p1';
  const v1 = d.kind === 'v1', sol = d.kind === 'sol';
  const task = v1 ? 'VSTEP Part 1 (social interaction) – a short answer of 2–3 sentences (about 20–40 seconds): answer directly, then add a reason or example.'
    : sol ? 'VSTEP Part 2 (solution discussion) – choose the best of three options for the situation, give reasons, and explain why the other two options are less suitable (about 2 minutes).'
    : p1 ? 'Part 1 – self-introduction, about 2 minutes (name, hometown, job/study, hobbies, future plans).'
    : p3 ? 'Part 3 – a talk of about 3–4 minutes using the 1–3–1 structure (introduction, three points with reasons/examples, conclusion).'
    : 'Part 2 – answer one question in about 40–60 seconds using A–R–E (Answer, Reason, Example).';
  const prompt =
`You are an experienced B1 English speaking examiner in Vietnam. Grade this learner's spoken answer.
Task: ${task}
Question: ${d.q}
Speech-recognition transcript (may contain recognition errors; trust the AUDIO if provided): "${d.transcript || ''}"
Duration: ${Math.round(d.secs || 0)} seconds.
Score 5 criteria, each 0, 1 or 2 (total /10): fluency (length & flow), structure (${v1 ? 'direct answer + extension' : sol ? 'clear choice + reasons + rejecting the other two options' : p3 ? '1–3–1' : p1 ? 'covers name, hometown, job, hobbies, plans' : 'A–R–E'}), vocabulary (range & topic words), grammar (accuracy), pronunciation (clarity, final sounds, word stress – judge from the audio).
Split the learner's speech into its sentences (in order) for the "sentences" list, covering everything they said. Be encouraging but honest. All explanations in Vietnamese (simple, for A2–B1 learners).
Return ONLY JSON:
{"transcript":"what the learner actually said (from audio)","scores":{"fluency":0,"structure":0,"vocabulary":0,"grammar":0,"pronunciation":0},"total":0,
"summary_vi":"2–3 câu nhận xét chung",
"pronunciation":[{"word":"…","issue_vi":"…"}],
"corrections":[{"wrong":"…","right":"…","why_vi":"…"}],
"tips_vi":["…"],
"better_words":[{"word":"…","vi":"…"}],
"sentences":[{"original":"one sentence/phrase exactly as the learner said it","better":"the corrected, more natural B1+ version of that same sentence","note_vi":"tiếng Việt, mỗi lỗi 1 dòng (ngăn cách bằng \\n), bắt đầu bằng 🔧 nếu là lỗi ngữ pháp/từ, ⬆️ nếu là nâng cấp từ vựng, 🕘 nếu sửa thì; dạng: “sai” → “đúng”: lý do ngắn. Để trống nếu câu đã tốt"}],
"improved":"rewrite of the learner's answer at B1+ level keeping their ideas (${v1 ? '30–50' : sol ? '150–200' : p3 ? '250–320' : p1 ? '120–160' : '60–90'} words)"}`;
  const parts = [{ text: prompt }];
  if (d.audio) parts.push({ inline_data: { mime_type: mime, data: d.audio } });
  const r = callGemini(parts);
  if (r.error) {
    // AI bận: vẫn lưu bài + file ghi âm để cô nghe và chấm tay
    sheet('Bai noi').appendRow([new Date(), d.sid || '', d.name || '', d.topic || '', d.kind || '', d.q || '', d.transcript || '', '', '', '', '', '', '', 'AI chưa chấm được (' + String(r.error).slice(0, 80) + ')', '', url, '', Utilities.getUuid().slice(0, 8)]);
    return { error: r.error, audioUrl: url };
  }
  const s = r.scores || {}, tot = ['fluency','structure','vocabulary','grammar','pronunciation'].reduce((a, k) => a + (Number(s[k]) || 0), 0);
  r.total = tot;
  // 3) lưu vào Sheet
  const id = Utilities.getUuid().slice(0, 8);
  sheet('Bai noi').appendRow([new Date(), d.sid || '', d.name || '', d.topic || '', d.kind || '', d.q || '', r.transcript || d.transcript || '', tot,
    s.fluency, s.structure, s.vocabulary, s.grammar, s.pronunciation, r.summary_vi || '', JSON.stringify(r).slice(0, 45000), url, '', id]);
  r.audioUrl = url; r.id = id;
  return r;
}

function callGemini(parts) {
  let last = '';
  for (let round = 0; round < 2; round++) {
    for (const m of MODELS) {
      let res;
      try {
        res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent?key=' + GEMINI_KEY, {
          method: 'post', contentType: 'application/json', muteHttpExceptions: true,
          payload: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', temperature: 0.3 } })
        });
      } catch (x) { last = 'Lỗi mạng: ' + x; continue; }
      const code = res.getResponseCode(), body = res.getContentText();
      if (code === 200) {
        try {
          const j = JSON.parse(body), txt = j.candidates[0].content.parts.map(x => x.text || '').join('');
          return JSON.parse(txt.replace(/^```json|```$/g, '').trim());
        } catch (x) { last = 'Không đọc được kết quả AI'; continue; }
      }
      last = 'Gemini lỗi ' + code + ': ' + body.slice(0, 200);
      if (code === 400 && body.indexOf('API key') >= 0) return { error: last };
    }
    Utilities.sleep(1500);
  }
  return { error: last };
}

/* ---------- Lưu / khôi phục tiến độ học viên (sheet "Tien do") ---------- */
function fold(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim(); }
function progSheet() {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  let sh = ss.getSheetByName('Tien do');
  if (!sh) { sh = ss.insertSheet('Tien do'); sh.appendRow(['Họ tên', 'Mã máy', 'Cập nhật', 'XP', 'Số bài', 'Số ngày học', 'Dữ liệu (đừng sửa)']); sh.setFrozenRows(1); }
  return sh;
}
function findProg(sh, name, sid) {
  const n = sh.getLastRow() - 1; if (n < 1) return -1;
  const v = sh.getRange(2, 1, n, 2).getValues(), f = fold(name);
  for (let i = 0; i < v.length; i++) if (f && fold(v[i][0]) === f) return i + 2;
  for (let i = 0; i < v.length; i++) if (!f && sid && v[i][1] === sid) return i + 2;
  return -1;
}
function saveProgress(d) {
  if (!d.name) return { error: 'no name' };
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = progSheet(), row = findProg(sh, d.name, d.sid);
    let st = {}; try { st = JSON.parse(d.state).st || {}; } catch (x) {}
    const vals = [[d.name, d.sid || '', new Date(), st.xp || 0, st.done || 0, (st.days || []).length, String(d.state).slice(0, 49000)]];
    if (row > 0) {
      // không ghi đè bằng dữ liệu ít hơn (máy mới chưa đồng bộ)
      const oldXp = Number(sh.getRange(row, 4).getValue()) || 0;
      if ((st.xp || 0) < oldXp) return { ok: true, kept: true };
      sh.getRange(row, 1, 1, 7).setValues(vals);
    } else sh.appendRow(vals[0]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function loadProgress(name, sid) {
  const sh = progSheet(), row = findProg(sh, name, sid);
  if (row < 0) return { state: null };
  return { state: sh.getRange(row, 7).getValue(), updated: sh.getRange(row, 3).getValue() };
}

/* ---------- Gợi ý phần còn thiếu, đi theo đúng ý học viên ---------- */
function suggest(d) {
  const need = (d.need || []).slice(0, 5);
  if (!need.length) return { add: [] };
  const prompt = `A Vietnamese B1 English learner answered a speaking question.
Question: ${d.q}
Learner's answer (corrected): "${d.transcript || ''}"
Their answer is missing these parts: ${need.join(', ')}.
For EACH missing part, in this order, write ONE short natural B1 sentence (10–22 words) that the learner could add.
VERY IMPORTANT: follow the learner's own choice, opinion and facts exactly (same place, same preference, same people). Never contradict or switch their answer. Do not repeat what they already said.
Start Reason with "This is because" or "The main reason is that"; start Example with "For example,". For Part 3/Part 1 parts use the usual openers (First of all, Secondly, Finally, In conclusion / My name is, I come from...).
Return ONLY JSON: {"add":["sentence 1","sentence 2"]}`;
  const r = callGemini([{ text: prompt }]);
  if (r.error) return { error: r.error };
  return { add: (r.add || []).slice(0, need.length) };
}

/* ---------- Bài cô giao (sheet "Bai giao") ---------- */
function assignSheet() {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
  let sh = ss.getSheetByName('Bai giao');
  if (!sh) { sh = ss.insertSheet('Bai giao'); sh.appendRow(['ID', 'Ngày giao', 'Hạn nộp', 'Tiêu đề', 'Giao cho', 'Nội dung (đừng sửa)', 'Lời dặn', 'Trạng thái']); sh.setFrozenRows(1); }
  return sh;
}
function assign(d) {
  const id = Utilities.getUuid().slice(0, 8);
  assignSheet().appendRow([id, new Date(), d.due || '', d.title || 'Bài tập', (d.to || []).join(', '), JSON.stringify(d.items || []), d.note || '', 'Đang giao']);
  return { ok: true, id: id };
}
function unassign(id) {
  const sh = assignSheet(), n = sh.getLastRow() - 1; if (n < 1) return { error: 'Không có bài' };
  const ids = sh.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) { sh.getRange(i + 2, 8).setValue('Đã xoá'); return { ok: true }; }
  return { error: 'Không tìm thấy bài' };
}
function assignedList() {
  const sh = assignSheet(), n = sh.getLastRow() - 1; if (n < 1) return [];
  return sh.getRange(2, 1, n, 8).getValues().filter(r => r[7] !== 'Đã xoá').map(r => {
    let items = []; try { items = JSON.parse(r[5]); } catch (x) {}
    const due = r[2] instanceof Date ? Utilities.formatDate(r[2], 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd') : String(r[2] || '');
    return { id: String(r[0]), created: r[1] instanceof Date ? r[1].toISOString() : r[1], due: due, title: r[3], to: String(r[4] || '').split(',').map(s => s.trim()).filter(String), items: items, note: r[6] };
  }).reverse();
}
function progAll() {
  const sh = progSheet(), n = sh.getLastRow() - 1; if (n < 1) return [];
  return sh.getRange(2, 1, n, 7).getValues().map(r => {
    let prog = {}; try { prog = (JSON.parse(r[6]).st || {}).prog || {}; } catch (x) {}
    return { name: r[0], updated: r[2] instanceof Date ? r[2].toISOString() : r[2], xp: r[3], prog: prog };
  });
}
