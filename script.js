const templates = [
  {
    id: "orbit",
    title: "Orbit",
    category: "Studio",
    description: "A launch page for ideas with their own gravity.",
    style: "orbit",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#d9e3d3;color:#202720;font:14px Arial,sans-serif}.nav{display:flex;justify-content:space-between;padding:24px 7%;font-size:11px;letter-spacing:1px}.hero{padding:10vh 9%;position:relative;min-height:75vh;display:flex;flex-direction:column;justify-content:center}.hero:after,.hero:before{content:"";position:absolute;border:1px solid #687c64;border-radius:50%;width:240px;height:240px;right:13%;top:20%}.hero:before{width:170px;height:170px;right:17%;top:27%}.hero h1{font-size:clamp(48px,10vw,110px);line-height:.82;letter-spacing:-.08em;margin:0;max-width:700px}.hero p{max-width:310px;line-height:1.6;color:#52644f;margin-top:30px}.cta{width:max-content;margin-top:16px;padding:13px 18px;background:#1f2921;color:#e5efdc;font-size:11px}footer{padding:18px 7%;border-top:1px solid #b5c3af;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>orbit®</b><span>INDEPENDENT THINKING · 2025</span></nav><main class="hero"><h1>Ideas<br>in their<br>own orbit.</h1><p>We build digital products for a world that hasn't caught up with its imagination yet.</p><span class="cta">Meet the studio ↗</span></main><footer>STRATEGY · DESIGN · DEVELOPMENT</footer></body></html>`
  },
  {
    id: "sunday",
    title: "Sunday Best",
    category: "Portfolio",
    description: "A playful portfolio for work that speaks up.",
    style: "sunday",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#f3e8d2;color:#25382e;font:14px Arial,sans-serif}.nav{padding:24px 7%;display:flex;justify-content:space-between;font-size:11px}.hero{min-height:72vh;padding:8vh 8%;position:relative;display:flex;align-items:center}.hero h1{font-size:clamp(56px,12vw,130px);letter-spacing:-.09em;line-height:.75;margin:0;position:relative;z-index:2}.hero h1 i{font-weight:400;color:#e97252}.sun{position:absolute;width:220px;height:220px;background:#ef7856;border-radius:50%;right:13%;top:20%}.caption{position:absolute;right:9%;bottom:16%;font-size:10px;line-height:1.7;max-width:140px}.bottom{padding:17px 7%;border-top:1px solid #d2c4ac;display:flex;justify-content:space-between;font-size:9px}</style></head><body><nav class="nav"><b>Sunday Best®</b><span>DESIGNER / ART DIRECTOR</span><span>MENU +</span></nav><main class="hero"><div class="sun"></div><h1>Good<br>things<br><i>happen.</i></h1><div class="caption">Independent designer making cheerful things for a complicated world. Currently available for select projects ↗</div></main><footer class="bottom"><span>SELECTED WORK 2021 — 25</span><span>BASED IN BROOKLYN, NY</span></footer></body></html>`
  },
  {
    id: "objects",
    title: "Objects Dept.",
    category: "Commerce",
    description: "A tactile shopfront for things worth keeping.",
    style: "objects",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#e8c7b5;color:#322b27;font:13px Arial,sans-serif}.nav{padding:22px 6%;display:flex;justify-content:space-between;font-size:10px;letter-spacing:.5px}.hero{margin:20px auto;background:#f5eee3;width:87%;min-height:67vh;display:flex;align-items:center;position:relative;padding:8%}.hero h1{font-size:clamp(45px,9vw,100px);line-height:.82;letter-spacing:-.09em;margin:0;position:relative;z-index:2}.shape{position:absolute;right:11%;top:20%;width:180px;height:230px;background:#758a72;border-radius:90px 90px 4px 4px}.shape:after{content:"";position:absolute;width:90px;height:90px;background:#d99169;border-radius:50%;right:-18px;top:-20px}.caption{position:absolute;bottom:9%;left:8%;font-size:9px;letter-spacing:1px}.link{position:absolute;right:8%;bottom:9%;font-size:10px;border-bottom:1px solid;padding-bottom:5px}</style></head><body><nav class="nav"><b>OBJECTS DEPT.</b><span>FURNITURE · THINGS · SMALL JOYS</span><span>BAG (0)</span></nav><main class="hero"><div class="shape"></div><h1>Keep<br>good<br><i>company.</i></h1><span class="caption">MADE SLOW. LOVED LONG.</span><span class="link">Shop the collection ↗</span></main></body></html>`
  },
  {
    id: "signal",
    title: "Signal / Noise",
    category: "Studio",
    description: "A calmer dashboard for your busy little brain.",
    style: "signal",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#1e2423;color:#e8e8d9;font:12px Arial,sans-serif}.nav{padding:20px 6%;display:flex;justify-content:space-between;border-bottom:1px solid #3c4440;font-size:10px}.main{padding:8vh 8%;min-height:75vh}.label{font-size:9px;letter-spacing:2px;color:#a6c45e}.main h1{font-size:clamp(48px,9vw,100px);line-height:.86;letter-spacing:-.08em;margin:24px 0 12px}.main p{color:#a1aaa2;line-height:1.7;max-width:320px}.bars{height:100px;display:flex;align-items:end;gap:8px;margin-top:26px}.bars i{width:20px;background:#a6c45e;height:48%}.bars i:nth-child(2){height:75%;background:#df7355}.bars i:nth-child(3){height:60%}.bars i:nth-child(4){height:100%;background:#dfc184}.bars i:nth-child(5){height:35%}footer{border-top:1px solid #3c4440;padding:16px 6%;color:#96a098;font-size:9px}</style></head><body><nav class="nav"><b>S/N — SIGNAL / NOISE</b><span>THOUGHTS, IN ORDER</span><span>GET IN TOUCH ↗</span></nav><main class="main"><div class="label">STRATEGY × SYSTEMS × SIGNAL</div><h1>Make room<br>for signal.</h1><p>A small independent studio helping good teams find focus, build better tools, and do their best work.</p><div class="bars"><i></i><i></i><i></i><i></i><i></i></div></main><footer>LESS NOISE. MORE MEANING. &nbsp;&nbsp; © 2025</footer></body></html>`
  },
  {
    id: "fieldnotes",
    title: "Fieldnotes",
    category: "Editorial",
    description: "A digital journal for the curious and observant.",
    style: "fieldnotes",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#e3ddd0;color:#292b24;font:13px Georgia,serif}.nav{padding:22px 7%;display:flex;justify-content:space-between;border-bottom:1px solid #c9c1b2;font:9px Arial,sans-serif;letter-spacing:1px}.hero{padding:8vh 8%;min-height:68vh;position:relative}.over{font:9px Arial,sans-serif;letter-spacing:2px}.hero h1{font-size:clamp(58px,11vw,120px);line-height:.78;letter-spacing:-.08em;margin:28px 0 20px}.hero p{font-size:14px;line-height:1.7;max-width:320px;color:#616157}.stamp{position:absolute;right:11%;top:32%;border:1px solid #59634c;border-radius:50%;width:100px;height:100px;display:grid;place-items:center;text-align:center;font:9px Arial,sans-serif;transform:rotate(12deg)}footer{padding:18px 8%;border-top:1px solid #c9c1b2;font:9px Arial,sans-serif;letter-spacing:1px}</style></head><body><nav class="nav"><b>FIELDNOTES — NO. 08</b><span>A JOURNAL FOR NOTICING</span><span>ARCHIVE ↗</span></nav><main class="hero"><div class="over">ON THE ART OF PAYING ATTENTION</div><h1>Small<br>things,<br><i>closely.</i></h1><p>Dispatches from the in-between. Observations, questions, and other things worth carrying with you.</p><div class="stamp">ISSUE 08<br>SPRING ’25</div></main><footer>WORDS FROM SOMEWHERE IN THE WORLD</footer></body></html>`
  },
  {
    id: "afterhours",
    title: "After Hours",
    category: "Portfolio",
    description: "A late-night landing page for a big little event.",
    style: "afterhours",
    preview: `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;background:#27223a;color:#f5efd9;font:12px Arial,sans-serif}.nav{padding:22px 7%;display:flex;justify-content:space-between;font:9px Arial,sans-serif;letter-spacing:1px}.hero{min-height:73vh;padding:7vh 8%;position:relative;display:flex;flex-direction:column;justify-content:center;background:radial-gradient(ellipse at 75% 45%,#63446e 0,#27223a 48%)}.hero h1{font-size:clamp(58px,12vw,130px);letter-spacing:-.09em;line-height:.76;margin:0;position:relative;z-index:1}.hero h1 span{color:#f18a68}.date{font:10px Arial,sans-serif;letter-spacing:2px;margin:27px 0}.button{width:max-content;padding:12px 16px;background:#d9ef72;color:#27223a;font-size:10px}.moon{position:absolute;width:115px;height:115px;border:1px solid #efb778;border-radius:50%;right:15%;top:23%;box-shadow:0 0 80px #ec947d55}footer{padding:17px 7%;border-top:1px solid #514762;font-size:9px;letter-spacing:1px}</style></head><body><nav class="nav"><b>AFTER HOURS ✳</b><span>A NIGHT FOR WHAT'S NEXT</span><span>OCT 18 — 19</span></nav><main class="hero"><div class="moon"></div><h1>Stay<br>up for<br><span>ideas.</span></h1><p class="date">BROOKLYN · 8PM TILL LATE</p><span class="button">Save your spot ↗</span></main><footer>GOOD PEOPLE. STRANGE IDEAS. LOUD MUSIC.</footer></body></html>`
  }
];

