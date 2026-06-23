"use strict";

const APP_VERSION = "1.0.0";
const PROJECTS_KEY = "sparkHomesRepairEstimator.projects.v1";
const PRICES_KEY = "sparkHomesRepairEstimator.priceOverrides.v1";

const CATEGORIES = [
  {
    id: "interior",
    name: "Interior",
    hint: "Floors, paint, doors, trim, pest, demo, cleaning, and staging.",
    items: [
      ["ig-01", "Refinish Hardwood Floor", 2.35, "sqft"],
      ["ig-02", "New Hardwoods 1.5 in.", 10.0, "sqft"],
      ["ig-03", "New Hardwoods 2 in.", 4.75, "sqft"],
      ["ig-04", "Hardwood Splicing", 8.4, "sqft"],
      ["ig-05", "Vinyl Plank", 2.5, "sqft"],
      ["ig-06", "Carpet", 1.9, "sqft"],
      ["ig-07", "Interior Paint - 2 Tone", 2.95, "sqft"],
      ["ig-08", "Drywall Repair", 900.0, "1,000 sqft"],
      ["ig-09", "Wallpaper Removal", 250.0, "room"],
      ["ig-10", "Interior Door - Hollow Slab", 125.0, "ea."],
      ["ig-11", "Interior Door Hardware (Knob + Hinges + Labor)", 25.0, "ea."],
      ["ig-12", "Bifold Door with Framing", 400.0, "ea."],
      ["ig-13", "Interior Door - Pre-hung", 200.0, "ea."],
      ["ig-14", "Front Entry Door", 475.0, "ea."],
      ["ig-15", "Front Entry Door Hardware", 80.0, "ea."],
      ["ig-16", "Exterior Door Hardware", 75.0, "handle"],
      ["ig-17", "Exterior Insulated Side Door (Installed)", 500.0, "ea."],
      ["ig-18", "Sliding Glass Door", 1025.0, "ea."],
      ["ig-19", "Trim Out (Casing, Crown, Baseboard)", 3.75, "LF"],
      ["ig-20", "MISC / Punch List", 2650.0, "flat"],
      ["ig-21", "Finish Out Labor", 1350.0, "flat"],
      ["ig-22", "Light Fixtures", 70.0, "100 sqft"],
      ["ig-23", "Bedbug Spray / Heat Treat", 475.0, "ea."],
      ["ig-24", "Termite Treatment", 650.0, "ea."],
      ["ig-25", "Demo", 1375.0, "variable"],
      ["ig-26", "Haul Off", 725.0, "load"],
      ["ig-27", "Final Cleaning", 325.0, "flat"],
      ["ig-28", "Staging", 0.9, "sqft"]
    ]
  },
  {
    id: "kitchen",
    name: "Kitchen",
    hint: "Cabinets, counters, tile, sinks, and appliance allowances.",
    items: [
      ["kt-01", "Hinges and Pulls", 275.0, "kitchen"],
      ["kt-02", "Cabinets Uppers", 125.0, "LF"],
      ["kt-03", "Cabinets Lowers", 150.0, "LF"],
      ["kt-04", "Cabinet Door Faces Only", 80.0, "door"],
      ["kt-05", "Cabinets (Labor & Paint)", 1100.0, "kitchen"],
      ["kt-06", "Granite + 4 in. Splash Guard", 40.0, "LF"],
      ["kt-07", "Backsplash", 725.0, "house"],
      ["kt-08", "Misc Woodwork", 500.0, "variable"],
      ["kt-09", "Tile - Large Areas", 6.45, "sqft"],
      ["kt-10", "Tile - Small Areas", 10.0, "sqft"],
      ["kt-11", "Undermount Kitchen Sink", 325.0, "ea."],
      ["kt-12", "Microwave / Hood", 500.0, "ea."],
      ["kt-13", "Range", 725.0, "ea."],
      ["kt-14", "Wall Oven", 1075.0, "ea."],
      ["kt-15", "Cooktop", 550.0, "ea."],
      ["kt-16", "Dishwasher", 575.0, "ea."],
      ["kt-17", "Fridge", 1175.0, "ea."]
    ]
  },
  {
    id: "bathroom",
    name: "Bathroom",
    hint: "Add one tab per bathroom and price each room independently.",
    multi: true,
    items: [
      ["ba-01", "Granite ($/LF)", 35.0, "LF"],
      ["ba-02", "New Bottom Vanity", 125.0, "LF"],
      ["ba-03", "Home Depot Vanity w/ Sink (18 in.)", 225.0, "ea."],
      ["ba-04", "Toilet", 150.0, "ea."],
      ["ba-05", "Tile - Large Areas", 5.8, "sqft"],
      ["ba-06", "Tile - Small Areas", 10.0, "sqft"],
      ["ba-07", "Reglaze Tub or Chemical Clean", 350.0, "ea."],
      ["ba-08", "Reglaze Tub + Surround", 750.0, "ea."],
      ["ba-09", "Reglaze Shower", 1325.0, "ea."],
      ["ba-10", "Tiled Shower Tear Out + Tile Install", 3100.0, "ea."],
      ["ba-11", "Tub Tile Surround Tear Out + Tile Install (incl. tub)", 2250.0, "ea."],
      ["ba-12", "Shower Plastic Insert Tear Out + New Insert", 825.0, "ea."],
      ["ba-13", "Tub Tear Out + New Insert & Tub", 1575.0, "ea."],
      ["ba-14", "Undermount Sink", 150.0, "ea."],
      ["ba-15", "Mirror", 200.0, "ea."],
      ["ba-16", "HVL (needed if no window)", 275.0, "ea."]
    ]
  },
  {
    id: "systems",
    name: "Systems",
    hint: "HVAC, water heater, electrical, structure, insulation, roof, and drywall.",
    items: [
      ["as-01", "Furnace", 3350.0, "ea."],
      ["as-02", "Condensing Unit", 3300.0, "ea."],
      ["as-03", "Package Unit", 4700.0, "ea."],
      ["as-04", "A-Coil (if no condensing unit)", 1625.0, "ea."],
      ["as-05", "Ducting (if NO HVAC)", 3200.0, "ea."],
      ["as-06", "Duct Cleaning - Floor Vents", 550.0, "ea."],
      ["as-07", "Window Unit Replacement 220", 575.0, "ea."],
      ["as-08", "Hot Water Heater w/ Expansion Tank", 1425.0, "ea."],
      ["as-09", "Hot Water Heater Expansion Tank Only", 200.0, "ea."],
      ["as-10", "Switches / Outlets", 1400.0, "house"],
      ["as-11", "Standard Electrical", 1650.0, "house"],
      ["as-12", "Subfloor", 8.2, "sqft"],
      ["as-13", "Framing", 950.0, "variable"],
      ["as-14", "Structural (Pier)", 375.0, "pier"],
      ["as-15", "Structural Foam Injection", 5.85, "sqft of affected area"],
      ["as-16", "Roof", 1100.0, "225 sqft L&M"],
      ["as-17", "Plumbing", 1000.0, "variable"],
      ["as-18", "Electrical Panel Swap to 200A", 2350.0, "ea."],
      ["as-19", "Full Electrical Rewire (to Studs)", 5.65, "sqft"],
      ["as-20", "Full Electrical Rewire (leaving Drywall)", 9.15, "sqft"],
      ["as-21", "Wall Insulation (to Studs)", 1.2, "sqft"],
      ["as-22", "Attic Insulation", 1225.0, "1,600 sqft house"],
      ["as-23", "New Drywall to Studs (L&M)", 5.2, "sqft"],
      ["as-24", "Aluminum Wiring", 2450.0, "variable"]
    ]
  },
  {
    id: "exterior",
    name: "Exterior",
    hint: "Fence, siding, concrete, landscaping, windows, trees, gutters, and garage.",
    items: [
      ["ex-01", "Fence Repair - Chain Link / Wood Gate", 225.0, "variable"],
      ["ex-02", "Fence Repair - Chain Link", 275.0, "LF"],
      ["ex-03", "Fence Repair - Privacy 6ft", 30.0, "LF"],
      ["ex-04", "Landscaping", 450.0, "variable"],
      ["ex-05", "Vinyl Siding (10'x10')", 300.0, "square"],
      ["ex-06", "Tuck Pointing", 225.0, "variable"],
      ["ex-07", "Exterior Paint", 2.6, "sqft"],
      ["ex-08", "Exterior Wood Repair", 525.0, "variable"],
      ["ex-09", "Siding Repair (10'x10')", 975.0, "section"],
      ["ex-10", "Tree Trimming", 450.0, "variable"],
      ["ex-11", "Tree Removal (w/o stump)", 1450.0, "tree"],
      ["ex-12", "Stump Grinding", 250.0, "stump"],
      ["ex-13", "Aluminum Window Paint (Int/Ext)", 700.0, "house"],
      ["ex-14", "Windows (3x5 sash)", 425.0, "ea."],
      ["ex-15", "Window Repair - Non-Insulated (6x6+)", 35.0, "sf"],
      ["ex-16", "Window Repair - Insulated (6x6+)", 40.0, "sf"],
      ["ex-17", "Aluminum Framed Window Pane", 100.0, "pane"],
      ["ex-18", "Guttering", 4.15, "LF"],
      ["ex-19", "Concrete w/ Demo", 200.0, "sqft"],
      ["ex-20", "Mowing (summer, every 2 weeks)", 45.0, "mowing"],
      ["ex-21", "Garage Door - 1 Car", 975.0, "ea."],
      ["ex-22", "Garage Door - 2 Car (Installed)", 1225.0, "ea."],
      ["ex-23", "Garage Conversion", 8850.0, "ea."]
    ]
  }
].map((category) => ({
  ...category,
  items: category.items.map(([id, name, cost, unit]) => ({ id, name, cost, unit, categoryId: category.id }))
}));

