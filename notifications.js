/* notifications.js — Amicale Projet Contingents 17 Fatick
   Pour les administrateurs :
   1) le menu « Membres » de l'administration devient « Comptes et accès »
      (l'autre « Membres » reste l'annuaire visible par tous) ;
   2) une cloche en haut de l'écran avec le nombre de choses à traiter :
      comptes à valider, paiements Wave à vérifier, mots de passe oubliés ;
   3) des pastilles rouges sur les boutons du bas + sur l'icône de l'application installée ;
   4) vérification automatique toutes les 45 secondes, sans recharger la page.
   À charger EN DERNIER. */
(function () {
  /* ---------- 1) Renommer le menu d'administration ---------- */
  const NOM = "Comptes et accès";
  const m = N.find(n => n[0] == "mem"); if (m) m[1] = NOM;
  if (V.mem) {
    const _m = V.mem;
    V.mem = function () {
      return _m.call(V).replace('<h1 style="margin:0">Membres</h1>', `<h1 style="margin:0">${NOM}</h1>`)
        .replace("Comptes et accès à la plateforme", "Valider, ajouter et gérer les comptes");
    };
  }

  /* ---------- 2) Ce qui attend l'administrateur ---------- */
  const todo = () => {
    if (!U || !adm()) return [];
    const L = [];
    const a = (S.users || []).filter(u => u.pend).length;
    const p = S.payOk ? (S.pays || []).filter(x => x.st == "pending").length : 0;
    const w = (S.pwr || []).length;
    if (a) L.push([a, a > 1 ? "comptes à valider" : "compte à valider", "mem", "users", "#fb923c,#ef4444"]);
    if (p) L.push([p, p > 1 ? "paiements Wave à vérifier" : "paiement Wave à vérifier", "cot", "wallet", "#22d3ee,#0891b2"]);
    if (w) L.push([w, w > 1 ? "mots de passe oubliés" : "mot de passe oublié", "mem", "eye", "#fbbf24,#ea580c"]);
    return L;
  };
  const total = () => todo().reduce((s, x) => s + x[0], 0);

  const css = document.createElement("style");
  css.textContent = `.bell{margin-left:auto;position:relative;width:42px;height:42px;border-radius:13px;background:rgba(255,255,255,.12);display:grid;place-items:center;color:#fff;flex-shrink:0}
.bell .bg,.bn .nb{position:absolute;top:-5px;right:-5px;margin:0;min-width:20px;text-align:center}
.bn .nb{top:-4px;right:auto;left:calc(50% + 8px)}
.bell.ring svg{animation:ring 1.2s ease 2}
@keyframes ring{0%,100%{transform:rotate(0)}20%{transform:rotate(14deg)}40%{transform:rotate(-12deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-4deg)}}`;
  document.head.appendChild(css);
  I.bell = "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9 M10.3 21a1.9 1.9 0 0 0 3.4 0";

  window.notifOpen = function () {
    const L = todo();
    $("dg").innerHTML = `<h2 style="margin:0 0 10px;font-size:18px">À traiter</h2>
      ${L.map(x => `<button class="card last" style="width:100%;margin-bottom:10px" onclick="$('dg').close();plusO=0;go('${x[2]}')"><span class="ti" style="background:linear-gradient(135deg,${x[4]})">${ic(x[3], 22)}</span><div><b>${x[0]} ${x[1]}</b></div><span class="mut">Voir</span></button>`).join("")
      || '<p class="sub" style="margin:0 0 12px">Rien à traiter pour le moment ✓</p>'}
      <button class="lnk" onclick="$('dg').close()">Fermer</button>`;
    $("dg").showModal();
  };

  let last = 0;
  const decorate = () => {
    document.querySelectorAll(".bell").forEach(e => e.remove());
    const n = total();
    const t = (S.name || "Amicale");
    document.title = n ? `(${n}) ${t}` : t;
    try { if (navigator.setAppBadge) n ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch (e) {}
    if (!U || !adm()) return;
    const top = document.querySelector(".top");
    if (top) top.insertAdjacentHTML("beforeend", `<button class="bell${n > last ? " ring" : ""}" aria-label="${n} élément(s) à traiter" onclick="notifOpen()">${ic("bell", 22)}${n ? `<em class="bg">${n}</em>` : ""}</button>`);
    // Pastilles sur la barre du bas : Cotisations (paiements) et Plus (comptes + mots de passe)
    const L = todo(), cnt = k => L.filter(x => x[2] == k).reduce((s, x) => s + x[0], 0);
    document.querySelectorAll(".bn button").forEach(b => {
      const oc = b.getAttribute("onclick") || "";
      b.querySelectorAll(".bg").forEach(e => e.remove());
      const k = /go\('cot'\)/.test(oc) ? cnt("cot") : /plusO=1/.test(oc) ? cnt("mem") : 0;
      if (k) b.insertAdjacentHTML("beforeend", `<em class="bg nb">${k}</em>`);
    });
    document.querySelectorAll(".pg button").forEach(b => {
      if (/go\('mem'\)/.test(b.getAttribute("onclick") || "")) {
        b.querySelectorAll(".bg").forEach(e => e.remove());
        const k = cnt("mem"); if (k) b.insertAdjacentHTML("beforeend", `<em class="bg">${k}</em>`);
      }
    });
    last = n;
  };
  const R = render;
  render = function () { R.apply(this, arguments); decorate(); };

  /* ---------- 4) Vérification automatique ---------- */
  let sig = "";
  async function check() {
    if (!U || !adm() || document.hidden) return;
    try {
      const c = q => q.then(r => r.count || 0, () => 0);
      const r = await Promise.all([
        c(sb.from("profiles").select("id", { count: "exact", head: true }).eq("status", "pending")),
        c(sb.from("payments").select("id", { count: "exact", head: true }).eq("status", "pending")),
        c(sb.from("pwd_requests").select("id", { count: "exact", head: true }).eq("status", "pending"))]);
      const s = r.join("-");
      if (sig && s !== sig) {
        // on ne rafraîchit pas l'écran si l'admin est en train de saisir quelque chose
        const busy = $("dg").open || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
        await loadAll();
        if (!busy) render(); else decorate();
      }
      sig = s;
    } catch (e) {}
  }
  setInterval(check, 45000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(check, 1500); });
  setTimeout(check, 3000);

  if (typeof U !== "undefined" && U) render();
})();
