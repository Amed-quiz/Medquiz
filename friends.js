/* Study with friends — the room screens. Loaded by index.html only when the student opens the card. */
var CSS = "#zmsf-root{--navy:#0f244d;--pale:#eff5fd;--line:#dee5ef;--ink:#16213a;--muted:#5b6b85;--ok:#1a7f4b;--rest:#b5761a;--away:#8b97aa;\n --serif:Georgia,\"Times New Roman\",serif;--sans:-apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Arial,sans-serif;\n --shadow:0 1px 2px rgba(15,36,77,.05),0 6px 18px rgba(15,36,77,.06)}#zmsf-root *{box-sizing:border-box}#zmsf-root,#zmsf-root{height:100%}#zmsf-root{position:fixed;inset:0;z-index:9999;overflow:auto;-webkit-overflow-scrolling:touch;margin:0;background:var(--pale);font-family:var(--sans);color:var(--ink);display:flex;flex-direction:column}#zmsf-root .bar{display:flex;align-items:center;gap:10px;padding:9px 14px;background:#fff;border-bottom:1px solid var(--line);flex:0 0 auto}#zmsf-root .mark{width:32px;height:32px;border-radius:9px;background:var(--navy);color:#fff;display:grid;place-items:center;font-family:var(--serif);font-size:1rem}#zmsf-root .brand{font-family:var(--serif);font-size:1rem;color:var(--navy);font-weight:600;flex:1}#zmsf-root .tb{font-size:.78rem;font-weight:650;color:var(--navy);border:1px solid var(--line);border-radius:9px;padding:6px 9px;background:#fff}#zmsf-root .wrap{padding:9px 13px 10px;display:flex;flex-direction:column;flex:1;min-height:0}#zmsf-root .top{display:flex;align-items:center;gap:8px;margin:0 0 7px;flex:0 0 auto}#zmsf-root .top h1{font-family:var(--serif);font-size:1rem;color:var(--navy);margin:0;flex:1}#zmsf-root .chips{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 8px}#zmsf-root .chip{border:1px solid #c3d2e6;background:#fff;color:var(--navy);border-radius:999px;padding:7px 12px;font-size:.78rem;font-weight:650;cursor:pointer}#zmsf-root .chip.on{background:var(--navy);color:#fff;border-color:var(--navy)}#zmsf-root .codechip{background:#fff;border:1px solid var(--line);border-radius:9px;padding:5px 9px}#zmsf-root .codechip span{font-family:ui-monospace,Menlo,monospace;font-size:.88rem;font-weight:700;letter-spacing:.16em;color:var(--navy);direction:ltr}#zmsf-root .card{background:#fff;border:1px solid var(--line);border-radius:13px;box-shadow:var(--shadow);padding:8px 10px 9px;margin-bottom:7px}#zmsf-root .tablewrap{position:relative;width:280px;height:280px;margin:0 auto}#zmsf-root .tbl{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:136px;height:136px;border-radius:50%;\n background:radial-gradient(circle at 50% 40%,#f7faff,#e7eefb);border:2px solid #cdd9ec;box-shadow:inset 0 2px 10px rgba(15,36,77,.07)}#zmsf-root .tbl:after{content:\"\";position:absolute;inset:-10px;border-radius:50%;border:1px solid #e2e9f5}#zmsf-root .clock{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center}#zmsf-root .clock b{display:block;font-family:ui-monospace,Menlo,monospace;font-size:1.26rem;font-weight:700;color:var(--navy);direction:ltr;line-height:1.05}#zmsf-root .clock i{display:block;font-style:normal;font-size:.62rem;color:var(--muted);margin-top:2px}#zmsf-root .seat{position:absolute;width:62px;margin-left:-31px;margin-top:-29px;text-align:center}#zmsf-root .av{width:30px;height:30px;margin:0 auto;border-radius:50%;background:#fff;border:2px solid var(--ok);display:grid;place-items:center;\n font-family:ui-monospace,Menlo,monospace;font-size:.6rem;font-weight:700;color:var(--navy);direction:ltr}#zmsf-root .seat.rest .av{border-color:var(--rest)}#zmsf-root .seat.away .av{border-color:var(--away);opacity:.75}#zmsf-root .seat.me .av{background:var(--navy);color:#fff;border-color:var(--navy)}#zmsf-root .nm{font-family:ui-monospace,Menlo,monospace;font-size:.55rem;color:var(--muted);direction:ltr;margin-top:2px}#zmsf-root .stt{font-size:.57rem;font-weight:700;color:var(--ok);margin-top:1px}#zmsf-root .seat.rest .stt{color:var(--rest)}#zmsf-root .seat.away .stt{color:var(--away)}#zmsf-root .seat.me .stt{color:var(--navy)}#zmsf-root .row2{display:flex;gap:7px;margin-top:1px}#zmsf-root .mini{flex:1;text-align:center;border:1px solid #c3d2e6;background:#fff;color:var(--navy);border-radius:9px;padding:7px;font-size:.74rem;font-weight:650}#zmsf-root .chatcard{display:flex;flex-direction:column;flex:0 0 auto;height:238px;margin-bottom:7px}#zmsf-root .chatcard h2{font-size:.74rem;color:var(--muted);margin:0 0 6px;font-weight:700;flex:0 0 auto}#zmsf-root .msgs{flex:1;min-height:0;overflow-y:auto}#zmsf-root .msg{max-width:84%;font-size:.78rem;line-height:1.4;border-radius:11px;padding:5px 9px;margin-bottom:5px;background:var(--pale);border:1px solid var(--line)}#zmsf-root .msg .who{display:block;font-family:ui-monospace,Menlo,monospace;font-size:.6rem;color:var(--muted);margin-bottom:1px;direction:ltr;text-align:start}#zmsf-root .msg.mine{margin-inline-start:auto;background:var(--navy);color:#fff;border-color:var(--navy)}#zmsf-root .msg.mine .who{color:#b9cdea}#zmsf-root .inp{display:flex;gap:6px;margin-top:6px;flex:0 0 auto}#zmsf-root .inp div{flex:1;border:1px solid var(--line);border-radius:9px;padding:9px 10px;font-size:.75rem;color:#8b97aa;background:#fff}#zmsf-root .inp button{border:0;background:var(--navy);color:#fff;border-radius:9px;padding:9px 12px;font-family:inherit;font-size:.75rem;font-weight:700}#zmsf-root .big{display:block;width:100%;border:0;border-radius:11px;padding:11px;background:var(--navy);color:#fff;font-family:inherit;font-size:.88rem;font-weight:700;text-align:center;flex:0 0 auto}#zmsf-root .hint{text-align:center;font-size:.68rem;color:var(--muted);margin:4px 0 0;flex:0 0 auto}#zmsf-root .note{text-align:center;font-size:.64rem;color:var(--muted);margin:5px 0 0;line-height:1.45;flex:0 0 auto}#zmsf-root .home-card .hc-t{font-family:var(--serif);font-size:1rem;color:var(--navy);margin-bottom:2px}#zmsf-root .home-card .hc-s{font-size:.74rem;color:var(--muted);margin-bottom:9px}#zmsf-root .mini.p{background:var(--navy);color:#fff;border-color:var(--navy)}#zmsf-root .codefield{position:relative;display:grid;place-items:center;height:58px;border:1px solid var(--line);border-radius:11px;background:#fff;margin-bottom:8px}#zmsf-root .codefield.on{border-color:var(--navy);box-shadow:0 0 0 3px rgba(15,36,77,.08)}#zmsf-root .codemask{display:flex;align-items:center;direction:ltr;pointer-events:none;font-family:ui-monospace,Menlo,monospace;font-size:1.34rem;letter-spacing:0;color:var(--navy)}#zmsf-root .codemask .d{color:#a7b3c6;letter-spacing:.28em;margin-right:.06em}#zmsf-root .codemask .t{font-weight:700;letter-spacing:.02em}#zmsf-root .codemask .ph{font-family:var(--sans);font-size:.86rem;letter-spacing:0;color:#a9b4c6;font-style:normal}#zmsf-root .codemask .cr{display:none;width:2px;height:1.15em;background:var(--navy);margin-left:.08em;border-radius:1px;text-decoration:none}#zmsf-root .codefield.on .codemask .cr{display:block;animation:zcrblink 1.1s steps(1) infinite}\n@keyframes zcrblink{50%{opacity:0}}#zmsf-root .codeinput{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:transparent;color:transparent;-webkit-text-fill-color:transparent;caret-color:transparent;font-size:16px;text-align:center;outline:none;text-transform:uppercase}#zmsf-root .big:disabled{opacity:.45}#zmsf-root .choice{border:1px solid var(--line);border-radius:11px;padding:9px 10px;margin-bottom:8px;background:#fbfdff}#zmsf-root .ch-lbl{font-size:.68rem;color:var(--muted);font-weight:700;margin-bottom:6px}#zmsf-root .ch-row{display:flex;gap:6px;margin-bottom:7px}#zmsf-root .ch-opt{flex:1;border:1px solid #c3d2e6;background:#fff;color:var(--navy);border-radius:9px;padding:8px;font-family:inherit;font-size:.72rem;font-weight:700}#zmsf-root .ch-opt.on{background:var(--navy);color:#fff;border-color:var(--navy)}#zmsf-root .ch-prev{font-size:.68rem;color:var(--muted);margin-top:6px}#zmsf-root .ch-prev b{color:var(--navy);font-weight:700}#zmsf-root .ch-apply{display:block;width:100%;border:0;border-radius:9px;padding:9px;background:var(--navy);color:#fff;font-family:inherit;font-size:.76rem;font-weight:700;margin-top:7px}#zmsf-root .namefield{position:relative;display:grid;place-items:center;height:56px;border:1px solid var(--line);border-radius:11px;background:#fff;margin-bottom:8px}#zmsf-root .namefield.on{border-color:var(--navy);box-shadow:0 0 0 3px rgba(15,36,77,.08)}#zmsf-root .nameinput{width:100%;height:100%;border:0;background:transparent;font-family:inherit;font-size:.95rem;color:var(--ink);text-align:center;padding:0 12px;outline:none}#zmsf-root button.codechip{cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:6px}#zmsf-root .cpt{font-size:.58rem;font-weight:700;color:var(--ok);background:#eaf6ef;border-radius:5px;padding:1px 5px}#zmsf-root .field{flex:1;border:1px solid var(--line);border-radius:9px;padding:9px 10px;font-size:.75rem;font-family:inherit;color:var(--ink)}#zmsf-root .msg.empty{color:var(--muted);font-size:.72rem}#zmsf-root .pick-sec{font-family:var(--serif);font-size:.86rem;color:var(--navy);margin:8px 0 4px;font-weight:600}#zmsf-root .pick-les{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:10px;padding:9px 10px;margin-bottom:6px;font-size:.8rem}#zmsf-root .pick-les b{margin-inline-start:auto;color:var(--muted);font-size:.74rem;font-weight:650}#zmsf-root .qmeta{display:flex;justify-content:space-between;font-size:.72rem;color:var(--muted);margin-bottom:7px}#zmsf-root .qmeta b{color:var(--navy)}#zmsf-root .stem{font-size:.88rem;line-height:1.55;margin:0 0 10px;direction:ltr;text-align:left}#zmsf-root .opt{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:10px;padding:10px;margin-bottom:7px;font-size:.8rem;direction:ltr;text-align:left}#zmsf-root .opt.sel{border-color:var(--navy);background:#f4f8ff}#zmsf-root .lbl{width:20px;height:20px;border-radius:50%;background:var(--pale);display:grid;place-items:center;font-size:.7rem;font-weight:700;color:var(--navy);flex:0 0 auto}#zmsf-root .res-row{display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:8px 0;font-size:.78rem}#zmsf-root .res-row b{flex:1;font-weight:600;color:var(--ink);direction:ltr;text-align:left;font-size:.75rem}#zmsf-root .res-row span{color:var(--rest);font-weight:700;font-size:.72rem;white-space:nowrap}\n";
/* Study with friends — client for the `friends` Edge Function.
   Standalone demo build. The real build passes window.ZMS_FRIENDS.pick(section, lesson)
   from index.html so the 25 questions come out of the bank. */