const ITEM_META = {
  "ig-05": { notes: "$1.60-1.80/SF material allowance." },
  "ig-14": { min: 500 },
  "ig-15": { min: 75, defaultQty: 1 },
  "ig-16": { defaultQty: 1 },
  "ig-19": { min: 500, defaultQty: 143 },
  "ig-20": { defaultQty: 1 },
  "ig-21": { defaultQty: 1 },
  "ig-23": { min: 100 },
  "ig-25": { defaultQty: 1 },
  "ig-26": { defaultQty: 1, notes: "1-40yd dumpster per load." },
  "ig-27": { min: 250, defaultQty: 1 },
  "ig-28": { notes: "45 days; add $500 if staged more than 45 days." },
  "kt-06": { min: 1050 },
  "as-01": { hasYear: true, photoRequired: true, notes: "Photo of serial required." },
  "as-02": { hasYear: true, photoRequired: true, notes: "Photo of serial required." },
  "as-08": { hasYear: true, photoRequired: true, notes: "Photo of serial required." },
  "as-11": { defaultQty: 1 },
  "as-16": { min: 1000, photoRequired: true, notes: "Photo each side required." },
  "as-17": { defaultQty: 1 }
};

const GROUPS = {
  interior: [
    ["flooring", "Flooring", ["ig-01", "ig-02", "ig-03", "ig-04", "ig-05", "ig-06"]],
    ["paint", "Paint & Wall Repair", ["ig-07", "ig-08", "ig-09"]],
    ["doors", "Doors", ["ig-10", "ig-11", "ig-12", "ig-13", "ig-14", "ig-15", "ig-16", "ig-17", "ig-18"]],
    ["pest", "Pest Control", ["ig-23", "ig-24"]]
  ],
  kitchen: [
    ["cabinets", "Cabinets", ["kt-01", "kt-02", "kt-03", "kt-04", "kt-05"]],
    ["counters", "Countertops & Tile", ["kt-06", "kt-07", "kt-08", "kt-09", "kt-10"]],
    ["appliances", "Appliances", ["kt-11", "kt-12", "kt-13", "kt-14", "kt-15", "kt-16", "kt-17"]]
  ],
  bathroom: [
    ["vanity", "Vanity & Countertop", ["ba-01", "ba-02", "ba-03", "ba-14", "ba-15", "ba-16"]],
    ["tub", "Tub & Shower", ["ba-07", "ba-08", "ba-09", "ba-10", "ba-11", "ba-12", "ba-13"]],
    ["tile", "Tile", ["ba-05", "ba-06"]]
  ],
  systems: [
    ["hvac", "HVAC & Water", ["as-01", "as-02", "as-03", "as-04", "as-05", "as-06", "as-07", "as-08", "as-09"]],
    ["electrical", "Electrical", ["as-10", "as-11", "as-18", "as-19", "as-20", "as-24"]],
    ["structural", "Structural", ["as-12", "as-13", "as-14", "as-15"]],
    ["insulation", "Insulation & Drywall", ["as-21", "as-22", "as-23"]]
  ],
  exterior: [
    ["fence", "Fence", ["ex-01", "ex-02", "ex-03"]],
    ["siding", "Siding", ["ex-05", "ex-09"]],
    ["windows", "Windows", ["ex-13", "ex-14", "ex-15", "ex-16", "ex-17"]],
    ["trees", "Trees", ["ex-10", "ex-11", "ex-12"]],
    ["garage", "Garage", ["ex-21", "ex-22", "ex-23"]]
  ]
};