const grid = document.querySelector("#template-grid");
const searchInput = document.querySelector("#template-search");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const dialog = document.querySelector("#preview-dialog");
const previewFrame = document.querySelector("#preview-frame");
const copyButton = document.querySelector("#copy-button");
const copyStatus = document.querySelector("#copy-status");
let activeFilter = "All";
let activeTemplate = null;

function previewMarkup(template) {
  const styles = {
    orbit: { bg: "#d9e3d3", fg: "#202720", accent: "#a6bd51", type: "STUDIO FOR TOMORROW", word: "Ideas in<br>their own orbit.", extra: "mini-orbit" },
    sunday: { bg: "#f3e8d2", fg: "#25382e", accent: "#e97252", type: "DESIGNER / ART DIRECTOR", word: "Good things<br>happen.", extra: "mini-grid-art" },
    objects: { bg: "#e8c7b5", fg: "#322b27", accent: "#758a72", type: "FURNITURE · THINGS · SMALL JOYS", word: "Keep good<br>company.", extra: "mini-poster" },
    signal: { bg: "#1e2423", fg: "#e8e8d9", accent: "#a6c45e", type: "STRATEGY × SYSTEMS × SIGNAL", word: "Make room<br>for signal.", extra: "mini-bars" },
    fieldnotes: { bg: "#e3ddd0", fg: "#292b24", accent: "#59634c", type: "A JOURNAL FOR NOTICING", word: "Small things,<br>closely.", extra: "mini-stamp" },
    afterhours: { bg: "#27223a", fg: "#f5efd9", accent: "#f18a68", type: "A NIGHT FOR WHAT'S NEXT", word: "Stay up for<br>ideas.", extra: "mini-side" }
  }[template.id];
  const extra = {
    orbit: '<div class="mini-orbit"></div>',
    sunday: '<div class="mini-grid-art"><i></i><i></i><i></i><i></i></div>',
    objects: '<div class="mini-poster"></div>',
    signal: '<div class="mini-bars"><i></i><i></i><i></i><i></i><i></i></div>',
    fieldnotes: '<div class="mini-stamp">ISSUE 08<br>SPRING</div>',
    afterhours: '<div class="mini-side"></div>'
  }[template.id];
  return `<div class="mini" style="background:${styles.bg};color:${styles.fg}"><div class="mini-top"><span>${template.title.toUpperCase()}</span><span>${styles.type}</span></div>${extra}<div class="mini-center"><div class="mini-heading">${styles.word}</div><div class="mini-sub">${template.description}</div><span class="mini-link" style="background:${styles.accent};color:${styles.fg}">EXPLORE ↗</span></div><div class="mini-bottom"><span>MADE WITH A POINT OF VIEW</span><span>2025</span></div></div>`;
}

