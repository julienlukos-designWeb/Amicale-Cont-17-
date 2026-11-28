/* theme-kaki.js — Style « Kaki & Or » (d'après le logo de l'amicale)
   Ne change que l'apparence. Pour revenir à l'ancien design :
   retirer la ligne <script src="theme-kaki.js"></script> dans index.html. */
(function () {
  const f = document.createElement("link");
  f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700&family=Barlow+Condensed:wght@600;700&display=swap";
  document.head.appendChild(f);
  document.documentElement.setAttribute("data-theme", "light");
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = "#1F2716";

  const css = `
:root,:root[data-theme]{--bg:#F6F5EF;--card:#fff;--ink:#1C2116;--mut:#5B6152;--line:#E4E2D5;--soft:#EEF0E6;--pr:#3D4F2B;--ok:#2F6B2F;--ko:#B42318;color-scheme:light}
body{font-family:Barlow,"Segoe UI",system-ui,sans-serif!important;background:var(--bg)}
.hi,h1,.bal,.st .n,.ct,.top b,#dw .hd b{font-family:"Barlow Condensed",Barlow,sans-serif!important;letter-spacing:.3px}
.hi{font-size:28px}h1{font-size:26px}

/* En-tête */
.top{background:#1F2716!important;box-shadow:0 1px 0 rgba(201,162,39,.35)}
.top b{font-size:18px;text-transform:uppercase;white-space:normal!important;line-height:1.1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.lgo{border:2px solid #C9A227!important;background:#fff!important;color:#1F2716!important}

/* Cartes */
.card{border-radius:18px;box-shadow:0 6px 18px -12px rgba(31,39,22,.35)}
.card.last{border-radius:18px;padding:12px 16px}
.last small{color:#8A6A0B!important}

/* Tuiles d'icônes : plates, kaki et or */
.ti{background:#2E3B21!important;color:#E2C766!important;box-shadow:none!important}
.ic{background:#EEF0E6;color:#3D4F2B}

/* Boutons principaux */
.b3{background:#2E3B21!important;color:#fff!important;box-shadow:0 3px 0 #C9A227!important;border-radius:14px!important;font-size:15px!important;padding:11px 18px!important}
.b3:active{transform:translateY(2px);box-shadow:0 1px 0 #C9A227!important}
.acts{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(62px,1fr));gap:8px!important}
.acts .b3{flex-direction:column;justify-content:center;gap:6px!important;padding:10px 2px!important;margin:0!important;font-size:12px!important;background:#fff!important;color:var(--ink)!important;border:1px solid var(--line);box-shadow:none!important}
.acts .b3 svg{width:36px;height:36px;padding:9px;box-sizing:border-box;border-radius:10px;background:#2E3B21;color:#E2C766}
.bt{border-radius:12px!important;box-shadow:none!important}
.bt.t1{background:#2E3B21!important;color:#fff!important;box-shadow:0 2px 0 #C9A227!important}
.bt.t2{background:#B42318!important;color:#fff!important}
.bt.t3{background:#E2C766!important;color:#1F2716!important}
.bt.t4{background:#fff!important;color:#2E3B21!important;border:1.5px solid #C8CCB8}
.lnk{color:#3D4F2B}
.vb{background:#EEF0E6;box-shadow:none;color:#2E3B21}

/* Chiffres de l'accueil */
.stats{gap:12px!important}
.st{background:#fff!important;color:var(--ink)!important;border:1px solid var(--line);box-shadow:none!important;min-height:0!important;border-radius:18px!important;gap:14px}
.st:before{display:none}
.st .n{font-size:24px}
.st .sic{background:#EEF0E6!important;color:#3D4F2B}
.stats .st:first-child{background:#2E3B21!important;color:#fff!important;border-color:#2E3B21}
.stats .st:first-child .sic{background:rgba(226,199,102,.18)!important;color:#E2C766}
.st.cotc{background:#1F2716!important;color:#fff!important;border:1px solid #C9A227}
.st.cotc .cotbar{background:#C9A227!important}

/* Caisse */
.hero{background:#2E3B21!important;box-shadow:0 3px 0 #C9A227!important;border-radius:20px}

/* Barres de progression des cotisations */
div[style*="#34d399,#059669"]{background:#C9A227!important}

/* Graphique */
polyline[stroke="#7c3aed"]{stroke:#3D4F2B}
circle[stroke="#7c3aed"]{stroke:#3D4F2B}
text[fill="#7c3aed"]{fill:#3D4F2B}
#gr stop{stop-color:#C9A227}

/* Divers */
.av{background:#E9ECDF!important;color:#2E3B21!important}
.seg .on{color:#2E3B21}
.hero small,.bal{color:#fff}
dialog{border-radius:22px}
.ft b{color:var(--ink)}

/* Barre du bas et menu Plus (ajouts.js) */
.bn{background:#1F2716!important}
.bn button{color:#AEB59F}
.bn .ti{background:transparent!important;color:#AEB59F!important}
.bn .on{color:#E2C766}
.bn .on .ti{background:rgba(226,199,102,.16)!important;color:#E2C766!important;transform:none}
.pg button{background:#fff;border:1px solid var(--line)}
.pg .ti{background:#2E3B21!important;color:#E2C766!important}
.pu .lo{border-color:#C9A227}
.ins b{font-family:"Barlow Condensed",sans-serif;font-size:18px}

/* Page de connexion */
.lgn{background:#1F2716!important}
.lc{border-radius:26px;border-top:4px solid #C9A227}
.lc .seg .on{color:#2E3B21!important}
.lc .lgo{width:84px!important;height:84px!important}
.lc{color:#1C2116!important}.lc .sub,.lc .ft{color:#5B6152!important}.lc .ft b{color:#1C2116!important}
.lc input{border-radius:12px!important;border-color:#D9D7C8!important}
.lc input:focus{border-color:#3D4F2B!important}
.lc .seg{background:#EEF0E6!important}.lc .seg button{color:#5B6152}
input:focus,textarea:focus,select:focus{border-color:#3D4F2B}
`;
  const st = document.createElement("style");
  st.id = "theme-kaki";
  st.textContent = css;
  document.head.appendChild(st);
})();