const allItems = CATEGORIES.flatMap((category) => category.items).map((item) => ({
  ...item,
  ...(ITEM_META[item.id] || {})
}));
const itemById = Object.fromEntries(allItems.map((item) => [item.id, item]));

let state = {
  projects: [],
  currentProjectId: "",
  currentCategoryId: CATEGORIES[0].id,
  summaryMode: false,
  projectPanelOpen: false,
  settingsOpen: false,
  expandedGroups: {},
  pendingPhotoKey: "",
  priceOverrides: {}
};

const app = document.getElementById("app");
const priceUpload = document.getElementById("price-upload");
const photoInput = document.getElementById("photo-input");

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function money(value) {
  return `$${Math.round(value || 0).toLocaleString("en-US")}`;
}

function moneyExact(value) {
  return `$${Number(value || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function todayFileDate() {
  return new Date().toISOString().slice(0, 10);
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function blankLine() {
  return { selected: false, qty: "", year: "", note: "", photos: [] };
}

function createProject(name = "New Estimate") {
  const now = new Date().toISOString();
  return {
    id: uid("project"),
    name,
    createdAt: now,
    updatedAt: now,
    bathrooms: [
      { id: uid("bath"), name: "Bathroom 1" },
      { id: uid("bath"), name: "Bathroom 2" }
    ],
    activeBathroomId: "",
    items: {}
  };
}

function getCurrentProject() {
  return state.projects.find((project) => project.id === state.currentProjectId) || state.projects[0];
}

function setCurrentProject(projectId) {
  const project = state.projects.find((entry) => entry.id === projectId);
  if (!project) return;
  state.currentProjectId = project.id;
  state.summaryMode = false;
  state.currentCategoryId = CATEGORIES[0].id;
  ensureProject(project);
  saveAll();
  render();
}

function ensureProject(project) {
  if (!project.bathrooms || !project.bathrooms.length) {
    project.bathrooms = [{ id: uid("bath"), name: "Bathroom 1" }];
  }
  if (!project.activeBathroomId || !project.bathrooms.some((bath) => bath.id === project.activeBathroomId)) {
    project.activeBathroomId = project.bathrooms[0].id;
  }
  if (!project.items) project.items = {};

  for (const category of CATEGORIES) {
    if (category.multi) {
      for (const bath of project.bathrooms) {
        for (const item of category.items) {
          const key = lineKey(item.id, bath.id);
          if (!project.items[key]) project.items[key] = blankLine();
        }
      }
      continue;
    }
    for (const item of category.items) {
      if (!project.items[item.id]) project.items[item.id] = blankLine();
    }
  }
}

function loadAll() {
  state.priceOverrides = readJson(PRICES_KEY, {});
  state.projects = readJson(PROJECTS_KEY, []);
  if (!Array.isArray(state.projects) || !state.projects.length) {
    const starter = createProject();
    starter.activeBathroomId = starter.bathrooms[0].id;
    state.projects = [starter];
  }
  state.projects.forEach(ensureProject);
  state.currentProjectId = state.projects[0].id;
}

function saveAll() {
  const project = getCurrentProject();
  if (project) project.updatedAt = new Date().toISOString();
  const saved = writeJson(PROJECTS_KEY, state.projects);
  if (!saved) {
    const slim = state.projects.map((project) => ({
      ...project,
      items: Object.fromEntries(
        Object.entries(project.items || {}).map(([key, line]) => [key, { ...line, photos: [] }])
      )
    }));
    writeJson(PROJECTS_KEY, slim);
    toast("Storage was full, so photo previews were cleared from saved projects.");
  }
}

function savePriceOverrides() {
  writeJson(PRICES_KEY, state.priceOverrides);
}

function lineKey(itemId, bathId) {
  return bathId ? `${bathId}:${itemId}` : itemId;
}

function itemIdFromLineKey(key) {
  return key.includes(":") ? key.split(":")[1] : key;
}

function getCost(item) {
  return Number(state.priceOverrides[item.id] ?? item.cost);
}

function getLine(project, itemId, bathId = "") {
  const key = lineKey(itemId, bathId);
  if (!project.items[key]) project.items[key] = blankLine();
  return project.items[key];
}

function calcLine(project, item, bathId = "") {
  const line = getLine(project, item.id, bathId);
  if (!line.selected) return 0;
  const qty = Number.parseFloat(line.qty);
  if (!Number.isFinite(qty) || qty <= 0) return 0;
  const raw = qty * getCost(item);
  return item.min ? Math.max(raw, item.min) : raw;
}

function calcCategory(project, category) {
  if (category.multi) {
    return project.bathrooms.reduce(
      (sum, bath) => sum + category.items.reduce((inner, item) => inner + calcLine(project, item, bath.id), 0),
      0
    );
  }
  return category.items.reduce((sum, item) => sum + calcLine(project, item), 0);
}

function calcTotal(project) {
  return CATEGORIES.reduce((sum, category) => sum + calcCategory(project, category), 0);
}

function selectedCount(project, category) {
  if (category.multi) {
    return project.bathrooms.reduce(
      (sum, bath) => sum + category.items.filter((item) => getLine(project, item.id, bath.id).selected).length,
      0
    );
  }
  return category.items.filter((item) => getLine(project, item.id).selected).length;
}

function progress(project) {
  const total = CATEGORIES.reduce(
    (sum, category) => sum + (category.multi ? category.items.length * project.bathrooms.length : category.items.length),
    0
  );
  const selected = CATEGORIES.reduce((sum, category) => sum + selectedCount(project, category), 0);
  return { selected, total, pct: total ? Math.round((selected / total) * 100) : 0 };
}

function activeSections(project) {
  return CATEGORIES.filter((category) => calcCategory(project, category) > 0).length;
}

function render() {
  const project = getCurrentProject();
  ensureProject(project);
  app.innerHTML = `
    <div class="app-shell">
      ${renderHeader(project)}
      ${state.summaryMode ? renderSummary(project) : renderEstimator(project)}
      ${renderBottomBar(project)}
    </div>
    ${state.projectPanelOpen ? renderProjectPanel(project) : ""}
    ${state.settingsOpen ? renderSettings() : ""}
    <div id="toast" class="toast hidden"></div>
  `;
}

function renderHeader(project) {
  const prog = progress(project);
  return `
    <header class="topbar">
      <div class="topbar-row">
        <button class="icon-button" data-action="open-projects" aria-label="Open projects">${iconMenu()}</button>
        <div class="brand">
          <div class="brand-mark"><img src="assets/spark-group-logo.png" alt="Spark Group" /></div>
          <div>
            <p class="brand-kicker">Spark Homes</p>
            <p class="brand-title">Repair Estimator</p>
          </div>
        </div>
        <button class="icon-button" data-action="open-settings" aria-label="Open settings">${iconGear()}</button>
      </div>

      <section class="hero-card">
        <p class="hero-label">${state.summaryMode ? "Total Estimate" : "Running Total"}</p>
        <p class="hero-total">${money(calcTotal(project))}</p>
        <div class="hero-meta">
          <span><strong>${escapeHtml(project.name)}</strong> - ${activeSections(project)} active section${activeSections(project) === 1 ? "" : "s"}</span>
          <button class="icon-button" data-action="rename-project" aria-label="Rename project">${iconEdit()}</button>
        </div>
        <div class="progress" aria-label="${prog.selected} of ${prog.total} items selected">
          <span style="width:${prog.pct}%"></span>
        </div>
      </section>
    </header>
  `;
}

function renderEstimator(project) {
  const category = CATEGORIES.find((entry) => entry.id === state.currentCategoryId) || CATEGORIES[0];
  return `
    <nav class="category-strip" aria-label="Estimator categories">
      ${CATEGORIES.map((entry) => {
        const total = calcCategory(project, entry);
        const active = entry.id === category.id;
        return `
          <button class="category-tab ${active ? "active" : ""}" data-action="set-category" data-category-id="${entry.id}">
            ${escapeHtml(entry.name)}
            ${total ? `<span class="pill-total">${money(total)}</span>` : ""}
          </button>
        `;
      }).join("")}
    </nav>
    <main class="content">
      <div class="section-head">
        <div>
          <h2>${escapeHtml(category.name)}</h2>
          <p>${escapeHtml(category.hint)}</p>
        </div>
        <button class="small-chip" data-action="clear-category" data-category-id="${category.id}">Clear</button>
      </div>
      ${category.multi ? renderBathroomControls(project, category) : ""}
      <div class="item-list">
        ${renderCategoryItems(project, category)}
      </div>
    </main>
  `;
}

function renderBathroomControls(project, category) {
  const activeId = project.activeBathroomId;
  return `
    <div class="bath-strip" aria-label="Bathrooms">
      ${project.bathrooms.map((bath) => {
        const total = category.items.reduce((sum, item) => sum + calcLine(project, item, bath.id), 0);
        return `
          <button class="bath-tab ${bath.id === activeId ? "active" : ""}" data-action="set-bath" data-bath-id="${bath.id}">
            ${escapeHtml(bath.name)} ${total ? `<span class="pill-total">${money(total)}</span>` : ""}
          </button>
        `;
      }).join("")}
      <button class="bath-tab" data-action="add-bath">+ Bath</button>
      <button class="bath-tab" data-action="rename-bath">Rename</button>
      ${project.bathrooms.length > 1 ? `<button class="bath-tab" data-action="remove-bath">Remove</button>` : ""}
    </div>
  `;
}

function renderCategoryItems(project, category) {
  const bathId = category.multi ? project.activeBathroomId : "";
  const groups = GROUPS[category.id] || [];
  const groupedIds = new Set(groups.flatMap(([, , ids]) => ids));
  const groupHtml = groups
    .map(([groupId, label, ids]) => renderGroup(project, category, bathId, groupId, label, ids))
    .join("");
  const standalone = category.items
    .filter((item) => !groupedIds.has(item.id))
    .map((item) => renderItemCard(project, item, bathId))
    .join("");
  return groupHtml + standalone;
}

function renderGroup(project, category, bathId, groupId, label, ids) {
  const groupKey = `${category.id}:${bathId || "main"}:${groupId}`;
  const open = Boolean(state.expandedGroups[groupKey]);
  const items = ids.map((id) => itemById[id]).filter(Boolean);
  const total = items.reduce((sum, item) => sum + calcLine(project, item, bathId), 0);
  const count = items.filter((item) => getLine(project, item.id, bathId).selected).length;
  return `
    <section class="group ${open ? "open" : ""}">
      <button class="group-toggle" data-action="toggle-group" data-group-key="${escapeHtml(groupKey)}">
        <span class="group-title">
          <span class="chevron">${iconChevron()}</span>
          <span>${escapeHtml(label)}</span>
          ${count ? `<span class="small-chip primary">${count} selected</span>` : ""}
        </span>
        <span class="group-total">${total ? money(total) : "$0"}</span>
      </button>
      ${open ? `<div class="group-body">${items.map((item) => renderItemCard(project, item, bathId)).join("")}</div>` : ""}
    </section>
  `;
}

function renderItemCard(project, item, bathId = "") {
  const key = lineKey(item.id, bathId);
  const line = getLine(project, item.id, bathId);
  const selected = line.selected;
  const cost = getCost(item);
  const total = calcLine(project, item, bathId);
  const meta = [
    item.min ? `min ${money(item.min)}` : "",
    item.defaultQty ? `default qty ${item.defaultQty}` : "",
    item.notes || ""
  ].filter(Boolean);
  return `
    <article class="item-card ${selected ? "selected" : ""}" data-line-key="${escapeHtml(key)}">
      <div class="item-top">
        <button class="select-dot" data-action="toggle-line" data-line-key="${escapeHtml(key)}" aria-label="${selected ? "Remove" : "Add"} ${escapeHtml(item.name)}">
          ${selected ? iconCheck() : ""}
        </button>
        <div class="item-copy">
          <div class="item-name-row">
            <p class="item-name">${escapeHtml(item.name)}</p>
            <span class="item-total">${total ? money(total) : "$0"}</span>
          </div>
          <p class="item-sub">${moneyExact(cost)} / ${escapeHtml(item.unit)}${meta.length ? ` - ${escapeHtml(meta.join(" - "))}` : ""}</p>
          ${selected ? renderItemFields(line, item, key) : ""}
        </div>
      </div>
    </article>
  `;
}

function renderItemFields(line, item, key) {
  return `
    <div class="item-fields">
      <div class="field-grid">
        <div class="field">
          <label for="qty-${escapeHtml(key)}">Quantity</label>
          <input id="qty-${escapeHtml(key)}" type="number" inputmode="decimal" min="0" step="any"
            data-action="line-input" data-field="qty" data-line-key="${escapeHtml(key)}"
            value="${escapeHtml(line.qty)}" placeholder="0" />
        </div>
        ${item.hasYear ? `
          <div class="field">
            <label for="year-${escapeHtml(key)}">Year</label>
            <input id="year-${escapeHtml(key)}" type="number" inputmode="numeric" min="1950" max="2100"
              data-action="line-input" data-field="year" data-line-key="${escapeHtml(key)}"
              value="${escapeHtml(line.year)}" placeholder="2018" />
          </div>
        ` : ""}
        <div class="field full">
          <label for="note-${escapeHtml(key)}">Field note</label>
          <textarea id="note-${escapeHtml(key)}" data-action="line-input" data-field="note"
            data-line-key="${escapeHtml(key)}" placeholder="Optional scope note, model number, or condition">${escapeHtml(line.note)}</textarea>
        </div>
      </div>
      ${item.photoRequired ? renderPhotos(line, key) : ""}
    </div>
  `;
}

function renderPhotos(line, key) {
  const photos = Array.isArray(line.photos) ? line.photos : [];
  return `
    <div class="field">
      <label>Photos</label>
      <div class="photo-grid">
        ${photos.map((photo, index) => `
          <div class="photo-thumb">
            <img src="${escapeHtml(photo.dataUrl)}" alt="${escapeHtml(photo.name || "Repair photo")}" />
            <button data-action="remove-photo" data-line-key="${escapeHtml(key)}" data-photo-index="${index}" aria-label="Remove photo">x</button>
          </div>
        `).join("")}
        <button class="photo-add" data-action="add-photo" data-line-key="${escapeHtml(key)}">Add Photo</button>
      </div>
    </div>
  `;
}

function renderSummary(project) {
  const sections = collectSummary(project);
  return `
    <main class="summary">
      ${sections.length ? sections.map(renderSummarySection).join("") : `<div class="empty">No repair items with quantities yet.</div>`}
    </main>
  `;
}

function renderSummarySection(section) {
  return `
    <section class="summary-card">
      <div class="summary-head">
        <span>${escapeHtml(section.label)}</span>
        <span>${money(section.total)}</span>
      </div>
      ${section.rows.map((row) => `
        <div class="summary-row">
          <div>
            <h3>${escapeHtml(row.item.name)}</h3>
            <p>${escapeHtml(row.line.qty)} ${escapeHtml(row.item.unit)} x ${moneyExact(row.cost)}${row.line.year ? ` - ${escapeHtml(row.line.year)}` : ""}${row.line.note ? ` - ${escapeHtml(row.line.note)}` : ""}</p>
          </div>
          <strong>${money(row.total)}</strong>
        </div>
      `).join("")}
    </section>
  `;
}

function renderBottomBar(project) {
  const idx = CATEGORIES.findIndex((entry) => entry.id === state.currentCategoryId);
  if (state.summaryMode) {
    return `
      <footer class="bottom-bar">
        <div class="bottom-inner">
          <button class="button secondary" data-action="back-to-edit">Edit Estimate</button>
          <button class="button" data-action="export-csv">Export CSV</button>
        </div>
      </footer>
    `;
  }
  return `
    <footer class="bottom-bar">
      <div class="bottom-inner">
        <button class="button secondary" data-action="previous-category" ${idx <= 0 ? "disabled" : ""}>Previous</button>
        ${idx >= CATEGORIES.length - 1
          ? `<button class="button" data-action="show-summary">Summary</button>`
          : `<button class="button" data-action="next-category">Next</button>`}
      </div>
    </footer>
  `;
}

function renderProjectPanel(currentProject) {
  return `
    <div class="drawer-backdrop" data-action="close-panels"></div>
    <aside class="drawer" aria-label="Saved projects">
      <div class="panel-head">
        <h2>Projects</h2>
        <button class="icon-button light" data-action="close-panels" aria-label="Close projects">x</button>
      </div>
      <div class="project-list">
        ${state.projects.map((project) => `
          <div class="project-row ${project.id === currentProject.id ? "active" : ""}">
            <button data-action="switch-project" data-project-id="${project.id}">
              <h3>${escapeHtml(project.name)}</h3>
              <p>${formatDate(project.updatedAt)} - ${money(calcTotal(project))}</p>
            </button>
            <div class="row-actions">
              <button class="icon-button light" data-action="rename-saved-project" data-project-id="${project.id}" aria-label="Rename project">${iconEdit()}</button>
              ${state.projects.length > 1 ? `<button class="icon-button light" data-action="delete-project" data-project-id="${project.id}" aria-label="Delete project">${iconTrash()}</button>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
      <div class="panel-head">
        <button class="button" data-action="new-project">+ New Project</button>
      </div>
    </aside>
  `;
}

function renderSettings() {
  const overrides = Object.keys(state.priceOverrides).length;
  return `
    <div class="sheet-backdrop" data-action="close-panels"></div>
    <section class="sheet" aria-label="Settings">
      <div class="panel-head">
        <h2>Settings</h2>
        <button class="icon-button light" data-action="close-panels" aria-label="Close settings">x</button>
      </div>
      <div class="item-fields">
        <p class="item-sub">
          Upload an updated CSV with <strong>id</strong> and <strong>cost</strong> columns to override the default pricing schedule.
          ${overrides ? `${overrides} custom price${overrides === 1 ? "" : "s"} currently active.` : "Default prices are active."}
        </p>
        <button class="button" data-action="upload-prices">Upload Pricing CSV</button>
        <button class="button secondary" data-action="download-pricing">Download Pricing Template</button>
        ${overrides ? `<button class="button danger" data-action="reset-prices">Reset Custom Prices</button>` : ""}
        <button class="button ghost" data-action="export-json">Download Project Backup</button>
        <button class="button danger" data-action="clear-current">Start Current Estimate Over</button>
        <p class="item-sub">Version ${APP_VERSION}. Saved locally on this device.</p>
      </div>
    </section>
  `;
}

function collectSummary(project) {
  return CATEGORIES.flatMap((category) => {
    if (category.multi) {
      return project.bathrooms.map((bath) => {
        const rows = category.items
          .map((item) => makeSummaryRow(project, item, bath.id))
          .filter(Boolean);
        return rows.length
          ? { label: bath.name, rows, total: rows.reduce((sum, row) => sum + row.total, 0) }
          : null;
      }).filter(Boolean);
    }
    const rows = category.items.map((item) => makeSummaryRow(project, item)).filter(Boolean);
    return rows.length ? [{ label: category.name, rows, total: rows.reduce((sum, row) => sum + row.total, 0) }] : [];
  });
}

function makeSummaryRow(project, item, bathId = "") {
  const line = getLine(project, item.id, bathId);
  const qty = Number.parseFloat(line.qty);
  if (!line.selected || !Number.isFinite(qty) || qty <= 0) return null;
  return { item, line, qty, cost: getCost(item), total: calcLine(project, item, bathId) };
}

function getLineByKey(project, key) {
  const itemId = itemIdFromLineKey(key);
  const bathId = key.includes(":") ? key.split(":")[0] : "";
  return { item: itemById[itemId], bathId, line: project.items[key] || blankLine() };
}

function setCategoryByOffset(offset) {
  const index = CATEGORIES.findIndex((entry) => entry.id === state.currentCategoryId);
  const next = CATEGORIES[Math.max(0, Math.min(CATEGORIES.length - 1, index + offset))];
  if (next) state.currentCategoryId = next.id;
  render();
  scrollTo({ top: 0, behavior: "smooth" });
}

function clearCategory(project, categoryId) {
  const category = CATEGORIES.find((entry) => entry.id === categoryId);
  if (!category) return;
  if (!confirm(`Clear all selected ${category.name} items?`)) return;
  if (category.multi) {
    for (const bath of project.bathrooms) {
      for (const item of category.items) project.items[lineKey(item.id, bath.id)] = blankLine();
    }
  } else {
    for (const item of category.items) project.items[item.id] = blankLine();
  }
  saveAll();
  render();
}

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return "";
  }
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }
  row.push(value);
  if (row.some((cell) => cell.trim())) rows.push(row);
  const headers = (rows.shift() || []).map((cell) => cell.trim());
  return rows.map((cells) => Object.fromEntries(headers.map((header, index) => [header, cells[index] || ""])));
}

function toCsv(rows) {
  return rows
    .map((row) => row.map((cell) => {
      const value = String(cell ?? "");
      return /[",\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
    }).join(","))
    .join("\n");
}

function download(filename, content, type = "text/plain") {
  const blob = new Blob([content], { type });
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
}

function exportCsv(project) {
  const rows = [["Section", "Item ID", "Item", "Unit", "Unit Cost", "Qty", "Line Total", "Year", "Note"]];
  for (const section of collectSummary(project)) {
    for (const row of section.rows) {
      rows.push([
        section.label,
        row.item.id,
        row.item.name,
        row.item.unit,
        row.cost.toFixed(2),
        row.line.qty,
        row.total.toFixed(2),
        row.line.year || "",
        row.line.note || ""
      ]);
    }
  }
  rows.push(["TOTAL", "", "", "", "", "", calcTotal(project).toFixed(2), "", ""]);
  download(`Repair-Estimate-${safeFilename(project.name)}-${todayFileDate()}.csv`, toCsv(rows), "text/csv");
  toast("Estimate CSV downloaded.");
}

function exportJson(project) {
  const payload = {
    exportedAt: new Date().toISOString(),
    appVersion: APP_VERSION,
    project,
    priceOverrides: state.priceOverrides
  };
  download(
    `Repair-Estimate-${safeFilename(project.name)}-${todayFileDate()}.json`,
    JSON.stringify(payload, null, 2),
    "application/json"
  );
  toast("Project backup downloaded.");
}

function downloadPricingTemplate() {
  const rows = [["id", "name", "cost", "unit"]];
  for (const item of allItems) {
    rows.push([item.id, item.name, getCost(item).toFixed(2), item.unit]);
  }
  download(`Spark-Homes-Pricing-${todayFileDate()}.csv`, toCsv(rows), "text/csv");
  toast("Pricing template downloaded.");
}

function safeFilename(value) {
  return String(value || "Estimate").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "Estimate";
}

function toast(message) {
  const node = document.getElementById("toast");
  if (!node) return;
  node.textContent = message;
  node.classList.remove("hidden");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => node.classList.add("hidden"), 2600);
}

async function compressImage(file, maxDim = 1400, quality = 0.78) {
  const dataUrl = await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
  const img = await new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.src = dataUrl;
  });
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", quality);
}

document.body.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const project = getCurrentProject();

  if (action === "open-projects") {
    state.projectPanelOpen = true;
    render();
    return;
  }
  if (action === "open-settings") {
    state.settingsOpen = true;
    render();
    return;
  }
  if (action === "close-panels") {
    state.projectPanelOpen = false;
    state.settingsOpen = false;
    render();
    return;
  }
  if (action === "set-category") {
    state.currentCategoryId = button.dataset.categoryId;
    state.summaryMode = false;
    render();
    return;
  }
  if (action === "previous-category") {
    setCategoryByOffset(-1);
    return;
  }
  if (action === "next-category") {
    setCategoryByOffset(1);
    return;
  }
  if (action === "show-summary") {
    state.summaryMode = true;
    saveAll();
    render();
    return;
  }
  if (action === "back-to-edit") {
    state.summaryMode = false;
    render();
    return;
  }
  if (action === "toggle-group") {
    const key = button.dataset.groupKey;
    state.expandedGroups[key] = !state.expandedGroups[key];
    render();
    return;
  }
  if (action === "toggle-line") {
    const key = button.dataset.lineKey;
    const { item, line } = getLineByKey(project, key);
    line.selected = !line.selected;
    if (line.selected && !line.qty && item.defaultQty) line.qty = String(item.defaultQty);
    if (!line.selected) {
      line.qty = "";
      line.year = "";
      line.note = "";
      line.photos = [];
    }
    project.items[key] = line;
    saveAll();
    render();
    const input = document.getElementById(`qty-${key}`);
    if (input) input.focus();
    return;
  }
  if (action === "set-bath") {
    project.activeBathroomId = button.dataset.bathId;
    saveAll();
    render();
    return;
  }
  if (action === "add-bath") {
    const name = prompt("Bathroom name", `Bathroom ${project.bathrooms.length + 1}`);
    if (!name) return;
    const bath = { id: uid("bath"), name: name.trim() };
    project.bathrooms.push(bath);
    project.activeBathroomId = bath.id;
    ensureProject(project);
    saveAll();
    render();
    return;
  }
  if (action === "rename-bath") {
    const bath = project.bathrooms.find((entry) => entry.id === project.activeBathroomId);
    if (!bath) return;
    const name = prompt("Bathroom name", bath.name);
    if (!name) return;
    bath.name = name.trim();
    saveAll();
    render();
    return;
  }
  if (action === "remove-bath") {
    const bath = project.bathrooms.find((entry) => entry.id === project.activeBathroomId);
    if (!bath || !confirm(`Remove ${bath.name}?`)) return;
    project.bathrooms = project.bathrooms.filter((entry) => entry.id !== bath.id);
    Object.keys(project.items).forEach((key) => {
      if (key.startsWith(`${bath.id}:`)) delete project.items[key];
    });
    project.activeBathroomId = project.bathrooms[0].id;
    saveAll();
    render();
    return;
  }
  if (action === "rename-project") {
    const name = prompt("Project name", project.name);
    if (!name) return;
    project.name = name.trim();
    saveAll();
    render();
    return;
  }
  if (action === "new-project") {
    const name = prompt("Project name", "New Estimate");
    if (!name) return;
    const next = createProject(name.trim());
    next.activeBathroomId = next.bathrooms[0].id;
    state.projects.unshift(next);
    state.currentProjectId = next.id;
    state.projectPanelOpen = false;
    ensureProject(next);
    saveAll();
    render();
    return;
  }
  if (action === "switch-project") {
    state.projectPanelOpen = false;
    setCurrentProject(button.dataset.projectId);
    return;
  }
  if (action === "rename-saved-project") {
    const target = state.projects.find((entry) => entry.id === button.dataset.projectId);
    if (!target) return;
    const name = prompt("Project name", target.name);
    if (!name) return;
    target.name = name.trim();
    saveAll();
    render();
    return;
  }
  if (action === "delete-project") {
    const target = state.projects.find((entry) => entry.id === button.dataset.projectId);
    if (!target || !confirm(`Delete ${target.name}?`)) return;
    state.projects = state.projects.filter((entry) => entry.id !== target.id);
    state.currentProjectId = state.projects[0].id;
    saveAll();
    render();
    return;
  }
  if (action === "add-photo") {
    state.pendingPhotoKey = button.dataset.lineKey;
    photoInput.value = "";
    photoInput.click();
    return;
  }
  if (action === "remove-photo") {
    const key = button.dataset.lineKey;
    const index = Number(button.dataset.photoIndex);
    if (project.items[key]?.photos) project.items[key].photos.splice(index, 1);
    saveAll();
    render();
    return;
  }
  if (action === "upload-prices") {
    priceUpload.value = "";
    priceUpload.click();
    return;
  }
  if (action === "download-pricing") {
    downloadPricingTemplate();
    return;
  }
  if (action === "reset-prices") {
    if (!confirm("Reset custom pricing and return to the defaults?")) return;
    state.priceOverrides = {};
    savePriceOverrides();
    render();
    toast("Default prices restored.");
    return;
  }
  if (action === "export-csv") {
    exportCsv(project);
    return;
  }
  if (action === "export-json") {
    exportJson(project);
    return;
  }
  if (action === "clear-current") {
    if (!confirm("Clear every selected item from this estimate?")) return;
    project.items = {};
    ensureProject(project);
    saveAll();
    render();
    return;
  }
  if (action === "clear-category") {
    clearCategory(project, button.dataset.categoryId);
  }
});

document.body.addEventListener("input", (event) => {
  const field = event.target.closest('[data-action="line-input"]');
  if (!field) return;
  const project = getCurrentProject();
  const key = field.dataset.lineKey;
  const line = project.items[key] || blankLine();
  line[field.dataset.field] = field.value;
  project.items[key] = line;
  saveAll();
});

priceUpload.addEventListener("change", () => {
  const file = priceUpload.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const rows = parseCsv(String(reader.result || ""));
    let updated = 0;
    for (const row of rows) {
      const id = String(row.id || "").trim();
      const cost = Number.parseFloat(row.cost);
      if (id && itemById[id] && Number.isFinite(cost) && cost >= 0) {
        state.priceOverrides[id] = cost;
        updated += 1;
      }
    }
    savePriceOverrides();
    render();
    toast(`${updated} price${updated === 1 ? "" : "s"} updated.`);
  };
  reader.readAsText(file);
});

photoInput.addEventListener("change", async () => {
  const file = photoInput.files?.[0];
  const key = state.pendingPhotoKey;
  const project = getCurrentProject();
  if (!file || !key || !project.items[key]) return;
  const dataUrl = await compressImage(file);
  project.items[key].photos = project.items[key].photos || [];
  project.items[key].photos.push({ name: file.name, dataUrl });
  state.pendingPhotoKey = "";
  saveAll();
  render();
});

window.addEventListener("pagehide", saveAll);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) saveAll();
});

function iconMenu() {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`;
}

function iconGear() {
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.04.04a2 2 0 0 1-2.83 2.83l-.04-.04a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.04 1.56V21a2 2 0 0 1-4 0v-.06a1.7 1.7 0 0 0-1.04-1.56 1.7 1.7 0 0 0-1.87.34l-.04.04a2 2 0 1 1-2.83-2.83l.04-.04A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.04H3a2 2 0 0 1 0-4h.06A1.7 1.7 0 0 0 4.6 8.92a1.7 1.7 0 0 0-.34-1.87l-.04-.04a2 2 0 1 1 2.83-2.83l.04.04c.5.5 1.25.63 1.87.34A1.7 1.7 0 0 0 10 3V3a2 2 0 0 1 4 0v.06c0 .7.42 1.33 1.04 1.56.62.29 1.37.16 1.87-.34l.04-.04a2 2 0 1 1 2.83 2.83l-.04.04c-.5.5-.63 1.25-.34 1.87.23.62.86 1.04 1.56 1.04H21a2 2 0 0 1 0 4h-.06c-.7 0-1.33.42-1.56 1.04Z"/></svg>`;
}

function iconEdit() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/></svg>`;
}

function iconTrash() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>`;
}

function iconChevron() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
}

function iconCheck() {
  return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>`;
}

loadAll();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
