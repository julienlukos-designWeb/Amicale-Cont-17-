/* membres-sans-compte.js — Amicale Projet Contingents 17 Fatick
   Ajouts sans toucher à l'existant :
   1) un administrateur ajoute un membre qui n'a pas de compte (prénom, nom, numéro)
      → le membre est actif tout de suite : on peut enregistrer ses cotisations ;
      → un code d'activation à 6 chiffres est créé, à lui transmettre (WhatsApp…) ;
   2) le membre active son compte avec son numéro + ce code, et choisit son mot de passe ;
   3) le numéro est toujours enregistré sur 9 chiffres, sans +221.
   À charger EN DERNIER (après ajouts.js et theme-kaki.js).
   Fonctions Supabase utilisées : admin_ajouter_membre, admin_nouveau_code, activer_compte. */
(function () {
  const norm = p => {
    let d = String(p || "").replace(/\D/g, "");
    if (/^00221\d{9}$/.test(d)) d = d.slice(5);
    else if (/^221\d{9}$/.test(d)) d = d.slice(3);
    return d;
  };
  const okTel = t => /^\d{9}$/.test(t);
  const errTxt = e => String((e && e.message) || e || "Erreur").replace(/^.*?ERROR:\s*/, "");
  const lien = () => location.origin + location.pathname;

  /* ---------- Inscription : numéro sur 9 chiffres + passage vers l'activation ---------- */
  const _su = window.signup;
  window.signup = async function () {
    const lp = $("lp"), lw = $("lw");
    const tel = norm(lp && lp.value), pw = (lw && lw.value) || "";
    if (lp && lp.value.trim()) {
      if (!okTel(tel)) { err = "Numéro invalide : 9 chiffres, sans +221 (ex. 77 123 45 67)."; return render(); }
      lp.value = tel;
    }
    await _su();
    if (err === "Ce numéro est déjà utilisé.") {
      err = "";
      render();
      actOpen(tel, pw, "Ce numéro est déjà enregistré dans l’amicale. Si un administrateur vous a inscrit, entrez le code d’activation qu’il vous a transmis pour créer votre mot de passe.");
    }
  };

  /* ---------- Fenêtre « Activer mon compte » ---------- */
  window.actOpen = function (tel, pw, msg) {
    $("dg").innerHTML = `<h2 style="margin:0 0 6px;font-size:18px">Activer mon compte</h2>
      <p class="sub" style="margin:0 0 12px">${msg ? esc(msg) : "Un administrateur vous a inscrit et vous a transmis un code à 6 chiffres. Entrez-le avec votre numéro, puis choisissez votre mot de passe."}</p>
      <input id="aTel" type="tel" placeholder="Numéro de téléphone" value="${esc(tel || "")}">
      <input id="aCode" inputmode="numeric" maxlength="6" placeholder="Code d’activation (6 chiffres)" autocomplete="one-time-code">
      <input id="aPw" type="password" placeholder="Mot de passe (8 caractères min.)" value="${esc(pw || "")}">
      <input id="aPw2" type="password" placeholder="Confirmer le mot de passe">
      <p class="err" id="aErr" style="display:none"></p>
      <div class="rw" style="margin-top:6px"><button class="lnk" onclick="$('dg').close()">Annuler</button><button class="bt t1" id="aOk">Activer</button></div>`;
    if (!$("dg").open) $("dg").showModal();
    setTimeout(() => ($("aTel").value ? $("aCode") : $("aTel")).focus(), 50);
    $("aOk").onclick = async () => {
      const t = norm($("aTel").value), c = $("aCode").value.replace(/\D/g, ""), a = $("aPw").value, b = $("aPw2").value, e = $("aErr"), bt = $("aOk");
      const bad = s => { e.textContent = s; e.style.display = "block"; };
      if (!okTel(t)) return bad("Numéro invalide : 9 chiffres, sans +221.");
      if (c.length !== 6) return bad("Le code d’activation contient 6 chiffres.");
      if (a.length < 8) return bad("Le mot de passe doit contenir au moins 8 caractères.");
      if (a !== b) return bad("Les deux mots de passe ne sont pas identiques.");
      bt.disabled = true; bt.textContent = "Activation…"; e.style.display = "none";
      const { data, error } = await sb.rpc("activer_compte", { p_tel: t, p_code: c, p_mdp: a });
      if (error || data !== true) { bt.disabled = false; bt.textContent = "Activer"; return bad(error ? errTxt(error) : "Numéro ou code incorrect."); }
      const r = await sb.auth.signInWithPassword({ email: t + "@amicale.app", password: a });
      $("dg").close();
      if (r.error) { lt = "in"; err = "Compte activé ! Connectez-vous avec votre numéro et votre mot de passe."; return render(); }
      await enter(r.data.user.id); render();
    };
  };

  // Lien « J’ai reçu un code d’activation » sur l'écran de connexion
  const addActLink = () => {
    if (U || !$("lw") || document.querySelector(".actl")) return;
    const btn = document.querySelector(".lc .b3");
    if (btn) btn.insertAdjacentHTML("afterend", `<button type="button" class="actl lnk" style="display:block;margin:14px auto 0" onclick="actOpen($('lp')&&$('lp').value)">J’ai reçu un code d’activation</button>`);
  };

  /* ---------- Administrateurs : membres sans compte ---------- */
  S.sc = new Set();
  const _la = loadAll;
  loadAll = async function () {
    await _la();
    S.sc = new Set();
    if (adm()) try {
      const { data } = await sb.from("profiles").select("id").eq("sans_compte", true);
      (data || []).forEach(x => S.sc.add(x.id));
    } catch (e) {}
    (S.users || []).forEach(u => u.sc = S.sc.has(u.id) ? 1 : 0);
  };

  const codeBox = (n, tel, code) => {
    const msg = `Bonjour ${n.split(" ")[0]}, vous êtes inscrit(e) sur la plateforme de l’${S.name || "Amicale"}.\nPour activer votre compte : ouvrez ${lien()} , touchez « J’ai reçu un code d’activation », puis entrez votre numéro (${tel}) et ce code : ${code}\nVous choisirez ensuite votre mot de passe.`;
    $("dg").innerHTML = `<h2 style="margin:0 0 6px;font-size:18px">Code d’activation ✓</h2>
      <p class="sub" style="margin:0 0 10px">Transmettez ce code à <b>${esc(n)}</b> (${esc(tel)}). Ses cotisations peuvent déjà être enregistrées.</p>
      <div class="card" style="padding:12px 16px;margin-bottom:12px"><div class="k">Code d’activation</div><b style="font-size:28px;letter-spacing:.15em">${esc(code)}</b></div>
      <div class="rw"><button class="bt t4 s" id="mcCp">Copier le message</button><a class="bt t1 s" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/221${esc(tel)}?text=${encodeURIComponent(msg)}">Envoyer par WhatsApp</a></div>
      <p class="sub" style="font-size:12px;margin:12px 0 0">Le code est valable 60 jours et se bloque après 5 erreurs. Vous pouvez en créer un nouveau à tout moment.</p>
      <div style="margin-top:14px"><button class="lnk" onclick="$('dg').close()">Fermer</button></div>`;
    if (!$("dg").open) $("dg").showModal();
    $("mcCp").onclick = async () => { try { await navigator.clipboard.writeText(msg); $("mcCp").textContent = "Copié ✓"; } catch (x) {} };
  };

  window.mbrAdd = function () {
    $("dg").innerHTML = `<h2 style="margin:0 0 6px;font-size:18px">Ajouter un membre</h2>
      <p class="sub" style="margin:0 0 12px">Pour un membre qui n’a pas encore de compte. Il sera actif tout de suite et recevra un code pour activer son compte.</p>
      <input id="mF" placeholder="Prénom"><input id="mN" placeholder="Nom">
      <input id="mT" type="tel" placeholder="Numéro (9 chiffres, ex. 77 123 45 67)">
      <p class="err" id="mE" style="display:none"></p>
      <div class="rw" style="margin-top:6px"><button class="lnk" onclick="$('dg').close()">Annuler</button><button class="bt t1" id="mOk">Ajouter</button></div>`;
    $("dg").showModal();
    $("mOk").onclick = async () => {
      const f = $("mF").value.trim(), l = $("mN").value.trim(), t = norm($("mT").value), e = $("mE"), b = $("mOk");
      const bad = s => { e.textContent = s; e.style.display = "block"; };
      if (f.length < 2 || l.length < 2) return bad("Indiquez le prénom et le nom.");
      if (!okTel(t)) return bad("Numéro invalide : 9 chiffres, sans +221.");
      b.disabled = true; b.textContent = "Ajout…";
      const { data, error } = await sb.rpc("admin_ajouter_membre", { p_prenom: f, p_nom: l, p_tel: t });
      if (error) { b.disabled = false; b.textContent = "Ajouter"; return bad(errTxt(error)); }
      await loadAll(); render();
      codeBox(f + " " + l, data.tel, data.code);
    };
  };

  window.mbrCode = async function (id) {
    const u = (S.users || []).find(x => x.id == id); if (!u) return;
    if (!confirm("Créer un nouveau code pour " + u.n + " ?\nL’ancien code ne fonctionnera plus.")) return;
    const { data, error } = await sb.rpc("admin_nouveau_code", { p_uid: id });
    if (error) return alert(errTxt(error));
    codeBox(u.n, u.p, data);
  };

  const scCard = () => {
    const L = (S.users || []).filter(u => u.sc && u.on).sort((a, b) => a.n.localeCompare(b.n, "fr"));
    return `<div class="card"><div class="rw" style="flex-wrap:nowrap"><div><b>Membres sans compte${L.length ? " (" + L.length + ")" : ""}</b><p class="sub" style="margin:2px 0 0">Ajoutés par un administrateur, en attente d’activation.</p></div><button class="bt t1 s" onclick="mbrAdd()">${ic("plus", 16)}Ajouter</button></div>
      ${L.map(u => `<div class="ro"><div class="av">${ini(u.n)}</div><div class="m"><b>${esc(u.n)}</b><span>${esc(u.p)} · compte non activé</span></div><button class="bt t4 s" onclick="mbrCode('${u.id}')">Nouveau code</button></div>`).join("")}</div>`;
  };

  if (V.mem) {
    const _m = V.mem;
    V.mem = function () {
      const h = _m.call(V); if (!adm()) return h;
      const i = h.indexOf('<div class="card"');
      return i > -1 ? h.slice(0, i) + scCard() + h.slice(i) : h + scCard();
    };
  }
  if (V.ann) {
    const _a = V.ann;
    V.ann = function () {
      const h = _a.call(V); if (!adm()) return h;
      const i = h.indexOf('<div class="srch">');
      const b = `<button class="bt t1 s" style="margin-bottom:14px" onclick="mbrAdd()">${ic("plus", 16)}Ajouter un membre sans compte</button>`;
      return i > -1 ? h.slice(0, i) + b + h.slice(i) : b + h;
    };
  }
  if (V.prof) {
    const _p = V.prof;
    V.prof = function () {
      const h = _p.call(V), id = S.pid || (U && U.id);
      return S.sc.has(id) ? h.replace('<span class="tg">Compte actif</span>', '<span class="tg w">Compte non activé</span>') : h;
    };
  }

  const R = render;
  render = function () { R.apply(this, arguments); addActLink(); };

  if (typeof U !== "undefined" && U) loadAll().then(render);
  else if (document.querySelector(".lc")) addActLink(); // écran de connexion déjà affiché
})();
