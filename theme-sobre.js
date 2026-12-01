/* theme-sobre.js — Kaki & Or, version sobre
   Complète theme-kaki.js : ne change que l'apparence (aucune donnée, aucune règle).
   - les écrans ajoutés après le thème kaki (accueil, bandeaux, profil) passent en kaki ;
   - une seule couleur forte (kaki foncé + or) ; le vert et le rouge servent uniquement aux statuts ;
   - boutons plus plats et un peu plus petits, ombres légères.
   Pour revenir au design précédent : retirer la ligne <script src="theme-sobre.js"></script> dans index.html.
   À charger APRÈS theme-kaki.js. */
(function () {
  const K = "#1F2716", K2 = "#2E3B21", K3 = "#3D4F2B", OR = "#C9A227", OR2 = "#E2C766";
  const css = `
/* ---- Accueil ---- */
.dhd{background:${K}!important;padding:4px 20px 74px!important}
.dhd .date{color:#B9BFA9!important}
.hero2{background:${K2}!important;box-shadow:0 2px 0 ${OR}!important;border-radius:20px!important}
.hero2 small,.hero2 .bal span{color:#C9CDB9!important}
.hero2 .sic{background:rgba(226,199,102,.16)!important;color:${OR2}}
.hero2 .pil{background:rgba(226,199,102,.16);color:${OR2}}
.hero2 .pil.x{background:rgba(255,255,255,.12);color:#F3B3AB}

/* Raccourcis Entrée / Dépense / Reçu / Info : plats, kaki */
.acts4{padding:12px 6px!important;gap:6px!important}
.acb{width:46px!important;height:46px!important;border-radius:14px!important;background:${K2}!important;color:${OR2}!important;box-shadow:none!important}
.acb svg{width:21px;height:21px}
.ac{font-size:12.5px!important;color:var(--ink)}
.ac:active .acb{transform:scale(.95)}

/* Chiffres : toutes les cartes blanches, seule la carte du solde est foncée */
.stats .st,.stats .st:first-child{background:#fff!important;color:var(--ink)!important;border:1px solid var(--line)!important;box-shadow:none!important}
.stats .st:first-child .sic{background:#EEF0E6!important;color:${K3}!important}
.st .top2{font-size:11.5px!important}
.st .ss{opacity:1;color:var(--mut)}

/* Ma cotisation : carte claire avec barre or */
.mc{background:#fff!important;color:var(--ink)!important;border:1px solid var(--line);box-shadow:none!important;border-radius:18px!important}
.mc .k{color:var(--mut)!important}
.mc .pil{background:#F6EFD3!important;color:#7A5B08!important}
.mcb{background:#EEF0E6!important}.mcb i{background:${OR}!important}

/* ---- Bandeaux de page (Cotisations, Membres) et profil ---- */
.band{background:${K}!important;border-radius:0 0 22px 22px!important}
.band .k{color:${OR2}!important}
.pf{background:${K}!important;border-radius:20px!important}
.pf .av{border-color:${OR}!important;box-shadow:none!important}
.pf .tg{background:rgba(255,255,255,.12)!important;color:#fff!important}
circle[stroke="#0891b2"]{stroke:${OR}}
circle[stroke="#e7eaf4"]{stroke:#EEF0E6}

/* ---- Barres de progression : or pendant, vert quand c'est soldé ---- */
.pbar{background:#EEF0E6!important}
.pbar i{background:${OR}!important}
.pbar i.f{background:#2F6B2F!important}

/* ---- Étiquettes : couleurs douces, réservées aux statuts ---- */
.tg{background:#E7F0E1;color:#2F6B2F}
.tg.w{background:#F6EFD3;color:#7A5B08}
.tg.x{background:#FBE4E1;color:#B42318}
span.tg[style*="#ede9fe"]{background:#EEF0E6!important;color:${K3}!important}
.ic.in{background:#E7F0E1;color:#2F6B2F}
.ic.out{background:#FBE4E1;color:#B42318}

/* ---- Boutons : plus plats, un peu plus petits ---- */
.b3{font-size:14.5px!important;padding:10px 16px!important;box-shadow:0 2px 0 ${OR}!important}
.bt{padding:8px 13px}
.bt.t1{box-shadow:0 1px 0 ${OR}!important}
.bt.s{padding:7px 12px!important;font-size:13px!important}
.card{box-shadow:0 4px 14px -12px rgba(31,39,22,.35)!important}

/* ---- Cloche et pastilles ---- */
.bell{background:rgba(226,199,102,.14)!important;color:${OR2}!important}
`;
  const st = document.createElement("style");
  st.id = "theme-sobre";
  st.textContent = css;
  document.head.appendChild(st);
})();