function renderTemplates() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = templates.filter((template) => {
    const matchesCategory = activeFilter === "All" || template.category === activeFilter;
    const matchesQuery = `${template.title} ${template.category} ${template.description}`.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });
  grid.innerHTML = filtered.map((template, index) => `
    <article class="template-card">
      <button class="card-preview" data-template-id="${template.id}" aria-label="Preview ${template.title}" style="background:${["#d9e3d3", "#f3e8d2", "#e8c7b5", "#1e2423", "#e3ddd0", "#27223a"][templates.indexOf(template)]}">
        ${previewMarkup(template)}
      </button>
      <div class="card-meta"><span class="card-title">${template.title}</span><span class="card-category">${template.category}</span></div>
      <p class="card-description">${template.description}</p>
    </article>
  `).join("");
  emptyState.hidden = filtered.length !== 0;
  document.querySelector("#collection-count").textContent = String(filtered.length).padStart(2, "0");
}

function openPreview(template) {
  activeTemplate = template;
  document.querySelector("#dialog-title").textContent = template.title;
  document.querySelector("#dialog-description").textContent = template.description;
  previewFrame.srcdoc = template.preview;
  copyStatus.textContent = "";
  copyButton.innerHTML = '<span aria-hidden="true">⎘</span> Copy HTML';
  dialog.showModal();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderTemplates();
  });
});

searchInput.addEventListener("input", renderTemplates);
grid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-template-id]");
  if (!card) return;
  const template = templates.find((item) => item.id === card.dataset.templateId);
  if (template) openPreview(template);
});
document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
copyButton.addEventListener("click", async () => {
  if (!activeTemplate) return;
  try {
    await navigator.clipboard.writeText(activeTemplate.preview);
    copyStatus.textContent = "HTML copied — go make it yours.";
    copyButton.innerHTML = '<span aria-hidden="true">✓</span> Copied';
  } catch (error) {
    copyStatus.textContent = "Clipboard access is unavailable in this browser.";
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !dialog.open && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderTemplates();
