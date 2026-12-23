/* Wasla — 🤝 partnership requests through the Wasla office (demo layer).
   A handshake button on every business card and storefront opens a request form. The request goes to
   the Wasla office, which checks the fit, books a meeting at the office, and handles the agreement and
   the government paperwork there. Requests are kept in this browser only (localStorage). */
(function () {
  'use strict';
  const KEY = 'wasla-collab-requests-v1';
  const HS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>';
  const T = {
    ar: {
      tip: 'اطلب شراكة', store: 'اطلب شراكة عبر وصلة', title: 'طلب شراكة مع', office: 'مكتب وصلة', close: 'إغلاق',
      how: ['ترسل الطلب', 'مكتب وصلة يحلل التوافق', 'اجتماع في مكتب وصلة', 'العقد والمعاملات الحكومية عندنا'],
      from: 'اسم نشاطك', fromPh: 'مثال: مخبز بركاء', cat: 'نوع نشاطك', type: 'نوع الشراكة',
      types: ['عرض مشترك', 'تقاسم محل أو مساحة', 'تسويق مشترك', 'توريد أو تبادل خدمات', 'فكرة ثانية'],
      want: 'وش تبي من', give: 'وش تقدم أنت', idea: 'فكرتك باختصار', phone: 'رقم التواصل',
      wantPh: 'مثال: يعرضون منتجاتنا في محلهم أيام الويكند', givePh: 'مثال: خصم ١٠٪ لعملائهم وتوصيل مجاني', ideaPh: 'مثال: باقة فطور مشتركة برمز QR واحد',
      send: 'أرسل الطلب لمكتب وصلة', need: 'عبّي اسم نشاطك ووش تبي ووش تقدم، ورقم صحيح.',
      done: 'وصل طلبك لمكتب وصلة ✓', ref: 'رقم الطلب', next: 'فريق وصلة يراجع الطلب خلال ٤٨ ساعة، ويتواصل معك.',
      track: 'تابع طلباتي', seeOffice: 'شوف الطلب من جهة مكتب وصلة', demo: 'عرض توضيحي: الطلبات محفوظة في هذا الجهاز فقط.',
      cats: ['مقهى أو مطعم', 'مخبز وحلويات', 'تجزئة ومحلات', 'تجميل ولياقة', 'خدمات وتقنية', 'فعاليات', 'مشروع طلابي'],
      st: { new: 'جديد · قيد التحليل', ok: 'مناسب · موعد محجوز', no: 'غير مناسب · نقترح شريك بديل' },
      myReq: 'طلباتي', noReq: 'ما عندك طلبات لين الحين.',
      oTitle: 'مكتب وصلة · طلبات الشراكة', oSub: 'كل طلب يمر على فريق وصلة: نحلل التوافق، وإذا مناسب نجمع الطرفين في مكتبنا ونخلص العقد والمعاملات.',
      score: 'نسبة التوافق', checks: ['كل طرف واضح وش يبي ووش يقدم', 'نوع الشراكة محدد', 'نشاطين مختلفين ما يتنافسون مباشرة', 'وسيلة تواصل صحيحة'],
      good: 'مناسب · احجز موعد في المكتب', bad: 'غير مناسب', day: 'اليوم', time: 'الوقت', confirm: 'أكّد الموعد',
      meet: 'موعد في مكتب وصلة', services: 'اللي نخلصه لكم في المكتب', svc: ['صياغة اتفاقية التعاون وتوقيعها', 'تجهيز رمز QR المشترك وقياس النتائج', 'المساعدة في المعاملات الحكومية: السجل التجاري، تراخيص البلدية، وإجراءات وزارة التجارة', 'خطة إطلاق التعاون وتسويقه'],
      alt: 'بنقترح على الطرف الأول شريك أنسب من نفس المنطقة.', sample: 'مثال', badge: 'شراكة', fromLbl: 'من', toLbl: 'إلى'
    },
    en: {
      tip: 'Request a partnership', store: 'Partner through Wasla', title: 'Partnership request with', office: 'Wasla office', close: 'Close',
      how: ['You send a request', 'The Wasla office checks the fit', 'Meeting at the Wasla office', 'Agreement and government paperwork done with us'],
      from: 'Your business name', fromPh: 'e.g. Barka Bakehouse', cat: 'Your business type', type: 'Partnership type',
      types: ['Joint offer', 'Share a shop or space', 'Co-marketing', 'Supply or swap services', 'Another idea'],
      want: 'What you want from', give: 'What you offer', idea: 'Your idea in short', phone: 'Contact number',
      wantPh: 'e.g. Show our products in their shop at weekends', givePh: 'e.g. 10% off for their customers and free delivery', ideaPh: 'e.g. A shared breakfast bundle with one QR code',
      send: 'Send the request to the Wasla office', need: 'Add your business name, what you want, what you offer and a valid number.',
      done: 'Your request reached the Wasla office ✓', ref: 'Reference', next: 'The Wasla team reviews it within 48 hours and contacts you.',
      track: 'Track my requests', seeOffice: 'See it from the Wasla office side', demo: 'Demo: requests are kept on this device only.',
      cats: ['Café or restaurant', 'Bakery and sweets', 'Retail', 'Beauty and fitness', 'Services and tech', 'Events', 'Student project'],
      st: { new: 'New · being analysed', ok: 'Good fit · meeting booked', no: 'Not a fit · suggesting another partner' },
      myReq: 'My requests', noReq: 'You have no requests yet.',
      oTitle: 'Wasla office · partnership requests', oSub: 'Every request goes through the Wasla team: we check the fit, and if it works we bring both sides to our office and finish the agreement and paperwork.',
      score: 'Fit score', checks: ['Each side is clear on what it wants and offers', 'Partnership type is set', 'Two different businesses that do not compete directly', 'Valid contact details'],
      good: 'Good fit · book an office meeting', bad: 'Not a fit', day: 'Day', time: 'Time', confirm: 'Confirm meeting',
      meet: 'Meeting at the Wasla office', services: 'What we finish for you at the office', svc: ['Drafting and signing the collab agreement', 'Setting up the shared QR code and tracking', 'Help with government paperwork: commercial registration, municipality licences and Ministry of Commerce procedures', 'A launch and marketing plan for the collab'],
      alt: 'We will suggest a better-matched partner in the same area.', sample: 'Example', badge: 'Collab', fromLbl: 'From', toLbl: 'To'
    }
  };
  const L = () => (document.documentElement.lang === 'en' ? T.en : T.ar);
  const esc = (x) => String(x == null ? '' : x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const load = () => { try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ } };
  const SAMPLES = [
    { id: 'WS-1042', sample: true, from: 'Barka Bakehouse', fromCat: 1, to: 'Qahwa House Roasters', toCat: 0, type: 0, want: 'نعرض خبزنا الطازج في المقهى كل صباح', give: 'سعر جملة خاص وتوصيل يومي مجاني', idea: 'باقة فطور مشتركة برمز QR واحد', phone: '+968 9000 0000', status: 'new', at: '2026-12-21' },
    { id: 'WS-1039', sample: true, from: 'Wave Fitness Studio', fromCat: 3, to: 'Frankincense & Co.', toCat: 2, type: 2, want: 'منتجات عناية طبيعية لعضواتنا', give: 'ركن عرض داخل النادي وخصم للأعضاء', idea: 'حملة «عافية الشتاء» مشتركة', phone: '+968 9111 1111', status: 'ok', day: 'الأحد', time: '10:00', at: '2026-12-19' }
  ];
  const all = () => [...load(), ...SAMPLES];
  const guessCat = (name) => {
    const n = (name || '').toLowerCase();
    if (/coffee|café|cafe|qahwa|roast|restaurant|kitchen|grill/.test(n)) return 0;
    if (/bake|sweet|cake|bakery|halwa/.test(n)) return 1;
    if (/fitness|beauty|salon|spa|gym/.test(n)) return 3;
    if (/code|tech|studio|labs|detailing|services/.test(n)) return 4;
    if (/event|production/.test(n)) return 5;
    return 2;
  };
  const checks = (r) => [
    (r.want || '').trim().length >= 8 && (r.give || '').trim().length >= 8,
    r.type != null,
    r.fromCat !== r.toCat,
    (r.phone || '').replace(/\D/g, '').length >= 8
  ];
  const score = (r) => checks(r).filter(Boolean).length * 25;
  const days = () => {
    const ar = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], en = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const out = []; const d = new Date();
    while (out.length < 5) { d.setDate(d.getDate() + 1); const w = d.getDay(); if (w === 5 || w === 6) continue; out.push((L() === T.en ? en : ar)[w] + ' ' + d.getDate() + '/' + (d.getMonth() + 1)); }
    return out;
  };

  const css = document.createElement('style');
  css.textContent = `
  .wc-hs{position:absolute;z-index:5;bottom:12px;inset-inline-end:12px;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(255,212,92,.7);background:linear-gradient(135deg,#FFD45C,#F2A100);color:#151008;cursor:pointer;box-shadow:0 10px 22px rgba(0,0,0,.45),0 0 0 4px rgba(245,179,1,.18);transition:transform .2s}
  .wc-hs:hover{transform:scale(1.08) rotate(-6deg)}.wc-hs svg{width:22px;height:22px}
  .wc-hs::after{content:attr(data-tip);position:absolute;top:50%;inset-inline-end:52px;transform:translateY(-50%);white-space:nowrap;background:#151008;color:#FFD45C;font:800 12px system-ui,Tahoma,sans-serif;padding:5px 10px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .2s}
  .wc-hs:hover::after,.wc-hs:focus-visible::after{opacity:1}
  .wc-store{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 16px;border-radius:14px;border:0;background:linear-gradient(135deg,#FFD45C,#F2A100);color:#151008;font:800 14px system-ui,Tahoma,sans-serif;cursor:pointer;box-shadow:0 10px 24px rgba(245,179,1,.25);margin-top:10px}
  .wc-store svg{width:20px;height:20px}
  #wc{position:fixed;inset:0;z-index:9996;background:rgba(5,4,3,.78);backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 12px;font:15px/1.6 system-ui,'Segoe UI',Tahoma,sans-serif;color:#f4eee2}
  #wc *{box-sizing:border-box;min-width:0}
  #wc .bx{width:min(760px,100%);background:#141210;border:1px solid #33291a;border-radius:24px;box-shadow:0 40px 90px rgba(0,0,0,.6);overflow:hidden}
  #wc .hd{display:flex;align-items:center;gap:12px;padding:16px 18px;border-bottom:1px solid #2b241a;background:radial-gradient(90% 160% at 100% 0%,rgba(245,179,1,.2),transparent 60%)}
  #wc .ic{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#FFD45C,#F2A100);color:#151008;flex:none}#wc .ic svg{width:26px;height:26px}
  #wc h2{margin:0;font-size:19px;font-weight:900;flex:1;line-height:1.3}
  #wc .x{min-width:44px;height:44px;border-radius:12px;border:1px solid #3a3326;background:#1a1712;color:#fff;font-size:22px;cursor:pointer}
  #wc .bd{padding:18px}
  #wc .steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:16px}
  @media(max-width:600px){#wc .steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
  #wc .sp{padding:10px;border-radius:14px;background:#1b1813;border:1px solid #2e281d;font-size:12.5px;font-weight:700;color:#d9cfbd}
  #wc .sp b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#2a2419;color:#FFD45C;margin-bottom:6px;font-size:13px}
  #wc .sp.on{border-color:#F5B301}#wc .sp.on b{background:#F5B301;color:#151008}
  #wc label{display:block;font-size:13px;color:#b9ae99;margin:12px 0 5px;font-weight:700}
  #wc input,#wc textarea,#wc select{width:100%;font:inherit;font-size:16px;color:#fff;background:#0b0a08;border:1px solid #3a3326;border-radius:12px;padding:10px 12px}
  #wc .g2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 12px}@media(max-width:600px){#wc .g2{grid-template-columns:1fr}}
  #wc .chips{display:flex;flex-wrap:wrap;gap:8px}
  #wc .chip{min-height:40px;padding:7px 14px;border-radius:999px;border:1px solid #3a3326;background:#1b1813;color:#e9e1d1;font:700 13.5px system-ui,Tahoma,sans-serif;cursor:pointer}
  #wc .chip[aria-pressed=true]{background:#F5B301;color:#151008;border-color:#F5B301}
  #wc .btn{min-height:46px;padding:10px 18px;border-radius:14px;border:0;background:linear-gradient(135deg,#FFD45C,#F2A100);color:#151008;font:800 15px system-ui,Tahoma,sans-serif;cursor:pointer}
  #wc .btn.gh{background:#1b1813;color:#f4eee2;border:1px solid #3a3326}
  #wc .btn.no{background:#2a1714;color:#ff9a8a;border:1px solid #5a2a22}
  #wc .err{color:#ff9a8a;font-size:13px;margin-top:8px}
  #wc .note{font-size:12.5px;color:#8f8573;margin-top:10px}
  #wc .ok{text-align:center;padding:10px 0}#wc .ok h3{font-size:22px;margin:0 0 6px;color:#7ee2a0}
  #wc .ref{display:inline-block;font:900 20px/1 system-ui,Arial;color:#FFD45C;background:#1b1813;border:1px dashed #F5B301;border-radius:12px;padding:10px 16px;margin:8px 0;direction:ltr}
  #wc .row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:12px;border-radius:16px;background:#1b1813;border:1px solid #2e281d;margin-top:10px;cursor:pointer;text-align:start;width:100%;color:inherit;font:inherit}
  #wc .row.sel{border-color:#F5B301}
  #wc .pill{font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;background:#2a2419;color:#FFD45C;white-space:nowrap}
  #wc .pill.ok{background:#1f3b26;color:#7ee2a0}#wc .pill.no{background:#3a1a16;color:#ff9a8a}
  #wc .meter{height:12px;border-radius:6px;background:#221e17;overflow:hidden;margin:6px 0 10px}#wc .meter i{display:block;height:100%;background:linear-gradient(90deg,#F2A100,#FFD45C);border-radius:6px}
  #wc ul{list-style:none;padding:0;margin:6px 0}#wc li{display:flex;gap:8px;margin:5px 0}
  #wc .y{color:#7ee2a0;font-weight:900}#wc .n{color:#ff9a8a;font-weight:900}
  #wc .card{margin-top:12px;padding:14px;border-radius:16px;background:#0f0d0a;border:1px solid #2e281d}
  #wc .act{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
  #wc .btn:focus-visible,#wc .chip:focus-visible,#wc .x:focus-visible,#wc .row:focus-visible,.wc-hs:focus-visible,.wc-store:focus-visible{outline:3px solid #FFD45C;outline-offset:2px}
  `;
  document.head.appendChild(css);

  let box = null, st = {};
  const shell = (title, body) => {
    if (!box) { box = document.createElement('div'); box.id = 'wc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('data-testid', 'collab-request'); document.body.appendChild(box); bind(); }
    box.dir = L() === T.en ? 'ltr' : 'rtl';
    box.innerHTML = `<div class="bx"><div class="hd"><span class="ic">${HS}</span><h2>${title}</h2><button class="x" data-a="close" aria-label="${L().close}">×</button></div><div class="bd">${body}</div></div>`;
    box.hidden = false; document.body.style.overflow = 'hidden';
  };
  const stepsHtml = (on) => `<div class="steps">${L().how.map((s, k) => `<div class="sp${k <= on ? ' on' : ''}"><b>${k + 1}</b>${s}</div>`).join('')}</div>`;

  const openForm = (to) => {
    const t = L(); st = { view: 'form', to, toCat: guessCat(to), type: st.type != null && st.to === to ? st.type : null, err: false };
    shell(`${t.title} ${esc(to)}`, `${stepsHtml(-1)}
      <div class="g2"><div><label for="wc-from">${t.from}</label><input id="wc-from" maxlength="60" placeholder="${t.fromPh}"></div>
      <div><label for="wc-cat">${t.cat}</label><select id="wc-cat">${t.cats.map((c, k) => `<option value="${k}">${c}</option>`).join('')}</select></div></div>
      <label>${t.type}</label><div class="chips" role="group">${t.types.map((c, k) => `<button type="button" class="chip" data-type="${k}" aria-pressed="false">${c}</button>`).join('')}</div>
      <label for="wc-want">${t.want} ${esc(to)}${t === T.en ? '?' : '؟'}</label><textarea id="wc-want" rows="2" placeholder="${t.wantPh}"></textarea>
      <label for="wc-give">${t.give}</label><textarea id="wc-give" rows="2" placeholder="${t.givePh}"></textarea>
      <div class="g2"><div><label for="wc-idea">${t.idea}</label><input id="wc-idea" maxlength="120" placeholder="${t.ideaPh}"></div>
      <div><label for="wc-phone">${t.phone}</label><input id="wc-phone" inputmode="tel" placeholder="+968 9XXX XXXX"></div></div>
      <div class="err" id="wc-err" hidden>${t.need}</div>
      <div class="act"><button class="btn" data-a="send" data-testid="collab-send">${t.send}</button><button class="btn gh" data-a="mine">${t.track}</button></div>
      <p class="note">${t.demo}</p>`);
    const f = box.querySelector('#wc-from'); if (f) f.focus();
  };
  const submit = () => {
    const v = (id) => (box.querySelector('#' + id) || {}).value || '';
    const r = { from: v('wc-from').trim(), fromCat: +v('wc-cat'), to: st.to, toCat: st.toCat, type: st.type, want: v('wc-want').trim(), give: v('wc-give').trim(), idea: v('wc-idea').trim(), phone: v('wc-phone').trim() };
    if (r.from.length < 2 || r.want.length < 3 || r.give.length < 3 || r.phone.replace(/\D/g, '').length < 8) { box.querySelector('#wc-err').hidden = false; return; }
    r.id = 'WS-' + (1100 + Math.floor(Math.random() * 8900)); r.status = 'new'; r.at = new Date().toLocaleDateString('en-GB');
    const list = load(); list.unshift(r); save(list);
    const t = L();
    shell(t.done, `${stepsHtml(0)}<div class="ok"><h3>${t.done}</h3><div>${t.ref}</div><div class="ref" data-testid="collab-ref">${r.id}</div><p>${t.next}</p></div>
      <div class="act" style="justify-content:center"><button class="btn" data-a="office" data-id="${r.id}" data-testid="collab-office">${t.seeOffice}</button><button class="btn gh" data-a="mine">${t.track}</button></div><p class="note" style="text-align:center">${t.demo}</p>`);
  };
  const statusPill = (r) => `<span class="pill ${r.status === 'ok' ? 'ok' : r.status === 'no' ? 'no' : ''}">${L().st[r.status]}</span>`;
  const openMine = () => {
    const t = L(), list = load();
    shell(t.myReq, list.length ? list.map((r) => `<div class="row" style="cursor:default"><div><b>${esc(r.to)}</b><div style="font-size:13px;color:#b9ae99">${t.ref}: <span dir="ltr">${r.id}</span> · ${esc(r.at)}</div>${r.status === 'ok' ? `<div style="font-size:13px;color:#7ee2a0">${t.meet}: ${esc(r.day)} · ${esc(r.time)}</div>` : ''}</div>${statusPill(r)}</div>`).join('') + `<div class="act"><button class="btn gh" data-a="office">${t.office}</button></div>` : `<p>${t.noReq}</p><div class="act"><button class="btn gh" data-a="office">${t.office}</button></div>`);
  };
  const openOffice = (id) => {
    const t = L(), list = all();
    const cur = list.find((r) => r.id === (id || st.sel)) || list[0];
    st = { view: 'office', sel: cur && cur.id, day: st.day, time: st.time };
    if (!cur) return shell(t.oTitle, `<p>${t.noReq}</p>`);
    const sc = score(cur), ch = checks(cur);
    let decide = '';
    if (cur.status === 'new') {
      decide = `<div class="act"><button class="btn" data-a="good" data-testid="office-good">${t.good}</button><button class="btn no" data-a="bad">${t.bad}</button></div>
      <div id="wc-book" hidden class="card"><div class="g2"><div><label for="wc-day">${t.day}</label><select id="wc-day">${days().map((d) => `<option>${d}</option>`).join('')}</select></div>
      <div><label for="wc-time">${t.time}</label><select id="wc-time">${['09:00', '10:00', '11:30', '13:00', '16:00', '18:00'].map((h) => `<option>${h}</option>`).join('')}</select></div></div>
      <div class="act"><button class="btn" data-a="book" data-testid="office-book">${t.confirm}</button></div></div>`;
    } else if (cur.status === 'ok') {
      decide = `<div class="card" data-testid="office-meeting"><b style="color:#7ee2a0">✓ ${t.meet}: ${esc(cur.day)} · ${esc(cur.time)}</b><div style="margin-top:8px;font-weight:800">${t.services}</div><ul>${t.svc.map((s) => `<li><span class="y">✓</span>${s}</li>`).join('')}</ul></div>`;
    } else {
      decide = `<div class="card"><b style="color:#ff9a8a">${t.st.no}</b><p style="margin:6px 0 0">${t.alt}</p></div>`;
    }
    shell(t.oTitle, `<p style="margin:0 0 6px;color:#cfc5b2">${t.oSub}</p>
      ${list.map((r) => `<button class="row${r.id === cur.id ? ' sel' : ''}" data-a="pick" data-id="${r.id}"><span><b>${esc(r.from)}</b> → <b>${esc(r.to)}</b>${r.sample ? ` <span class="pill">${t.sample}</span>` : ''}<span style="display:block;font-size:12.5px;color:#b9ae99" dir="auto">${esc(t.types[r.type] || '')} · <span dir="ltr">${r.id}</span></span></span>${statusPill(r)}</button>`).join('')}
      <div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><b>${t.score}</b><b style="color:#FFD45C" data-testid="office-score">${sc}%</b></div>
      <div class="meter"><i style="width:${sc}%"></i></div>
      <ul>${t.checks.map((c, k) => `<li><span class="${ch[k] ? 'y' : 'n'}">${ch[k] ? '✓' : '✗'}</span>${c}</li>`).join('')}</ul>
      <div style="font-size:13.5px;color:#cfc5b2"><b>${t.want} ${esc(cur.to)}:</b> ${esc(cur.want)}<br><b>${t.give}:</b> ${esc(cur.give)}${cur.idea ? `<br><b>${t.idea}:</b> ${esc(cur.idea)}` : ''}</div>
      ${decide}</div><p class="note">${t.demo}</p>`);
  };
  const setStatus = (id, patch) => {
    const list = load(); const i = list.findIndex((r) => r.id === id);
    if (i >= 0) { Object.assign(list[i], patch); save(list); } else { const s = SAMPLES.find((r) => r.id === id); if (s) Object.assign(s, patch); }
  };
  const close = () => { if (box) { box.hidden = true; document.body.style.overflow = ''; } };
  const bind = () => {
    box.addEventListener('click', (e) => {
      if (e.target === box) return close();
      const b = e.target.closest('button'); if (!b) return;
      const a = b.dataset.a;
      if (b.dataset.type != null) { st.type = +b.dataset.type; box.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === b))); return; }
      if (a === 'close') return close();
      if (a === 'send') return submit();
      if (a === 'mine') return openMine();
      if (a === 'office') return openOffice(b.dataset.id);
      if (a === 'pick') return openOffice(b.dataset.id);
      if (a === 'good') { const bk = box.querySelector('#wc-book'); bk.hidden = false; bk.querySelector('select').focus(); return; }
      if (a === 'bad') { setStatus(st.sel, { status: 'no' }); return openOffice(st.sel); }
      if (a === 'book') { setStatus(st.sel, { status: 'ok', day: box.querySelector('#wc-day').value, time: box.querySelector('#wc-time').value }); return openOffice(st.sel); }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && box && !box.hidden) close(); });
  };

  /* ---------- handshake buttons ---------- */
  const mkBtn = (name, cls) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls; b.setAttribute('data-collab-for', name);
    b.setAttribute('aria-label', L().tip + ': ' + name);
    if (cls === 'wc-hs') { b.innerHTML = HS; b.setAttribute('data-tip', L().tip); } else b.innerHTML = HS + '<span>' + L().store + '</span>';
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openForm(name); });
    return b;
  };
  let lang = '';
  const scan = () => {
    const nowLang = document.documentElement.lang;
    if (nowLang !== lang) { lang = nowLang; document.querySelectorAll('.wc-hs,.wc-store').forEach((b) => b.remove()); }
    document.querySelectorAll('main .group.cursor-pointer[class*="rounded-3xl"]').forEach((card) => {
      if (card.querySelector(':scope .wc-hs')) return;
      const h = card.querySelector('h3'); if (!h) return;
      const cover = card.firstElementChild; if (!cover) return;
      if (getComputedStyle(cover).position === 'static') cover.style.position = 'relative';
      cover.appendChild(mkBtn(h.textContent.trim(), 'wc-hs'));
    });
    document.querySelectorAll('.xw-slide-in.fixed h1').forEach((h1) => {
      const host = h1.parentElement; if (!host || host.querySelector('.wc-store')) return;
      host.appendChild(mkBtn(h1.textContent.trim(), 'wc-store'));
    });
  };
  let q = false; const queue = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; scan(); }); } };
  const boot = () => {
    if (!document.body || !document.getElementById('root')) return setTimeout(boot, 60);
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(queue).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    queue();
    window.addEventListener('hashchange', () => { if (location.hash === '#office') openOffice(); });
    if (location.hash === '#office') openOffice();
    window.__waslaCollab = { openForm, openOffice, openMine };
  };
  boot();
})();