(function () {
  const FN = "https://qcyorlpdqaupfznlmqjg.supabase.co/functions/v1/friends";
  const ANON = "sb_publishable_7A3mc3Mu-zMeaEIh9m2o-g_jgosynkH";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const el = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };
  const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rnd = (n) => Array.from({ length: n }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
  const store = {
    get member() { let m = localStorage.getItem("zmsf_member"); if (!m) { m = rnd(16) + Date.now().toString(36); localStorage.setItem("zmsf_member", m); } return m; },
    /* The app keeps the student code under "zms.code"; "zms_code" is the older key and is
       never written by the current build. Reading only the old key left every seat with the
       same placeholder, so two people in one room collapsed into a single seat. */
    get student() {
      const looks = (v) => typeof v === "string" && /^ZMS-[A-Z0-9]{3,}/i.test(v.trim());
      let c = localStorage.getItem("zms.code");
      if (looks(c)) return c.trim();
      c = localStorage.getItem("zms_code");
      if (looks(c)) return c.trim();
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i) || "";
          if (!/code/i.test(k)) continue;
          const v = localStorage.getItem(k);
          if (looks(v)) return v.trim();
        }
      } catch (e) {}
      /* Nothing found: still let this person sit down, but give them a label of their own
         rather than one string shared by everybody. */
      const m = String(store.member || rnd(12)).toUpperCase().replace(/[^A-Z0-9]/g, "");
      return "ZMS-" + (m.slice(-4) + "AAAA").slice(0, 4) + "-" + (m.slice(0, 3) + "AAA").slice(0, 3);
    },
    set student(v) { localStorage.setItem("zms_code", v); },
    get show() { return localStorage.getItem("zmsf_show") || "code"; },
    set show(v) { localStorage.setItem("zmsf_show", v === "name" ? "name" : "code"); },
    get name() { return localStorage.getItem("zmsf_name") || ""; },
    set name(v) { v ? localStorage.setItem("zmsf_name", v) : localStorage.removeItem("zmsf_name"); },
    get room() { return localStorage.getItem("zmsf_room") || ""; },
    set room(v) { v ? localStorage.setItem("zmsf_room", v) : localStorage.removeItem("zmsf_room"); },
  };

  const REQUEST_TIMEOUT_MS = 15000;
  const REQUEST_TIMEOUT_MESSAGE = "الطلب ما ردّش. جرّب تاني.";
  function uncertainRequest(e) { return !!(e && (e.code === "request_timeout" || e.code === "network_error")); }
  function requestError(e) {
    if (!e) return "الطلب ماكملش. جرّب تاني.";
    if (e.code === "request_timeout" || e.code === "network_error") return REQUEST_TIMEOUT_MESSAGE;
    if (e.code === "room_not_found") return "مفيش غرفة بالكود ده";
    if (e.code === "room_closed") return "الغرفة اتقفلت";
    if (e.code === "room_full") return "الغرفة كاملة · 5 من 5";
    if (e.code === "bad_code") return "الكود 5 حروف";
    if (e.code === "not_in_room") return "مش موجود في الغرفة دي";
    return e.message || "الطلب ماكملش. جرّب تاني.";
  }
  async function api(op, extra = {}) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    let timedOut = false;
    let timer = null;
    const request = (async () => {
      const res = await fetch(FN, {
        method: "POST",
        headers: { apikey: ANON, Authorization: "Bearer " + ANON, "Content-Type": "application/json" },
        body: JSON.stringify({ code: store.room, member: store.member, op, ...extra }),
        ...(controller ? { signal: controller.signal } : {}),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { const e = new Error(body.error || String(res.status)); e.code = body.error || "http_error"; e.status = res.status; throw e; }
      return body;
    })();
    const deadline = new Promise((_, reject) => {
      timer = setTimeout(() => {
        timedOut = true;
        if (controller) controller.abort();
        const e = new Error(REQUEST_TIMEOUT_MESSAGE);
        e.code = "request_timeout";
        reject(e);
      }, REQUEST_TIMEOUT_MS);
    });
    try {
      return await Promise.race([request, deadline]);
    } catch (e) {
      if (timedOut || (e && e.name === "AbortError")) {
        const timeout = new Error(REQUEST_TIMEOUT_MESSAGE);
        timeout.code = "request_timeout";
        throw timeout;
      }
      if (!e || !e.code) {
        const network = new Error(REQUEST_TIMEOUT_MESSAGE);
        network.code = "network_error";
        throw network;
      }
      throw e;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  const state = { view: "home", room: null, messages: [], lastMsg: 0, tick: null, watch: null, polling: false, connectionError: "", round: null, roundSeat: null, picked: null };

  /* ---------- shell ---------- */
  function render() {
    const app = $("#zmsf-app");
    app.innerHTML = "";
    app.append(bar());
    if (state.view === "home") app.append(viewHome());
    if (state.view === "join") app.append(viewJoin());
    if (state.view === "create") app.append(viewCreate());
    if (state.view === "session") app.append(viewSession());
    if (state.view === "pick") app.append(viewPick());
    if (state.view === "waiting") app.append(waitingView());
    if (state.view === "stale") app.append(staleView());

  }
  const bar = () => el("div", "bar", '<div class="mark">Z</div><div class="brand">ZMS 56</div><div class="tb" data-zmsf-close="1">إغلاق</div>');

  /* ---------- home ---------- */
  function viewHome() {
    const w = el("div", "wrap");
    w.append(el("h1", null, "مذاكرة مع أصحابك"));
    w.append(el("p", "sub", "غرفة بكود أو لينك، مؤقت مشترك، وشات."));
    if (state.connectionError) w.append(el("p", "note", state.connectionError));
    const card = el("div", "card home-card");
    card.append(el("div", "hc-t", "Study with friends"));
    card.append(el("div", "hc-s", "من 1 لـ 5 أشخاص · 30 لـ 120 دقيقة"));
    const row = el("div", "row2");
    const b1 = el("button", "mini p", "افتح غرفة");
    const b2 = el("button", "mini", "ادخل بكود");
    b1.onclick = () => { state.view = "create"; render(); };
    b2.onclick = () => { state.view = "join"; render(); };
    row.append(b1, b2);
    card.append(row);
    w.append(card);
    if (store.room) {
      const back = el("button", "big", "ارجع لغرفة " + store.room);
      back.onclick = () => enter(store.room);
      w.append(back);
    }
    return w;
  }

  /* ---------- create ---------- */
  function viewCreate() {
    const w = el("div", "wrap");
    w.append(el("h1", null, "غرفة جديدة"));
    w.append(el("p", "sub", "اختار مدة المذاكرة. الكود بيتعمل بعد كده."));
    const card = el("div", "card");
    const chips = el("div", "chips");
    const mins = [30, 45, 60, 90, 120];
    let chosen = 50;
    const paint = () => { chips.innerHTML = ""; [30, 45, 50, 60, 90, 120].forEach((m) => { const c = el("span", "chip" + (m === chosen ? " on" : ""), String(m)); c.onclick = () => { chosen = m; paint(); }; chips.append(c); }); };
    paint();
    card.append(chips);
    card.append(el("div", "hint", "مدة الجلسة بالدقايق · من 30 لـ 120"));
    const who = displayChooser();
    card.append(who);
    const go = el("button", "big", "افتح الغرفة");
    go.onclick = async () => {
      go.disabled = true; go.textContent = "بيفتح…";
      try {
        if (!who.valid()) { go.disabled = false; go.textContent = "افتح الغرفة"; return alert("اكتب اسمك أو اختار كودك"); }
        const pick = who.value(); store.show = pick.show; store.name = pick.name;
        let code = rnd(5), tries = 0;
        while (true) {
          store.room = code;
          try { state.room = await api("create", { minutes: chosen, student: store.student, show: pick.show, name: pick.name || undefined }); break; }
          catch (e) {
            if (e.code === "code_taken" && ++tries < 6) { code = rnd(5); continue; }
            if (uncertainRequest(e)) {
              state.connectionError = "الطلب ما ردّش. ممكن الغرفة تكون اتفتحت؛ ارجع لنفس الكود قبل ما تفتح واحدة تانية.";
              state.view = "home"; state.sig = ""; render();
              alert(state.connectionError);
              return;
            }
            throw e;
          }
        }
        state.connectionError = "";
        state.view = "session"; startPolling(); render();
      } catch (e) { go.disabled = false; go.textContent = "افتح الغرفة"; alert("مش قدرت أفتح الغرفة: " + e.message); }
    };
    card.append(go);
    w.append(card);
    const back = el("button", "mini", "رجوع"); back.onclick = () => { state.view = "home"; render(); }; w.append(back);
    return w;
  }

  /* ---------- join ---------- */
  /* how you show up in the room: the last two of your own code, or your name. Both options, a live preview. */
  function displayChooser(opts = {}) {
    const wrap = el("div", "choice");
    const st = { show: opts.show || store.show || "code", name: opts.name || store.name || "" };
    wrap.append(el("div", "ch-lbl", "شكلك في الغرفة"));
    const row = el("div", "ch-row");
    const bCode = el("button", "ch-opt", "آخر حرفين من كودك");
    const bName = el("button", "ch-opt", "اسمك");
    row.append(bCode, bName);
    wrap.append(row);
    const nmBox = el("div", "namefield");
    const nmInp = el("input", "nameinput");
    nmInp.maxLength = 24; nmInp.placeholder = "اكتب اسمك"; nmInp.value = st.name;
    nmInp.setAttribute("autocomplete", "off"); nmInp.setAttribute("aria-label", "اسمك");
    nmBox.append(nmInp);
    const prev = el("div", "ch-prev");
    const codeMask = () => { const c = String(store.student || "").replace(/^ZMS-/, ""); return c.length <= 2 ? c : "ZMS-••" + c.slice(-2); };
    const clean = () => st.name.trim().replace(/\s+/g, " ").slice(0, 24);
    const paint = () => {
      bCode.classList.toggle("on", st.show === "code");
      bName.classList.toggle("on", st.show === "name");
      nmBox.style.display = st.show === "name" ? "" : "none";
      const lab = st.show === "name" ? (clean() || "اسمك") : codeMask();
      prev.innerHTML = 'هتظهر في الغرفة كـ <b dir="auto">' + lab + '</b>';
    };
    bCode.onclick = () => { st.show = "code"; paint(); };
    bName.onclick = () => { st.show = "name"; paint(); setTimeout(() => nmInp.focus(), 20); };
    nmInp.addEventListener("input", () => { st.name = nmInp.value; paint(); });
    wrap.append(nmBox, prev);
    paint();
    wrap.value = () => ({ show: st.show, name: st.show === "name" ? clean() : "" });
    wrap.valid = () => st.show === "code" || clean().length > 0;
    return wrap;
  }

  function viewJoin() {
    const w = el("div", "wrap");
    w.append(el("h1", null, "ادخل بكود"));
    w.append(el("p", "sub", "الكود 5 حروف. مفيش بحث ولا لستة غرف."));
    if (state.connectionError) w.append(el("p", "note", state.connectionError));
    const card = el("div", "card");

    /* masked code field: the characters are hidden as they are typed, the last two stay visible.
       A transparent input holds the value; the visible layer draws the dots. */
    const box = el("div", "codefield");
    const shown = el("div", "codemask");
    const inp = el("input", "codeinput");
    inp.maxLength = 5;
    inp.setAttribute("autocapitalize", "characters");
    inp.setAttribute("autocomplete", "off");
    inp.setAttribute("autocorrect", "off");
    inp.setAttribute("spellcheck", "false");
    inp.setAttribute("aria-label", "كود الغرفة");
    box.append(shown, inp);
    card.append(box);

    const go = el("button", "big", "دخول");
    go.disabled = true;

    const maskHtml = (v) => {
      const keep = 2;
      if (!v) return '<i class="ph">الكود</i><u class="cr"></u>';
      if (v.length <= keep) return '<span class="t">' + v + '</span><u class="cr"></u>';
      return '<span class="d">' + "\u2022".repeat(v.length - keep) + '</span><span class="t">' + v.slice(-keep) + '</span><u class="cr"></u>';
    };
    const sync = () => {
      const v = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5);
      if (inp.value !== v) inp.value = v;
      shown.innerHTML = maskHtml(v);
      go.disabled = v.length !== 5;
    };
    inp.addEventListener("input", sync);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !go.disabled) go.click(); });
    inp.addEventListener("focus", () => box.classList.add("on"));
    inp.addEventListener("blur", () => box.classList.remove("on"));
    sync();

    const who = displayChooser();
    card.append(who);

    go.onclick = async () => {
      const code = inp.value.trim().toUpperCase();
      if (code.length !== 5) return alert("الكود 5 حروف");
      if (!who.valid()) return alert("اكتب اسمك أو اختار كودك");
      go.disabled = true;
      try {
        const pick = who.value(); store.show = pick.show; store.name = pick.name;
        store.room = code;
        state.room = await api("join", { student: store.student, show: pick.show, name: pick.name || undefined });
        state.connectionError = "";
        state.view = "session"; startPolling(); render();
      } catch (e) {
        if (!uncertainRequest(e)) store.room = "";
        state.connectionError = uncertainRequest(e) ? "الطلب ما ردّش. جرّب تاني بنفس الكود." : "";
        go.disabled = false;
        alert(e.code === "bad_code" ? "الكود 5 حروف" : e.code === "room_full" ? "الغرفة كاملة · 5 من 5" : e.code === "room_not_found" ? "مفيش غرفة بالكود ده" : e.code === "room_closed" ? "الغرفة اتقفلت" : "مش قدرت أدخل: " + e.message);
      }
    };
    card.append(go);
    w.append(card);
    const back = el("button", "mini", "رجوع"); back.onclick = () => { state.view = "home"; render(); }; w.append(back);
    return w;
  }

  async function enter(code) {
    store.room = code;
    try { state.room = await api("join", { student: store.student }); state.connectionError = ""; state.view = "session"; startPolling(); render(); }
    catch (e) {
      if (!uncertainRequest(e)) store.room = "";
      state.connectionError = requestError(e);
      state.view = "home"; render();
      alert("مش قدرت أدخل: " + requestError(e));
    }
  }

  /* ---------- session ---------- */
  function seatsHtml(n, seats) {
    const R = 104, cx = 140, cy = 140;
    return seats.map((s, i) => {
      const ang = -90 + i * 360 / n, rad = ang * Math.PI / 180;
      const x = cx + R * Math.cos(rad), y = cy + R * Math.sin(rad);
      const cls = (s.mine ? "me " : "") + s.state;
      const word = s.state === "rest" ? "استراحة" : s.state === "away" ? "بعيد" : "بيمذاكر";
      const lab = s.label || s.code;
      const av = s.name ? s.name.slice(0, 2) : s.code.slice(-2);
      return `<div class="seat ${cls}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px"><div class="av">${av}</div><div class="nm" dir="auto">${lab}</div><div class="stt">${word}</div></div>`;
    }).join("");
  }
  function tickClock() {
    const c = document.getElementById("clock");
    if (c) c.textContent = clockText();
    pillTick();
  }

  function clockText() {
    const r = state.room; if (!r || typeof r.timer !== "number") return "00:00";
    const left = r.paused ? r.timer : Math.max(0, r.timer - (Date.now() - (state.timerAt || Date.now())));
    const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }
  function viewSession() {
    const r = state.room, seats = r.seats || [];
    const w = el("div", "wrap");
    const top = el("div", "top");
    top.append(el("h1", null, "غرفة مذاكرة"));
    const chip = el("button", "codechip", `<span>${esc(r.code)}</span>`);
    chip.title = "دوس على الكود عشان يتنسخ";
    chip.onclick = function () { copyCode(r.code); };
    top.append(chip);
    const whoBtn = el("button", "tb", "شكلك");
    whoBtn.onclick = () => { state.who = !state.who; render(); };
    top.append(whoBtn);
    w.append(top);
    w.append(el("p", "note", "الغرفة بتتقفل بعد ساعتين من فتحها."));
    if (state.connectionError) w.append(el("p", "note", state.connectionError));
    if (state.who) {
      const meSeat = (r.seats || []).find((s) => s.mine) || {};
      const who = displayChooser({ show: meSeat.show || store.show, name: meSeat.name || store.name });
      const apply = el("button", "ch-apply", "طبّق");
      apply.onclick = async () => {
        if (!who.valid()) return alert("اكتب اسمك الأول");
        const pick = who.value(); store.show = pick.show; store.name = pick.name;
        try { state.room = await api("display", { show: pick.show, name: pick.name || undefined }); state.who = false; render(); }
        catch (e) { alert("مش قدرت أغيّر الشكل: " + e.message); }
      };
      const box = el("div", "card");
      box.append(who, apply);
      w.append(box);
    }
    const card = el("div", "card");
    const tw = el("div", "tablewrap", `<div class="tbl"><div class="clock"><b id="clock">${clockText()}</b><i>${r.paused ? "متوقف مؤقتًا · " : "باقي · "}${r.minutes} دقيقة</i></div></div>` + seatsHtml(Math.max(seats.length, 1), seats.length ? seats : [{ code: store.student, mine: true, state: "studying" }]));
    card.append(tw);
    const row = el("div", "row2");
    const paused = !!r.paused;
    const p = el("div", paused ? "mini on" : "mini", paused ? "استكمال" : "إيقاف مؤقت");
    const b = el("div", "mini", "استراحة 10 د");
    p.onclick = async () => {
      p.textContent = paused ? "استكمال…" : "بيوقف…";
      try { state.room = await api(paused ? "resume" : "pause"); } catch (e) { alert("مش قدرت: " + e.message); }
      state.timerAt = Date.now(); state.sig = ""; render();
    };
    b.onclick = async () => {
      b.textContent = "بياخد استراحة…";
      try { state.room = await api("break"); } catch (e) { alert("مش قدرت: " + e.message); }
      state.timerAt = Date.now(); state.sig = ""; render();
    };
    row.append(p, b); card.append(row);
    w.append(card);

    const chat = el("div", "card chatcard");
    chat.append(el("h2", null, "الشات"));
    const msgs = el("div", "msgs");
    if (!state.messages.length) msgs.append(el("div", "msg empty", "مفيش رسائل لسه"));
    state.messages.forEach((m) => msgs.append(el("div", "msg" + (m.mine ? " mine" : ""), `<span class="who">${m.mine ? "أنت" : m.code}</span>${m.body}`)));
    chat.append(msgs);
    const inp = el("div", "inp");
    const field = el("input", "field"); field.placeholder = "اكتب رسالة…";
    const send = el("button", null, "إرسال");
    send.onclick = async () => { const t = field.value.trim(); if (!t) return; field.value = ""; try { await api("say", { body: t }); await poll(); } catch (e) { alert("الرسالة مبعتتش: " + e.message); } };
    inp.append(field, send); chat.append(inp);
    w.append(chat);

    const running = !!(r.round && r.round.started_at);
    const start = el("button", "big", running ? "رجوع للاختبار" : "ابدأ اختبار جماعي");
    start.onclick = () => {
      if (r.round && r.round.waiting) { state.view = "waiting"; render(); return; }
      if (running) {
        /* the paper may still be on the page behind the sheet: then just get out of the way */
        const onPaper = window.MQ && MQ.state && MQ.state.quiz && MQ.state.quiz.room;
        if (onPaper) { close(); return; }
        startTest({ chapterId: r.round.section, lessonId: r.round.lesson, no: r.round.no, ids: r.round.ids, part: r.round.part, parts: r.round.parts });
        return;
      }
      state.view = "pick"; render();
    };
    w.append(start);
    w.append(el("p", "hint", "كل أسئلة الدرس · 20 دقيقة لكل اختبار · لو أكتر من 40 بيتقسم اختبارين"));
    const leave = el("button", "big", "مغادرة الغرفة على الجهاز ده");
    leave.onclick = leaveLocalRoom;
    w.append(leave);
    w.append(el("p", "note", "الخروج يوقف التحديث على الجهاز ده بس؛ الغرفة تفضل مفتوحة لحد ما تقفل بعد ساعتين."));
    return w;
  }

  /* ---------- the clock follows him out of the room ---------- */
  function sheetOpen() {
    const root = document.getElementById("zmsf-root");
    return !!(root && getComputedStyle(root).display !== "none");
  }
  function pillTick() {
    const r = state.room;
    let pill = document.getElementById("zmsf-pill");
    if (!store.room || !r || sheetOpen()) { if (pill) pill.remove(); return; }
    if (!pill) {
      pill = document.createElement("button");
      pill.id = "zmsf-pill";
      pill.type = "button";
      pill.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:9998;display:flex;align-items:center;gap:9px;" +
        "background:#0f244d;color:#fff;border:0;border-radius:999px;padding:9px 15px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;" +
        "font-size:.8rem;box-shadow:0 8px 22px rgba(15,36,77,.28);cursor:pointer";
      pill.onclick = function () { openRoom(); };
      document.body.appendChild(pill);
    }
    /* the room's own clock, the same number the room shows inside */
    const left = r.paused ? (r.timer || 0) : Math.max(0, (r.timer || 0) - (Date.now() - (state.timerAt || Date.now())));
    const mm = String(Math.floor(left / 60000)).padStart(2, "0");
    const ss = String(Math.floor((left % 60000) / 1000)).padStart(2, "0");
    const n = state.unread || 0;
    const badge = n
      ? '<span style="min-width:18px;height:18px;border-radius:9px;background:#e0b13a;color:#0f244d;font-weight:800;' +
        'font-size:.68rem;display:inline-flex;align-items:center;justify-content:center;padding:0 5px">' + (n > 9 ? "+9" : String(n)) + '</span>'
      : '';
    pill.innerHTML = '<span style="font-family:ui-monospace,Menlo,monospace;letter-spacing:.14em">' + esc(store.room) + '</span>' +
      '<span style="opacity:.5">·</span>' +
      '<span style="font-family:ui-monospace,Menlo,monospace;font-weight:700">' + mm + ':' + ss + '</span>' + badge;
  }

  /* the pill opens the room he is already in, on whatever it is showing */
  async function openRoom() {
    state.unread = 0;
    mount();
    const root = document.getElementById("zmsf-root");
    if (root) root.style.display = "flex";
    document.documentElement.style.overflow = "hidden";
    if (state.watch) { clearInterval(state.watch); state.watch = null; }
    if (!store.room) { state.view = "home"; render(); return; }
    let fresh = null;
    try { fresh = await api("state"); }
    catch (e) {
      if (!uncertainRequest(e)) store.room = "";
      state.view = "home"; state.connectionError = requestError(e); render();
      return;
    }
    state.connectionError = "";
    state.room = fresh; state.timerAt = Date.now(); state.unread = 0;
    const rd = fresh && fresh.round;
    if (rd && rd.started_at) {
      const onPaper = window.MQ && MQ.state && MQ.state.quiz && MQ.state.quiz.room;
      /* the paper is already the page he is looking at: get the sheet out of its way */
      if (onPaper) { state.test = state.test || { no: rd.no, chapterId: rd.section, lessonId: rd.lesson, part: rd.part, parts: rd.parts, done: false }; close(); return; }
      startTest({ chapterId: rd.section, lessonId: rd.lesson, no: rd.no, ids: rd.ids, part: rd.part, parts: rd.parts });
      return;
    }
    if (rd && rd.waiting) { state.view = "waiting"; state.sig = ""; render(); return; }
    state.view = "session"; state.sig = ""; render();
  }

  /* ---------- the code copies on a tap ---------- */
  function toast(msg) {
    const root = document.getElementById('zmsf-root');
    if (!root) return;
    let t = document.getElementById('zmsf-toast');
    if (!t) { t = el('div'); t.id = 'zmsf-toast'; root.appendChild(t); }
    t.textContent = msg;
    t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:28px;background:#0f244d;color:#fff;' +
      'padding:9px 15px;border-radius:999px;font-size:.8rem;z-index:10001;box-shadow:0 6px 18px rgba(15,36,77,.28);opacity:1;transition:none';
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.style.transition = 'opacity .35s'; t.style.opacity = '0'; }, 1600);
  }
  function fallbackCopy(text) {
    try {
      const a = document.createElement('textarea');
      a.value = text; a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select();
      document.execCommand('copy'); a.remove();
      return true;
    } catch (e) { return false; }
  }
  function copyCode(code) {
    const text = String(code || store.room || '');
    if (!text) return;
    const ok = function () { toast('الكود اتنسخ · ' + text); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(ok)['catch'](function () { if (fallbackCopy(text)) ok(); else toast('الكود: ' + text); });
        return;
      }
    } catch (e) {}
    if (fallbackCopy(text)) ok(); else toast('الكود: ' + text);
  }

  /* ---------- the device's bank is older than the room's ---------- */
  function staleView() {
    const st = state.stale || {};
    const w = el("div", "wrap");
    const top = el("div", "top");
    top.append(el("h1", null, "الأسئلة على جهازك قديمة"));
    w.append(top);
    const card = el("div", "card");
    card.append(el("p", "sub", "نسخة الأسئلة اللي على جهازك مش زي اللي في الغرفة، فممكن يكون ناقص سؤال أو اتنين. نزّل النسخة الجديدة الأول وبعدين نرجع للاختبار."));
    card.append(el("div", "hint", "النسخة عندك: " + esc(st.have || "—") + " · النسخة في الغرفة: " + esc(st.want || "—")));
    w.append(card);
    const go = el("button", "big", "نزّل الأسئلة وارجع للاختبار");
    go.onclick = async function () {
      go.textContent = "بينزّل…";
      try { if (window.MQ && MQ.reloadBank) MQ.reloadBank(); } catch (e) {}
      try { if (window.MQ && MQ.roomtest && MQ.roomtest.ensure) await MQ.roomtest.ensure(); } catch (e) {}
      const t = (state.stale || {}).t;
      state.stale = null;
      if (t) { state.view = "session"; startTest(t); }
      else { state.view = "session"; render(); }
    };
    w.append(go);
    const back = el("button", "mini", "ارجع للغرفة");
    back.onclick = function () { state.stale = null; state.view = "session"; render(); };
    w.append(back);
    return w;
  }

  /* ---------- the room waits for the host to start the clock ---------- */
  function waitingView() {
    const r = state.room || {}, rnd = r.round || {};
    const w = el("div", "wrap");
    const top = el("div", "top");
    top.append(el("h1", null, "مستنيين البداية"));
    const chip = el("button", "codechip", `<span>${esc(r.code || store.room)}</span>`);
    chip.title = "دوس على الكود عشان يتنسخ";
    chip.onclick = function () { copyCode(r.code || store.room); };
    top.append(chip);
    w.append(top);
    const card = el("div", "card");
    card.append(el("p", "sub", (rnd.parts > 1 ? `اختبار ${rnd.part} من ${rnd.parts} · ` : "") +
      "العداد مش بيبدأ غير لما صاحب الغرفة يدوس ابدأ، عشان اللي لسه بييجوا ميتحسبوش."));
    card.append(el("div", "hint", "دوس على الكود فوق عشان تنسخه وتبعته لأصحابك."));
    w.append(card);
    const seats = el("div", "card");
    (r.seats || []).forEach(function (s) {
      seats.append(el("div", "res-row", `<b>${esc(s.name || s.code)}</b><span>${s.state === "away" ? "بعيد" : "جاهز"}</span>`));
    });
    w.append(seats);
    if (rnd.host) {
      const go = el("button", "big", "ابدأ الاختبار");
      go.onclick = hostStart;
      w.append(go);
    } else {
      w.append(el("p", "note", "استنى صاحب الغرفة يبدأ."));
    }
    return w;
  }

  async function hostStart() {
    try {
      state.room = await api("begin_round");
      const r = state.room.round || {};
      if (!r.waiting) startTest({ chapterId: r.section, lessonId: r.lesson, no: r.no, ids: r.ids, part: r.part, parts: r.parts });
      else render();
    } catch (e) { alert("مش قدرت أبدأ: " + e.message); }
  }

  /* ---------- picker: five sources, one tap ---------- */
  const SOURCES = [
    { id: "internal-medicine", label: "Internal medicine" },
    { id: "pediatrics-1", label: "Paediatric 1" },
    { id: "pediatrics-2", label: "Paediatric 2" },
    { id: "dr-ghamry", label: "Dr Ghamry" },
    { id: "end", label: "End module" },
  ];

  /* which revision of the question bank this device is holding */
  function bankRev() {
    try {
      return String((window.MQ && MQ.state && MQ.state.bank && MQ.state.bank.seed_rev) ||
        localStorage.getItem("zms.bankrev") || "");
    } catch (e) { return ""; }
  }

  function sourceCount(id) {
    try { return (window.MQ && MQ.roomtest && MQ.roomtest.sourceCount) ? MQ.roomtest.sourceCount(id) : 0; } catch (e) { return 0; }
  }

  function viewPick() {
    const w = el("div", "wrap");
    w.append(el("h1", null, "اختبار جماعي"));
    w.append(el("p", "sub", "اختار المصدر، والغرفة تاخد كل أسئلته. لو أكتر من 40 بيتقسم اختبارين ورا بعض."));
    const card = el("div", "card");
    SOURCES.forEach((src) => {
      const row = el("div", "pick-les", `<span>${src.label}</span><b>${sourceCount(src.id)}</b>`);
      row.onclick = () => beginRound(src, row);
      card.append(row);
    });
    w.append(card);
    const back = el("button", "mini", "رجوع"); back.onclick = () => { state.view = "session"; render(); }; w.append(back);
    return w;
  }

  async function beginRound(src, row) {
    if (row) { row.style.opacity = "0.55"; row.innerHTML = `<span>${src.label}</span><b>بيفتح…</b>`; }
    let ids = [];
    try {
      ids = (window.MQ && MQ.roomtest && MQ.roomtest.sourceIds) ? await MQ.roomtest.sourceIds(src.id) : [];
    } catch (e) { ids = []; }
    if (!ids.length) { alert("المصدر ده مفيهوش أسئلة على الجهاز ده."); render(); return; }
    try {
      state.room = await api("start_round", { section: src.id, lesson: "*", qids: ids, rev: bankRev() });
      state.view = "waiting"; render();
    } catch (e) { alert("الاختبار مبدأش: " + e.message); render(); }
  }

  /* the room stops drawing its own question: the page's own test takes over */
  function startTest(t) {
    if (!(window.MQ && MQ.roomtest)) { alert("الصفحة مش جاهزة للاختبار."); return; }
    state.test = { no: t.no, chapterId: t.chapterId, lessonId: t.lessonId, part: t.part || 1, parts: t.parts || 1, done: false };
    /* every section loaded first: a paper is a list of ids, and a device that has not
       loaded the section behind an id would quietly drop that question */
    const wantRev = t.rev || ((state.room && state.room.round) || {}).rev || "";
    if (wantRev && bankRev() && String(wantRev) !== bankRev()) {
      /* this screen is the only thing that explains why the paper did not start, so the
         sheet stays on screen for it: closing first left him looking at a dead pill */
      state.stale = { t: t, want: wantRev, have: bankRev() };
      state.test = null;
      state.view = "stale";
      mount();
      const root = document.getElementById("zmsf-root");
      if (root) root.style.display = "flex";
      document.documentElement.style.overflow = "hidden";
      render();
      return;
    }
    close();
    const go = function () {
      MQ.roomtest.start(t.ids || [], { code: store.room, no: t.no, part: t.part || 1, parts: t.parts || 1, chapterId: t.chapterId, lessonId: t.lessonId });
      /* back exactly where he stopped, not from the first question */
      const saved = loadPaper(t.no, t.part || 1);
      const q = window.MQ && MQ.state && MQ.state.quiz;
      if (saved && q && q.questions.length) {
        q.answers = saved.answers.slice(0, q.questions.length);
        q.i = Math.max(0, Math.min(saved.i || 0, q.questions.length - 1));
        try { MQ.render(); } catch (e) {}
      }
      startPolling();
      if (!state.bar) state.bar = setInterval(barTick, 1000);
      barTick();
    };
    if (MQ.roomtest.ensure) { MQ.roomtest.ensure().then(go, go); } else { go(); }
  }

  function roundLeft() {
    const r = (state.room && state.room.round) || null;
    if (!r || !r.ends_at) return null;
    return Math.max(0, Math.round((Date.parse(r.ends_at) - Date.now()) / 1000));
  }

  function barHtml() {
    const r = (state.room && state.room.round) || {};
    const left = roundLeft();
    const txt = left == null ? "--:--" : String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
    const part = (r.parts > 1) ? "اختبار " + r.part + " من " + r.parts : "اختبار جماعي";
    return '<span style="font-family:ui-monospace,Menlo,monospace;font-weight:700;letter-spacing:.14em">' + store.room + '</span>' +
      '<span style="flex:1;text-align:center;font-size:.72rem;opacity:.85">' + part + '</span>' +
      '<span style="font-family:ui-monospace,Menlo,monospace;font-weight:700">' + txt + '</span>' +
      '<button id="zmsrBack" style="border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:8px;padding:5px 9px;font:inherit;font-size:.72rem">الغرفة</button>';
  }

  function barTick() {
    const slot = document.getElementById("zmsRoomBar");
    if (!slot) return;
    slot.style.cssText = "display:flex;align-items:center;gap:10px;background:#0f244d;color:#fff;border-radius:11px;padding:8px 11px;margin:0 0 10px;font-size:.78rem";
    slot.innerHTML = barHtml();
    const b = document.getElementById("zmsrBack");
    if (b) b.onclick = () => open();
  }

  const PAPER = "zmsf.paper.v1";
  function savePaper() {
    try {
      const q = window.MQ && MQ.state && MQ.state.quiz;
      if (!q || !q.room || !store.room) return;
      localStorage.setItem(PAPER, JSON.stringify({
        code: store.room, no: q.room.no, part: q.room.part, i: q.i, answers: q.answers
      }));
    } catch (e) {}
  }
  function loadPaper(no, part) {
    try {
      const p = JSON.parse(localStorage.getItem(PAPER) || "null");
      if (p && p.code === store.room && p.no === no && p.part === part && Array.isArray(p.answers)) return p;
    } catch (e) {}
    return null;
  }

  async function onAnswer(q, ok) {
    if (!q) return;
    savePaper();
    try { await api("answer", { qid: q.id, ok: !!ok }); } catch (e) { console.warn(e); }
  }

  function scoreOf(Q) {
    let correct = 0;
    (Q.answers || []).forEach((a, idx) => {
      const q = Q.questions[idx]; if (!q) return;
      const o = q.options.filter((x) => x.id === a)[0];
      if (o && o.is_correct) correct++;
    });
    return correct;
  }

  function paintResult(Q, correct) {
    const box = document.getElementById("zmsRoomResult");
    if (!box) return;
    const t = state.test || {};
    const seats = (state.room && state.room.seats) || [];
    const rows = seats.map((s) => `<div class="res-row"><b>${s.name || s.code}</b><span>${s.correct || 0} صح من ${s.answered || 0}</span></div>`).join("");
    let h = '<div class="card" style="margin-top:14px">';
    h += `<h2 style="font-size:1rem;color:#0f244d;margin:0 0 6px">الغرفة · ${store.room}</h2>`;
    h += `<p class="hint" style="text-align:start;margin:0 0 8px">أنت ${correct} من ${Q.questions.length}${t.parts > 1 ? " · اختبار " + t.part + " من " + t.parts : ""}</p>`;
    h += rows || '<div class="hint">لسه محدش جاوب.</div>';
    h += '</div>';
    box.innerHTML = h;
  }

  function onDone(Q) {
    const t = state.test; if (!t || t.done) return;
    t.done = true;
    const correct = scoreOf(Q);
    try { localStorage.removeItem(PAPER); } catch (e) {}
    const paint = () => setTimeout(() => paintResult(Q, correct), 40);
    Promise.resolve().then(() => poll()).then(paint)['catch'](paint);
    const host = !!((state.room && state.room.round && state.room.round.host));
    if (t.parts > 1 && t.part < t.parts && host) setTimeout(() => nextPart(), 1500);
  }

  async function nextPart() {
    const t = state.test;
    try {
      state.room = await api("next_part");
      state.test = null;
      state.view = "waiting"; render();
    } catch (e) { console.warn(e); }
  }

  /* ---------- polling ---------- */
  function startPolling() { stopPolling(); poll(); state.tick = setInterval(poll, 5000); }
  function stopPolling() { if (state.tick) clearInterval(state.tick); state.tick = null; }
  /* one signature of everything the room screen draws: a poll that changed nothing
     must not rebuild the sheet - that rebuild is what made the room feel sticky */
  function roomSig(r) {
    if (!r) return "";
    const seats = (r.seats || []).map((x) => x.code + ":" + x.state + ":" + (x.correct || 0) + ":" + (x.answered || 0)).join(",");
    const rd = r.round || {};
    return [r.code, r.paused, r.minutes, rd.no, rd.part, rd.waiting, rd.ends_at, (r.messages || []).length, seats].join("|");
  }

  async function poll() {
    if (!store.room || state.polling) return;
    const roomCode = store.room;
    state.polling = true;
    try {
      const r = await api("state", { since: state.lastMsg });
      if (store.room !== roomCode) return;
      state.room = r; state.timerAt = Date.now();
      if (state.connectionError) { state.connectionError = ""; state.sig = ""; }
      if (r.messages && r.messages.length) {
        state.messages = state.messages.concat(r.messages).slice(-40);
        state.lastMsg = r.messages[r.messages.length - 1].id;
        if (!sheetOpen() || state.view !== "session") {
          const fresh = r.messages.filter((m) => !m.mine).length;
          if (fresh) state.unread = (state.unread || 0) + fresh;
        }
      }
      const looking = sheetOpen();
      if (r.round && r.round.waiting) {
        if (looking && (state.view === "session" || (state.view !== "waiting" && state.view !== "pick" && !state.test))) { state.view = "waiting"; state.sig = ""; render(); }
      } else if (r.round && looking && (!state.test || r.round.part > state.test.part)) {
        startTest({ chapterId: r.round.section, lessonId: r.round.lesson, no: r.round.no, ids: r.round.ids, part: r.round.part, parts: r.round.parts });
      }
      /* only redraw the room when something on it actually changed */
      const sig = roomSig(r);
      if (sig !== state.sig) { state.sig = sig; if (state.view === "session") render(); }
      const c = $("#clock"); if (c) c.textContent = clockText();
    } catch (e) {
      if (store.room !== roomCode) return;
      if (uncertainRequest(e)) {
        state.connectionError = REQUEST_TIMEOUT_MESSAGE;
        state.sig = "";
        if (sheetOpen() && state.view === "session") render();
        return;
      }
      if (e.code === "room_closed" || e.code === "room_not_found" || e.code === "not_in_room") {
        stopPolling();
        if (state.watch) { clearInterval(state.watch); state.watch = null; }
        store.room = ""; state.room = null; state.test = null; state.view = "home";
        state.connectionError = "";
        const pill = document.getElementById("zmsf-pill"); if (pill) pill.remove();
        if (sheetOpen()) { alert("الغرفة اتقفلت"); render(); }
      }
    } finally {
      state.polling = false;
    }
  }

  /* ---------- demo data (only when index.html does not supply a picker) ---------- */
  const DEMO_SECTIONS = [
    { id: "pediatrics-1", title: "Pediatrics Part 1", lessons: [{ id: "p1-clinical", title: "Clinical examination", count: 120 }, { id: "p1-cvs", title: "Cardiovascular", count: 96 }] },
    { id: "internal-medicine", title: "Internal Medicine", lessons: [{ id: "im-cardiology", title: "Cardiology", count: 196 }, { id: "im-chest", title: "Chest", count: 140 }] },
  ];
  function demoPick(sec, les) {
    const out = [];
    for (let i = 0; i < 25; i++) {
      const n = i + 1;
      out.push({
        id: "demo-" + sec.id + "-" + les.id + "-" + n,
        section: sec.title,
        stem: `Demo question ${n} from ${les.title}: which of the following is correct?`,
        options: [{ text: "Option A", is_correct: n % 4 === 1 }, { text: "Option B", is_correct: n % 4 === 2 }, { text: "Option C", is_correct: n % 4 === 3 }, { text: "Option D", is_correct: n % 4 === 0 }],
      });
    }
    return out;
  }

  /* ---------- overlay mount ---------- */
  function mount() {
    if (!state.clock) state.clock = setInterval(tickClock, 1000);
    if (!state.saver) state.saver = setInterval(savePaper, 2000);
    if (!state.hideHooked) { state.hideHooked = 1; window.addEventListener("pagehide", savePaper); }
    if (document.getElementById("zmsf-root")) return;
    var st = document.createElement("style");
    st.id = "zmsf-css";
    st.textContent = CSS;
    document.head.appendChild(st);
    var root = document.createElement("div");
    root.id = "zmsf-root";
    root.innerHTML = '<div id="zmsf-app"></div>';
    document.body.appendChild(root);
    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-zmsf-close]")) close();
    });
  }
  function open() {
    if (state.watch) { clearInterval(state.watch); state.watch = null; }
    state.unread = 0;
    mount();
    var root = document.getElementById("zmsf-root");
    root.style.display = "flex";
    document.documentElement.style.overflow = "hidden";
    state.view = "home"; state.room = null; state.messages = [];
    render();
  }
  function leaveLocalRoom() {
    stopPolling();
    if (state.watch) { clearInterval(state.watch); state.watch = null; }
    store.room = "";
    state.room = null; state.messages = []; state.lastMsg = 0; state.unread = 0;
    state.round = null; state.roundSeat = null; state.picked = null; state.test = null;
    state.connectionError = ""; state.sig = ""; state.view = "home";
    const pill = document.getElementById("zmsf-pill"); if (pill) pill.remove();
    render();
  }

  function close() {
    stopPolling();
    var root = document.getElementById("zmsf-root");
    if (root) root.style.display = "none";
    document.documentElement.style.overflow = "";
    /* a running round keeps a slow watch alive so the clock can follow him out of the room */
    if (store.room) {
      state.watch = setInterval(function () { if (!document.hidden) poll(); }, 20000);
      pillTick();
    }
  }

  /* a device that is already in a room shows the clock without the sheet being opened,
     so a reload or a return later does not lose it */
  if (store.room) {
    try {
      mount();
      const root = document.getElementById("zmsf-root");
      if (root) root.style.display = "none";
      if (!state.watch) state.watch = setInterval(function () { if (!document.hidden) poll(); }, 20000);
      setTimeout(function () { poll(); pillTick(); }, 1200);
    } catch (e) {}
  }

  /* the sheet belongs to the route it was opened on: if the page moves underneath it,
     take it down instead of leaving a full-screen sheet on top of the new page */
  window.addEventListener("hashchange", function () {
    try { if (sheetOpen()) close(); } catch (e) {}
  });

  window.ZMS_FRIENDS_APP = { render, state, api, store, startPolling, stopPolling, open, close };
  window.ZMS_FRIENDS = window.ZMS_FRIENDS || {};
  window.ZMS_FRIENDS.open = open;
  window.ZMS_FRIENDS.close = close;
  window.ZMS_FRIENDS.onAnswer = onAnswer;
  window.ZMS_FRIENDS.onDone = onDone;
  /* the pickable sources, in the order the room offers them */
  window.ZMS_FRIENDS.scope = SOURCES;
})();
