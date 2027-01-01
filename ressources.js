(function () {
  const style = document.createElement("style");
  style.textContent = `
    .res-section { margin: 18px 0 8px; display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: .06em; color: #5b6270; text-transform: uppercase; }
    .res-section::before { content: ""; width: 3px; height: 13px; border-radius: 2px; background: #e05252; display: inline-block; }
    .res-section.doc::before, .res-section.drive::before { background: #cbd5e1; }
    .res-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .res-card { display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid #eef0f4; border-radius: 16px; padding: 14px; text-decoration: none; color: inherit; box-shadow: 0 2px 8px rgba(15,23,42,.04); margin-bottom: 10px; }
    .res-card.grid { flex-direction: column; text-align: center; justify-content: center; gap: 8px; padding: 18px 10px; margin-bottom: 0; }
    .res-icon { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; }
    .res-title { font-weight: 700; font-size: 14px; line-height: 1.25; }
    .res-sub { font-size: 12px; color: #6b7280; margin-top: 2px; }
    .res-arrow { margin-left: auto; color: #9ca3af; font-size: 18px; }
    .c-orange { background: #fff1e6; color: #ea580c; }
    .c-red    { background: #fee2e2; color: #dc2626; }
    .c-green  { background: #dcfce7; color: #16a34a; }
    .c-blue   { background: #dbeafe; color: #2563eb; }
    .c-purple { background: #f3e8ff; color: #9333ea; }
  `;
  document.head.appendChild(style);

  const ICONS = {
    clipboard: "📋",
    bolt: "⚡",
    stethoscope: "🩺",
    check: "✅",
    radio: "📡",
    shield: "🛡️",
    doc: "📜",
    file: "📄",
    folder: "📁"
  };

  window.renderRessources = function (list) {
    const container =
      document.getElementById("ressources-container") ||
      document.getElementById("ressources-list") ||
      document.getElementById("tab-ressources");
    if (!container) return;

    if (!list || !list.length) {
      container.innerHTML = `<div class="card" style="color:var(--muted);">Aucune ressource disponible pour le moment.</div>`;
      return;
    }

    const sections = {};
    list.forEach(item => {
      if (!sections[item.section]) sections[item.section] = [];
      sections[item.section].push(item);
    });

    container.innerHTML = Object.entries(sections).map(([secName, items]) => {
      const cls = secName.includes("DRIVE") ? "drive" : secName.includes("DOC") ? "doc" : "";
      let html = `<div class="res-section ${cls}">${secName}</div>`;

      const fullOrList = items.filter(i => i.type !== "grid");
      const gridItems = items.filter(i => i.type === "grid");

      fullOrList.forEach(r => {
        html += `
          <a class="res-card" href="${r.url}" target="_blank" rel="noopener noreferrer">
            <div class="res-icon c-${r.couleur}">${ICONS[r.icone] || "📄"}</div>
            <div style="min-width:0;">
              <div class="res-title">${r.titre}</div>
              ${r.sousTitre ? `<div class="res-sub">${r.sousTitre}</div>` : ""}
            </div>
            ${r.type === "full" ? `<span class="res-arrow">›</span>` : ""}
          </a>`;
      });

      if (gridItems.length) {
        html += `<div class="res-grid">` + gridItems.map(r => `
          <a class="res-card grid" href="${r.url}" target="_blank" rel="noopener noreferrer">
            <div class="res-icon c-${r.couleur}">${ICONS[r.icone] || "📄"}</div>
            <div class="res-title">${r.titre}</div>
            ${r.sousTitre ? `<div class="res-sub">${r.sousTitre}</div>` : ""}
          </a>
        `).join("") + `</div>`;
      }

      return html;
    }).join("");
  };
})();
