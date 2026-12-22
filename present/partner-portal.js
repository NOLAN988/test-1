/* Wasla — Telecom Partner Portal (demo). Adds a floating button and a full-screen portal
   with 7 interactive tools a telecom partner gains from Wasla. All figures are example data. */
(function () {
  'use strict';
  const T = {
    ar: {
      open: 'بوابة شريك الاتصالات', title: 'بوابة شريك الاتصالات', close: 'إغلاق',
      partnerLabel: 'اسم الشريك', partnerDefault: 'شريك الاتصالات',
      intro: 'وصلة تجمع المشاريع الصغيرة في شبكة رقمية وحدة. هذي الأدوات اللي يستفيد منها مزوّد الاتصالات من الشراكة.',
      demo: 'بيانات توضيحية للعرض، وليست أرقاماً حقيقية.',
      estTitle: 'حاسبة العائد للشريك', estBiz: 'عدد المشاريع على وصلة', estAdopt: 'نسبة اللي يشترون خدمة من الشريك',
      estArpu: 'متوسط الإنفاق الشهري للمشروع (ر.ع)', estNew: 'عملاء أعمال جدد', estMonthly: 'دخل الشريك الشهري', estYearly: 'دخل الشريك السنوي', estComm: 'عمولة وصلة (١٠٪)',
      tabs: ['سوق الخدمات', 'بيانات السوق', 'الرسائل', 'الاستضافة', 'الحساسات الذكية', 'ركن الطلاب', 'المحافظات'],
      t1: 'سوق خدمات الاتصالات للمشاريع', t1d: 'كل مشروع يسجل في وصلة يشوف الخدمات اللي يحتاجها، والشريك يرسل له عرض مباشرة.',
      send: 'أرسل عرض', sent: 'تم الإرسال ✓', leads: 'عروض مرسلة', pipe: 'قيمة الصفقات الشهرية',
      svc: { fiber: 'إنترنت أعمال', line: 'خط تجاري', pos: 'جهاز نقاط بيع', cloud: 'استضافة', sms: 'رسائل' },
      t2: 'لوحة بيانات السوق', t2d: 'وين المشاريع تنمو ووش تحتاج، بدون أي بيانات شخصية.', sector: 'القطاع', all: 'كل القطاعات',
      sectors: { food: 'مطاعم ومقاهي', retail: 'تجزئة', beauty: 'تجميل وصحة', services: 'خدمات' },
      growth: 'نمو التسجيل', needs: 'أكثر احتياج', needList: ['إنترنت أسرع', 'نقاط بيع', 'تسويق رقمي', 'خط تجاري', 'استضافة متجر'],
      t3: 'رسائل SMS وواتساب للأعمال', t3d: 'المشاريع ترسل التذكيرات والعروض لعملائها عبر خدمات رسائل الشريك.',
      seg: 'الفئة', channel: 'القناة', msg: 'نص الرسالة', msgDefault: 'عرض الويكند: قهوة + كيك بـ٢ ر.ع فقط عند شركائنا في بركاء ☕',
      recips: 'المستلمين', cost: 'دخل الشريك من الحملة', sendCamp: 'جدولة الحملة', scheduled: 'تمت جدولة الحملة ✓ (تجريبي)',
      t4: 'متجر رقمي واستضافة محلية', t4d: 'كل مشروع ياخذ متجر رقمي مستضاف داخل عُمان على سحابة الشريك.',
      hosted: 'متاجر مستضافة', inOman: 'بيانات داخل عُمان', move: 'انقل كل المتاجر لسحابة الشريك', hostOn: 'مستضاف محلياً', hostOff: 'خارجي',
      t5: 'حساسات ذكية للمحلات', t5d: 'حساسات إنترنت الأشياء على شبكة الجيل الخامس تعد الزوار في المساحات المشتركة لحظة بلحظة.',
      live: 'مباشر', visitors: 'زوار اليوم', now: 'داخل المحل الحين', peak: 'وقت الذروة', sensors: 'حساسات متصلة',
      t6: 'ركن الطلاب برعاية الشريك', t6d: 'الشريك يرعى رواد الأعمال الطلاب، واسمه يطلع في كل شاشة لركن الطلاب.',
      t6b: 'ركن الطلاب برعاية', students: 'طلاب', unis: 'جامعات', projects: 'مشاريع', activate: 'فعّل الرعاية', active: 'الرعاية مفعّلة ✓',
      t7: 'الوصول لكل المحافظات', t7d: 'فروع الشريك تساعد تسجّل المشاريع خارج مسقط، ووصلة توصلهم بالعملاء.',
      onboarded: 'مشروع مسجّل', target: 'الهدف', govs: ['مسقط', 'جنوب الباطنة', 'شمال الباطنة', 'ظفار', 'الداخلية', 'شمال الشرقية', 'جنوب الشرقية', 'الظاهرة', 'البريمي', 'مسندم', 'الوسطى'],
      omr: 'ر.ع'
    },
    en: {
      open: 'Telecom partner portal', title: 'Telecom partner portal', close: 'Close',
      partnerLabel: 'Partner name', partnerDefault: 'Telecom partner',
      intro: 'Wasla brings small businesses into one digital network. These are the tools a telecom provider gains from the partnership.',
      demo: 'Example data for the demo, not real figures.',
      estTitle: 'Partner revenue calculator', estBiz: 'Businesses on Wasla', estAdopt: 'Share buying a partner service',
      estArpu: 'Average monthly spend per business (OMR)', estNew: 'New business customers', estMonthly: 'Partner revenue per month', estYearly: 'Partner revenue per year', estComm: 'Wasla commission (10%)',
      tabs: ['Services', 'Market data', 'Messaging', 'Hosting', 'Smart sensors', 'Student Corner', 'Governorates'],
      t1: 'Telecom services marketplace', t1d: 'Every business on Wasla sees the services it needs, and the partner sends it an offer directly.',
      send: 'Send offer', sent: 'Sent ✓', leads: 'Offers sent', pipe: 'Monthly deal value',
      svc: { fiber: 'Business internet', line: 'Business line', pos: 'POS device', cloud: 'Hosting', sms: 'Messaging' },
      t2: 'Market insights dashboard', t2d: 'Where businesses are growing and what they need, with no personal data.', sector: 'Sector', all: 'All sectors',
      sectors: { food: 'Food and cafés', retail: 'Retail', beauty: 'Beauty and health', services: 'Services' },
      growth: 'Sign-up growth', needs: 'Top needs', needList: ['Faster internet', 'POS', 'Digital marketing', 'Business line', 'Store hosting'],
      t3: 'Business SMS and WhatsApp', t3d: 'Businesses send reminders and offers to their customers through the partner’s messaging services.',
      seg: 'Segment', channel: 'Channel', msg: 'Message', msgDefault: 'Weekend offer: coffee + cake for OMR 2 at our partners in Barka ☕',
      recips: 'Recipients', cost: 'Partner revenue from this campaign', sendCamp: 'Schedule campaign', scheduled: 'Campaign scheduled ✓ (demo)',
      t4: 'Digital store and local hosting', t4d: 'Every business gets a digital store hosted inside Oman on the partner’s cloud.',
      hosted: 'Stores hosted', inOman: 'Data inside Oman', move: 'Move all stores to the partner cloud', hostOn: 'Hosted locally', hostOff: 'External',
      t5: 'Smart shop sensors', t5d: 'IoT sensors on the 5G network count visitors in shared spaces in real time.',
      live: 'Live', visitors: 'Visitors today', now: 'In the shop now', peak: 'Peak time', sensors: 'Sensors online',
      t6: 'Student Corner sponsorship', t6d: 'The partner sponsors student founders, and its name appears on every Student Corner screen.',
      t6b: 'Student Corner powered by', students: 'Students', unis: 'Universities', projects: 'Projects', activate: 'Activate sponsorship', active: 'Sponsorship active ✓',
      t7: 'Reach every governorate', t7d: 'The partner’s branches help onboard businesses outside Muscat, and Wasla connects them to customers.',
      onboarded: 'businesses onboarded', target: 'Target', govs: ['Muscat', 'South Batinah', 'North Batinah', 'Dhofar', 'Dakhiliyah', 'North Sharqiyah', 'South Sharqiyah', 'Dhahirah', 'Buraimi', 'Musandam', 'Wusta'],
      omr: 'OMR'
    }
  };
  const BIZ = [
    { n: 'Qahwa House Roasters', a: 'Muscat', s: 'food', need: ['fiber', 'pos'], v: 38 },
    { n: 'Barka Bakehouse', a: 'Barka', s: 'food', need: ['pos', 'sms'], v: 22 },
    { n: 'Wave Fitness Studio', a: 'Muscat', s: 'beauty', need: ['fiber', 'line', 'sms'], v: 45 },
    { n: 'Dune Drive Detailing', a: 'Seeb', s: 'services', need: ['line', 'pos'], v: 27 },
    { n: 'Frankincense & Co.', a: 'Salalah', s: 'retail', need: ['cloud', 'pos'], v: 31 },
    { n: 'Muscat Code Labs', a: 'Muscat', s: 'services', need: ['fiber', 'cloud'], v: 60 }
  ];
  const GROW = { all: [92, 64, 48, 37, 29, 24, 19, 16, 9, 5, 4], food: [40, 30, 21, 18, 12, 10, 8, 7, 4, 2, 2], retail: [22, 15, 12, 9, 8, 6, 5, 4, 2, 1, 1], beauty: [16, 10, 8, 5, 5, 4, 3, 3, 2, 1, 1], services: [14, 9, 7, 5, 4, 4, 3, 2, 1, 1, 0] };
  const ONB = [[420, 600], [180, 300], [140, 250], [95, 200], [70, 150], [55, 120], [40, 100], [35, 90], [20, 60], [8, 30], [5, 20]];
  const st = { tab: 0, sent: {}, hosted: [true, false, false, true, false, false], sponsor: false, partner: '', seg: 'all', ch: 'sms', msg: null, sched: false, biz: 1000, adopt: 30, arpu: 25, visitors: 0, now: 0, flow: [], timer: null };
  try { const v = localStorage.getItem('wasla-partner-name'); if (v) st.partner = v; } catch (e) { /* storage unavailable */ }
  const L = () => (document.documentElement.dir === 'ltr' || document.documentElement.lang === 'en' ? T.en : T.ar);
  const esc = (x) => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const pname = () => esc(st.partner.trim() || L().partnerDefault);

  const css = document.createElement('style');
  css.textContent = `
  #wp-btn{position:fixed;z-index:9990;bottom:calc(84px + env(safe-area-inset-bottom,0px));inset-inline-end:16px;display:flex;align-items:center;gap:8px;padding:11px 16px;border-radius:999px;border:1px solid rgba(255,212,92,.6);background:linear-gradient(135deg,#FFD45C,#F2A100);color:#151008;font:800 14px/1 system-ui,'Segoe UI',Tahoma,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.45),0 0 0 4px rgba(245,179,1,.15);cursor:pointer}
  #wp-btn svg{width:18px;height:18px}
  @media(min-width:1024px){#wp-btn{bottom:24px;inset-inline-end:24px}}
  #wp{position:fixed;inset:0;z-index:9995;background:#0b0a08;color:#f4eee2;overflow-y:auto;font:15px/1.6 system-ui,'Segoe UI',Tahoma,sans-serif;padding-bottom:env(safe-area-inset-bottom,0px)}
  #wp *{box-sizing:border-box;min-width:0}
  #wp .in{max-width:1180px;margin:0 auto;padding:18px max(16px,4vw) 48px}
  #wp .top{position:sticky;top:0;z-index:2;background:rgba(11,10,8,.94);backdrop-filter:blur(10px);border-bottom:1px solid #2b261d}
  #wp .bar{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:12px max(16px,4vw)}
  #wp .mk{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#FFD45C,#F29F00);color:#111;display:grid;place-items:center;font:900 22px Arial;flex:none}
  #wp h1{font-size:clamp(18px,2.4vw,24px);margin:0;font-weight:900;flex:1}
  #wp .x{min-width:44px;height:44px;border-radius:12px;border:1px solid #3a3326;background:#1a1712;color:#fff;font-size:22px;cursor:pointer}
  #wp .hero{margin-top:14px;padding:20px;border-radius:22px;background:radial-gradient(80% 120% at 100% 0%,rgba(245,179,1,.22),transparent 60%),#16130e;border:1px solid #2e281d;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:20px}
  @media(max-width:860px){#wp .hero{grid-template-columns:1fr}}
  #wp .lead{color:#cfc5b2;margin:6px 0 12px}
  #wp label{display:block;font-size:13px;color:#b9ae99;margin:10px 0 4px}
  #wp input[type=text],#wp textarea,#wp select{width:100%;font:inherit;font-size:16px;color:#fff;background:#0b0a08;border:1px solid #3a3326;border-radius:12px;padding:10px 12px}
  #wp input[type=range]{width:100%;accent-color:#F5B301}
  #wp .note{font-size:12.5px;color:#8f8573;margin-top:8px}
  #wp .kpis{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  #wp .kpi{background:#0f0d0a;border:1px solid #2e281d;border-radius:16px;padding:12px 14px}
  #wp .kpi b{display:block;font:900 26px/1.15 system-ui,Arial;color:#FFD45C;direction:ltr;text-align:start}
  #wp .kpi span{font-size:13px;color:#b9ae99}
  #wp .kpi.g{background:linear-gradient(135deg,#FFD45C,#F2A100);border:0}#wp .kpi.g b,#wp .kpi.g span{color:#151008}
  #wp .tabs{display:flex;gap:8px;overflow-x:auto;padding:16px 0 6px;scrollbar-width:none}
  #wp .tab{flex:none;min-height:42px;padding:8px 16px;border-radius:999px;border:1px solid #3a3326;background:#16130e;color:#e9e1d1;font:700 14px system-ui,Tahoma,sans-serif;cursor:pointer}
  #wp .tab[aria-selected=true]{background:#F5B301;color:#151008;border-color:#F5B301}
  #wp .panel{margin-top:10px;padding:20px;border-radius:22px;background:#16130e;border:1px solid #2e281d}
  #wp h2{margin:0 0 4px;font-size:clamp(19px,2.4vw,24px);font-weight:900}
  #wp .row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;padding:12px 0;border-top:1px solid #2a251c}
  #wp .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
  #wp .chip{font-size:12.5px;padding:3px 10px;border-radius:999px;background:rgba(245,179,1,.12);border:1px solid rgba(245,179,1,.35);color:#FFD45C}
  #wp .btn{min-height:42px;padding:8px 16px;border-radius:12px;border:0;background:#F5B301;color:#151008;font:800 14px system-ui,Tahoma,sans-serif;cursor:pointer}
  #wp .btn.ok{background:#1f3b26;color:#7ee2a0}
  #wp .btn:focus-visible,#wp .tab:focus-visible,#wp .x:focus-visible,#wp-btn:focus-visible{outline:3px solid #FFD45C;outline-offset:2px}
  #wp .g2{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:18px;margin-top:14px}
  @media(max-width:860px){#wp .g2{grid-template-columns:1fr}}
  #wp .bars{display:flex;flex-direction:column;gap:8px}
  #wp .bl{display:grid;grid-template-columns:110px minmax(0,1fr) 46px;align-items:center;gap:8px;font-size:13.5px}
  #wp .bt{height:14px;border-radius:7px;background:#221e17;overflow:hidden}#wp .bt i{display:block;height:100%;border-radius:7px;background:linear-gradient(90deg,#F2A100,#FFD45C);transition:width .5s}
  #wp .bl b{text-align:end;direction:ltr;font-weight:800}
  #wp ol{margin:6px 0 0;padding-inline-start:20px}#wp li{margin:4px 0}
  #wp .phone{border-radius:26px;border:8px solid #2a251c;background:#0b0a08;padding:14px;min-height:220px}
  #wp .bub{background:#1f2c1f;border-radius:14px;padding:10px 12px;font-size:14px;white-space:pre-wrap}
  #wp .grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:12px}
  @media(max-width:600px){#wp .grid3{grid-template-columns:1fr}}
  #wp .sw{display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:6px 10px;border-radius:999px;border:1px solid #3a3326;background:#0f0d0a;cursor:pointer;color:#e9e1d1;min-height:36px}
  #wp .sw.on{border-color:#3e7a50;color:#7ee2a0}
  #wp .flow{display:flex;align-items:flex-end;gap:4px;height:120px;margin-top:10px}
  #wp .flow i{flex:1;background:linear-gradient(180deg,#FFD45C,#a86f00);border-radius:4px 4px 0 0;transition:height .6s}
  #wp .dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 0 rgba(61,220,132,.6);animation:wp-p 1.6s infinite;margin-inline-end:6px}
  @keyframes wp-p{70%{box-shadow:0 0 0 9px rgba(61,220,132,0)}}
  #wp .banner{margin-top:12px;border-radius:20px;padding:20px;background:linear-gradient(120deg,#7c2d12,#0b0a08 80%);border:1px solid #4a2a12}
  #wp .banner b{display:block;font-size:clamp(20px,3vw,28px);font-weight:900}
  @media(max-width:520px){#wp .kpi b{font-size:20px;white-space:nowrap}#wp .kpi{padding:10px 12px}}
  @media(prefers-reduced-motion:reduce){#wp .dot{animation:none}#wp .bt i,#wp .flow i{transition:none}}
  `;
  document.head.appendChild(css);

  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg>';
  const btn = document.createElement('button');
  btn.id = 'wp-btn'; btn.type = 'button'; btn.setAttribute('data-testid', 'partner-portal-btn');
  const wrap = document.createElement('div');
  wrap.id = 'wp'; wrap.hidden = true; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('data-testid', 'partner-portal');
  const setBtn = () => { btn.innerHTML = icon + '<span>' + L().open + '</span>'; };

  const est = () => {
    const nb = st.biz * st.adopt / 100, mo = nb * st.arpu;
    return { nb, mo, yr: mo * 12, comm: mo * 12 * 0.1 };
  };
  const panel = () => {
    const t = L(), i = st.tab;
    if (i === 0) {
      const sentN = Object.keys(st.sent).length, pipe = BIZ.filter((b, k) => st.sent[k]).reduce((s, b) => s + b.v, 0);
      return `<h2>${t.t1}</h2><p class="lead">${t.t1d}</p>
      <div class="kpis" style="max-width:520px"><div class="kpi"><b data-k="leads">${sentN}</b><span>${t.leads}</span></div><div class="kpi"><b>${pipe} ${t.omr}</b><span>${t.pipe}</span></div></div>
      <div style="margin-top:10px">${BIZ.map((b, k) => `<div class="row" data-biz="${k}"><div><b>${esc(b.n)}</b> · <span style="color:#b9ae99">${esc(b.a)}</span><div class="chips">${b.need.map((x) => `<span class="chip">${t.svc[x]}</span>`).join('')}</div></div>
        <button class="btn${st.sent[k] ? ' ok' : ''}" data-send="${k}" ${st.sent[k] ? 'disabled' : ''}>${st.sent[k] ? t.sent : t.send + ' · ' + b.v + ' ' + t.omr}</button></div>`).join('')}</div>`;
    }
    if (i === 1) {
      const d = GROW[st.seg], mx = Math.max(...d);
      return `<h2>${t.t2}</h2><p class="lead">${t.t2d}</p>
      <label for="wp-sec">${t.sector}</label><select id="wp-sec">${['all', 'food', 'retail', 'beauty', 'services'].map((k) => `<option value="${k}" ${st.seg === k ? 'selected' : ''}>${k === 'all' ? t.all : t.sectors[k]}</option>`).join('')}</select>
      <div class="g2"><div><h3 style="margin:0 0 8px">${t.growth}</h3><div class="bars">${t.govs.map((g, k) => `<div class="bl"><span>${g}</span><div class="bt"><i style="width:${(d[k] / mx) * 100}%"></i></div><b>+${d[k]}%</b></div>`).join('')}</div></div>
      <div><h3 style="margin:0 0 8px">${t.needs}</h3><ol>${t.needList.map((n, k) => `<li>${n} <span style="color:#8f8573">· ${[64, 48, 41, 33, 27][k]}%</span></li>`).join('')}</ol></div></div>`;
    }
    if (i === 2) {
      const segN = { all: 1840, food: 720, retail: 510, beauty: 340, services: 270 }[st.seg], rec = segN * 45, rate = st.ch === 'sms' ? 0.008 : 0.012;
      const m = st.msg == null ? t.msgDefault : st.msg;
      return `<h2>${t.t3}</h2><p class="lead">${t.t3d}</p><div class="g2"><div>
      <label for="wp-seg">${t.seg}</label><select id="wp-seg">${['all', 'food', 'retail', 'beauty', 'services'].map((k) => `<option value="${k}" ${st.seg === k ? 'selected' : ''}>${k === 'all' ? t.all : t.sectors[k]}</option>`).join('')}</select>
      <label for="wp-ch">${t.channel}</label><select id="wp-ch"><option value="sms" ${st.ch === 'sms' ? 'selected' : ''}>SMS</option><option value="wa" ${st.ch === 'wa' ? 'selected' : ''}>WhatsApp</option></select>
      <label for="wp-msg">${t.msg}</label><textarea id="wp-msg" rows="3">${esc(m)}</textarea>
      <div class="kpis" style="margin-top:12px"><div class="kpi"><b>${fmt(rec)}</b><span>${t.recips}</span></div><div class="kpi g"><b>${(rec * rate).toFixed(1)} ${t.omr}</b><span>${t.cost}</span></div></div>
      <button class="btn${st.sched ? ' ok' : ''}" id="wp-sched" style="margin-top:12px">${st.sched ? t.scheduled : t.sendCamp}</button></div>
      <div class="phone"><div style="font-size:12px;color:#8f8573;margin-bottom:8px">${st.ch === 'sms' ? 'SMS' : 'WhatsApp'} · Wasla</div><div class="bub" id="wp-prev">${esc(m)}</div></div></div>`;
    }
    if (i === 3) {
      const n = st.hosted.filter(Boolean).length, total = 1200, hostedN = Math.round(total * n / st.hosted.length);
      return `<h2>${t.t4}</h2><p class="lead">${t.t4d}</p>
      <div class="kpis" style="max-width:520px"><div class="kpi"><b>${fmt(hostedN)}</b><span>${t.hosted}</span></div><div class="kpi g"><b>${Math.round(n / st.hosted.length * 100)}%</b><span>${t.inOman}</span></div></div>
      <div style="margin-top:10px">${BIZ.map((b, k) => `<div class="row"><b>${esc(b.n)}</b><button class="sw${st.hosted[k] ? ' on' : ''}" data-host="${k}" aria-pressed="${st.hosted[k]}">${st.hosted[k] ? '● ' + t.hostOn : '○ ' + t.hostOff}</button></div>`).join('')}</div>
      <button class="btn" id="wp-move" style="margin-top:10px">${t.move}</button>`;
    }
    if (i === 4) {
      return `<h2>${t.t5}</h2><p class="lead">${t.t5d}</p>
      <div style="font-weight:800"><span class="dot"></span>${t.live} · Barka Shared Space</div>
      <div class="grid3"><div class="kpi"><b id="wp-vis">${st.visitors}</b><span>${t.visitors}</span></div><div class="kpi"><b id="wp-now">${st.now}</b><span>${t.now}</span></div><div class="kpi g"><b>7:30 PM</b><span>${t.peak}</span></div></div>
      <div class="flow" id="wp-flow" aria-label="${t.visitors}">${st.flow.map((h) => `<i style="height:${h}%"></i>`).join('')}</div>
      <p class="note">${t.sensors}: 6 / 6 · 5G</p>`;
    }
    if (i === 5) {
      return `<h2>${t.t6}</h2><p class="lead">${t.t6d}</p>
      <div class="banner"><span class="chip">🎓 Student Corner</span><b style="margin-top:8px">${t.t6b} ${pname()}</b></div>
      <div class="grid3"><div class="kpi"><b>320</b><span>${t.students}</span></div><div class="kpi"><b>6</b><span>${t.unis}</span></div><div class="kpi"><b>85</b><span>${t.projects}</span></div></div>
      <button class="btn${st.sponsor ? ' ok' : ''}" id="wp-spon" style="margin-top:12px">${st.sponsor ? t.active : t.activate}</button>`;
    }
    const tot = ONB.reduce((s, x) => s + x[0], 0);
    return `<h2>${t.t7}</h2><p class="lead">${t.t7d}</p>
    <div class="kpis" style="max-width:520px;margin-bottom:12px"><div class="kpi g"><b>${fmt(tot)}</b><span>${t.onboarded}</span></div><div class="kpi"><b>11</b><span>${t.govs.length === 11 ? (L() === T.en ? 'governorates' : 'محافظة') : ''}</span></div></div>
    <div class="bars">${t.govs.map((g, k) => `<div class="bl"><span>${g}</span><div class="bt"><i style="width:${(ONB[k][0] / ONB[k][1]) * 100}%"></i></div><b>${ONB[k][0]}</b></div>`).join('')}</div>
    <p class="note">${t.target}: ${fmt(ONB.reduce((s, x) => s + x[1], 0))}</p>`;
  };
  const draw = () => {
    const t = L(), e = est();
    wrap.dir = L() === T.en ? 'ltr' : 'rtl';
    wrap.innerHTML = `<div class="top"><div class="bar"><span class="mk">W</span><h1>${t.title}</h1><button class="x" id="wp-x" aria-label="${t.close}">×</button></div></div>
    <div class="in">
      <div class="hero"><div><p class="lead" style="margin-top:0">${t.intro}</p>
        <label for="wp-name">${t.partnerLabel}</label><input type="text" id="wp-name" maxlength="40" value="${esc(st.partner)}" placeholder="${t.partnerDefault}">
        <p class="note">${t.demo}</p></div>
        <div><h3 style="margin:0 0 6px">${t.estTitle}</h3>
        <label for="wp-biz">${t.estBiz}: <b>${fmt(st.biz)}</b></label><input type="range" id="wp-biz" min="100" max="10000" step="100" value="${st.biz}">
        <label for="wp-ad">${t.estAdopt}: <b>${st.adopt}%</b></label><input type="range" id="wp-ad" min="5" max="80" step="5" value="${st.adopt}">
        <label for="wp-arpu">${t.estArpu}: <b>${st.arpu}</b></label><input type="range" id="wp-arpu" min="5" max="100" step="5" value="${st.arpu}">
        <div class="kpis" style="margin-top:10px"><div class="kpi"><b>${fmt(e.nb)}</b><span>${t.estNew}</span></div><div class="kpi"><b>${fmt(e.mo)} ${t.omr}</b><span>${t.estMonthly}</span></div><div class="kpi g"><b>${fmt(e.yr)} ${t.omr}</b><span>${t.estYearly}</span></div><div class="kpi"><b>${fmt(e.comm)} ${t.omr}</b><span>${t.estComm}</span></div></div></div></div>
      <div class="tabs" role="tablist">${t.tabs.map((x, k) => `<button class="tab" role="tab" data-tab="${k}" aria-selected="${st.tab === k}">${k + 1}. ${x}</button>`).join('')}</div>
      <div class="panel" role="tabpanel" data-panel="${st.tab}">${panel()}</div>
      <p class="note" style="text-align:center;margin-top:16px">${t.demo}</p>
    </div>`;
  };
  const tick = () => {
    if (wrap.hidden || st.tab !== 4) return;
    const add = Math.floor(Math.random() * 3);
    st.visitors += add; st.now = Math.max(3, Math.min(28, st.now + Math.floor(Math.random() * 5) - 2));
    st.flow.push(20 + Math.round(Math.random() * 75)); if (st.flow.length > 24) st.flow.shift();
    const v = wrap.querySelector('#wp-vis'), n = wrap.querySelector('#wp-now'), f = wrap.querySelector('#wp-flow');
    if (v) v.textContent = st.visitors; if (n) n.textContent = st.now;
    if (f) f.innerHTML = st.flow.map((h) => `<i style="height:${h}%"></i>`).join('');
  };
  const open = () => {
    if (!st.flow.length) { for (let k = 0; k < 24; k++) st.flow.push(20 + Math.round(Math.random() * 75)); st.visitors = 186; st.now = 14; }
    draw(); wrap.hidden = false; document.body.style.overflow = 'hidden';
    if (!st.timer && !matchMedia('(prefers-reduced-motion: reduce)').matches) st.timer = setInterval(tick, 1400);
    const x = wrap.querySelector('#wp-x'); if (x) x.focus();
  };
  const close = () => { wrap.hidden = true; document.body.style.overflow = ''; clearInterval(st.timer); st.timer = null; btn.focus(); };
  const keepFocus = (id) => { const el = wrap.querySelector('#' + id); if (el) { el.focus(); if (el.setSelectionRange && el.type === 'text') el.setSelectionRange(el.value.length, el.value.length); } };

  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'wp-x') return close();
    if (b.dataset.tab) { st.tab = +b.dataset.tab; draw(); const tb = wrap.querySelector('[data-tab="' + st.tab + '"]'); if (tb) tb.focus(); return; }
    if (b.dataset.send) { st.sent[b.dataset.send] = 1; return draw(); }
    if (b.dataset.host) { st.hosted[+b.dataset.host] = !st.hosted[+b.dataset.host]; return draw(); }
    if (b.id === 'wp-move') { st.hosted = st.hosted.map(() => true); return draw(); }
    if (b.id === 'wp-sched') { st.sched = true; return draw(); }
    if (b.id === 'wp-spon') { st.sponsor = true; return draw(); }
  });
  wrap.addEventListener('input', (e) => {
    const id = e.target.id;
    if (id === 'wp-name') { st.partner = e.target.value; try { localStorage.setItem('wasla-partner-name', st.partner); } catch (x) { /* storage unavailable */ } if (st.tab === 5) { const bb = wrap.querySelector('.banner b'); if (bb) bb.textContent = L().t6b + ' ' + (st.partner.trim() || L().partnerDefault); } return; }
    if (id === 'wp-msg') { st.msg = e.target.value; const p = wrap.querySelector('#wp-prev'); if (p) p.textContent = st.msg; return; }
    if (id === 'wp-biz' || id === 'wp-ad' || id === 'wp-arpu') { st[{ 'wp-biz': 'biz', 'wp-ad': 'adopt', 'wp-arpu': 'arpu' }[id]] = +e.target.value; draw(); keepFocus(id); }
  });
  wrap.addEventListener('change', (e) => {
    if (e.target.id === 'wp-sec' || e.target.id === 'wp-seg') { st.seg = e.target.value; st.sched = false; draw(); keepFocus(e.target.id); }
    if (e.target.id === 'wp-ch') { st.ch = e.target.value; st.sched = false; draw(); keepFocus('wp-ch'); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !wrap.hidden) close(); });
  btn.addEventListener('click', open);
  window.addEventListener('hashchange', () => { if (location.hash === '#partners') open(); });

  const mount = () => {
    if (!document.body) return setTimeout(mount, 50);
    document.body.appendChild(btn); document.body.appendChild(wrap); setBtn();
    new MutationObserver(() => { setBtn(); if (!wrap.hidden) draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['dir', 'lang'] });
    // Hide the button while the "Who are you?" picker is open.
    const sync = () => { btn.style.display = document.querySelector('[data-testid="role-picker"]') ? 'none' : ''; };
    new MutationObserver(sync).observe(document.body, { childList: true, subtree: true }); sync();
    if (location.hash === '#partners') open();
    window.__waslaPartner = { open, close };
  };
  mount();
})();
