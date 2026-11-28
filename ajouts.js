/* ajouts.js — Amicale Projet Contingents 17 Fatick
   Ajouts sans toucher à l'existant :
   1) proposition d'installation à l'ouverture (Android : bouton Installer ; iPhone : explication Safari)
   2) menu regroupé en bas de l'écran à la place du menu de gauche
   À charger APRÈS cotisations.js et design.js. */
(function () {
  /* ---------- Styles ---------- */
  const css = `
body.nv #dw,body.nv #ov,body.nv .mb{display:none!important}
body.nv .top{margin-left:0!important}
body.nv main{margin-left:auto!important;margin-right:auto!important;padding-bottom:120px!important}
.bn{position:fixed;left:0;right:0;bottom:0;z-index:15;display:flex;justify-content:space-around;gap:2px;padding:8px 6px calc(8px + env(safe-area-inset-bottom,0px));background:#1b1537;box-shadow:0 -10px 26px -12px rgba(0,0,0,.55)}
.bn button{flex:1;max-width:110px;display:flex;flex-direction:column;align-items:center;gap:4px;color:#a39fbf;font-size:11.5px;font-weight:700;position:relative;text-align:center}
.bn .ti{width:40px;height:40px;border-radius:13px;background:#2b2450;box-shadow:0 3px 0 #120e26;color:#c9c4e6;transition:transform .15s}
.bn .on{color:#fff}.bn .on .ti{background:linear-gradient(135deg,var(--a),var(--b));box-shadow:0 4px 0 var(--d),inset 0 2px 0 rgba(255,255,255,.4);color:#fff;transform:translateY(-3px)}
.bn button:active .ti{transform:translateY(1px)}
.bn .bg{position:absolute;top:-4px;left:calc(50% + 8px);margin:0}
@media(min-width:700px){.bn{left:50%;right:auto;transform:translateX(-50%);width:620px;bottom:16px;border-radius:26px;padding:10px 8px}}
.ps{position:fixed;inset:0;z-index:30;background:rgba(8,6,20,.6);backdrop-filter:blur(3px);display:flex;align-items:flex-end;justify-content:center}
.pp{background:var(--card);color:var(--ink);width:100%;max-width:560px;border-radius:28px 28px 0 0;padding:10px 16px calc(18px + env(safe-area-inset-bottom,0px));animation:pup .25s ease;max-height:85vh;overflow:auto}
@keyframes pup{from{transform:translateY(100%)}}
.pp .hdl{width:44px;height:5px;border-radius:9px;background:var(--line);margin:0 auto 14px}
.pg{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:12px 0 16px}
.pg button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;border-radius:20px;background:var(--soft);font-weight:700;font-size:13px;text-align:center;position:relative;line-height:1.2}
.pg button.on{outline:2px solid var(--pr)}
.pg .bg{position:absolute;top:8px;right:8px;margin:0}
.pu{display:flex;align-items:center;gap:12px;padding:12px;border-radius:20px;border:1px solid var(--line)}
.pu b{display:block}.pu small{color:var(--mut);font-weight:600}
.pu .lo{margin-left:auto;padding:9px 14px;border-radius:14px;border:2px solid #f59e0b;font-weight:700;font-size:13px;display:flex;gap:6px;align-items:center}
.ins{position:fixed;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:40;max-width:460px;margin:0 auto;background:#fff;color:#1a1633;border-radius:24px;padding:16px;box-shadow:0 20px 50px -10px rgba(0,0,0,.5);animation:pup .3s ease}
.ins .r{display:flex;gap:12px;align-items:center}
.ins img{width:52px;height:52px;border-radius:14px;flex-shrink:0}
.ins b{display:block;font-size:16px}.ins p{margin:2px 0 0;color:#6d6888;font-size:13.5px}
.ins .a{display:flex;gap:10px;justify-content:flex-end;margin-top:14px}
.ins .l{color:#6d6888;font-weight:700;font-size:14px;padding:9px 12px}
body:not(.nv) .ins{bottom:calc(16px + env(safe-area-inset-bottom,0px))}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- 1) Installation ---------- */
  const add = (tag, attrs) => { const e = document.createElement(tag); Object.assign(e, attrs); document.head.appendChild(e); };
  if (!document.querySelector('link[rel="manifest"]')) add("link", { rel: "manifest", href: "manifest.json" });
  if (!document.querySelector('meta[name="theme-color"]')) add("meta", { name: "theme-color", content: "#1b1537" });
  add("link", { rel: "apple-touch-icon", href: "icon-192.png" });
  add("meta", { name: "apple-mobile-web-app-capable", content: "yes" });
  if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let dp = null;
  const later = () => { try { return sessionStorage.getItem("insLater") == "1"; } catch (e) { return false; } };

  function hideInstall() { const b = document.getElementById("insBox"); if (b) b.remove(); }
  function showInstall() {
    if (installed() || later() || document.getElementById("insBox")) return;
    const nm = (typeof S !== "undefined" && S.name) || "l'application";
    const box = document.createElement("div");
    box.className = "ins"; box.id = "insBox";
    box.innerHTML = `<div class="r"><img src="icon-192.png" alt=""><div><b>Installer ${esc(nm)}</b><p>${ios
      ? "Sur iPhone : touchez le bouton <b style=\"display:inline;font-size:inherit\">Partager</b> de Safari, puis « Sur l’écran d’accueil »."
      : "Ajoutez l’application sur votre téléphone pour l’ouvrir en un geste, comme une vraie application."}</p></div></div>
      <div class="a"><button class="l" id="insNo">Plus tard</button>${ios ? `<button class="bt t4 s" id="insOk">J’ai compris</button>` : `<button class="bt t1 s" id="insOk">Installer</button>`}</div>`;
    document.body.appendChild(box);
    document.getElementById("insNo").onclick = () => { try { sessionStorage.setItem("insLater", "1"); } catch (e) {} hideInstall(); };
    document.getElementById("insOk").onclick = async () => {
      if (dp) { dp.prompt(); try { await dp.userChoice; } catch (e) {} dp = null; }
      hideInstall();
    };
  }
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); dp = e; showInstall(); });
  addEventListener("appinstalled", hideInstall);
  if (ios && !installed()) setTimeout(showInstall, 1200);

  /* ---------- 2) Menu regroupé en bas ---------- */
  const SHORT = { dash: "Accueil", cai: "Caisse", cot: "Cotisations", inf: "Infos", rec: "Reçus" };
  const BAR = ["dash", "cai", "cot", "inf"];
  window.plusO = 0;
  const tile = (n, s) => `<span class="ti" style="--a:${n[3]};--b:${n[4]};--d:${n[5]}">${ic(n[2], s)}</span>`;

  function decorate() {
    if (!U) { document.body.classList.remove("nv"); return; }
    document.body.classList.add("nv");
    const vis = N.filter(n => !n[6] || adm());
    const main = BAR.map(k => vis.find(n => n[0] == k)).filter(Boolean);
    const rest = vis.filter(n => !main.includes(n));
    const pc = (S.users || []).filter(u => u.pend).length;
    const badge = k => k == "mem" && pc ? `<em class="bg">${pc}</em>` : "";
    const plusOn = rest.some(n => n[0] == cur);
    const plusN = ["plus", "Plus", "dots", "#a78bfa", "#6d28d9", "#4c1d95"];

    let h = `<nav class="bn">${main.map(n => `<button class="${n[0] == cur ? "on" : ""}" onclick="plusO=0;go('${n[0]}')">${tile(n, 20)}${SHORT[n[0]] || n[1]}</button>`).join("")}
      <button class="${plusOn || plusO ? "on" : ""}" onclick="plusO=1;render()">${tile(plusN, 20)}Plus${adm() && pc ? `<em class="bg">${pc}</em>` : ""}</button></nav>`;

    if (plusO) {
      h += `<div class="ps" onclick="if(event.target===this){plusO=0;render()}"><div class="pp"><div class="hdl"></div>
        <div class="k">Toutes les rubriques</div>
        <div class="pg">${rest.map(n => `<button class="${n[0] == cur ? "on" : ""}" onclick="plusO=0;go('${n[0]}')">${tile(n, 20)}${n[1]}${badge(n[0])}</button>`).join("")}</div>
        <div class="pu"><div class="av">${ini(U.n)}</div><div><b>${esc(U.n)}</b><small>${rl(U.r)}</small></div>
        <button class="lo" onclick="plusO=0;out()">${ic("out", 16)}Déconnexion</button></div></div></div>`;
    }
    $("root").insertAdjacentHTML("beforeend", h);
  }

  const R0 = render;
  render = function () { R0.apply(this, arguments); decorate(); };

  /* ---------- 3) Cotisations : carte d'accueil, versement du trésorier, montant de l'année ----------
     Les règles (minimum 5 000 F, pas plus que le reste, années précédentes soldées…)
     sont vérifiées par Supabase : voir cotisations-regles.sql. */
  const AN = () => new Date().getFullYear();
  S.cres = null;
  const _la3 = loadAll;
  loadAll = async function () {
    await _la3();
    try { const { data, error } = await sb.rpc("cot_resume", { p_annee: AN() }); S.cres = !error && data && data[0] || null; }
    catch (e) { S.cres = null; }
  };

  const nf = n => Math.round(+n || 0).toLocaleString("fr-FR").replace(/ /g, " ");
  const errTxt = e => String((e && e.message) || e || "Erreur").replace(/^.*?ERROR:\s*/, "");

  // Carte « Cotisations de l'année » sur l'accueil (visible par tous)
  const _d3 = V.dash;
  V.dash = function () {
    let h = _d3.call(V);
    const hr = new Date().getHours();
    h = h.replace('<div class="hi">Bonjour ', `<div class="hi">${hr >= 17 || hr < 4 ? "Bonsoir" : "Bonjour"} `);
    if (adm()) h = h.replace('<div class="acts">', `<div class="acts"><button class="b3" style="--a:#f472b6;--b:#db2777;--d:#9d174d" onclick="addCot()">${ic("check", 18)}Cotisation</button>`);
    const r = S.cres;
    if (!r || r.objectif == null) return h;
    const pct = +r.attendu > 0 ? Math.min(100, Math.round(r.encaisse / r.attendu * 100)) : 0;
    const mini = (n, t, bg) => `<div style="flex:1;min-width:0;background:${bg};border-radius:16px;padding:10px 12px"><div style="font-size:22px;font-weight:800;line-height:1.1">${n}</div><div style="font-size:12px;font-weight:700;opacity:.9">${t}</div></div>`;
    const card = `<div class="st cotc" style="--a:#f472b6;--b:#be185d;--d:#831843;min-height:0;margin:18px 0 8px;cursor:pointer" onclick="go('cot')">
      <div class="top2"><span>Cotisations ${r.annee}</span><span style="font-size:11px;font-weight:800;background:rgba(255,255,255,.22);padding:4px 10px;border-radius:99px;align-self:flex-start">Hors banque</span></div>
      <div><div class="n" style="font-size:26px;margin-top:8px">${fc(r.encaisse)}</div>
      <div style="font-size:13px;font-weight:600;opacity:.9">encaissés sur ${fc(r.attendu)} attendus · ${pct} %</div>
      <div style="height:10px;border-radius:99px;background:rgba(255,255,255,.25);margin:12px 0;overflow:hidden"><div class="cotbar" style="width:${pct}%;height:100%;background:#fff;border-radius:99px"></div></div>
      <div style="display:flex;gap:8px">${mini(r.nb_soldes, "soldés", "rgba(255,255,255,.18)")}${mini(r.nb_en_cours, "en cours", "rgba(255,255,255,.18)")}${mini(r.nb_rien, "rien versé", "rgba(255,255,255,.18)")}</div></div></div>`;
    return h.replace('<div class="stats">', card + '<div class="stats">');
  };

  // Fenêtre « Enregistrer une cotisation » (trésorier / administrateurs)
  window.addCot = function () {
    const L = S.users.filter(u => u.on).sort((a, b) => a.n.localeCompare(b.n, "fr"));
    let sit = null;
    $("dg").innerHTML = `<h2 style="margin:0 0 14px;font-size:18px">Enregistrer une cotisation</h2>
      <input id="cq" placeholder="Rechercher un membre (nom ou téléphone)">
      <select id="cu"><option value="">— Choisir le membre —</option>${L.map(u => `<option value="${u.id}">${esc(u.n)} · ${esc(u.p)}</option>`).join("")}</select>
      <div id="cs" class="card" style="display:none;padding:14px 16px;margin-bottom:10px"></div>
      <input id="cm" type="number" inputmode="numeric" placeholder="Montant (FCFA)">
      <div id="cb" style="display:none;gap:8px;margin:-2px 0 10px"></div>
      <div class="k" style="margin:2px 0 6px">Date du versement</div><input id="cd" type="date" value="${today()}">
      <input id="cn" placeholder="Note (facultatif, ex. Wave, espèces)">
      <p class="err" id="ce" style="display:none"></p>
      <div class="rw" style="margin-top:6px"><button class="lnk" onclick="$('dg').close()">Annuler</button><button class="bt t1" id="cok" disabled>Enregistrer</button></div>`;
    $("dg").showModal();
    const bad = t => { $("ce").textContent = t; $("ce").style.display = t ? "block" : "none"; };
    $("cq").oninput = () => {
      const q = $("cq").value.toLowerCase();
      [...$("cu").options].forEach((o, i) => { if (i) o.hidden = q && !o.text.toLowerCase().includes(q); });
    };
    $("cu").onchange = async () => {
      const id = $("cu").value, box = $("cs"), bt = $("cok"), qb = $("cb");
      sit = null; bt.disabled = true; bad(""); qb.style.display = "none";
      if (!id) { box.style.display = "none"; return; }
      box.style.display = "block"; box.innerHTML = '<span class="sub">Chargement…</span>';
      const { data, error } = await sb.rpc("cot_situation", { p_membre: id });
      if (error) { box.innerHTML = `<span class="ko">${esc(errTxt(error))}</span>`; return; }
      sit = data && data[0];
      if (!sit) { box.innerHTML = '<span class="sub">Aucune cotisation à payer pour ce membre.</span>'; return; }
      const p = Math.min(100, Math.round(sit.verse / sit.objectif * 100));
      box.innerHTML = `<div class="rw"><b>Année ${sit.annee}</b><span class="tg ${+sit.reste ? "w" : ""}">${+sit.reste ? p + " %" : "Soldé ✓"}</span></div>
        <div style="height:10px;border-radius:99px;background:var(--soft);overflow:hidden;margin:8px 0"><div style="width:${p}%;height:100%;background:linear-gradient(90deg,#34d399,#059669)"></div></div>
        <div class="rw"><span>Versé : <b class="ok">${fc(sit.verse)}</b></span><span>Reste : <b class="${+sit.reste ? "ko" : "ok"}">${fc(sit.reste)}</b></span></div>`;
      if (+sit.reste <= 0) { box.innerHTML += `<p class="sub" style="margin:8px 0 0">Ce membre a tout versé pour ${sit.annee} : aucun versement possible.</p>`; return; }
      const r = +sit.reste, mn = Math.min(5000, r);
      $("cm").min = mn; $("cm").max = r; $("cm").placeholder = `Montant : de ${nf(mn)} à ${nf(r)} F`;
      qb.innerHTML = (r > 5000 ? `<button class="bt t4 s" data-v="5000">5 000 F</button>` : "") + `<button class="bt t1 s" data-v="${r}">Tout le reste (${nf(r)} F)</button>`;
      qb.style.display = "flex"; qb.querySelectorAll("button").forEach(b => b.onclick = () => { $("cm").value = b.dataset.v; });
      bt.disabled = false;
    };
    $("cok").onclick = async () => {
      if (!sit) return;
      const m = Math.round(+$("cm").value || 0), r = +sit.reste;
      if (m > r) return bad(`Le montant dépasse le reste à payer (${nf(r)} F).`);
      if (m < Math.min(5000, r)) return bad(r < 5000 ? `Le reste à payer est de ${nf(r)} F.` : "La tranche minimum est de 5 000 F.");
      const b = $("cok"); b.disabled = true; b.textContent = "Envoi…"; bad("");
      const { error } = await sb.from("contributions").insert({ member_id: $("cu").value, year: sit.annee, amount: m, date: $("cd").value || today(), note: $("cn").value.trim() || null });
      if (error) { b.disabled = false; b.textContent = "Enregistrer"; return bad(errTxt(error)); }
      $("dg").close(); await loadAll(); render();
    };
  };

  // Montant à cotiser par année (administrateurs / trésorier), sur la page Cotisations
  window.cotSaveTgt = async function (y0) {
    const y = +(y0 || $("ty").value), a = Math.round(+$(y0 ? "ta" + y0 : "tn").value || 0);
    if (!(y >= 2026 && y <= 2100) || !(a >= 5000)) return alert("Année ou montant invalide (5 000 F minimum).");
    let r = await sb.from("contribution_targets").update({ amount: a }).eq("year", y).select();
    if (!r.error && (!r.data || !r.data.length)) r = await sb.from("contribution_targets").insert({ year: y, amount: a }).select();
    if (r.error) return alert(errTxt(r.error));
    if (!r.data || !r.data.length) return alert("Enregistrement impossible : exécutez d’abord cotisations-regles.sql dans Supabase.");
    await loadAll(); render();
  };
  if (V.cot) {
    const _c3 = V.cot;
    V.cot = function () {
      let h = _c3.call(V);
      if (!adm()) return h;
      const ys = Object.keys(S.tgt).map(Number).sort((a, b) => a - b);
      h += `<div class="card"><b>Montant à cotiser par année</b><p class="sub" style="margin:2px 0 10px">Somme totale due par chaque membre pour l’année. Elle ne peut pas descendre sous ce qu’un membre a déjà versé.</p>
        ${ys.map(y => `<div class="rw" style="flex-wrap:nowrap;margin-bottom:8px"><b style="min-width:52px">${y}</b><input id="ta${y}" type="number" value="${S.tgt[y]}" style="margin:0;flex:1"><button class="bt t1 s" onclick="cotSaveTgt(${y})">OK</button></div>`).join("")}
        <div class="rw" style="flex-wrap:nowrap;margin-top:10px"><input id="ty" type="number" placeholder="Année" value="${(ys[ys.length - 1] || AN() - 1) + 1}" style="margin:0;width:96px"><input id="tn" type="number" placeholder="Montant (FCFA)" style="margin:0;flex:1"><button class="bt t4 s" onclick="cotSaveTgt()">Ajouter</button></div></div>`;
      return h;
    };
  }

  if (typeof U !== "undefined" && U) loadAll().then(render);
})();
