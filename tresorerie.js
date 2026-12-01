/* tresorerie.js — Cotisations récupérées et versements à la banque
   Deux soldes bien séparés :
   - « Solde disponible en banque » = entrées − dépenses de la Caisse (inchangé) ;
   - « Cotisations récupérées » = total des cotisations enregistrées par le trésorier.
   Quand le trésorier verse les cotisations à la banque, il l'enregistre avec le bouton
   « Verser à la banque » : c'est une entrée de la Caisse, marquée comme versement de cotisations.
   Tous les membres voient : récupéré, déjà versé à la banque, encore chez le trésorier.
   Fonctions Supabase : cot_tresorerie (lecture) + contrôle automatique du montant versé. */
(function () {
  S.tres = null;
  const _la = loadAll;
  loadAll = async function () {
    await _la();
    try { const { data, error } = await sb.rpc("cot_tresorerie"); S.tres = !error && data ? data : null; }
    catch (e) { S.tres = null; }
  };

  const errTxt = e => String((e && e.message) || e || "Erreur").replace(/^.*?ERROR:\s*/, "");
  const nf = n => Math.round(+n || 0).toLocaleString("fr-FR").replace(/\s/g, " ");

  const card = () => {
    const t = S.tres; if (!t) return "";
    const r = +t.recupere, v = +t.verse, m = +t.en_main, p = r > 0 ? Math.min(100, Math.round(v / r * 100)) : 0;
    const mini = (n, l, c) => `<div style="flex:1;min-width:0;background:var(--soft);border-radius:14px;padding:10px 12px"><div style="font-size:18px;font-weight:800;${c ? "color:" + c : ""}">${nf(n)} F</div><div style="font-size:12px;font-weight:700;color:var(--mut)">${l}</div></div>`;
    return `<div class="card trc">
      <div class="rw" style="flex-wrap:nowrap"><div class="k">Cotisations récupérées</div><span class="tg w" style="white-space:nowrap">Hors banque</span></div>
      <div style="font-size:28px;font-weight:800;margin:2px 0 2px">${fc(r)}</div>
      <div class="sub" style="margin:0 0 10px;font-size:13px">Total encaissé par le trésorier depuis le début</div>
      <div class="pbar" style="height:10px"><i class="${p >= 100 ? "f" : ""}" style="width:${p}%"></i></div>
      <div class="sub" style="margin:4px 0 12px;font-size:13px">${p} % déjà versés à la banque</div>
      <div style="display:flex;gap:8px">${mini(v, "versés à la banque", "var(--ok)")}${mini(m, "chez le trésorier", m > 0 ? "#7A5B08" : "")}</div>
      ${adm() && m > 0 ? `<button class="bt t1" style="width:100%;justify-content:center;margin-top:12px" onclick="depotCot()">${ic("up", 16)}Verser à la banque</button>` : ""}
    </div>`;
  };

  // Fenêtre « Verser les cotisations à la banque » (administrateurs)
  window.depotCot = function () {
    const m = S.tres ? +S.tres.en_main : 0;
    $("dg").innerHTML = `<h2 style="margin:0 0 6px;font-size:18px">Verser les cotisations à la banque</h2>
      <p class="sub" style="margin:0 0 12px">Le montant s’ajoutera au <b>solde disponible en banque</b> (entrée de la Caisse) et sera retiré de ce que le trésorier a en main.</p>
      <div class="card" style="padding:12px 16px;margin-bottom:12px"><div class="k">Chez le trésorier</div><b style="font-size:22px">${fc(m)}</b></div>
      <input id="dM" type="number" inputmode="numeric" placeholder="Montant versé (FCFA)" value="${m > 0 ? Math.round(m) : ""}">
      <div class="k" style="margin:2px 0 6px">Date du versement</div><input id="dD" type="date" value="${today()}">
      <input id="dN" placeholder="Note (facultatif, ex. bordereau n°…)">
      <p class="err" id="dE" style="display:none"></p>
      <div class="rw" style="margin-top:6px"><button class="lnk" onclick="$('dg').close()">Annuler</button><button class="bt t1" id="dOk">Enregistrer</button></div>`;
    $("dg").showModal();
    $("dOk").onclick = async () => {
      const a = Math.round(+$("dM").value || 0), e = $("dE"), b = $("dOk");
      const bad = s => { e.textContent = s; e.style.display = "block"; };
      if (a <= 0) return bad("Indiquez le montant versé.");
      if (a > m) return bad(`Le trésorier n’a que ${nf(m)} F de cotisations non versées.`);
      b.disabled = true; b.textContent = "Envoi…";
      const note = $("dN").value.trim();
      const { error } = await sb.from("transactions").insert({ label: "Versement des cotisations à la banque", description: note || null, amount: a, date: $("dD").value || today(), depot_cotisations: true });
      if (error) { b.disabled = false; b.textContent = "Enregistrer"; return bad(errTxt(error)); }
      $("dg").close(); await loadAll(); render();
    };
  };

  // Accueil : carte visible par tous, juste avant les chiffres
  const _d = V.dash;
  V.dash = function () {
    const h = _d.call(V), c = card();
    return c && h.includes('<div class="stats">') ? h.replace('<div class="stats">', c + '<div class="stats">') : h + c;
  };
  // Page Cotisations : la même carte en haut
  if (V.cot) {
    const _c = V.cot;
    V.cot = function () {
      const h = _c.call(V), c = card(), i = h.indexOf('<div class="card"');
      return !c ? h : i > -1 ? h.slice(0, i) + c + h.slice(i) : c + h;
    };
  }
  // Caisse : bouton « Versement cotisations » à côté de Entrée / Dépense
  if (V.cai) {
    const _k = V.cai;
    V.cai = function () {
      const h = _k.call(V); if (!adm()) return h;
      const b = `<button class="bt t3 s" onclick="depotCot()">${ic("check", 16)}Versement cotisations</button>`;
      return h.replace('<div class="bts" style="margin:0">', '<div class="bts" style="margin:0">' + b);
    };
  }

  if (typeof U !== "undefined" && U) loadAll().then(render);
})();
