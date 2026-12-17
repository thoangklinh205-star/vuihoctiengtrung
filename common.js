// Tiện ích dùng chung cho cổng
let ME = null;
async function api(url, opts) {
  opts = opts || {};
  const r = await fetch(url, { method: opts.method || 'GET', headers: opts.body ? { 'Content-Type': 'application/json' } : {},
    body: opts.body ? JSON.stringify(opts.body) : undefined, credentials: 'same-origin' });
  let data = null; try { data = await r.json(); } catch { }
  if (!r.ok) { const e = new Error((data && data.error) || ('Lỗi ' + r.status)); e.status = r.status; throw e; }
  return data;
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function form(sel, fn, errSel) {
  const f = document.querySelector(sel);
  f.onsubmit = async ev => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    const btn = f.querySelector('button:not([type=button])'); if (btn) btn.disabled = true;
    try { if (errSel) document.querySelector(errSel).textContent = ''; await fn(d); }
    catch (e) { if (errSel) document.querySelector(errSel).textContent = e.message; else alert(e.message); }
    finally { if (btn) btn.disabled = false; }
  };
}
function modal(html) {
  const bg = document.createElement('div'); bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal">${html}</div>`;
  document.body.appendChild(bg);
  const close = () => bg.remove();
  bg.addEventListener('click', e => { if (e.target === bg || e.target.hasAttribute('data-close')) close(); });
  return { el: bg, close };
}
function toast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#3b1d0f;color:#fff;padding:10px 18px;border-radius:12px;z-index:99;font-weight:600;box-shadow:0 4px 12px rgba(0,0,0,.3)';
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function avatarMini(av) {
  if (!av || !window.Avatar) return '<span class="av-mini" style="display:inline-flex;align-items:center;justify-content:center">🙂</span>';
  return `<span class="av-mini">${Avatar.render(av, { head: true })}</span>`;
}
function lbTable(rows, me) {
  if (!rows.length) return '<p class="muted">Chưa có ai ghi điểm. Hãy là người đầu tiên! 🎉</p>';
  return `<div class="scroll"><table><thead><tr><th>Hạng</th><th></th><th>Học viên</th><th>Lớp</th><th>Điểm</th><th>⭐</th><th>Ải đã qua</th></tr></thead><tbody>
  ${rows.map(r => `<tr class="${r.userId === me ? 'me' : ''}"><td class="rank r${r.rank}">${r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : r.rank}</td>
    <td>${avatarMini(r.avatar)}</td><td><b>${esc(r.displayName)}</b></td><td>${esc(r.className)}</td><td><b>${r.score}</b></td><td>${r.stars}</td><td>${r.completed}</td></tr>`).join('')}
  </tbody></table></div>`;
}
