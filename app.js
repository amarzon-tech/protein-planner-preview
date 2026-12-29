/* Protein Planner — DRAFT. Offline, no login, no ads. Local storage only. */
const DRAFT = true; // set false after Dr D signs off CONTENT_REVIEW.md
const STORE_KEY = "protein-planner-v3";

/* ---------- 🏷️ Custom foods & on-device Nutrition Facts label scanning (DRAFT, Dec 28 2026) ----------
   Stored on this device only (localStorage). Scanning runs entirely on-device with bundled tesseract.js
   (lazy-loaded only when Scan is tapped; no CDN, no upload, photo discarded immediately after parsing).
   Note: In a future Capacitor iOS wrapper, scanNutritionLabelFile() can be swapped for native Apple Vision
   (VNRecognizeTextRequest) via a Capacitor plugin for faster on-device recognition. */
const CUSTOM_FOODS_KEY = "protein-planner-custom-foods-v1";
const CUSTOM_LIMITS = {
  protein: { min: 0.1, max: 100 },
  kcal: { min: 0, max: 2000 },
  sodium: { min: 0, max: 5000 },
  grams: { min: 1, max: 2000 },
};
const CUSTOM_FOODS_ABOUT_NOTE = "Custom foods and scanned label values are entered by you on this device and are not reviewed. Nutrition Facts label scanning runs entirely on your phone — photos are never uploaded, sent, or saved after scanning.";

function normalizeCustomFood(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").trim();
  const serving = String(raw.serving || "").trim();
  const protein = Number(raw.protein);
  if (!name || !serving || !Number.isFinite(protein)) return null;
  const grams = raw.grams != null && raw.grams !== "" && Number.isFinite(Number(raw.grams)) ? Math.round(Number(raw.grams) * 10) / 10 : null;
  const kcal = raw.kcal != null && raw.kcal !== "" && Number.isFinite(Number(raw.kcal)) ? Math.round(Number(raw.kcal)) : null;
  const sodium = raw.sodium != null && raw.sodium !== "" && Number.isFinite(Number(raw.sodium)) ? Math.round(Number(raw.sodium)) : null;
  return {
    id: typeof raw.id === "string" && raw.id.startsWith("custom-") ? raw.id : ("custom-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7)),
    name,
    emoji: "🏷️",
    cat: "custom",
    serving,
    sets: ["us", "veg", "desi", "desinv"],
    plant: false,
    restaurant: false,
    meals: ["breakfast", "lunch", "dinner", "snack"],
    grams,
    protein: Math.round(protein * 10) / 10,
    kcal,
    sodium,
    custom: true,
    src: "Added by you on this device",
  };
}

function loadCustomFoods() {
  try {
    const raw = localStorage.getItem(CUSTOM_FOODS_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return [];
    return arr.map(normalizeCustomFood).filter(Boolean);
  } catch (_) {
    return [];
  }
}

let customFoods = loadCustomFoods();

function saveCustomFoods() {
  try {
    localStorage.setItem(CUSTOM_FOODS_KEY, JSON.stringify(customFoods));
  } catch (_) { /* ignore quota */ }
}

function customBadge(f) {
  if (!f || !f.custom) return null;
  return el("span", { class: "customBadge", title: "Added by you on this device", text: "Your food" });
}
function customTextLabel(f) {
  return f && f.custom ? " (your food)" : "";
}
function planHasCustom(plan = state.plan) {
  return plan.some((x) => { const f = foodById(x.id); return f && f.custom; });
}

function parseOptionalNum(val) {
  if (val == null) return { empty: true, num: null };
  const s = String(val).trim();
  if (!s) return { empty: true, num: null };
  const n = Number(s);
  return { empty: false, num: Number.isFinite(n) ? n : NaN };
}

function validateCustomFood(data) {
  const errors = [];
  const name = String(data?.name || "").trim();
  const serving = String(data?.serving || "").trim();
  if (!name) errors.push("Enter a food name.");
  else if (name.length > 80) errors.push("Food name must be 80 characters or fewer.");
  if (!serving) errors.push("Enter a serving description (for example, 1 bar or 1 cup).");
  else if (serving.length > 80) errors.push("Serving description must be 80 characters or fewer.");

  const prot = parseOptionalNum(data?.protein);
  if (prot.empty) errors.push("Enter protein in grams per serving.");
  else if (!Number.isFinite(prot.num) || prot.num < CUSTOM_LIMITS.protein.min || prot.num > CUSTOM_LIMITS.protein.max) {
    errors.push(prot.num === 0
      ? "Protein must be between 0.1 and 100 g per serving (0 g foods aren't added to a protein planner)."
      : "Protein must be between 0.1 and 100 g per serving.");
  }

  const kcal = parseOptionalNum(data?.kcal);
  if (!kcal.empty && (!Number.isFinite(kcal.num) || kcal.num < CUSTOM_LIMITS.kcal.min || kcal.num > CUSTOM_LIMITS.kcal.max)) {
    errors.push("Calories must be between 0 and 2,000 kcal per serving.");
  }

  const sodium = parseOptionalNum(data?.sodium);
  if (!sodium.empty && (!Number.isFinite(sodium.num) || sodium.num < CUSTOM_LIMITS.sodium.min || sodium.num > CUSTOM_LIMITS.sodium.max)) {
    errors.push("Sodium must be between 0 and 5,000 mg per serving.");
  }

  const grams = parseOptionalNum(data?.grams);
  if (!grams.empty && (!Number.isFinite(grams.num) || grams.num < CUSTOM_LIMITS.grams.min || grams.num > CUSTOM_LIMITS.grams.max)) {
    errors.push("Serving grams must be between 1 and 2,000 g.");
  }
  return errors;
}

function saveCustomFood(data, editId = null) {
  const errors = validateCustomFood(data);
  if (errors.length) return { ok: false, errors };
  const prot = Math.round(Number(String(data.protein).trim()) * 10) / 10;
  const kcalP = parseOptionalNum(data.kcal);
  const sodP = parseOptionalNum(data.sodium);
  const gramsP = parseOptionalNum(data.grams);
  const existing = editId ? customFoods.find((f) => f.id === editId) : null;
  const food = normalizeCustomFood({
    id: existing ? existing.id : ("custom-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7)),
    name: String(data.name).trim(),
    serving: String(data.serving).trim(),
    grams: gramsP.empty ? null : Math.round(gramsP.num * 10) / 10,
    protein: prot,
    kcal: kcalP.empty ? null : Math.round(kcalP.num),
    sodium: sodP.empty ? null : Math.round(sodP.num),
  });
  if (existing) {
    const idx = customFoods.indexOf(existing);
    customFoods[idx] = food;
  } else {
    customFoods.unshift(food);
  }
  saveCustomFoods();
  return { ok: true, food, errors: [] };
}

let customDeleteConfirmId = null;

function deleteCustomFood(id) {
  const idx = customFoods.findIndex((f) => f.id === id);
  if (idx === -1) return null;
  const [food] = customFoods.splice(idx, 1);
  saveCustomFoods();
  const removedPlanItems = [];
  const nextPlan = [];
  state.plan.forEach((item, pIdx) => {
    if (item.id === id) removedPlanItems.push({ idx: pIdx, item: Object.assign({}, item) });
    else nextPlan.push(item);
  });
  state.plan = nextPlan;
  if (removedPlanItems.length) save();
  if (customDeleteConfirmId === id) customDeleteConfirmId = null;
  return { food, idx, removedPlanItems };
}

function confirmCustomFoodDelete(id, closeSheetAfter) {
  const res = deleteCustomFood(id);
  if (!res) return;
  if (closeSheetAfter) state.sheet = null;
  offerCustomDeleteUndo(res.food, res.idx, res.removedPlanItems);
  flash("Deleted " + res.food.name + ".");
  render();
}

function renderDeleteConfirmBox(f, closeSheetAfter) {
  return el("div", { class: "cfDeleteConfirm", id: "cfDeleteConfirm", role: "alertdialog", "aria-label": "Confirm delete " + f.name },
    el("p", { text: "Delete " + f.name + "?" }),
    el("div", { class: "cfConfirmBtns" },
      el("button", { class: "btn btnDanger", type: "button", id: "cfConfirmDeleteBtn",
        onclick: () => confirmCustomFoodDelete(f.id, closeSheetAfter), text: "Delete" }),
      el("button", { class: "btn btnGhost", type: "button", id: "cfKeepBtn",
        onclick: () => { customDeleteConfirmId = null; render(); }, text: "Keep" })
    )
  );
}

/* ----- US Nutrition Facts OCR parser ----- */
function cleanOcrNumToken(tok) {
  if (!tok) return NaN;
  let s = String(tok).trim();
  // Replace common OCR letter-for-digit confusions inside a numeric token
  s = s.replace(/[OoQD]/g, "0").replace(/[lI|]/g, "1").replace(/[Ss]/g, "5").replace(/B/g, "8");
  // Handle commas: "1,150" -> "1150", "2,5" -> "2.5"
  if (/^\d{1,2},\d{3}$/.test(s)) s = s.replace(",", "");
  else s = s.replace(",", ".");
  s = s.replace(/[^0-9.]/g, "");
  if (!s) return NaN;
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : NaN;
}

function parseNutritionLabel(rawText) {
  const out = { serving: "", grams: null, kcal: null, protein: null, sodium: null, fieldsFound: [] };
  if (!rawText || typeof rawText !== "string") return out;
  const text = rawText.replace(/\r/g, "\n").replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"');
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);

  // 1. Serving size + grams in parentheses
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const m = line.match(/serv(?:ing|ings|\.?)\s*size\s*[:\-]?\s*(.*)$/i);
    if (m) {
      let val = (m[1] || "").trim();
      if (!val && i + 1 < lines.length && !/^(amount|calories|%\s*daily)/i.test(lines[i + 1])) {
        val = lines[i + 1].trim();
      }
      val = val.replace(/\s*%\s*daily\s*value.*$/i, "").replace(/\s{2,}/g, " ").trim();
      if (val) {
        const gm = val.match(/\(\s*([0-9OoIl|,.]+)\s*(?:g|q|grams?)\b[^)]*\)/i);
        const gmBlur9 = !gm ? val.match(/\(\s*([0-9OoIl|]{1,4})9\s*\)/) : null;
        if (gm || gmBlur9) {
          const matchObj = gm || gmBlur9;
          const gVal = cleanOcrNumToken(matchObj[1]);
          if (Number.isFinite(gVal) && gVal >= CUSTOM_LIMITS.grams.min && gVal <= CUSTOM_LIMITS.grams.max) {
            out.grams = Math.round(gVal * 10) / 10;
            out.fieldsFound.push("grams");
            val = val.replace(matchObj[0], "(" + out.grams + "g)");
          }
        }
        out.serving = val.slice(0, 80);
        out.fieldsFound.push("serving");
      }
      break;
    }
  }

  // 2. Calories (skip "Calories from Fat" and "2,000 calories a day" footnote)
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/calories\s*from\s*fat/i.test(line)) continue;
    if (/2,?000\s*calories|2,?500\s*calories|calories\s*a\s*day/i.test(line)) continue;
    const cm = line.match(/\bcalor[il1]es\b\s*[:\-]?\s*([0-9OoIl|QDSB,]{1,5})\b/i);
    if (cm) {
      const v = cleanOcrNumToken(cm[1]);
      if (Number.isFinite(v) && v >= CUSTOM_LIMITS.kcal.min && v <= CUSTOM_LIMITS.kcal.max) {
        out.kcal = Math.round(v);
        out.fieldsFound.push("kcal");
        break;
      }
    }
    if (/\bcalor[il1]es\b/i.test(line)) {
      for (let j = i + 1; j <= Math.min(i + 2, lines.length - 1); j++) {
        if (/calories\s*from\s*fat|%\s*daily/i.test(lines[j])) continue;
        const nm = lines[j].match(/^[^\dA-Za-z]*([0-9OoIl|QDSB,]{1,5})\s*(?:kcal)?\s*$/i);
        if (nm) {
          const v = cleanOcrNumToken(nm[1]);
          if (Number.isFinite(v) && v >= CUSTOM_LIMITS.kcal.min && v <= CUSTOM_LIMITS.kcal.max) {
            out.kcal = Math.round(v);
            out.fieldsFound.push("kcal");
            break;
          }
        }
      }
      if (out.kcal != null) break;
      if (i > 0) {
        const pm = lines[i - 1].match(/^[^\dA-Za-z]*([0-9OoIl|QDSB,]{1,5})\s*$/);
        if (pm) {
          const v = cleanOcrNumToken(pm[1]);
          if (Number.isFinite(v) && v >= CUSTOM_LIMITS.kcal.min && v <= CUSTOM_LIMITS.kcal.max) {
            out.kcal = Math.round(v);
            out.fieldsFound.push("kcal");
            break;
          }
        }
      }
    }
  }

  // 3. Protein
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const pmLess = line.match(/\bprot[e3][il1]n\b\s*[:\-]?\s*<\s*1\s*(?:g|q|grams?)?\b/i);
    if (pmLess) {
      out.protein = 0.5;
      out.fieldsFound.push("protein");
      break;
    }
    const pm = line.match(/\bprot(?:e[il1]n|[il1]en|le[il1]n)\b\s*[:\-]?\s*([0-9OoIl|QDSB.,]{1,5})\s*(?:g|q|grams?)\b/i)
      || line.match(/\bprot(?:e[il1]n|[il1]en|le[il1]n)\b\s*[:\-]?\s*([0-9OoIl|QDSB.,]{1,5})(?:\s|$)/i);
    if (pm) {
      const v = cleanOcrNumToken(pm[1]);
      if (Number.isFinite(v) && v >= CUSTOM_LIMITS.protein.min && v <= CUSTOM_LIMITS.protein.max) {
        out.protein = Math.round(v * 10) / 10;
        out.fieldsFound.push("protein");
        break;
      }
    }
    if (/\bprot(?:e[il1]n|[il1]en|le[il1]n)\b/i.test(line) && i + 1 < lines.length) {
      const nm = lines[i + 1].match(/^\s*([0-9OoIl|QDSB.,]{1,5})\s*(?:g|q|grams?)\b/i);
      if (nm) {
        const v = cleanOcrNumToken(nm[1]);
        if (Number.isFinite(v) && v >= CUSTOM_LIMITS.protein.min && v <= CUSTOM_LIMITS.protein.max) {
          out.protein = Math.round(v * 10) / 10;
          out.fieldsFound.push("protein");
          break;
        }
      }
    }
  }

  // 4. Sodium
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const smMg = line.match(/\bsod[il1]?um\b\s*[:\-]?\s*([0-9OoIl|QDSB,]{1,6})\s*(?:mg|mq|rng|m9|m\s*g)\b/i);
    if (smMg) {
      const v = cleanOcrNumToken(smMg[1]);
      if (Number.isFinite(v) && v >= CUSTOM_LIMITS.sodium.min && v <= CUSTOM_LIMITS.sodium.max) {
        out.sodium = Math.round(v);
        out.fieldsFound.push("sodium");
        break;
      }
    }
    const smBare = line.match(/\bsod[il1]?um\b\s*[:\-]?\s*([0-9OoIl|QDSB,]{1,6})(?!\s*%)(?:\s|$)/i);
    if (smBare) {
      const v = cleanOcrNumToken(smBare[1]);
      if (Number.isFinite(v) && v >= CUSTOM_LIMITS.sodium.min && v <= CUSTOM_LIMITS.sodium.max) {
        out.sodium = Math.round(v);
        out.fieldsFound.push("sodium");
        break;
      }
    }
    if (/\bsod[il1]?um\b/i.test(line) && i + 1 < lines.length) {
      const nm = lines[i + 1].match(/^\s*([0-9OoIl|QDSB,]{1,6})\s*(?:mg|mq|rng|m9)\b/i);
      if (nm) {
        const v = cleanOcrNumToken(nm[1]);
        if (Number.isFinite(v) && v >= CUSTOM_LIMITS.sodium.min && v <= CUSTOM_LIMITS.sodium.max) {
          out.sodium = Math.round(v);
          out.fieldsFound.push("sodium");
          break;
        }
      }
    }
  }

  return out;
}

let tesseractLoadPromise = null;
function loadTesseractScript() {
  if (typeof window !== "undefined" && window.Tesseract) return Promise.resolve(window.Tesseract);
  if (tesseractLoadPromise) return tesseractLoadPromise;
  tesseractLoadPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "./ocr/tesseract.min.js";
    s.async = true;
    s.onload = () => (window.Tesseract ? resolve(window.Tesseract) : reject(new Error("OCR library did not initialize")));
    s.onerror = () => { tesseractLoadPromise = null; reject(new Error("Could not load offline OCR script")); };
    document.head.appendChild(s);
  });
  return tesseractLoadPromise;
}

function preprocessLabelImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(url);
        const w0 = img.naturalWidth || img.width;
        const h0 = img.naturalHeight || img.height;
        let scale = 1;
        const maxDim = Math.max(w0, h0);
        if (maxDim > 1600) scale = 1600 / maxDim;
        else if (maxDim < 800) scale = Math.min(2, 1000 / maxDim);
        const w = Math.max(1, Math.round(w0 * scale));
        const h = Math.max(1, Math.round(h0 * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        let lo = 255, hi = 0;
        for (let i = 0; i < d.length; i += 4) {
          const g = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
          d[i] = d[i + 1] = d[i + 2] = g;
          if (g < lo) lo = g;
          if (g > hi) hi = g;
        }
        const span = hi - lo;
        if (span > 15 && (lo > 15 || hi < 240)) {
          const factor = 255 / span;
          for (let i = 0; i < d.length; i += 4) {
            const v = Math.max(0, Math.min(255, Math.round((d[i] - lo) * factor)));
            d[i] = d[i + 1] = d[i + 2] = v;
          }
        }
        ctx.putImageData(imgData, 0, 0);
        resolve(canvas);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read that image file"));
    };
    img.src = url;
  });
}

async function scanNutritionLabelFile(file, onStatus) {
  // Note: In a future Capacitor iOS wrapper, replace this with native Apple Vision
  // (VNRecognizeTextRequest) for faster on-device OCR.
  if (onStatus) onStatus("Loading on-device scanner…");
  const Tesseract = await loadTesseractScript();
  if (onStatus) onStatus("Preparing photo…");
  const canvas = await preprocessLabelImage(file);
  const base = new URL("./ocr/", window.location.href).href;
  let worker = null;
  try {
    if (onStatus) onStatus("Reading Nutrition Facts label…");
    worker = await Tesseract.createWorker("eng", 1, {
      workerPath: base + "worker.min.js",
      corePath: base + "tesseract-core-lstm.wasm.js",
      langPath: base,
      workerBlobURL: false,
      cacheMethod: "none",
      gzip: true,
    });
    await worker.setParameters({ tessedit_pageseg_mode: "6", user_defined_dpi: "300" });
    const result = await worker.recognize(canvas);
    let text = result && result.data && result.data.text ? result.data.text : "";
    const parsed = parseNutritionLabel(text);
    // Fallback to sparse text mode (PSM 11) if any key field was missed (e.g. rotated/large bold Calories)
    if (parsed.kcal == null || parsed.protein == null || parsed.sodium == null || !parsed.serving) {
      await worker.setParameters({ tessedit_pageseg_mode: "11" });
      const res2 = await worker.recognize(canvas);
      const text2 = res2 && res2.data && res2.data.text ? res2.data.text : "";
      const p2 = parseNutritionLabel(text2);
      for (const k of ["serving", "grams", "kcal", "protein", "sodium"]) {
        const empty = k === "serving" ? !parsed[k] : parsed[k] == null;
        const has2 = k === "serving" ? !!p2[k] : p2[k] != null;
        if (empty && has2) {
          parsed[k] = p2[k];
          if (!parsed.fieldsFound.includes(k)) parsed.fieldsFound.push(k);
        }
      }
      text = text + "\n---\n" + text2;
    }
    return { text, parsed };
  } finally {
    try {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = 0;
      canvas.height = 0;
    } catch (_) {}
    if (worker) {
      try { await worker.terminate(); } catch (_) {}
    }
  }
}

/* ----- Custom food form sheet UI ----- */
let customForm = {
  editId: null,
  name: "",
  serving: "",
  grams: "",
  protein: "",
  kcal: "",
  sodium: "",
  errors: [],
  scanning: false,
  scanStatus: "",
  scanError: "",
  scannedFields: [],
};

function openCustomFoodForm({ editId = null, name = "" } = {}) {
  const existing = editId ? customFoods.find((f) => f.id === editId) : null;
  customForm = {
    editId: existing ? existing.id : null,
    name: existing ? existing.name : (name || ""),
    serving: existing ? existing.serving : "",
    grams: existing && existing.grams != null ? String(existing.grams) : "",
    protein: existing ? String(existing.protein) : "",
    kcal: existing && existing.kcal != null ? String(existing.kcal) : "",
    sodium: existing && existing.sodium != null ? String(existing.sodium) : "",
    errors: [],
    scanning: false,
    scanStatus: "",
    scanError: "",
    scannedFields: [],
  };
  state.sheet = "customFood";
  render();
}

async function handleLabelScanInput(e) {
  const input = e.target;
  const file = input && input.files && input.files[0];
  if (input) input.value = "";
  if (!file) return;
  customForm.scanning = true;
  customForm.scanStatus = "Loading on-device scanner…";
  customForm.scanError = "";
  customForm.errors = [];
  render();
  try {
    const { parsed } = await scanNutritionLabelFile(file, (msg) => {
      customForm.scanStatus = msg;
      const stEl = document.getElementById("scanStatus");
      if (stEl) stEl.textContent = msg;
    });
    const found = [];
    if (parsed.serving) { customForm.serving = parsed.serving; found.push("serving"); }
    if (parsed.grams != null) { customForm.grams = String(parsed.grams); found.push("grams"); }
    if (parsed.kcal != null) { customForm.kcal = String(parsed.kcal); found.push("kcal"); }
    if (parsed.protein != null) { customForm.protein = String(parsed.protein); found.push("protein"); }
    if (parsed.sodium != null) { customForm.sodium = String(parsed.sodium); found.push("sodium"); }
    customForm.scannedFields = found;
    if (!found.length) {
      customForm.scanError = "Couldn't read nutrition numbers from that photo. Try a clearer, straight-on photo or type the values below.";
    }
  } catch (err) {
    customForm.scanError = "Scanning didn't work for that photo. You can type the values below.";
  } finally {
    customForm.scanning = false;
    customForm.scanStatus = "";
    render();
  }
}

function submitCustomFoodForm(e) {
  if (e && e.preventDefault) e.preventDefault();
  const res = saveCustomFood(customForm, customForm.editId);
  if (!res.ok) {
    customForm.errors = res.errors;
    render();
    return;
  }
  const wasEdit = !!customForm.editId;
  state.sheet = null;
  flash(wasEdit ? "Updated " + res.food.name + "." : "Saved " + res.food.name + " to your foods.");
  render();
}

function renderCustomFoodSheet() {
  const isEdit = !!customForm.editId;
  const scanned = new Set(customForm.scannedFields || []);
  const field = (id, label, key, { type = "text", req = false, placeholder = "", step = null, min = null, max = null, inputmode = null } = {}) => {
    const inp = el("input", {
      type, id, value: customForm[key], placeholder,
      step: step != null ? String(step) : null,
      min: min != null ? String(min) : null,
      max: max != null ? String(max) : null,
      inputmode,
      autocomplete: "off",
      oninput: (e) => {
        customForm[key] = e.target.value;
        if (scanned.has(key)) {
          customForm.scannedFields = customForm.scannedFields.filter((k) => k !== key);
          const wrap = e.target.closest(".cfField");
          if (wrap) wrap.classList.remove("scannedField");
        }
      },
    });
    return el("div", { class: "cfField" + (scanned.has(key) ? " scannedField" : "") },
      el("label", { for: id }, label, req ? el("span", { class: "req", text: " *" }) : null),
      inp
    );
  };

  const scanInput = el("input", {
    type: "file", id: "scanLabelInput", accept: "image/*",
    disabled: customForm.scanning,
    style: { position: "absolute", width: "1px", height: "1px", opacity: "0", pointerEvents: "none" },
    onchange: handleLabelScanInput,
  });

  return el("div", { class: "sheetScrim", id: "customFoodSheet", role: "dialog", "aria-modal": "true",
      "aria-label": isEdit ? "Edit custom food" : "Add your own food",
      onclick: (e) => { if (e.target === e.currentTarget && !customForm.scanning) closeSheet(); } },
    el("div", { class: "sheet customFoodSheet" },
      el("div", { class: "sheetHandle", "aria-hidden": "true" }),
      el("div", { class: "row between" },
        el("h2", { text: isEdit ? "Edit your food" : "Add your own food" }),
        el("button", { class: "linkish", type: "button", id: "closeCustomFoodBtn",
          disabled: customForm.scanning, onclick: closeSheet, text: "Close" })
      ),
      el("div", { class: "scanBox", id: "scanBox" },
        el("div", { class: "scanBoxHead" },
          el("label", { class: "scanBtn", id: "scanLabelBtn", for: "scanLabelInput",
            "aria-disabled": customForm.scanning ? "true" : null,
            text: customForm.scanning ? "⏳ Scanning…" : "📷 Scan label" }),
          scanInput
        ),
        el("p", { class: "scanHint", text: "Reads a US Nutrition Facts panel on your phone. Photos are never uploaded or saved." }),
        customForm.scanning ? el("p", { class: "scanStatus", id: "scanStatus", role: "status", text: customForm.scanStatus || "Reading label…" }) : null,
        scanned.size ? el("p", { class: "scanReviewBanner", id: "scanReviewBanner", role: "status",
          text: "Check these numbers against the label before tapping Save. Nothing is saved automatically." }) : null,
        customForm.scanError ? el("p", { class: "scanErrorBanner", id: "scanErrorBanner", role: "alert", text: customForm.scanError }) : null
      ),
      customForm.errors.length ? el("div", { class: "cfErrors", id: "cfErrors", role: "alert" },
        ...customForm.errors.map((err) => el("div", { text: "• " + err }))
      ) : null,
      el("form", { class: "cfForm", id: "customFoodForm", novalidate: true, onsubmit: submitCustomFoodForm },
        field("cfName", "Food name", "name", { req: true, placeholder: "e.g. Greek yogurt bar" }),
        field("cfServing", "Serving description", "serving", { req: true, placeholder: "e.g. 1 bar (60g) or 1 cup" }),
        el("div", { class: "cfGrid" },
          field("cfProtein", "Protein (g)", "protein", { type: "number", req: true, placeholder: "e.g. 15", step: 0.1, min: 0.1, max: 100, inputmode: "decimal" }),
          field("cfKcal", "Calories (kcal, optional)", "kcal", { type: "number", placeholder: "e.g. 210", step: 1, min: 0, max: 2000, inputmode: "numeric" }),
          field("cfSodium", "Sodium (mg, optional)", "sodium", { type: "number", placeholder: "e.g. 160", step: 1, min: 0, max: 5000, inputmode: "numeric" }),
          field("cfGrams", "Serving weight (g, optional)", "grams", { type: "number", placeholder: "e.g. 60", step: 1, min: 1, max: 2000, inputmode: "decimal" })
        ),
        el("p", { class: "tiny muted", text: "Saved on this device only. Custom foods are not reviewed and appear on every diet list with a “Your food” badge." }),
        el("div", { class: "cfActions" },
          el("button", { class: "btn btnPrimary btnBlock", type: "submit", id: "cfSaveBtn",
            disabled: customForm.scanning, text: isEdit ? "Save changes" : "Save food" }),
          isEdit && customDeleteConfirmId === customForm.editId
            ? (() => { const target = foodById(customForm.editId); return target ? renderDeleteConfirmBox(target, true) : null; })()
            : (isEdit ? el("button", { class: "btn btnDanger btnBlock", type: "button", id: "cfDeleteBtn",
                disabled: customForm.scanning,
                onclick: () => { customDeleteConfirmId = customForm.editId; render(); }, text: "Delete food" }) : null),
          el("button", { class: "btn btnGhost btnBlock", type: "button", id: "cfCancelBtn",
            disabled: customForm.scanning, onclick: closeSheet, text: "Cancel" })
        )
      )
    )
  );
}

function renderMoreCustomFoodsCard() {
  return el("div", { class: "card", id: "customFoodsCard" },
    el("h2", { text: "My custom foods" }),
    el("p", { class: "muted", text: "Add foods you eat often or scan a Nutrition Facts label. Saved on this device only." }),
    customFoods.length
      ? el("div", { class: "cfMoreList", id: "cfMoreList" }, ...customFoods.map((f) =>
          el("div", { class: "cfMoreWrap", dataset: { id: f.id } },
            el("div", { class: "cfMoreItem", dataset: { id: f.id } },
              el("div", { class: "cfMoreMeta" },
                el("div", { class: "cfMoreName" }, f.name, customBadge(f), highSodiumBadge(f)),
                el("div", { class: "cfMoreSub", text: f.serving + " · " + fmtG(f.protein) + " protein" + (f.kcal != null ? " · " + f.kcal + " kcal" : "") + (f.sodium != null ? " · " + f.sodium + " mg Na" : "") })
              ),
              el("div", { class: "cfMoreBtns" },
                el("button", { class: "btn btnGhost", type: "button", id: "moreEdit-" + f.id,
                  onclick: () => { customDeleteConfirmId = null; openCustomFoodForm({ editId: f.id }); }, text: "Edit" }),
                el("button", { class: "btn btnDanger", type: "button", id: "moreDel-" + f.id,
                  onclick: () => { customDeleteConfirmId = f.id; render(); }, text: "Delete" })
              )
            ),
            customDeleteConfirmId === f.id ? renderDeleteConfirmBox(f, false) : null
          )
        ))
      : el("p", { class: "tiny muted", id: "cfMoreEmpty", text: "No custom foods saved yet." }),
    el("button", { class: "btn btnPrimary btnBlock", type: "button", id: "moreAddCustomBtn",
      onclick: () => openCustomFoodForm(), text: "+ Add your own food" })
  );
}


const CHEERS = ["Nice add.", "Protein climbing.", "Solid pick.", "Keep going."];
const MEAL_DONE = ["Meal done — nice.", "That meal's covered.", "Meal complete."];
const DAY_DONE = ["You finished today's plan!", "Day's protein — done.", "Plan complete. Nice work."];

const SVG_NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, ...kids) => {
  const svgTags = new Set(["svg", "circle", "path", "g", "rect", "text"]);
  const n = svgTags.has(tag) ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "text") n.textContent = v;
    else if (k === "html") n.innerHTML = v;
    else if (k === "class") n.setAttribute("class", v);
    else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === "dataset") Object.assign(n.dataset, v);
    else if (k === "style" && typeof v === "object") Object.assign(n.style, v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) {
    if (c == null || c === false) continue;
    n.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return n;
};

const state = {
  screen: "profile", // profile | setup | play
  tab: "add", // add | plate | more
  profileId: null,
  weightKg: null,
  weightUnit: "lb",
  weightInput: "",
  targetMode: "suggested",
  customTarget: null,
  gPerKg: null,
  foodSet: "us",
  mealSlots: 3, // total eating times 2–6 (meals + snacks)
  activeMeal: 0,
  plan: [], // {id, servings, meal}
  filter: "for-you",
  query: "",
  flash: "",
  showCustom: false,
  showSrc: null,
  sheet: null, // null | "share" | "shop"
  customInputMode: "g", // "g" (grams/day) | "gkg" (g per kg × weight)
  customGPerKg: null,
  customGPerKgInput: "",
  editGoal: false,
  quizStep: "kidney", // kidney | ckdType | age | activity
  quizKidney: null, // "yes" | "no"
  quizAge: null, // "under65" | "65plus"
  quizActivity: null, // "everyday" | "training"
  quizDir: 0, // 1 forward, -1 back, 0 none
  doctorOn: false, // opening screen: "My doctor gave me a target" toggle
  browseCat: "all", // browse category pill
  sortBy: "best", // best | protein | sodium
  shopFoodId: null, // food shown in the quick-shop sheet
  lastAdded: null, // food id just added (brief highlight)
  gameMode: "hub", // hub | daily | duel | guess
  dailyReveal: null,
  customKcalAllowance: null, // user-entered daily calorie allowance (kcal), saved on this device
  mealConfirmed: [], // per meal: true once the user taps "Done with this meal" (Dr D, Dec 28 2026: don't cap a meal until the user confirms)
};

/** Confirmed flags, always an array of 6 booleans. */
function confirmedFlags() {
  if (!Array.isArray(state.mealConfirmed)) state.mealConfirmed = [];
  while (state.mealConfirmed.length < 6) state.mealConfirmed.push(false);
  return state.mealConfirmed;
}
function resetMealConfirmations() { state.mealConfirmed = [false, false, false, false, false, false]; }

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return;
    const s = JSON.parse(raw);
    Object.assign(state, {
      profileId: s.profileId || null,
      weightKg: s.weightKg ?? null,
      weightUnit: s.weightUnit || "lb",
      weightInput: s.weightInput || "",
      targetMode: s.targetMode || "suggested",
      customTarget: s.customTarget ?? null,
      gPerKg: s.gPerKg ?? null,
      customInputMode: s.customInputMode === "gkg" ? "gkg" : "g",
      customGPerKg: s.customGPerKg ?? null,
      customGPerKgInput: s.customGPerKg != null ? String(s.customGPerKg) : "",
      quizStep: s.quizStep || "kidney",
      quizKidney: s.quizKidney || null,
      quizAge: s.quizAge || null,
      quizActivity: s.quizActivity || null,
      foodSet: ["us","veg","desi","desinv"].includes(s.foodSet) ? s.foodSet : "us",
      mealSlots: Math.min(6, Math.max(2, s.mealSlots || 3)),
      activeMeal: s.activeMeal || 0,
      plan: Array.isArray(s.plan) ? s.plan.map(x => ({id: x.id, servings: x.servings, meal: x.meal ?? 0})) : [],
      screen: s.profileId && (s.weightKg || s.customTarget) && !weightBoundsError() ? "play" : "profile",
      doctorOn: typeof s.doctorOn === "boolean" ? s.doctorOn : (s.profileId === "custom" || s.targetMode === "custom"),
      customKcalAllowance: (typeof s.customKcalAllowance === "number" && isFinite(s.customKcalAllowance)) ? s.customKcalAllowance : null,
      mealConfirmed: Array.isArray(s.mealConfirmed) ? [0, 1, 2, 3, 4, 5].map((i) => s.mealConfirmed[i] === true) : [],
      tab: "add",
    });
  } catch (_) { /* ignore */ }
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      profileId: state.profileId,
      weightKg: state.weightKg,
      weightUnit: state.weightUnit,
      weightInput: state.weightInput,
      targetMode: state.targetMode,
      customTarget: state.customTarget,
      gPerKg: state.gPerKg,
      customInputMode: state.customInputMode,
      customGPerKg: state.customGPerKg,
      quizStep: state.quizStep,
      quizKidney: state.quizKidney,
      quizAge: state.quizAge,
      quizActivity: state.quizActivity,
      doctorOn: state.doctorOn,
      customKcalAllowance: state.customKcalAllowance ?? null,
      foodSet: state.foodSet,
      mealSlots: state.mealSlots,
      activeMeal: state.activeMeal,
      plan: state.plan,
      mealConfirmed: confirmedFlags().map((x) => x === true),
    }));
  } catch (_) { /* ignore */ }
}

const CUSTOM_PROFILE = {
  id: "custom",
  label: "My own goal",
  short: "Custom",
  emoji: "🎯",
  g_per_kg_default: null,
  show_minerals: false,
  about: "A daily protein goal you entered.",
};

function profile() {
  if (state.profileId === "custom") return CUSTOM_PROFILE;
  return CONTENT.profiles[state.profileId] || null;
}

function suggestedTarget() {
  const p = profile();
  if (!p || !state.weightKg || !state.gPerKg) return null;
  return Math.round(state.weightKg * state.gPerKg);
}

function dailyTarget() {
  if (state.targetMode === "custom") {
    if (state.customInputMode === "gkg" && state.customGPerKg > 0 && state.weightKg) {
      return Math.round(state.weightKg * state.customGPerKg);
    }
    if (state.customTarget > 0) return Math.round(state.customTarget);
    return null;
  }
  return suggestedTarget();
}

const GOAL_G_MIN = 10, GOAL_G_MAX = 300;
const GOAL_GKG_MIN = 0.3, GOAL_GKG_MAX = 3.0;

function customGoalError() {
  if (state.customInputMode === "gkg") {
    const r = state.customGPerKg;
    if (r == null || !isFinite(r)) return null;
    if (r < GOAL_GKG_MIN || r > GOAL_GKG_MAX) {
      return "We plan for rates between 0.3 and 3.0 g per kg. Take another look at the number, and we'll keep going.";
    }
    if (!state.weightKg) return null;
    const g = Math.round(state.weightKg * r);
    if (g < GOAL_G_MIN || g > GOAL_G_MAX) {
      return "That comes to a daily goal outside the range we plan for (10–300 g). Double-check the rate or weight.";
    }
    return null;
  }
  const g = state.customTarget;
  if (g == null || !isFinite(g)) return null;
  if (g < GOAL_G_MIN || g > GOAL_G_MAX) {
    return "That one's outside the range we plan for (10–300 g a day). Double-check the number, and we'll take it from there.";
  }
  return null;
}

function customGoalReady() {
  const t = dailyTarget();
  return !!(t > 0 && !customGoalError());
}

function syncCustomGrams() {
  if (state.targetMode !== "custom") return;
  if (state.customInputMode === "gkg" && state.customGPerKg > 0 && state.weightKg && !customGoalError()) {
    state.customTarget = Math.round(state.weightKg * state.customGPerKg);
  }
}

function foodById(id) { return customFoods.find((f) => f.id === id) || CONTENT.foods.find((f) => f.id === id); }

function defaultMealSlots() {
  const d = (CONTENT.mealDefaults || {})[state.profileId];
  if (!d) return 3;
  return Math.min(6, Math.max(2, (d.meals || 3) + (d.snacks || 0)));
}

function mealLabel(i) {
  const d = (CONTENT.mealDefaults || {})[state.profileId] || { meals: 3, snacks: 0 };
  if (i < (d.meals || 3) || state.mealSlots <= (d.meals || 3)) {
    const names = ["Breakfast", "Lunch", "Dinner", "Meal 4", "Meal 5", "Meal 6"];
    return names[i] || `Meal ${i + 1}`;
  }
  return `Snack ${i - (d.meals || 3) + 1}`;
}

function perMealTarget() {
  const t = dailyTarget();
  if (!t || !state.mealSlots) return null;
  return Math.round((t / state.mealSlots) * 10) / 10;
}

function mealProtein(i) {
  let p = 0;
  for (const item of state.plan) {
    if ((item.meal ?? 0) !== i) continue;
    const f = foodById(item.id);
    if (f) p += f.protein * item.servings;
  }
  return Math.round(p * 10) / 10;
}

function mealTarget() { return perMealTarget(); }

/** Protein target reached for a meal (same rule as before). Reaching it no longer locks the meal. */
function mealComplete(i) {
  const per = mealTarget();
  if (!per) return false;
  return mealProtein(i) >= per * 0.9;
}
const mealTargetReached = mealComplete;

/** A meal counts as done only after the user confirms it with "Done with this meal". */
function mealConfirmed(i) {
  return confirmedFlags()[i] === true;
}

function confirmMeal(i = state.activeMeal) {
  if (i == null || i < 0 || i >= state.mealSlots) return;
  if (mealConfirmed(i)) return;
  const before = plannerSnapshot();
  confirmedFlags()[i] = true;
  save();
  if (dayComplete()) flash(DAY_DONE[Math.floor(Math.random() * DAY_DONE.length)]);
  else flash(MEAL_DONE[Math.floor(Math.random() * MEAL_DONE.length)]);
  checkPlannerAchievements(before);
  render();
}

function reopenMeal(i = state.activeMeal) {
  if (i == null || i < 0 || i >= 6) return;
  confirmedFlags()[i] = false;
  state.activeMeal = i;
  state.congrats = null;
  save();
  render();
}

/** Daily protein goal reached (95% of target). Day status, the goal badge and the Results button wording. */
function dayGoalReached() {
  const t = dailyTarget();
  if (!t) return false;
  return totals().protein >= t * 0.95;
}

/** True when every meal slot for today has been marked done by the user. */
function allMealsConfirmed() {
  if (!state.mealSlots || state.mealSlots <= 0) return false;
  for (let i = 0; i < state.mealSlots; i++) if (!mealConfirmed(i)) return false;
  return true;
}

/** The day is complete only when every meal has been confirmed by the user. */
function dayComplete() {
  if (!dailyTarget()) return false;
  return allMealsConfirmed();
}

function mealLeft(i) {
  const per = mealTarget();
  if (!per) return null;
  return Math.max(0, Math.round((per - mealProtein(i)) * 10) / 10);
}

function suggestForMeal(n) {
  let left = mealLeft(state.activeMeal);
  if (left == null) return [];
  // Target already reached: keep suggesting foods that fit this meal (there is no gap left to fill).
  if (left <= 0) left = mealTarget() || 0;
  const role = activeMealRole();
  const q = state.query.trim().toLowerCase();
  const searchingFish = q.includes("fish") || q.includes("salmon") || q.includes("tilapia") || q.includes("tuna") || q.includes("cod") || q.includes("shrimp");
  const pool = CONTENT.foods.filter((f) => (f.sets || ["us"]).includes(state.foodSet) && !isDryIngredient(f));
  // Prefer meal-tagged foods; if too few, allow careful lunch↔dinner fallback (already in mealFitScore)
  const scored = pool.map((f) => {
    const over = Math.max(0, f.protein - left);
    const fit = mealFitScore(f, role);
    return {
      f,
      score: relevanceScore(f, role) - over * 0.5 + (f.protein <= left * 1.15 ? 5 : 0) + (fit >= 50 ? 8 : 0),
    };
  });
  scored.sort((a, b) => b.score - a.score);
  // Drop hard rejects (fish/meats at breakfast/snack) unless searching
  const filtered = searchingFish ? scored : scored.filter(({ f, score }) => mealFitScore(f, role) > -90);
  return pickDiverse(filtered, n, searchingFish);
}

function nextOpenMeal() {
  for (let i = 0; i < state.mealSlots; i++) if (!mealConfirmed(i)) return i;
  return null;
}



function totals() {
  let protein = 0, sodium = 0;
  for (const item of state.plan) {
    const f = foodById(item.id);
    if (!f) continue;
    const q = item.servings;
    protein += f.protein * q;
    sodium += f.sodium * q;
  }
  return {
    protein: Math.round(protein * 10) / 10,
    sodium: Math.round(sodium),
  };
}

function lbToKg(lb) { return lb / 2.2046226218; }
function kgToLb(kg) { return kg * 2.2046226218; }

function parseWeightInput() {
  const n = parseFloat(String(state.weightInput).replace(",", "."));
  if (!isFinite(n) || n <= 0) return null;
  if (weightBoundsError()) return null; // out-of-range weights never produce a goal
  return state.weightUnit === "lb" ? lbToKg(n) : n;
}

/* Plausible adult weight range for planning (input check only; protein math unchanged). */
const WEIGHT_BOUNDS = { lb: [50, 500], kg: [23, 225] };
function weightBoundsError() {
  const raw = String(state.weightInput || "").trim();
  if (!raw) return null;
  const n = parseFloat(raw.replace(",", "."));
  if (!isFinite(n)) return null;
  const unit = state.weightUnit === "kg" ? "kg" : "lb";
  const [lo, hi] = WEIGHT_BOUNDS[unit];
  if (n < lo || n > hi) {
    return "Please check your weight. Enter a weight between " + lo + " and " + hi + " " + unit + ".";
  }
  return null;
}
function weightErrorNote() {
  const msg = weightBoundsError();
  return el("p", { class: "goalError weightError", id: "weightError", role: "alert", hidden: !msg, text: msg || "" });
}

function setWeightFromInput() {
  state.weightKg = parseWeightInput();
  if (state.weightKg && profile() && state.gPerKg == null) state.gPerKg = profile().g_per_kg_default;
}

function flash(msg) {
  state.flash = msg;
  clearTimeout(flash._t);
  flash._t = setTimeout(() => { state.flash = ""; render(); }, 1600);
}

/* ---------- Easy removal (Dr D, Dec 28 2026: "Yes make it easy") ----------
   After a food is added, a snackbar offers Undo for about 5 seconds. Undo reverses exactly that one addition
   (the servings it added, or the item if it was new). Uses the plan's own servings; no protein math changes. */
const UNDO_MS = 5000;
let undoOffer = null; // { id, meal, amount, badgesBefore, plantsBefore, confirmedBefore, congratsBefore }
let undoTimer = null;

function offerUndo(id, meal, amount, achBefore) {
  const f = foodById(id);
  if (!f) return;
  undoOffer = {
    kind: "add", id, meal, amount,
    badgesBefore: Object.assign({}, play.badges || {}),
    plantsBefore: [...(play.plants || [])],
    confirmedBefore: achBefore ? achBefore.meals.slice() : [],
    congratsBefore: state.congrats,
  };
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => { undoOffer = null; renderUndoToast(); }, UNDO_MS);
}

function offerRemoveUndo(id, meal, amount, idx, wasFullRemove) {
  const f = foodById(id);
  if (!f) return;
  undoOffer = {
    kind: "remove", id, meal, amount, idx, wasFullRemove: !!wasFullRemove, foodName: undoFoodName(f),
  };
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => { undoOffer = null; renderUndoToast(); }, UNDO_MS);
}

function offerCustomDeleteUndo(food, idx, removedPlanItems) {
  if (!food) return;
  undoOffer = {
    kind: "deleteCustom", id: food.id, food, idx, removedPlanItems: removedPlanItems || [], foodName: food.name,
  };
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => { undoOffer = null; renderUndoToast(); }, UNDO_MS);
}

function dismissUndo() {
  clearTimeout(undoTimer);
  undoOffer = null;
  renderUndoToast();
}

function undoFoodName(f) {
  return String(f.name).replace(/\s*\(.*?\)\s*/g, " ").replace(/\s{2,}/g, " ").trim() || f.name;
}

function undoLastAdd() {
  const u = undoOffer;
  if (!u) return;
  clearTimeout(undoTimer);
  undoOffer = null;
  if (u.kind === "deleteCustom") {
    if (!customFoods.some((x) => x.id === u.food.id)) {
      const insertAt = Math.min(Math.max(0, u.idx ?? 0), customFoods.length);
      customFoods.splice(insertAt, 0, u.food);
      saveCustomFoods();
    }
    for (const entry of (u.removedPlanItems || [])) {
      const existing = state.plan.find((x) => x.id === entry.item.id && (x.meal ?? 0) === (entry.item.meal ?? 0));
      if (existing) existing.servings = Math.round((existing.servings + entry.item.servings) * 10) / 10;
      else {
        const at = Math.min(Math.max(0, entry.idx ?? state.plan.length), state.plan.length);
        state.plan.splice(at, 0, Object.assign({}, entry.item));
      }
    }
    save();
    flash("Restored " + u.food.name + ".");
    render();
    return;
  }
  if (u.kind === "remove") {
    const existing = state.plan.find((x) => x.id === u.id && (x.meal ?? 0) === u.meal);
    if (existing) {
      existing.servings = Math.round((existing.servings + u.amount) * 10) / 10;
    } else {
      const at = Math.min(Math.max(0, u.idx ?? state.plan.length), state.plan.length);
      state.plan.splice(at, 0, { id: u.id, servings: u.amount, meal: u.meal });
    }
    save();
    flash("Restored " + (u.foodName || "food") + " to " + mealLabel(u.meal) + ".");
    render();
    return;
  }
  const item = state.plan.find((x) => x.id === u.id && (x.meal ?? 0) === u.meal);
  const f = foodById(u.id);
  if (item) {
    item.servings = Math.round((item.servings - u.amount) * 10) / 10;
    if (item.servings <= 0.0001) state.plan = state.plan.filter((x) => x !== item);
  }
  const badges = play.badges || {};
  const plantsNow = new Set(u.plantsBefore);
  for (const it of state.plan) {
    const pf = foodById(it.id);
    if (pf && pf.plant && (browseGroup(pf) === "beans" || browseGroup(pf) === "nuts")) plantsNow.add(pf.id);
  }
  play.plants = [...plantsNow];
  if (badges.plant && !u.badgesBefore.plant && plantsNow.size < 3) delete badges.plant;
  if (badges.goal && !u.badgesBefore.goal && !dayGoalReached()) delete badges.goal;
  if (badges.plate && !u.badgesBefore.plate) {
    let anyConfirmed = false;
    for (let i = 0; i < state.mealSlots; i++) if (mealConfirmed(i)) anyConfirmed = true;
    if (!anyConfirmed) delete badges.plate;
  }
  if (state.congrats && state.congrats !== u.congratsBefore) {
    if (state.congrats.kind === "goal" && !dayComplete()) dismissCongrats();
  }
  if (state.lastAdded === u.id) state.lastAdded = null;
  save();
  flash(item ? "Undone: " + (f ? undoFoodName(f) : "food") + " removed from " + mealLabel(u.meal) + "." : "Nothing to undo.");
  render();
}

function renderUndoToast() {
  document.querySelectorAll("#undoToast").forEach((n) => n.remove());
  if (!undoOffer || state.screen !== "play") return;
  let kicker = "", label = "", aria = "Undo";
  if (undoOffer.kind === "deleteCustom") {
    kicker = "Deleted custom food";
    label = undoOffer.foodName || "custom food";
    aria = "Undo deleting " + label;
  } else if (undoOffer.kind === "remove") {
    kicker = (undoOffer.wasFullRemove ? "Removed from " : "Reduced in ") + mealLabel(undoOffer.meal);
    label = undoOffer.foodName || "food";
    aria = "Undo removing " + label + " from " + mealLabel(undoOffer.meal);
  } else {
    const f = foodById(undoOffer.id);
    if (!f) return;
    kicker = "Added to " + mealLabel(undoOffer.meal);
    label = undoFoodName(f);
    aria = "Undo adding " + label + " to " + mealLabel(undoOffer.meal);
  }
  const bar = el("div", { class: "undoToast", id: "undoToast", role: "status", "aria-live": "polite" },
    el("span", { class: "undoToastText" },
      el("span", { class: "undoToastMeal", text: kicker }),
      el("span", { class: "undoToastName", text: label }),
    ),
    el("button", { type: "button", class: "undoToastBtn", id: "undoAddBtn", "aria-label": aria,
      onclick: undoLastAdd, text: "Undo" })
  );
  document.body.append(bar);
  // Keep the snackbar clear of the congratulations card (both sit at the bottom of the screen).
  const cc = document.getElementById("congratsCard");
  if (cc) {
    const cr = cc.getBoundingClientRect();
    if (cr.height > 0) bar.style.bottom = Math.max(0, Math.round(window.innerHeight - cr.top + 10)) + "px";
  }
}

/** Compact "In this meal" list on the Add screen: − (half serving) and ✕ (remove) without switching to Plate. */
const IN_MEAL_LIMIT = 3;
let inMealExpanded = false;
let inMealExpandedFor = null;
function mealServingsOf(id, meal) {
  let n = 0;
  for (const item of state.plan) if (item.id === id && (item.meal ?? 0) === meal) n += item.servings;
  return Math.round(n * 10) / 10;
}
function inThisMealStrip() {
  const meal = state.activeMeal;
  if (inMealExpandedFor !== meal) { inMealExpanded = false; inMealExpandedFor = meal; }
  const rows = [];
  state.plan.forEach((item, idx) => {
    if ((item.meal ?? 0) !== meal) return;
    const f = foodById(item.id);
    if (f) rows.push({ item, idx, f });
  });
  if (!rows.length) return null;
  const shown = inMealExpanded ? rows : rows.slice(0, IN_MEAL_LIMIT);
  const extra = rows.length - IN_MEAL_LIMIT;
  let mealP = 0;
  for (const r of rows) mealP += r.f.protein * r.item.servings;
  mealP = Math.round(mealP * 10) / 10;
  const list = el("div", { class: "inMealList", id: "inMealList" });
  for (const { item, idx, f } of shown) {
    const prot = Math.round(f.protein * item.servings * 10) / 10;
    list.append(el("div", { class: "inMealRow", dataset: { idx: String(idx), id: f.id } },
      el("span", { class: "inMealEmoji", "aria-hidden": "true", text: f.emoji }),
      el("div", { class: "inMealInfo" },
        el("div", { class: "inMealName" }, f.name, customBadge(f)),
        el("div", { class: "inMealMeta", text: item.servings + "× · " + fmtG(prot) + " protein" })
      ),
      el("button", { type: "button", class: "inMealBtn inMealMinus", id: "inMealMinus-" + idx,
        "aria-label": "Half a serving less " + f.name + " in " + mealLabel(meal),
        onclick: () => { const dec = Math.min(0.5, item.servings); const full = item.servings <= 0.5; offerRemoveUndo(f.id, item.meal ?? 0, dec, idx, full); changeServingsAt(idx, -0.5); }, text: "−" }),
      el("button", { type: "button", class: "inMealBtn inMealRemove", id: "inMealRemove-" + idx,
        "aria-label": "Remove " + f.name + " from " + mealLabel(meal),
        onclick: () => { offerRemoveUndo(f.id, item.meal ?? 0, item.servings, idx, true); changeServingsAt(idx, -item.servings); }, text: "✕" })
    ));
  }
  return el("section", { class: "card inMealCard", id: "inMealStrip", "aria-label": "In this meal: " + mealLabel(meal) },
    el("div", { class: "inMealHead" },
      el("b", { text: "In this meal · " + mealLabel(meal) }),
      el("span", { class: "inMealTotal", id: "inMealTotal", text: mealP + "g protein" })
    ),
    list,
    extra > 0 ? el("button", { type: "button", class: "linkish inMealMore", id: "inMealMoreBtn",
      "aria-expanded": inMealExpanded ? "true" : "false",
      onclick: () => { inMealExpanded = !inMealExpanded; render(); },
      text: inMealExpanded ? "Show less" : "+" + extra + " more" }) : null,
    el("p", { class: "inMealHint", text: "Added by mistake? Tap − for half a serving less, or ✕ to remove." })
  );
}

function addFood(id) {
  const achBefore = plannerSnapshot();
  const beforeGoal = dayGoalReached();
  // No cap: foods can be added after a meal's target is reached, after the daily goal, and to a confirmed meal
  // (a confirmed meal stays confirmed; "Reopen meal" undoes the confirmation).
  const mealBefore = mealComplete(state.activeMeal);
  const existing = state.plan.find((x) => x.id === id && (x.meal ?? 0) === state.activeMeal);
  if (existing) existing.servings += 1;
  else state.plan.push({ id, servings: 1, meal: state.activeMeal });
  markAdded(id);
  queueProteinPop(id);
  save();
  if (!beforeGoal && dayGoalReached()) flash(DAY_DONE[Math.floor(Math.random() * DAY_DONE.length)]);
  else if (!mealBefore && mealComplete(state.activeMeal)) flash("Protein target reached for " + mealLabel(state.activeMeal) + ". Add more, or tap Done with this meal.");
  else flash(CHEERS[Math.floor(Math.random() * CHEERS.length)]);
  checkPlannerAchievements(achBefore);
  offerUndo(id, state.activeMeal, 1, achBefore);
  render();
}

/** Floating "+Xg" that rises from the tapped food after it is added (visual only; uses the food's own USDA protein). */
let pendingPop = null;
let lastPointer = null;
document.addEventListener("pointerdown", (e) => { lastPointer = { x: e.clientX, y: e.clientY, t: Date.now() }; }, { passive: true, capture: true });
function queueProteinPop(id) {
  const f = foodById(id);
  if (!f || prefersReducedMotion()) return;
  pendingPop = { text: "+" + fmtG(f.protein), at: lastPointer && Date.now() - lastPointer.t < 1500 ? lastPointer : null };
}
function showProteinPop() {
  if (!pendingPop) return;
  const pop = pendingPop; pendingPop = null;
  const node = el("div", { class: "proteinPop", "aria-hidden": "true", text: pop.text });
  const x = pop.at ? pop.at.x : window.innerWidth / 2;
  const y = pop.at ? pop.at.y : window.innerHeight * 0.6;
  node.style.left = Math.max(36, Math.min(window.innerWidth - 36, x)) + "px";
  node.style.top = Math.max(60, y - 10) + "px";
  document.body.append(node);
  setTimeout(() => node.remove(), 1000);
}

/** Animate the progress ring / compact bar from the previous value to the new one after a re-render. */
let lastRing = null; // { dash, c, pct }
function animateProgress() {
  const ring = document.querySelector(".plateFill");
  if (!ring) { lastRing = null; return; }
  const parts = String(ring.style.strokeDasharray || "").split(/\s+/).map(parseFloat);
  if (parts.length < 2 || !Number.isFinite(parts[0])) return;
  const cur = { dash: parts[0], c: parts[1] };
  const prev = lastRing;
  lastRing = cur;
  if (!prev || prefersReducedMotion() || Math.abs(prev.dash - cur.dash) < 0.5) return;
  ring.style.transition = "none";
  ring.style.strokeDasharray = prev.dash + " " + cur.c;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.transition = "";
    ring.style.strokeDasharray = cur.dash + " " + cur.c;
  }));
  const wrap = ring.closest(".plateWrap");
  if (wrap && cur.dash > prev.dash) { wrap.classList.add("bump"); setTimeout(() => wrap.classList.remove("bump"), 450); }
}

function changeServings(id, delta) {
  const achBefore = plannerSnapshot();
  const item = state.plan.find((x) => x.id === id && (x.meal ?? 0) === state.activeMeal)
    || state.plan.find((x) => x.id === id);
  if (!item) return;
  item.servings = Math.round((item.servings + delta) * 10) / 10;
  if (item.servings <= 0) state.plan = state.plan.filter((x) => x !== item);
  save();
  if (delta > 0) checkPlannerAchievements(achBefore);
  render();
}

function changeServingsAt(idx, delta) {
  const achBefore = plannerSnapshot();
  const item = state.plan[idx];
  if (!item) return;
  item.servings = Math.round((item.servings + delta) * 10) / 10;
  if (item.servings <= 0) state.plan.splice(idx, 1);
  save();
  if (delta > 0) checkPlannerAchievements(achBefore);
  render();
}

function clearPlan() { dismissUndo(); state.plan = []; state.congrats = null; resetMealConfirmations(); save(); render(); }

function clearAll() {
  dismissUndo();
  localStorage.removeItem(STORE_KEY);
  Object.assign(state, {
    screen: "profile", tab: "add", profileId: null, weightKg: null, weightUnit: "lb",
    weightInput: "", targetMode: "suggested", customTarget: null, gPerKg: null,
    customInputMode: "g", customGPerKg: null, customGPerKgInput: "", editGoal: false,
    quizStep: "kidney", quizKidney: null, quizAge: null, quizActivity: null, quizDir: 0,
    foodSet: "us", mealSlots: 3, activeMeal: 0, plan: [], mealConfirmed: [],
    filter: "for-you", query: "", flash: "", showCustom: false, showSrc: null,
    customKcalAllowance: null,
  });
  render();
}

/** Current meal slot → breakfast | lunch | dinner | snack */
function activeMealRole() {
  const label = mealLabel(state.activeMeal).toLowerCase();
  if (label.startsWith("breakfast")) return "breakfast";
  if (label.startsWith("lunch")) return "lunch";
  if (label.startsWith("dinner")) return "dinner";
  if (label.startsWith("snack")) return "snack";
  return "dinner"; // Meal 4+ without snack naming → dinner-like
}

function mealsOf(f) {
  return Array.isArray(f.meals) && f.meals.length ? f.meals : null;
}

function isDinnerMeatOrFish(f) {
  if (f.cat === "fish") return true;
  if (f.cat === "meat" && f.id !== "ham-deli") return true;
  return false;
}

/** How well a food fits the current meal. Editorial tags only — no nutrient inventing. */
function mealFitScore(f, role) {
  const m = mealsOf(f);
  if (m && m.includes(role)) return 50;
  // Never promote fish fillets / dinner meats into breakfast or snack top picks
  if ((role === "breakfast" || role === "snack") && isDinnerMeatOrFish(f)) return -100;
  if (!m) return 0;
  // Careful fallbacks when the active set is thin for this slot
  if (role === "lunch" && m.includes("dinner")) return 14;
  if (role === "dinner" && m.includes("lunch")) return 14;
  if (role === "breakfast" && m.includes("snack")) return 10;
  if (role === "snack" && m.includes("breakfast")) return 10;
  return -25;
}

/** Profile ranking using existing USDA numbers only (no new nutrient inventing). */
function profileScore(f) {
  const pid = state.profileId;
  const pro = Math.max(0.1, f.protein);
  if (pid === "ckd" || pid === "dialysis") {
    // Dec 26 2026: Dr D - the app does not track potassium or phosphorus; ranking uses protein and sodium only.
    const burden = 1 + (f.sodium || 0) / 400;
    let score = pro / burden;
    if (f.id === "egg-white" || f.id === "chicken-breast" || f.id === "cod" || f.id === "turkey-breast" || f.id === "greek-yogurt") score += 8;
    if (f.restaurant || f.cat === "restaurant") score -= 6;
    if (f.sodium >= 400) score -= 5;
    if (pid === "dialysis" && pro >= 15) score += 2;
    return score;
  }
  if (state.foodSet === "desi" || state.foodSet === "desinv") {
    let score = pro;
    if (state.foodSet === "desinv" && (f.cat === "egg" || f.cat === "fish" || /^chicken|curry$|biryani|kabob|goat|lamb/.test(f.id))) score += 6;
    if (["moong", "lentils", "chickpeas", "kidney-beans", "toor", "lobia", "urad", "paneer", "palak-paneer", "dal", "sambar", "split-peas", "greek-yogurt", "tofu-firm", "tofu-extra-firm", "peanuts", "idli", "dosa-plain", "paratha", "buttermilk", "yogurt-skim"].includes(f.id)) score += 10;
    if (f.cat === "plant" || f.cat === "dairy") score += 4;
    if (f.id.startsWith("shake-")) score += 3;
    return score;
  }
  // Everyday US / veg: lean proteins, dairy, eggs, shakes — not a fish-first list
  let score = pro;
  if (["meat", "egg", "dairy", "plant", "supplement", "bar"].includes(f.cat)) score += 5;
  if (f.cat === "fish") score += 2; // fine for dinner, not a global boost
  if (f.id.startsWith("shake-") || f.cat === "bar") score += 4;
  if (f.restaurant) score += 1;
  if (f.cat === "fruit" || f.cat === "veg") score -= 2;
  return score;
}

/** Editorial boosts so eggs / yogurt / quinoa / whole-food proteins lead over shakes & bars.
 *  No new nutrient inventing. Desi never boosts eggs. */
function healthyProteinBoost(f, role) {
  const set = state.foodSet === "desinv" ? "desi-nonveg" : state.foodSet; // Desi non-veg keeps egg boosts (only "desi" is egg-free)
  const id = f.id;
  const isYogurt = id === "greek-yogurt" || id === "greek-yogurt-lowfat" || id === "greek-yogurt-whole"
    || id === "yogurt-lf" || id === "yogurt-whole" || id === "yogurt-skim" || id === "buttermilk"
    || id === "skyr-siggis-plain" || id === "skyr-siggis-vanilla";
  const isCottage = id === "cottage" || id === "cottage-1pct" || id === "cottage-nonfat"
    || id === "cottage-creamed" || id === "ricotta-skim" || id === "ricotta-whole";
  const isWholeProtein = [
    "chicken-breast", "turkey-breast", "chicken-drumstick", "chicken-dark", "ground-turkey",
    "chicken-rotisserie-breast", "tofu-firm", "tofu-extra-firm", "tempeh", "paneer", "palak-paneer",
    "lentils", "chickpeas", "moong", "black-beans", "kidney-beans", "toor", "lobia", "urad",
    "edamame", "dal", "split-peas", "white-beans", "navy-beans", "pinto-beans", "natto", "veggie-burger"
  ].includes(id);
  const isQuinoa = id === "quinoa";

  if (role === "breakfast") {
    if (set !== "desi") {
      // Lead: hard-boiled, then whites/substitute. Skillet eggs stay searchable but do not lead.
      if (id === "egg") return 90;
      if (id === "egg-white") return 80;
      if (id === "egg-substitute") return 78;
      if (isYogurt) return 55;              // then yogurt
      if (isCottage) return 48;             // then other whole-food dairy
      if (id === "egg-scrambled" || id === "egg-fried" || id === "egg-omelet") return 12; // after yogurt/cottage
      return 0;
    }
    // Desi lacto-only: yogurt/dahi, moong, idli/dosa/paratha, paneer/tofu/dal — no eggs
    if (isYogurt) return 40;
    if (id === "moong" || id === "moong-sprouts") return 28;
    if (id === "idli" || id === "dosa-plain" || id === "paratha") return 26;
    if (id === "paneer" || id === "tofu-firm" || id === "tofu-extra-firm" || id === "dal") return 22;
    return 0;
  }

  if (role === "lunch" || role === "dinner") {
    if (isYogurt) return 42;
    if (isQuinoa) return 40; // quinoa already tagged lunch/dinner; boost existing record
    if (isCottage) return 36;
    if (isWholeProtein) return 34;
    if (set !== "desi" && (id === "egg" || id === "egg-white")) return 28;
    // Mild demote of shakes/bars so they don't steal top-pick slots from whole foods
    if (id.startsWith("shake-") || f.cat === "supplement" || f.cat === "bar") return -12;
    return 0;
  }

  // Snack: keep shakes/bars usable but prefer yogurt/cottage slightly
  if (role === "snack") {
    if (isYogurt) return 20;
    if (isCottage) return 16;
    return 0;
  }
  return 0;
}

/** Combined meal-first + profile ranking. */
function relevanceScore(f, role) {
  const r = role || activeMealRole();
  return mealFitScore(f, r) + profileScore(f) + healthyProteinBoost(f, r);
}

/** Cap fish at 1 in top picks; prefer mixed categories. */
function pickDiverse(scored, n, searchingFish) {
  const out = [];
  const usedCats = new Set();
  let fishCount = 0;
  const tryAdd = (preferNewCat) => {
    for (const { f } of scored) {
      if (out.length >= n) break;
      if (out.find((x) => x.id === f.id)) continue;
      const isFish = f.cat === "fish";
      if (isFish && fishCount >= 1 && !searchingFish) continue;
      if (preferNewCat && usedCats.has(f.cat) && usedCats.size < n) continue;
      out.push(f);
      usedCats.add(f.cat);
      if (isFish) fishCount += 1;
    }
  };
  tryAdd(true);
  tryAdd(false);
  return out;
}

/* ---------- Browse categories (display grouping only; nutrient data untouched) ---------- */
const NUT_SEED_IDS = new Set([
  "peanut-butter", "peanuts", "almonds", "pumpkin-seeds", "hemp-seeds", "sunflower-seeds",
  "chia-seeds", "cashews", "pistachios", "flaxseed", "walnuts", "tahini", "sesame-seeds",
  "soybeans-roasted",
]);
const BROWSE_CATS = [
  { id: "all", emoji: "✨", label: "All" },
  { id: "popular", emoji: "⭐", label: "Popular picks" },
  { id: "custom", emoji: "🏷️", label: "Your foods" },
  { id: "meat", emoji: "🍗", label: "Poultry & Meat" },
  { id: "fish", emoji: "🐟", label: "Fish & Seafood" },
  { id: "dairy", emoji: "🥚", label: "Eggs & Dairy" },
  { id: "beans", emoji: "🫘", label: "Beans, Tofu & Dals" },
  { id: "nuts", emoji: "🥜", label: "Nuts & Seeds" },
  { id: "shakes", emoji: "🥤", label: "Shakes, Powders & Bars" },
  { id: "grains", emoji: "🌾", label: "Grains & Veggies" },
  { id: "restaurant", emoji: "🍽️", label: "Restaurant / Takeout" },
];

function browseGroup(f) {
  if (!f) return "grains";
  if (f.custom) return "custom";
  if (f.cat === "meat") return "meat";
  if (f.cat === "fish") return "fish";
  if (f.cat === "egg" || f.cat === "dairy") return "dairy";
  if (f.cat === "supplement" || f.cat === "bar" || f.id === "soy-isolate") return "shakes";
  if (f.cat === "restaurant") return "restaurant";
  if (NUT_SEED_IDS.has(f.id)) return "nuts";
  if (f.cat === "grain" || f.cat === "veg" || f.cat === "fruit" || f.id === "quinoa") return "grains";
  if (f.id === "samosa" || f.id === "pakora") return "grains";
  return "beans"; // remaining plant foods: beans, dals, tofu, tempeh, soy milk…
}

/** Dry / uncooked ingredients stay browsable but are kept out of Top picks. */
const DRY_INGREDIENT_IDS = new Set(["besan", "chana-dal-dry", "tvp-dry", "soy-isolate"]);
function isDryIngredient(f) {
  if (!f) return false;
  if (DRY_INGREDIENT_IDS.has(f.id)) return true;
  return /\bflour\b/i.test(f.name) || /\bdry\s*\(/i.test(f.serving);
}

function activeSetFoods() {
  return [...customFoods, ...CONTENT.foods.filter((f) => (f.sets || ["us"]).includes(state.foodSet))];
}

/** Curated everyday starter picks per diet (editorial display only; no nutrient values change). */
const POPULAR_IDS = {
  us: ["chicken-breast", "egg", "greek-yogurt", "cottage", "salmon", "tuna-canned", "turkey-breast", "egg-scrambled",
       "oats", "peanut-butter", "milk-2pct", "black-beans", "cheddar", "pasta", "pb-sandwich", "protein-shake-rtd"],
  veg: ["egg", "greek-yogurt", "cottage", "tofu-firm", "egg-scrambled", "lentils", "chickpeas", "black-beans",
        "paneer", "peanut-butter", "oats", "milk-2pct", "hummus", "tempeh", "grilled-cheese", "pb-sandwich"],
  desi: ["paneer", "dal", "moong", "toor", "lentils", "chickpeas", "kidney-beans", "greek-yogurt", "tofu-firm",
         "roti", "chana-masala", "rajma-masala", "dal-tadka", "matar-paneer", "palak-paneer", "besan-chilla"],
  desinv: ["chicken-breast", "egg", "tandoori-chicken", "chicken-tikka", "chicken-curry", "chicken-biryani", "lamb-keema",
           "egg-biryani", "masala-omelette", "dal", "paneer", "fish-curry", "salmon", "greek-yogurt", "roti", "goat-roasted"],
};
function popularFoods() {
  const ids = POPULAR_IDS[state.foodSet] || POPULAR_IDS.us;
  const byId = new Map(activeSetFoods().map((f) => [f.id, f]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}

function browseCatCounts() {
  const counts = { all: 0 };
  for (const f of activeSetFoods()) {
    counts.all += 1;
    const g = browseGroup(f);
    counts[g] = (counts[g] || 0) + 1;
  }
  counts.popular = popularFoods().length;
  return counts;
}

function mineralsOn() { return !!profile()?.show_minerals; }

const SORT_OPTIONS = [
  { id: "best", label: "Best for meal" },
  { id: "protein", label: "Most protein" },
  { id: "sodium", label: "Low sodium", mineral: true },
];

function effectiveSort() {
  const opt = SORT_OPTIONS.find((o) => o.id === state.sortBy);
  if (!opt || (opt.mineral && !mineralsOn())) return "best";
  return opt.id;
}

const SEARCH_SYNONYMS = {
  "moong": "moong dal mung", "toor": "toor dal arhar tuvar", "urad": "urad dal", "lentils": "dal masoor",
  "chana-dal-dry": "chana dal", "chickpeas": "chana chole kabuli", "kidney-beans": "rajma", "lobia": "lobia black eyed",
  "split-peas": "matar dal", "yogurt-whole": "dahi curd", "yogurt-lf": "dahi curd", "buttermilk": "chaas",
  "roti": "chapati chapathi phulka", "besan-chilla": "chilla cheela", "egg-bhurji": "bhurji anda", "egg-curry": "anda",
  "lamb-keema": "keema kheema mince", "chicken-keema": "keema kheema mince", "chicken-tikka": "tikka",
  "tandoori-chicken": "tandoori", "greek-yogurt": "dahi", "cottage": "cottage cheese",
  // Dec 28 2026 calorie-food expansion
  "hamburger-bun": "burger bun buns", "hot-dog-bun": "buns", "dinner-roll": "rolls", "kaiser-roll": "hard roll", "hoagie-roll": "sub roll submarine sandwich roll",
  "cereal-os": "cheerios o cereal", "cereal-os-honey-nut": "honey nut cheerios", "cereal-rice-crisp": "rice krispies crispy", "cream-of-wheat": "farina sooji rava", "granola-cereal": "granola",
  "french-fries": "fries chips", "salad-greens": "salad", "bell-pepper-green": "capsicum shimla mirch", "okra-cooked": "bhindi", "eggplant-cooked": "brinjal baingan",
  "vegetable-oil": "cooking oil", "ghee": "clarified butter", "half-and-half": "coffee cream", "ranch-dressing": "salad dressing", "sugar-white": "sugar", "jam": "jelly",
  "cola": "soda soft drink coke pepsi", "sweet-tea": "iced tea", "tea-milk": "chai", "masala-chai": "chai tea", "sports-drink": "gatorade",
  "buttery-crackers": "ritz", "milk-chocolate": "chocolate candy", "doughnut": "donut", "pav": "pav bread roll ladi pav", "medu-vada": "vada", "papad": "papadum", "vegetable-curry": "sabzi sabji",
  "millet-cooked": "bajra", "barfi": "burfi", "rice-pudding": "kheer", "dhokla": "khaman dhokra", "sev": "gathiya", "bajra-rotla": "bajra roti rotlo", "jowar-bhakri": "jowar roti",
  "sooji-halwa": "sheera halwa", "rasgulla": "rosogolla rasgola", "sabudana-khichdi": "sago", "vegetable-khichdi": "khichdi",
  // Dec 28 2026: ramen, rasam; upma is the existing USDA upma
  "ramen-instant": "ramen instant noodles instant noodle soup cup noodles", "ramen-bowl-vegetarian": "ramen vegetarian ramen",
  "ramen-bowl-chicken": "ramen chicken ramen", "rasam": "saaru chaaru rasam soup",
  "upma": "uppittu uppuma rava upma sooji upma",
  // Dec 28 2026: sausages (Dr D)
  "italian-sausage": "sausage link", "hot-dog-meat-poultry": "sausage hot dog hotdog frank frankfurter wiener",
  "hot-dog-chicken": "sausage hot dog hotdog frank frankfurter wiener link chicken sausage",
  "hot-dog-turkey": "sausage hot dog hotdog frank frankfurter wiener turkey sausage",
  "sausage-turkey-pork": "sausage breakfast sausage patty link", "pork-sausage-reduced-fat": "sausage pork sausage link patty",
  "beef-sausage-smoked": "sausage beef sausage kielbasa smoked sausage link",
  "hot-dog-meatless": "sausage hot dog hotdog frank frankfurter wiener veggie dog vegetarian hot dog meatless",
  // Dec 29 2026: Clif Bars, Clif Builder's and David bars (Dr D)
  "bar-clif-chocolate-chip": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-crunchy-pb": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-choc-brownie": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-coconut-choc-chip": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-blueberry-crisp": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-peanut-toffee-buzz": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-cool-mint-choc": "clif cliff clif bar cliff bar energy bar granola bar protein bar",
  "bar-clif-builders-mint": "clif cliff builders builder's clif builders protein bar",
  "bar-clif-builders-chocolate": "clif cliff builders builder's clif builders protein bar",
  "bar-clif-builders-choc-pb": "clif cliff builders builder's clif builders protein bar",
  "bar-clif-builders-vanilla-almond": "clif cliff builders builder's clif builders protein bar",
  "bar-david-choc-chip-cookie-dough": "david david bar david protein bar protein bar",
  "bar-david-fudge-brownie": "david david bar david protein bar protein bar",
  "bar-david-pb-choc-chunk": "david david bar david protein bar protein bar",
  "bar-david-salted-pb": "david david bar david protein bar protein bar",
  "bar-david-blueberry-pie": "david david bar david protein bar protein bar",
  "bar-david-cake-batter": "david david bar david protein bar protein bar",
  "bar-david-red-velvet": "david david bar david protein bar protein bar",
  "bar-david-cinnamon-roll": "david david bar david protein bar protein bar"
};
// Short complete food words that are prefixes of unrelated words: match the whole word only.
const EXACT_SEARCH_WORDS = new Set(["roti"]);
function searchMatches(f, q) {
  const hay = (f.name + " " + f.serving + " " + f.cat + " " + shopName(f) + " " + (SEARCH_SYNONYMS[f.id] || "")).toLowerCase();
  // Match from the start of a word only ("egg" must not match "veggie", "oat" must not match "goat").
  const words = hay.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return q.split(/\s+/).filter(Boolean).every((w) => {
    const parts = w.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if (!parts.length) return hay.includes(w);
    return parts.every((part) => EXACT_SEARCH_WORDS.has(part)
      ? words.some((hw) => hw === part)            // "roti" must not match "rotisserie"
      : words.some((hw) => hw.startsWith(part)));
  });
}

/** Foods matching the active set + search (category applied separately). */
function searchedFoods() {
  const q = state.query.trim().toLowerCase();
  let list = activeSetFoods();
  if (q) list = list.filter((f) => searchMatches(f, q));
  return list;
}

function filteredFoods() {
  const role = activeMealRole();
  const counts = browseCatCounts();
  let cat = state.browseCat || "all";
  if (cat !== "all" && !counts[cat]) cat = "all";
  let list = searchedFoods();
  if (cat === "popular") {
    const popIds = new Set(popularFoods().map((f) => f.id));
    list = list.filter((f) => popIds.has(f.id));
  } else if (cat !== "all") list = list.filter((f) => browseGroup(f) === cat);
  const sort = effectiveSort();
  const byName = (a, b) => a.name.localeCompare(b.name);
  if (cat === "popular" && sort === "best" && !state.query.trim()) {
    const order = popularFoods().map((f) => f.id);
    list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    return list;
  }
  if (sort === "protein") list.sort((a, b) => b.protein - a.protein || byName(a, b));
  else if (sort === "sodium") list.sort((a, b) => (a.sodium ?? Infinity) - (b.sodium ?? Infinity) || b.protein - a.protein);
  else list.sort((a, b) => relevanceScore(b, role) - relevanceScore(a, role) || byName(a, b));
  return list;
}

function plannedServings(id) {
  let n = 0;
  for (const item of state.plan) if (item.id === id) n += item.servings;
  return Math.round(n * 10) / 10;
}

function markAdded(id) {
  state.lastAdded = id;
  clearTimeout(markAdded._t);
  markAdded._t = setTimeout(() => { state.lastAdded = null; render(); }, 900);
}

// Dec 28 2026: Dr D approved this wording with the calorie-food expansion.
const ESTIMATED_VALUES_DISCLAIMER = "Estimated nutrition values: Where a food had no matching USDA record, its calorie, protein, and sodium values were estimated to the best of our ability from typical recipes and USDA ingredient data. Your actual food may be prepared differently (for example, with more or less oil, ghee, sugar, or salt), so the values you eat may differ from these estimates. This app is for general education and is not a substitute for advice from your doctor or dietitian.";

function shortDisclaimer() {
  return "Education only — not medical advice. Follow your clinician or dietitian.";
}

/** Grocery-facing short name for shopping links and the grocery list. Does not change nutrient values.
 *  Every catalog food has an explicit clean grocery name; the fallback only tidies unknown ids. */
const SHOP_NAMES = {
  // Dec 28 2026: ramen, rasam
  "ramen-instant": "instant ramen noodles", "ramen-bowl-vegetarian": "vegetarian ramen bowl", "ramen-bowl-chicken": "chicken ramen bowl", "rasam": "rasam",
  "hot-dog-meat-poultry": "hot dogs", "hot-dog-chicken": "chicken hot dogs", "hot-dog-turkey": "turkey hot dogs",
  "sausage-turkey-pork": "turkey breakfast sausage", "pork-sausage-reduced-fat": "pork sausage", "beef-sausage-smoked": "beef sausage", "hot-dog-meatless": "veggie hot dogs",
  // Dec 28 2026 calorie-food expansion
  "hamburger-bun": "hamburger buns",
  "hot-dog-bun": "hot dog buns",
  "dinner-roll": "dinner rolls",
  "kaiser-roll": "kaiser rolls",
  "hoagie-roll": "hoagie rolls",
  "croissant": "croissants",
  "biscuit": "biscuits",
  "cornbread": "cornbread",
  "garlic-bread": "garlic bread",
  "muffin": "muffins",
  "corn-flakes": "corn flakes cereal",
  "cereal-os": "Os cereal",
  "cereal-os-honey-nut": "honey nut Os cereal",
  "bran-flakes": "bran flakes cereal",
  "shredded-wheat": "shredded wheat cereal",
  "cereal-rice-crisp": "rice crisp cereal",
  "granola-cereal": "granola cereal",
  "grits": "grits",
  "cream-of-wheat": "cream of wheat",
  "sweet-potato-baked": "sweet potatoes",
  "corn-cooked": "corn",
  "carrots-cooked": "carrots",
  "potato-baked": "potatoes",
  "mashed-potatoes": "potatoes",
  "french-fries": "french fries",
  "hash-browns": "hash browns",
  "beets-cooked": "beets",
  "salad-greens": "mixed salad greens",
  "lettuce": "lettuce",
  "tomato": "tomatoes",
  "cucumber": "cucumbers",
  "onion": "onions",
  "cabbage": "cabbage",
  "cauliflower-cooked": "cauliflower",
  "green-beans-cooked": "green beans",
  "bell-pepper-green": "green bell peppers",
  "celery": "celery",
  "eggplant-cooked": "eggplant",
  "okra-cooked": "okra",
  "coleslaw": "coleslaw",
  "orange": "oranges",
  "grapes": "grapes",
  "strawberries": "strawberries",
  "blueberries": "blueberries",
  "mango": "mangoes",
  "watermelon": "watermelon",
  "cantaloupe": "cantaloupe",
  "pear": "pears",
  "peach": "peaches",
  "pineapple": "pineapple",
  "raisins": "raisins",
  "guava": "guavas",
  "vegetable-oil": "vegetable oil",
  "olive-oil": "olive oil",
  "canola-oil": "canola oil",
  "ghee": "ghee",
  "butter": "butter",
  "margarine": "margarine",
  "mayonnaise": "mayonnaise",
  "cream-cheese": "cream cheese",
  "sour-cream": "sour cream",
  "ranch-dressing": "ranch dressing",
  "half-and-half": "half and half",
  "sugar-white": "sugar",
  "sugar-brown": "brown sugar",
  "honey": "honey",
  "jam": "jam",
  "pancake-syrup": "pancake syrup",
  "ketchup": "ketchup",
  "orange-juice": "orange juice",
  "apple-juice": "apple juice",
  "cola": "cola",
  "sweet-tea": "sweet tea",
  "lemonade": "lemonade",
  "sports-drink": "sports drink",
  "tea-milk": "tea",
  "coffee-black": "coffee",
  "chocolate-milk-whole": "whole chocolate milk",
  "potato-chips": "potato chips",
  "tortilla-chips": "tortilla chips",
  "saltines": "saltine crackers",
  "buttery-crackers": "buttery crackers",
  "cookie-choc-chip": "chocolate chip cookies",
  "cookies-assorted": "cookies",
  "ice-cream-vanilla": "vanilla ice cream",
  "milk-chocolate": "milk chocolate",
  "popcorn": "popcorn",
  "pretzels": "pretzels",
  "doughnut": "doughnuts",
  "chocolate-cake": "chocolate cake",
  "apple-pie": "apple pie",
  "cinnamon-roll": "cinnamon rolls",
  "pav": "pav",
  "medu-vada": "medu vada",
  "papad": "papad",
  "vegetable-curry": "mixed vegetables",
  "millet-cooked": "millet",
  "barfi": "barfi",
  "ladoo": "ladoo",
  "firni": "firni",
  "rice-pudding": "rice pudding",
  "masala-chai": "tea and milk",
  "dhokla": "dhokla",
  "thepla": "thepla",
  "khakhra": "khakhra",
  "handvo": "handvo",
  "khandvi": "khandvi",
  "fafda": "fafda",
  "sev": "sev",
  "poha": "poha",
  "sabudana-khichdi": "sabudana",
  "vegetable-khichdi": "rice and moong dal",
  "bhakri": "bhakri",
  "bajra-rotla": "bajra flour",
  "jowar-bhakri": "jowar flour",
  "aloo-paratha": "aloo paratha",
  "pav-bhaji": "pav bhaji",
  "vada-pav": "vada pav",
  "kachori": "kachori",
  "uttapam": "uttapam",
  "gulab-jamun": "gulab jamun",
  "jalebi": "jalebi",
  "sooji-halwa": "sooji",
  "kheer": "kheer",
  "shrikhand": "shrikhand",
  "rasgulla": "rasgulla",
  "chicken-breast": "chicken breast",
  "chicken-thigh": "chicken thighs",
  "turkey-breast": "turkey breast",
  "ground-beef-90": "90% lean ground beef",
  "sirloin": "sirloin steak",
  "pork-loin": "pork loin chops",
  "pork-tenderloin": "pork tenderloin",
  "ham-deli": "sliced deli ham",
  "salmon": "salmon fillet",
  "cod": "cod fillet",
  "tuna-canned": "canned light tuna in water",
  "shrimp": "shrimp",
  "tilapia": "tilapia",
  "catfish": "catfish",
  "trout": "rainbow trout",
  "tuna-fresh": "tuna steak",
  "sardines-oil": "canned sardines in oil",
  "pollock": "Alaska pollock",
  "halibut": "halibut",
  "mahi": "mahi-mahi",
  "egg": "eggs",
  "egg-white": "egg whites",
  "greek-yogurt": "plain nonfat Greek yogurt",
  "greek-yogurt-lowfat": "plain lowfat Greek yogurt",
  "greek-yogurt-whole": "plain whole milk Greek yogurt",
  "yogurt-lf": "plain low fat yogurt",
  "yogurt-whole": "plain whole milk yogurt",
  "cottage": "2% cottage cheese",
  "cottage-1pct": "1% cottage cheese",
  "cheddar": "cheddar cheese",
  "mozzarella": "part-skim mozzarella cheese",
  "milk-2pct": "2% milk",
  "buttermilk": "buttermilk",
  "paneer": "paneer",
  "tofu-firm": "firm tofu",
  "tempeh": "tempeh",
  "edamame": "frozen edamame",
  "black-beans": "black beans",
  "lentils": "lentils",
  "chickpeas": "chickpeas",
  "kidney-beans": "kidney beans",
  "moong": "moong dal",
  "moong-sprouts": "moong sprouts",
  "toor": "toor dal",
  "lobia": "black-eyed peas",
  "urad": "urad dal",
  "peanut-butter": "peanut butter",
  "peanuts": "dry roasted peanuts",
  "almonds": "almonds",
  "quinoa": "quinoa",
  "soymilk": "soy milk",
  "soy-isolate": "soy protein isolate",
  "oats": "oatmeal",
  "ww-bread": "whole wheat bread",
  "rice": "white rice",
  "potato": "potatoes",
  "broccoli": "broccoli",
  "spinach": "spinach",
  "avocado": "avocado",
  "banana": "banana",
  "apple": "apples",
  "idli": "idli mix",
  "dosa-plain": "dosa mix",
  "mcdonalds-burger": "hamburger",
  "cheeseburger-ff": "cheeseburger",
  "grilled-chicken-sandwich": "grilled chicken sandwich",
  "fried-fish-sandwich": "fried fish sandwich",
  "egg-meat-cheese-sandwich": "egg sandwich",
  "cheese-pizza": "cheese pizza",
  "burrito-beans-cheese": "bean and cheese burrito",
  "taco-beef-cheese": "beef and cheese taco",
  "pad-thai-chicken": "chicken pad thai",
  "beef-veg-stirfry": "beef and vegetable stir fry",
  "california-roll": "California sushi roll",
  "protein-shake-rtd": "protein shake",
  "shake-premier-chocolate": "Premier Protein chocolate shake",
  "shake-premier-vanilla": "Premier Protein vanilla shake",
  "shake-orgain-chocolate": "Orgain chocolate protein shake",
  "shake-orgain-plant-vanilla": "Orgain plant protein shake vanilla",
  "shake-on-vanilla": "Optimum Nutrition Gold Standard protein shake",
  "shake-ensure-max-chocolate": "Ensure Max Protein shake",
  "mushrooms-white": "white mushrooms",
  "mushrooms-portabella": "portabella mushrooms",
  "mushrooms-shiitake": "shiitake mushrooms",
  "mushrooms-oyster": "oyster mushrooms",
  "mushrooms-crimini": "crimini mushrooms",
  "chicken-drumstick": "chicken drumsticks",
  "chicken-wing": "chicken wings",
  "chicken-dark": "chicken dark meat",
  "chicken-rotisserie-breast": "rotisserie chicken breast",
  "ground-turkey": "ground turkey",
  "turkey-deli": "sliced deli turkey breast",
  "duck-roast": "duck",
  "ground-beef-93": "93% lean ground beef",
  "ground-beef-95": "95% lean ground beef",
  "beef-tenderloin": "beef tenderloin steak",
  "pot-roast": "beef pot roast",
  "lamb-leg": "leg of lamb",
  "ground-pork": "ground pork",
  "ham-roast": "ham",
  "egg-scrambled": "eggs",
  "egg-fried": "eggs",
  "egg-omelet": "eggs",
  "egg-substitute": "liquid egg substitute",
  "cottage-nonfat": "nonfat cottage cheese",
  "cottage-creamed": "creamed cottage cheese",
  "ricotta-skim": "part-skim ricotta cheese",
  "ricotta-whole": "whole milk ricotta cheese",
  "swiss": "Swiss cheese",
  "feta": "feta cheese",
  "parmesan": "grated Parmesan cheese",
  "provolone": "provolone cheese",
  "goat-cheese": "goat cheese",
  "mozzarella-whole": "whole milk mozzarella cheese",
  "milk-skim": "skim milk",
  "milk-whole": "whole milk",
  "yogurt-skim": "plain nonfat yogurt",
  "tuna-oil": "canned light tuna in oil",
  "mackerel": "mackerel",
  "anchovies": "canned anchovies",
  "striped-bass": "striped bass",
  "snapper": "snapper",
  "swordfish": "swordfish",
  "haddock": "haddock",
  "grouper": "grouper",
  "perch": "perch",
  "flounder": "flounder",
  "crab": "crab",
  "lobster": "lobster",
  "scallops": "scallops",
  "clams": "clams",
  "tofu-soft": "soft tofu",
  "tofu-extra-firm": "extra firm tofu",
  "natto": "natto",
  "navy-beans": "navy beans",
  "pinto-beans": "pinto beans",
  "great-northern": "great northern beans",
  "white-beans": "white beans",
  "lima-beans": "lima beans",
  "split-peas": "split peas",
  "green-soybeans": "green soybeans",
  "pumpkin-seeds": "pumpkin seeds",
  "hemp-seeds": "hemp seeds",
  "sunflower-seeds": "sunflower seeds",
  "chia-seeds": "chia seeds",
  "cashews": "cashews",
  "pistachios": "pistachios",
  "hummus": "hummus",
  "brown-rice": "brown rice",
  "dal": "dal lentils",
  "sambar": "sambar",
  "naan": "naan bread",
  "paratha": "paratha",
  "palak-paneer": "palak paneer",
  "veggie-burger": "veggie burger patties",
  "falafel": "falafel",
  "shake-fairlife-chocolate": "fairlife Core Power chocolate protein shake",
  "shake-fairlife-vanilla": "fairlife vanilla protein shake",
  "chicken-breast-grilled": "chicken breast",
  "chicken-rotisserie-thigh": "rotisserie chicken thighs",
  "turkey-deli-low-salt": "low sodium deli turkey breast",
  "bison-ground": "ground bison",
  "salmon-wild": "wild salmon",
  "salmon-canned": "canned salmon",
  "cod-pacific": "Pacific cod",
  "tuna-white-canned": "canned albacore tuna in water",
  "tuna-light-no-salt": "canned light tuna in water no salt added",
  "sea-bass": "sea bass",
  "rockfish": "rockfish",
  "orange-roughy": "orange roughy",
  "mussels": "mussels",
  "spiny-lobster": "lobster",
  "egg-poached": "eggs",
  "egg-white-liquid": "liquid egg whites",
  "kefir-plain": "plain kefir",
  "milk-1pct": "1% milk",
  "milk-fairlife": "fairlife 2% milk",
  "string-cheese": "string cheese",
  "mozzarella-low-moisture": "part-skim mozzarella cheese",
  "cheddar-reduced-fat": "reduced fat cheddar cheese",
  "cottage-no-salt": "1% cottage cheese no salt added",
  "besan": "besan chickpea flour",
  "chana-dal-dry": "chana dal",
  "chickpeas-canned-rinsed": "canned chickpeas",
  "kidney-beans-canned-rinsed": "canned kidney beans",
  "roasted-chickpeas": "roasted chickpeas",
  "green-peas": "green peas",
  "fava-beans": "fava beans",
  "moth-beans": "moth beans",
  "adzuki-beans": "adzuki beans",
  "lupins": "lupini beans",
  "soybeans-boiled": "soybeans",
  "soybeans-roasted": "roasted soybeans",
  "tofu-silken-extra-firm": "silken tofu",
  "tofu-hard": "hard tofu",
  "baked-beans": "baked beans",
  "tvp-dry": "soya chunks",
  "lentil-curry": "lentils",
  "flaxseed": "ground flaxseed",
  "walnuts": "walnuts",
  "tahini": "tahini",
  "sesame-seeds": "sesame seeds",
  "ezekiel-bread": "Ezekiel bread",
  "ezekiel-bread-low-sodium": "Ezekiel low sodium bread",
  "sprouted-wheat-bread": "sprouted wheat bread",
  "roti": "roti",
  "dosa-masala": "dosa mix",
  "samosa": "samosa",
  "pakora": "pakora",
  "powder-whey": "whey protein powder",
  "powder-whey-isolate": "whey protein isolate powder",
  "powder-soy": "soy protein powder",
  "powder-quest-pb": "Quest peanut butter protein powder",
  "powder-isopure": "Isopure whey protein isolate powder",
  "powder-casein": "casein protein powder",
  "powder-gol-plant": "Garden of Life plant protein powder",
  "powder-orgain-plant": "Orgain plant protein powder",
  "powder-ascent-vanilla": "Ascent whey protein powder",
  "powder-on-gold-vanilla": "Optimum Nutrition Gold Standard whey protein powder",
  "seitan-sweet-earth": "seitan",
  "powder-pea-now": "pea protein powder",
  "skyr-siggis-plain": "Siggi's plain skyr",
  "skyr-siggis-vanilla": "Siggi's vanilla skyr",
};
function shopName(f) {
  if (!f) return "";
  if (SHOP_NAMES[f.id]) return SHOP_NAMES[f.id];
  if (f.id.startsWith("shake-")) {
    return f.name.replace(/\s*\(\s*\d+(?:\.\d+)?\s*g\s*\)/gi, "").replace(/\s*shake.*$/i, " protein shake").replace(/,/g, "").replace(/\bprotein\s+protein\b/gi, "protein").replace(/\s+/g, " ").trim();
  }
  if (f.id.startsWith("bar-")) {
    return f.name.replace(/\s*\(.*?\)\s*/g, " ").replace(/,/g, "").replace(/\s+/g, " ").trim() + (/\bbar\b/i.test(f.name) ? "" : " bar");
  }
  let n = f.name;
  n = n.replace(/\s*\([^)]*(USDA|FNDDS)[^)]*\)/gi, "");
  n = n.replace(/,?\s*\b(dry[- ]roasted|roasted|cooked|boiled|grilled|baked|broiled|braised|steamed|dry heat|moist heat|meat only|skinless|no salt added|no salt|part-skim|low fat|lowfat|nonfat|fat free|drained|in skin,? flesh only|in water|flesh only)\b/gi, " ");
  n = n.replace(/\s*,\s*/g, " ").replace(/\s*-\s*(?=\s|$)/g, " ");
  n = n.replace(/\s+/g, " ").trim();
  return n || f.name;
}

/** Skip restaurant / fast-food plate items that are not grocery buys. */
function isGroceryItem(f) {
  if (!f) return false;
  if (f.cat === "restaurant") return false;
  const blob = `${f.id} ${f.name}`.toLowerCase();
  if (/(mcdonald|wendy|burger king|chick-fil|subway|chipotle|fast food|restaurant,|pad thai|sushi roll|hard taco)/.test(blob)) return false;
  if (/^(cheeseburger|burrito|taco|pizza)\b/.test(blob)) return false;
  return true;
}

const STORES = [
  { id: "amazon", label: "Amazon", url: (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q) },
  { id: "costco", label: "Costco", url: (q) => "https://www.costco.com/CatalogSearch?keyword=" + encodeURIComponent(q) },
  { id: "walmart", label: "Walmart", url: (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q) },
  { id: "instacart", label: "Instacart", url: (q) => "https://www.instacart.com/store/s?k=" + encodeURIComponent(q) },
];

function storeById(id) { return STORES.find((x) => x.id === id) || STORES[0]; }
function amazonSearchUrl(q) { return STORES[0].url(q); }
function costcoSearchUrl(q) { return STORES[1].url(q); }

const AISLES = [
  { id: "meat", emoji: "🍗", label: "Meat & Seafood" },
  { id: "dairy", emoji: "🥚", label: "Eggs & Dairy" },
  { id: "pantry", emoji: "🫘", label: "Beans, Nuts & Pantry" },
  { id: "produce", emoji: "🌾", label: "Produce & Grains" },
  { id: "shakes", emoji: "🥤", label: "Shakes & Bars" },
];
function aisleOf(f) {
  const g = browseGroup(f);
  if (g === "meat" || g === "fish") return "meat";
  if (g === "dairy") return "dairy";
  if (g === "beans" || g === "nuts" || g === "custom") return "pantry";
  if (g === "shakes") return "shakes";
  return "produce";
}

function shoppingListItems() {
  const map = new Map();
  for (const item of state.plan) {
    const f = foodById(item.id);
    if (!isGroceryItem(f)) continue;
    const name = shopName(f);
    const key = name.toLowerCase();
    const prev = map.get(key);
    const servings = item.servings;
    if (prev) {
      prev.servings = Math.round((prev.servings + servings) * 10) / 10;
    } else {
      map.set(key, {
        key,
        name,
        servings,
        servingLabel: f.serving,
        emoji: f.emoji,
        id: f.id,
        aisle: aisleOf(f),
      });
    }
  }
  return [...map.values()];
}

/* "Already have at home" checks — kept on this device, reset each new day. */
const HAVE_KEY = "protein-planner-grocery-have";
const PREF_STORE_KEY = "protein-planner-pref-store";
function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function loadHave() {
  try {
    const o = JSON.parse(localStorage.getItem(HAVE_KEY) || "null");
    if (o && o.date === todayKey() && Array.isArray(o.keys)) return new Set(o.keys);
  } catch (_) {}
  return new Set();
}
function saveHave(set) {
  try { localStorage.setItem(HAVE_KEY, JSON.stringify({ date: todayKey(), keys: [...set] })); } catch (_) {}
}
function prefStore() {
  try {
    const v = localStorage.getItem(PREF_STORE_KEY);
    if (v === "all" || STORES.some((x) => x.id === v)) return v;
  } catch (_) {}
  return "all";
}
function setPrefStore(v) {
  try { localStorage.setItem(PREF_STORE_KEY, v); } catch (_) {}
}

function groceryToBuy() {
  const have = loadHave();
  return shoppingListItems().filter((it) => !have.has(it.key));
}

function servingText(n) { return n === 1 ? "1 serving" : n + " servings"; }

function buildShoppingListText() {
  const all = shoppingListItems();
  if (!all.length) return "Grocery list: (no grocery items on today's plan yet)";
  const items = groceryToBuy();
  if (!items.length) return "Grocery list: everything on today's plan is already at home.";
  const lines = ["Grocery list (from today's Protein Planner):"];
  for (const a of AISLES) {
    const rows = items.filter((it) => it.aisle === a.id);
    if (!rows.length) continue;
    lines.push("");
    lines.push(a.label + ":");
    for (const it of rows) lines.push("☐ " + it.name + " — " + servingText(it.servings) + " (" + it.servingLabel + ")");
  }
  lines.push("");
  lines.push("Protein Planner adds no tracking. Tapping a store link opens that store's search (Amazon, Costco, Walmart, or Instacart) in your browser, and that store's own privacy policy applies.");
  return lines.join("\n");
}

async function shareGroceryList() {
  const text = buildShoppingListText();
  if (canNativeShare()) {
    try {
      await navigator.share({ title: "Protein Planner grocery list", text });
      flash("Shared.");
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  try {
    window.location.href = "sms:?&body=" + encodeURIComponent(text);
  } catch (_) {
    await copyText(text, "Grocery list copied.");
  }
}

function buildPlanText({ includeShop = true } = {}) {
  const p = profile();
  const t = totals();
  const target = dailyTarget();
  const showM = !!(p && p.show_minerals);
  const lines = [];
  lines.push("Protein Planner" + (DRAFT ? " (DRAFT)" : ""));
  lines.push("Education only — not medical advice. Follow your clinician or dietitian. Values may still be under review.");
  lines.push(ESTIMATED_VALUES_DISCLAIMER);
  lines.push("");
  lines.push(`Profile: ${p ? p.label : "—"}`);
  if (state.weightKg) {
    const lb = Math.round(kgToLb(state.weightKg));
    lines.push(`Weight: ${lb} lb (${Math.round(state.weightKg * 10) / 10} kg)`);
  }
  lines.push(`Daily protein target: ${target != null ? target + "g" : "—"}`);
  lines.push("");
  for (let i = 0; i < state.mealSlots; i++) {
    const items = state.plan.filter((x) => (x.meal ?? 0) === i);
    lines.push(`${mealLabel(i)}:`);
    if (!items.length) {
      lines.push("  (nothing added)");
      continue;
    }
    for (const item of items) {
      const f = foodById(item.id);
      if (!f) continue;
      const prot = Math.round(f.protein * item.servings * 10) / 10;
      let row = `  • ${f.name}${customTextLabel(f)}${highSodiumText(f)}${mayIncludeSaltText(f)} — ${item.servings}× ${f.serving} · ${prot}g protein`;
      if (showM) {
        if (f.sodium != null) row += ` · Na ${Math.round(f.sodium * item.servings)} mg`;
      }
      lines.push(row);
    }
  }
  lines.push("");
  lines.push(`Day total: ${t.protein}g protein` + (target != null ? ` of ${target}g target` : ""));
  if (showM) {
    lines.push(`Sodium: ${t.sodium} mg`);
  }
  if (includeShop) {
    lines.push("");
    lines.push(buildShoppingListText());
  }
  return lines.join("\n");
}

function canNativeShare() {
  return typeof navigator !== "undefined" && typeof navigator.share === "function";
}

async function copyText(text, okMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      flash(okMsg || "Copied.");
      return true;
    }
  } catch (_) { /* fall through */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (ok) { flash(okMsg || "Copied."); return true; }
  } catch (_) {}
  flash("Copy failed — long-press to select text.");
  return false;
}

async function nativeSharePlan() {
  const text = buildPlanText();
  try {
    await navigator.share({ title: "Protein Planner — today's plan", text });
    flash("Shared.");
    return true;
  } catch (err) {
    if (err && err.name === "AbortError") return false;
    flash("Share unavailable — try Email, Text, or Copy.");
    return false;
  }
}

function emailPlan() {
  const text = buildPlanText();
  const subject = encodeURIComponent("My Protein Planner day");
  const body = encodeURIComponent(text);
  window.location.href = `mailto:?subject=${subject}&body=${body}`;
}

function textPlan() {
  const text = buildPlanText();
  // sms: body support varies; still useful on many phones
  window.location.href = `sms:?&body=${encodeURIComponent(text)}`;
}

function openExternal(url) {
  try {
    window.open(url, "_blank", "noopener,noreferrer");
  } catch (_) {
    window.location.href = url;
  }
}

function closeSheet() { state.sheet = null; render(); }

function shareActionsRow() {
  const hasPlan = state.plan.length > 0;
  return el("div", { class: "shareActions", id: "shareActions" },
    el("button", {
      class: "btn btnPrimary btnBlock", type: "button", id: "sharePlanBtn",
      disabled: !hasPlan,
      onclick: () => { state.sheet = "share"; render(); },
      text: "Share plan"
    }),
    el("button", {
      class: "btn btnGhost btnBlock", type: "button", id: "shopListBtn",
      disabled: !hasPlan,
      onclick: () => { state.sheet = "shop"; render(); },
      text: "🛒 Shop today's list"
    })
  );
}

function renderShareSheet() {
  const text = buildPlanText();
  return el("div", { class: "sheetScrim", id: "shareSheet", role: "dialog", "aria-label": "Share plan",
      onclick: (e) => { if (e.target === e.currentTarget) closeSheet(); } },
    el("div", { class: "sheet" },
      el("div", { class: "sheetHandle", "aria-hidden": "true" }),
      el("div", { class: "row between" },
        el("h2", { text: "Share plan" }),
        el("button", { class: "linkish", type: "button", id: "closeShareBtn", onclick: closeSheet, text: "Close" })
      ),
      el("p", { class: "muted tiny", text: "Sends from your phone only. Nothing is uploaded — no account, no tracking." }),
      canNativeShare()
        ? el("button", {
            class: "btn btnPrimary btnBlock", type: "button", id: "nativeShareBtn",
            onclick: () => nativeSharePlan(),
            text: "Share… (Messages, Mail, and more)"
          })
        : null,
      el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "emailPlanBtn",
        onclick: emailPlan, text: "Email"
      }),
      el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "textPlanBtn",
        onclick: textPlan, text: "Text / SMS"
      }),
      el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "copyPlanBtn",
        onclick: () => copyText(text, "Plan copied."),
        text: "Copy plan"
      }),
      el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "fromShareToShopBtn",
        onclick: () => { state.sheet = "shop"; render(); },
        text: "🛒 Shop today's list"
      }),
      el("pre", { class: "sharePreview", id: "sharePreview", text })
    )
  );
}

function storeLink(store, q, cls, label, id) {
  return el("a", {
    class: cls, href: store.url(q), target: "_blank", rel: "noopener noreferrer",
    id: id || null, "aria-label": "Search " + store.label + " for " + q,
  }, label);
}

function renderShopSheet() {
  const items = shoppingListItems();
  const have = loadHave();
  const pref = prefStore();
  const toBuy = items.filter((it) => !have.has(it.key)).length;
  const listText = buildShoppingListText();

  const storePicker = el("div", { class: "storePicker", id: "storePicker" },
    el("div", { class: "storePickerLabel", text: "Shop with" }),
    el("div", { class: "storePills", role: "radiogroup", "aria-label": "Preferred store" },
      el("button", {
        type: "button", role: "radio", "aria-checked": pref === "all" ? "true" : "false",
        class: "storePill" + (pref === "all" ? " on" : ""), id: "store-all",
        onclick: () => { setPrefStore("all"); render(); }, text: "All stores"
      }),
      ...STORES.map((st) => el("button", {
        type: "button", role: "radio", "aria-checked": pref === st.id ? "true" : "false",
        class: "storePill store-" + st.id + (pref === st.id ? " on" : ""), id: "store-" + st.id,
        onclick: () => { setPrefStore(st.id); render(); }, text: st.label
      }))
    )
  );

  const list = el("div", { class: "shopList", id: "shopList" });
  if (!items.length) {
    list.append(el("p", { class: "muted", text: "Add grocery foods to today's plan first. Restaurant / fast-food picks are left off this list." }));
  } else {
    let i = 0;
    for (const a of AISLES) {
      const rows = items.filter((it) => it.aisle === a.id);
      if (!rows.length) continue;
      const group = el("div", { class: "aisleGroup", id: "aisle-" + a.id },
        el("div", { class: "aisleHead" },
          el("span", { text: (a.id === "dairy" && !activeSetFoods().some((f) => f.cat === "egg") ? "🥛 Dairy" : a.emoji + " " + a.label) }),
          el("span", { class: "aisleCount", text: String(rows.length) })
        )
      );
      for (const it of rows) {
        const checked = have.has(it.key);
        const idx = i++;
        const links = el("div", { class: "shopLinks" + (pref !== "all" ? " pref" : "") });
        if (!checked) {
          if (pref !== "all") {
            const st = storeById(pref);
            links.append(storeLink(st, it.name, "shopLink prefLink store-" + st.id, "Shop on " + st.label + " ↗", "shop-" + st.id + "-" + idx));
          } else {
            for (const st of STORES) {
              links.append(storeLink(st, it.name, "shopLink mini store-" + st.id, st.label, st.id + "-" + idx));
            }
          }
        }
        const cb = el("input", {
          type: "checkbox", class: "haveBox", id: "have-" + idx,
          "aria-label": "Already have " + it.name + " at home",
          onchange: (e) => {
            const set = loadHave();
            if (e.target.checked) set.add(it.key); else set.delete(it.key);
            saveHave(set);
            render();
          }
        });
        if (checked) cb.checked = true;
        group.append(
          el("div", { class: "shopItem" + (checked ? " have" : ""), id: "shop-item-" + idx },
            el("label", { class: "haveLabel", for: "have-" + idx }, cb),
            el("div", { class: "emoji", text: it.emoji }),
            el("div", { class: "shopBody" },
              el("div", { class: "name", text: it.name }),
              el("div", { class: "meta" },
                el("span", { class: "servBadge", text: "×" + it.servings + (it.servings === 1 ? " serving" : " servings") })
              ),
              el("div", { class: "meta shopServing", text: it.servingLabel }),
              checked ? el("div", { class: "haveNote", text: "Already have at home" }) : null
            ),
            checked ? null : links
          )
        );
      }
      list.append(group);
    }
  }

  return el("div", { class: "sheetScrim", id: "shopSheet", role: "dialog", "aria-modal": "true", "aria-label": "Shop today's list",
      onclick: (e) => { if (e.target === e.currentTarget) closeSheet(); } },
    el("div", { class: "sheet shopSheet" },
      el("div", { class: "sheetHandle", "aria-hidden": "true" }),
      el("div", { class: "row between" },
        el("h2", { text: "🛒 Shop today's list" }),
        el("button", { class: "linkish", type: "button", id: "closeShopBtn", onclick: closeSheet, text: "Close" })
      ),
      items.length ? el("p", { class: "shopSummary", id: "shopSummary",
        text: toBuy + " to buy" + (items.length - toBuy ? " · " + (items.length - toBuy) + " already at home" : "") + " · tick what you already have" }) : null,
      items.length ? storePicker : null,
      list,
      el("p", { class: "muted tiny shopNote", text: "Protein Planner adds no tracking. Tapping a store link opens that store's search (Amazon, Costco, Walmart, or Instacart) in your browser, and that store's own privacy policy applies." }),
      el("div", { class: "shareActions two" },
        el("button", {
          class: "btn btnPrimary btnBlock", type: "button", id: "copyShopBtn",
          disabled: !items.length,
          onclick: () => copyText(listText, "Grocery list copied."),
          text: "Copy grocery list"
        }),
        el("button", {
          class: "btn btnGhost btnBlock", type: "button", id: "shareShopBtn",
          disabled: !items.length,
          onclick: () => shareGroceryList(),
          text: "Text / Share grocery list"
        })
      ),
      el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "fromShopToShareBtn",
        onclick: () => { state.sheet = "share"; render(); },
        text: "Share full plan"
      })
    )
  );
}

function renderQuickShopSheet() {
  const f = foodById(state.shopFoodId);
  if (!f) return null;
  const q = shopName(f);
  const showM = mineralsOn();
  return el("div", { class: "sheetScrim", id: "quickShopSheet", role: "dialog", "aria-modal": "true", "aria-label": "Shop for " + f.name,
      onclick: (e) => { if (e.target === e.currentTarget) closeSheet(); } },
    el("div", { class: "sheet quickSheet" },
      el("div", { class: "sheetHandle", "aria-hidden": "true" }),
      el("div", { class: "row between" },
        el("h2", { text: "🛒 Shop for this" }),
        el("button", { class: "linkish", type: "button", id: "closeQuickShopBtn", onclick: closeSheet, text: "Close" })
      ),
      el("div", { class: "quickItem" },
        el("div", { class: "emoji", text: f.emoji }),
        el("div", { class: "foodBody" },
          el("div", { class: "name", text: f.name }),
          el("div", { class: "meta" }, "Search: ", el("b", { text: q })),
          el("div", { class: "meta", text: f.serving + " · " + f.protein + "g protein" }),
          showM ? mineralChips(f.sodium, true) : null
        )
      ),
      el("div", { class: "quickStores", id: "quickStores" },
        ...STORES.map((st) => storeLink(st, q, "quickStore store-" + st.id + (prefStore() === st.id ? " pref" : ""), null, "quick-" + st.id))
          .map((a, k) => { a.append(el("span", { text: STORES[k].label }), el("span", { class: "ext", text: "Search ↗" })); return a; })
      ),
      el("p", { class: "muted tiny shopNote", text: "Protein Planner adds no tracking. Tapping a store link opens that store's search (Amazon, Costco, Walmart, or Instacart) in your browser, and that store's own privacy policy applies." }),
      state.plan.length ? el("button", {
        class: "btn btnGhost btnBlock", type: "button", id: "quickToListBtn",
        onclick: () => { state.sheet = "shop"; render(); },
        text: "🛒 See today's grocery list"
      }) : null
    )
  );
}

function plateRing(pct, hit) {
  const r = 42, c = 2 * Math.PI * r;
  const filled = Math.min(100, Math.max(0, pct));
  const dash = (filled / 100) * c;
  return el("div", { class: "plateWrap" + (hit ? " hit" : ""), "aria-hidden": "true" },
    el("svg", { class: "plateSvg", viewBox: "0 0 100 100", width: "112", height: "112" },
      el("circle", { cx: "50", cy: "50", r: String(r), class: "plateTrack" }),
      el("circle", {
        cx: "50", cy: "50", r: String(r), class: "plateFill" + (pct > 105 ? " over" : ""),
        style: {
          strokeDasharray: `${dash} ${c}`,
          transform: "rotate(-90deg)",
          transformOrigin: "50% 50%",
        }
      })
    ),
    el("div", { class: "plateCenter" },
      el("div", { class: "plateEmoji", text: hit ? "✨" : "🍽️" }),
      el("div", { class: "platePct", text: `${Math.round(Math.min(filled, 999))}%` })
    )
  );
}

/** Small sodium badge (CKD / dialysis only). Potassium and phosphorus are not tracked (Dr D, Dec 26 2026). */
function mineralChips(na, compact) {
  if (na == null) return null;
  return el("div", { class: "mChips" },
    el("span", { class: "mChip", text: `Na ${na} mg` })
  );
}


function setSwitch() {
  const order = ["us", "veg", "desi", "desinv"];
  const sets = CONTENT.foodSets || {};
  const labels = { us: "Everyday US", veg: "Vegetarian", desi: "Desi veg", desinv: "Desi non-veg" };
  const counts = {};
  for (const f of CONTENT.foods) for (const sid of (f.sets || ["us"])) counts[sid] = (counts[sid] || 0) + 1;
  const cur = sets[state.foodSet];
  return el("div", { class: "setBlock", id: "setBlock" },
    el("div", { class: "setBlockHead" },
      el("span", { class: "setBlockLabel", text: "Food list" }),
      cur && cur.note ? el("span", { class: "setBlockNote", text: cur.note }) : null
    ),
    el("div", { class: "setSwitch", id: "setSwitch", role: "tablist", "aria-label": "Food list" },
      ...order.filter((id) => sets[id]).map((id) => {
        const st = sets[id];
        const on = state.foodSet === st.id;
        return el("button", {
          type: "button", role: "tab", "aria-selected": on ? "true" : "false",
          "aria-label": st.label + ", " + (counts[id] || 0) + " foods",
          class: "setBtn" + (on ? " on" : ""),
          id: "set-" + st.id,
          onclick: () => {
            if (state.foodSet === st.id) return;
            state.foodSet = st.id; state.filter = "for-you"; state.query = "";
            const c = browseCatCounts();
            if (state.browseCat !== "all" && !c[state.browseCat]) state.browseCat = "all";
            save(); render();
          },
        },
          el("span", { class: "setEmoji", "aria-hidden": "true", text: st.emoji || "" }),
          el("span", { class: "setName", text: labels[id] || st.label }),
          el("span", { class: "setCount", text: String(counts[id] || 0) })
        );
      })
    )
  );
}

function mealChips(editable) {
  const per = mealTarget();
  const row = el("div", { class: "mealRow", id: "mealRow" });
  for (let i = 0; i < state.mealSlots; i++) {
    const got = mealProtein(i);
    const done = mealConfirmed(i);
    const reached = mealComplete(i);
    const label = done ? "✓" : reached ? "target reached" : (per ? `${got}/${per}g` : `${got}g`);
    row.append(el("button", {
      type: "button",
      class: "mealChip role-" + mealLabel(i).toLowerCase().split(" ")[0] + (state.activeMeal === i ? " on" : "") + (done ? " filled" : "") + (!done && reached ? " reached" : ""),
      id: `meal-${i}`,
      "aria-label": mealLabel(i) + (done ? ", done" : reached ? ", protein target reached, not yet marked done" : "") + (per ? `, ${got} of ${per} g` : ""),
      onclick: () => { state.activeMeal = i; state.tab = "add"; render(); },
      html: `<b>${mealLabel(i)}</b><span>${label}</span>`
    }));
  }
  if (editable) {
    row.append(el("div", { class: "mealAdjust" },
      el("button", { type: "button", id: "mealsMinus", disabled: state.mealSlots <= 2,
        onclick: () => { state.mealSlots = Math.max(2, state.mealSlots - 1); confirmedFlags()[state.mealSlots] = false; if (state.activeMeal >= state.mealSlots) state.activeMeal = state.mealSlots - 1; save(); render(); }, text: "−" }),
      el("button", { type: "button", id: "mealsPlus", disabled: state.mealSlots >= 6,
        onclick: () => { state.mealSlots = Math.min(6, state.mealSlots + 1); save(); render(); }, text: "+" })
    ));
  }
  return row;
}

function progressHero() {
  const p = profile();
  const t = dailyTarget();
  const tot = totals();
  const pct = t ? (tot.protein / t) * 100 : 0;
  const done = dayComplete();
  const hit = done;
  const over = t && tot.protein > t * 1.1;
  const leftMeal = mealLeft(state.activeMeal);
  const mealDone = mealConfirmed(state.activeMeal);
  const mealReached = mealComplete(state.activeMeal);
  let status;
  if (!t) status = "Set a target to start.";
  else if (done) status = DAY_DONE[0];
  else if (mealDone) status = `${mealLabel(state.activeMeal)} marked done.`;
  else if (mealReached) status = `Protein target reached for ${mealLabel(state.activeMeal)}.`;
  else if (leftMeal != null) status = `${leftMeal}g left for ${mealLabel(state.activeMeal)}.`;
  else status = "Add foods to fill your plate.";

  return el("div", { class: "card hero" },
    el("div", { class: "heroLine", id: "heroLine", "aria-hidden": "true" },
      el("span", { class: "heroLineNum" }, el("b", { text: tot.protein + "g" }), t ? " / " + t + "g" : ""),
      el("span", { class: "heroLineMeal", text: mealLabel(state.activeMeal) + (mealDone ? " ✓" : mealReached ? " · target reached" : leftMeal != null && t ? " · " + leftMeal + "g left" : "") }),
      el("span", { class: "heroLineBar" }, el("span", { style: { width: Math.max(0, Math.min(100, pct)) + "%" }, class: hit ? "hit" : "" }))
    ),
    el("div", { class: "heroRow" },
      plateRing(pct, hit),
      el("div", { class: "heroStats" },
        el("div", { class: "muted tiny", text: "Today" }),
        el("div", { class: "bigNum", id: "proteinTotal", text: `${tot.protein}g` }),
        el("div", { class: "targetLine", id: "proteinTarget", text: t ? `of ${t}g` : "no target" }),
        el("div", { class: "statusLine" + (hit ? " good" : "") + (over ? " warn" : ""), id: "proteinStatus", text: status })
      )
    ),
    mealChips(false),
    p && p.show_minerals ? el("div", { id: "mineralTotals", class: "mineralsCompact" },
      el("span", { class: "mChip", id: "sodiumTotal", text: `Sodium today: ${tot.sodium} mg` })
    ) : null,
    state.flash ? el("div", { class: "toast", id: "toast", text: state.flash }) : null
  );
}

/* ---------- Onboarding (v0.3.12: guided questions; general/older default 1.2) ---------- */
const ONBOARD_COPY = {
  ckd: { title: "CKD, not on dialysis", sub: "A kidney-conscious goal from your weight." },
  dialysis: { title: "On dialysis (HD or PD)", sub: "Dialysis raises protein needs. We'll help you get there." },
  general: { title: "General adult (no kidney disease)", sub: "The 2025–2030 US Dietary Guidelines goal from your weight." },
  older: { title: "Older adult (65+)", sub: "The 2025–2030 US Dietary Guidelines goal from your weight." },
  athlete: { title: "Active / athlete", sub: "A training goal from your weight." },
};
const RATE_SOURCE = {
  ckd: "KDOQI 2020 kidney nutrition guideline",
  dialysis: "KDOQI 2020 kidney nutrition guideline",
  general: "2025–2030 Dietary Guidelines for Americans",
  older: "2025–2030 Dietary Guidelines for Americans",
  athlete: "ACSM / ISSN sports nutrition guidance",
};
const CARE_NOTE = "For learning only. Your care team has the final say.";
const KIDNEY_CARE_NOTE = "If you have kidney disease, follow the goal from your care team.";

function profileTitle(p) { return (ONBOARD_COPY[p.id] || {}).title || p.label; }

function mealSplitText() {
  const per = perMealTarget();
  if (!per) return "";
  const d = (CONTENT.mealDefaults || {})[state.profileId] || { meals: 3, snacks: 0 };
  const meals = Math.min(state.mealSlots, d.meals || 3);
  const snacks = state.mealSlots - meals;
  const what = `${meals} meal${meals === 1 ? "" : "s"}` + (snacks > 0 ? ` + ${snacks} snack${snacks === 1 ? "" : "s"}` : "");
  return `About ${Math.round(per)} g at each of ${what}`;
}

function goToSetupScreen() {
  state.screen = "profile";
  state.editGoal = false;
  render();
}

function startQuiz() {
  state.screen = "profile";
  state.quizStep = "kidney";
  state.quizDir = 0;
  state.editGoal = false;
  render();
}

function quizGo(step, dir) {
  state.quizStep = step;
  state.quizDir = dir;
  state.screen = "profile";
  save();
  render();
}

function startCustomPath() {
  state.profileId = "custom";
  state.targetMode = "custom";
  state.gPerKg = null;
  if (!state.mealSlots) state.mealSlots = 3;
  state.activeMeal = 0;
  state.customInputMode = state.customInputMode === "gkg" ? "gkg" : "g";
  state.showCustom = false;
  state.editGoal = false;
  state.quizKidney = null;
  state.screen = "custom";
  save();
  render();
  const id = state.customInputMode === "gkg" ? "customGPerKgInput" : "customGoalInput";
  const w = document.getElementById(id);
  if (w) { try { w.focus({ preventScroll: true }); } catch (_) {} }
}

function pickProfile(p) {
  if (typeof p === "string") p = CONTENT.profiles[p];
  if (!p) return;
  state.profileId = p.id;
  state.gPerKg = p.g_per_kg_default;
  state.mealSlots = defaultMealSlots();
  state.activeMeal = 0;
  state.screen = "setup";
  state.showCustom = false;
  state.editGoal = false;
  save();
  render();
  const w = document.getElementById("weightInput");
  if (w && !w.value) { try { w.focus({ preventScroll: true }); } catch (_) {} }
}

function answerKidney(val) {
  state.quizKidney = val;
  if (val === "custom") { startCustomPath(); return; }
  quizGo(val === "yes" ? "ckdType" : "age", 1);
}

function answerCkdType(id) {
  pickProfile(id);
}

function answerAge(val) {
  state.quizAge = val;
  quizGo("activity", 1);
}

function answerActivity(val) {
  state.quizActivity = val;
  const id = val === "training" ? "athlete" : (state.quizAge === "65plus" ? "older" : "general");
  pickProfile(id);
}

function backFromSetup() {
  state.editGoal = false;
  state.quizDir = -1;
  if (state.profileId === "ckd" || state.profileId === "dialysis") state.quizStep = "ckdType";
  else if (state.profileId === "general" || state.profileId === "older" || state.profileId === "athlete") state.quizStep = "activity";
  else state.quizStep = "kidney";
  state.screen = "profile";
  render();
}

function setupStepMeta() {
  if (state.profileId === "ckd" || state.profileId === "dialysis") return { step: 3, total: 3, label: "Step 3 of 3" };
  if (state.profileId === "general" || state.profileId === "older" || state.profileId === "athlete") return { step: 4, total: 4, label: "Step 4 of 4" };
  return { step: 2, total: 2, label: "Step 2 of 2" };
}

function quizDots(step, total, label) {
  return el("div", { class: "stepDots", "aria-label": label || `Step ${step} of ${total}` },
    ...Array.from({ length: total }, (_, i) => el("span", { class: "dot" + (i < step ? " on" : "") })),
    el("b", { text: `Step ${step} of ${total}` })
  );
}

function quizChip({ id, title, sub, on, primary, alt }) {
  return el("button", {
    class: "quizChip" + (primary ? " quizPrimary" : "") + (alt ? " quizAlt" : ""),
    type: "button", id,
    onclick: on
  },
    el("strong", { text: title }),
    sub ? el("span", { text: sub }) : null
  );
}

function quizShell({ back, backId, step, total, title, sub, kids, note, extraNote }) {
  const dirClass = state.quizDir < 0 ? " back" : (state.quizDir > 0 ? " fwd" : "");
  return [el("div", { class: "card onboard quizCard" },
    el("div", { class: "quizPane" + dirClass },
      el("div", { class: "row between quizTop" },
        back
          ? el("button", { class: "linkish backLink", type: "button", id: backId || "quizBack",
              onclick: back, text: "‹ Back" })
          : el("span", { class: "backLink spacer", text: " " }),
        quizDots(step, total, `Step ${step} of ${total}`)
      ),
      el("h2", { class: "welcomeTitle", id: "quizTitle", text: title }),
      sub ? el("p", { class: "welcomeSub", text: sub }) : null,
      el("div", { class: "quizChoices", id: "quizChoices" }, ...kids),
      extraNote || null,
      el("p", { class: "careNote", text: note || ("🔒 Stays on this device. " + CARE_NOTE) })
    )
  )];
}

function renderQuiz() {
  const step = state.quizStep || "kidney";
  if (step === "ckdType") {
    return quizShell({
      back: () => quizGo("kidney", -1),
      step: 2, total: 3,
      title: "Which fits you?",
      sub: "We'll suggest a kidney-conscious protein goal from your weight.",
      kids: [
        quizChip({ id: "pick-ckd", title: "CKD, not on dialysis", sub: "A kidney-conscious goal from your weight.", on: () => answerCkdType("ckd") }),
        quizChip({ id: "pick-dialysis", title: "On dialysis (HD or PD)", sub: "Dialysis raises protein needs. We'll help you get there.", on: () => answerCkdType("dialysis") }),
      ]
    });
  }
  if (step === "age") {
    return quizShell({
      back: () => quizGo("kidney", -1),
      step: 2, total: 4,
      title: "Your age?",
      sub: "This helps us suggest the right everyday goal.",
      kids: [
        quizChip({ id: "quiz-age-under65", title: "Under 65", on: () => answerAge("under65") }),
        quizChip({ id: "quiz-age-65plus", title: "65 or older", on: () => answerAge("65plus") }),
      ]
    });
  }
  if (step === "activity") {
    return quizShell({
      back: () => quizGo("age", -1),
      step: 3, total: 4,
      title: "How active are you?",
      sub: "Everyday routines and regular training use different protein goals.",
      kids: [
        quizChip({ id: "quiz-activity-everyday", title: "Everyday", sub: "A usual daily routine.", on: () => answerActivity("everyday") }),
        quizChip({ id: "quiz-activity-training", title: "Regular training / athlete", sub: "I work out or compete regularly.", on: () => answerActivity("training") }),
      ]
    });
  }
  return quizShell({
    back: null,
    step: 1, total: 3,
    title: "Do you have kidney disease?",
    sub: "A few quick questions, then you'll build your plate.",
    kids: [
      quizChip({ id: "quiz-kidney-yes", title: "Yes", primary: true, on: () => answerKidney("yes") }),
      quizChip({ id: "quiz-kidney-no", title: "No", primary: true, on: () => answerKidney("no") }),
      quizChip({ id: "pick-custom", title: "I have a goal from my care team", sub: "Type it in grams a day, or as g per kg.", alt: true, on: () => answerKidney("custom") }),
    ],
    extraNote: el("p", { class: "groupNote kidneyNote", text: KIDNEY_CARE_NOTE })
  });
}

function renderProfile() { return renderQuiz(); }

/* ---- Opening screen v0.3.13: one warm screen (profile chips + weight + live goal) ---- */
const OPEN_PROFILES = [
  { id: "general", emoji: "🌱", label: "General health" },
  { id: "older", emoji: "🌿", label: "Older adult 65+" },
  { id: "athlete", emoji: "🏃", label: "Active / athlete" },
  { id: "ckd", emoji: "🫘", label: "CKD, not on dialysis" },
  { id: "dialysis", emoji: "🩺", label: "On dialysis (HD or PD)" },
];

function openPickProfile(id) {
  const p = CONTENT.profiles[id];
  if (!p) return;
  // A typed goal (doctor toggle, or a goal edited by tapping the number) stays in charge, as before.
  const keepDoctor = state.targetMode === "custom" && (state.customTarget > 0 || state.customGPerKg > 0 || !!state.doctorOn);
  state.profileId = p.id;
  state.gPerKg = p.g_per_kg_default;
  state.mealSlots = defaultMealSlots();
  state.activeMeal = 0;
  state.quizKidney = null;
  if (keepDoctor) {
    state.targetMode = "custom";
  } else if (!state.doctorOn) {
    state.targetMode = "suggested";
    state.customTarget = null;
    state.customInputMode = "g";
  } else {
    state.targetMode = "custom";
  }
  state.editGoal = false;
  state.screen = "profile";
  save();
  render();
}

function openSetDoctor(on) {
  state.doctorOn = !!on;
  state.editGoal = false;
  if (on) {
    state.targetMode = "custom";
    if (!state.profileId) state.profileId = "custom";
    if (!state.mealSlots) state.mealSlots = 3;
    if (state.customInputMode !== "gkg") state.customInputMode = "g";
  } else {
    state.customTarget = null;
    state.customGPerKg = null;
    state.customGPerKgInput = "";
    state.customInputMode = "g";
    if (state.profileId === "custom") state.profileId = null;
    state.targetMode = "suggested";
  }
  save();
  render();
  if (on) {
    const id = state.customInputMode === "gkg" ? "customGPerKgInput" : "customGoalInput";
    const w = document.getElementById(id);
    if (w) { try { w.focus({ preventScroll: true }); } catch (_) {} }
  }
}

function openGoalInput() {
  const gkg = state.customInputMode === "gkg";
  return gkg
    ? el("input", {
        type: "number", id: "customGPerKgInput", min: "0.3", max: "3", step: "0.1", inputmode: "decimal",
        value: state.customGPerKgInput, "aria-label": "Protein goal in grams per kilogram",
        placeholder: "e.g. 1.2",
        oninput: (e) => {
          state.customGPerKgInput = e.target.value;
          const v = parseFloat(String(e.target.value).replace(",", "."));
          state.customGPerKg = isFinite(v) && v > 0 ? v : null;
          state.targetMode = "custom";
          syncCustomGrams();
          save();
          updateSetupLive();
        }
      })
    : el("input", {
        type: "number", id: "customGoalInput", min: String(GOAL_G_MIN), max: String(GOAL_G_MAX), step: "1", inputmode: "numeric",
        value: state.customTarget != null && state.targetMode === "custom" ? state.customTarget : "",
        "aria-label": "Daily protein goal in grams",
        placeholder: "e.g. 80",
        oninput: (e) => {
          const v = parseFloat(e.target.value);
          state.customTarget = isFinite(v) && v > 0 ? v : null;
          state.customInputMode = "g";
          state.targetMode = "custom";
          save();
          updateSetupLive();
        }
      });
}

function openResultCard() {
  const card = resultCard();
  // Friendlier empty states (display only)
  const txt = card.querySelector(".resultEmptyText");
  if (txt) {
    const hasProfile = !!state.profileId && state.profileId !== "custom";
    if (state.doctorOn) {
      txt.textContent = state.customInputMode === "gkg" && !state.weightKg
        ? "Add your weight and your doctor's number."
        : "Type your doctor's number and your goal pops up here.";
    } else if (!hasProfile) {
      txt.textContent = "Pick who you are and add your weight.";
    } else {
      txt.textContent = "Add your weight and your goal pops up here.";
    }
    const emo = card.querySelector(".resultEmoji");
    if (emo) emo.textContent = "✨";
  }
  return card;
}

function openDetails() {
  const p = profile();
  const isCustomProfile = !p || p.id === "custom";
  const gkg = state.customInputMode === "gkg";
  const blocks = [];
  if (!isCustomProfile) {
    blocks.push(el("div", { class: "howBlock" },
      el("div", { class: "howHead", text: "The math" }),
      el("div", { class: "howMath", id: "suggestBox", text: mathLine() }),
      el("div", { class: "howSmall", id: "rateSourceLine", text: rateSourceLine(p) })
    ));
    const ra = rateAdjuster(p);
    if (ra) blocks.push(ra);
  } else if (state.doctorOn) {
    blocks.push(el("div", { class: "howBlock" },
      el("div", { class: "howHead", text: "Your number" }),
      el("div", { class: "howMath", id: gkg ? "customMathLine" : null,
        text: gkg ? (customMathLine() || "Enter a rate and your weight.") : (state.customTarget > 0 ? `You entered ${Math.round(state.customTarget)} g a day.` : "Enter a daily goal in grams.") }),
      el("div", { class: "howSmall", text: "This is the number we'll plan around. Tap the goal anytime to edit." })
    ));
  }
  blocks.push(mealsAdjuster());
  return el("details", { class: "howDetails", id: "howDetails", open: state.showCustom ? true : null,
    ontoggle: (e) => { state.showCustom = e.target.open; } },
    el("summary", { id: "howSummary", text: "How we got this · adjust" }),
    el("div", { class: "howBody" }, ...blocks)
  );
}

function renderOpening() {
  const p = profile();
  const realProfile = !!p && p.id !== "custom";
  const doctor = !!state.doctorOn;
  if (doctor && state.profileId == null) state.profileId = "custom";
  if (doctor) state.targetMode = "custom";
  resultCard._shown = dailyTarget() > 0 && !customGoalError();

  const { weightInput, step, unitBtn } = makeWeightControls(updateSetupLive);
  const gkg = state.customInputMode === "gkg";
  const err = customGoalError();
  const customOn = state.targetMode === "custom" && state.customTarget > 0;

  const chip = (o) => el("button", {
    type: "button", id: `pick-${o.id}`,
    class: "openChip tone-" + o.id + (state.profileId === o.id ? " picked" : "") + (o.id === "dialysis" && OPEN_PROFILES.length % 2 === 1 ? " spanAll" : ""),
    "aria-pressed": state.profileId === o.id ? "true" : "false",
    onclick: () => openPickProfile(o.id)
  },
    el("span", { class: "chipEmoji", "aria-hidden": "true", text: o.emoji }),
    el("span", { class: "chipLabel", text: o.label }),
  );
  // last chip spans the row when the count is odd


  const doctorPanel = doctor ? el("div", { class: "doctorPanel", id: "doctorPanel" },
    modeToggle("customModeG", "customModeGkg"),
    el("div", { class: "goalRow" }, openGoalInput(), el("span", { class: "goalUnit", text: gkg ? "g / kg" : "g / day" })),
    el("p", { class: "howSmall goalHint", text: gkg ? "We'll multiply this by your weight." : "Grams of protein for the whole day." }),
    el("div", { class: "goalError", id: "goalError", hidden: !err, text: err || "" }),
    !realProfile ? el("div", { class: "doctorProfileAsk", id: "doctorProfileAsk" },
      el("p", { class: "howSmall doctorHint", text: "On dialysis or have CKD? Pick it here too, so your plan keeps that profile and its sodium info." }),
      el("div", { class: "doctorProfileChips", role: "group", "aria-label": "Kidney profile for your doctor's target" },
        ...OPEN_PROFILES.map((o) => el("button", {
          type: "button", id: "doctor-pick-" + o.id,
          class: "doctorProfileChip" + (state.profileId === o.id ? " picked" : ""),
          "aria-pressed": state.profileId === o.id ? "true" : "false",
          onclick: () => openPickProfile(o.id)
        }, el("span", { "aria-hidden": "true", text: o.emoji }), " ", o.label))
      )
    ) : el("p", { class: "howSmall doctorHint", id: "doctorProfileKept", text: "Keeping your " + p.label + " profile" + (p.show_minerals ? " and its sodium info." : ".") })
  ) : null;

  const showKidneyNote = realProfile && (p.id === "general" || p.id === "older" || p.id === "athlete");

  return [el("div", { class: "card onboard openCard" + (resultCard._shown ? " hasReveal" : "") },
    el("div", { class: "openHero" },
      el("div", { class: "openPlate", "aria-hidden": "true", text: "🥗" }),
      el("div", {},
        el("h2", { class: "welcomeTitle", text: "Let's plan today's protein" }),
        el("p", { class: "welcomeSub", text: "Two quick taps, and your daily goal appears." })
      )
    ),

    el("div", { class: "openStep" },
      el("span", { class: "openNum", "aria-hidden": "true", text: "1" }),
      el("span", { text: "Which fits you?" })
    ),
    el("div", { class: "openChips", role: "group", "aria-label": "Which fits you?" }, ...OPEN_PROFILES.map(chip)),

    doctorPanel,

    el("div", { class: "openStep" },
      el("span", { class: "openNum", "aria-hidden": "true", text: "2" }),
      el("span", { text: "About how much do you weigh?" }),
      el("span", { class: "openStepHint", text: "A rough number is fine" })
    ),
    el("div", { class: "weightRow openWeight" },
      el("button", { type: "button", class: "stepBtn big", id: "weightMinus", "aria-label": "Decrease weight", onclick: () => step(-1), text: "−" }),
      weightInput,
      el("button", { type: "button", class: "stepBtn big", id: "weightPlus", "aria-label": "Increase weight", onclick: () => step(1), text: "+" }),
      el("div", { class: "unitToggle openUnits", role: "group", "aria-label": "Weight unit" }, unitBtn("lb"), unitBtn("kg"))
    ),
    weightErrorNote(),

    openResultCard(),

    el("div", { class: "openCtaBar" + (planReady() ? " ready" : ""), id: "openCtaBar" },
    el("button", {
      class: "btn btnPrimary btnBlock btnBig openCta", type: "button", id: "toPlanBtn",
      disabled: !planReady(),
      onclick: () => {
        setWeightFromInput();
        syncCustomGrams();
        if (!planReady()) return;
        if (!doctor) state.targetMode = state.customTarget ? "custom" : "suggested";
        if (!state.profileId) state.profileId = "custom";
        if (!state.mealSlots) state.mealSlots = realProfile ? defaultMealSlots() : 3;
        state.editGoal = false;
        state.screen = "play";
        state.tab = "add";
        state.filter = "for-you";
        save();
        render();
      },
      text: "Build today's plate →"
    })),

    el("button", {
      type: "button", class: "doctorToggle" + (doctor ? " on" : ""), id: "doctorToggle",
      role: "switch", "aria-checked": doctor ? "true" : "false",
      onclick: () => openSetDoctor(!doctor)
    },
      el("span", { class: "doctorIcon", "aria-hidden": "true", text: "🩺" }),
      el("span", { class: "doctorText" },
        el("strong", { text: "My doctor gave me a target" }),
        el("span", { text: doctor ? "Using your doctor's number" : "Optional" })
      ),
      el("span", { class: "switchTrack", "aria-hidden": "true" }, el("span", { class: "switchKnob" }))
    ),

    openDetails(),
    showKidneyNote ? el("p", { class: "careNote kidneyNote", text: KIDNEY_CARE_NOTE }) : null,
    el("p", { class: "careNote", text: "🔒 Stays on this device. " + CARE_NOTE })
  )];
}


function prefersReducedMotion() {
  try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  catch (_) { return false; }
}

function animateCountUp(node, target, prefix) {
  if (!node || !isFinite(target)) return;
  const pre = prefix || "";
  if (prefersReducedMotion()) { node.textContent = `${pre}${target} g`; return; }
  const start = performance.now();
  const dur = 700;
  const tick = (now) => {
    if (!node.isConnected) return;
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = `${pre}${Math.round(target * eased)} g`;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function maybeCountUp() {
  const big = document.getElementById("suggestBig");
  if (big && big.dataset.countup) {
    const n = parseInt(big.dataset.countup, 10);
    const prefix = big.dataset.countPrefix || "";
    delete big.dataset.countup;
    animateCountUp(big, n, prefix);
  }
}


function updateSetupLive() {
  syncCustomGrams();
  const res = document.getElementById("resultCard");
  if (res) res.replaceWith(res.closest(".openCard") ? openResultCard() : resultCard());
  maybeCountUp();
  const math = document.getElementById("suggestBox");
  if (math) math.textContent = mathLine();
  const rateLine = document.getElementById("rateSourceLine");
  if (rateLine) {
    const p = profile();
    if (p) rateLine.textContent = rateSourceLine(p);
  }
  const rateVal = document.getElementById("rateValue");
  if (rateVal && profile()) {
    const cur = state.gPerKg != null ? state.gPerKg : profile().g_per_kg_default;
    rateVal.textContent = `${cur} g/kg`;
  }
  const go = document.getElementById("toPlanBtn");
  if (go) go.disabled = !planReady();
  const ctaBar = document.getElementById("openCtaBar");
  if (ctaBar) ctaBar.classList.toggle("ready", !!planReady());
  const wErr = document.getElementById("weightError");
  if (wErr) {
    const msg = weightBoundsError();
    wErr.hidden = !msg;
    wErr.textContent = msg || "";
  }
  const wIn = document.getElementById("weightInput");
  if (wIn) wIn.setAttribute("aria-invalid", weightBoundsError() ? "true" : "false");
  const clr = document.getElementById("useSuggestedBtn");
  if (clr) clr.hidden = !(state.targetMode === "custom" && state.customTarget > 0 && state.profileId !== "custom");
  const err = document.getElementById("goalError");
  if (err) {
    const msg = customGoalError();
    err.hidden = !msg;
    err.textContent = msg || "";
  }
  const split = document.getElementById("customMathLine");
  if (split) split.textContent = customMathLine();
  syncRevealClass();
}

function syncRevealClass() {
  const card = document.querySelector(".card.onboard");
  if (!card) return;
  card.classList.toggle("hasReveal", !!resultCard._shown);
}

function planReady() {
  if (weightBoundsError()) return false;
  if (state.targetMode === "custom" || state.profileId === "custom") return customGoalReady();
  return dailyTarget() > 0;
}

function mathLine() {
  const p = profile();
  if (!p || p.id === "custom") return "";
  const rate = state.gPerKg != null ? state.gPerKg : p.g_per_kg_default;
  const s = suggestedTarget();
  if (!s) return `Your weight × ${rate} g of protein per kg. Enter a weight to see it.`;
  const kg = Math.round(state.weightKg * 10) / 10;
  const from = state.weightUnit === "lb" ? `${state.weightInput} lb ≈ ${kg} kg` : `${kg} kg`;
  return `${from} × ${rate} g per kg = ${s} g a day`;
}

function rateSourceLine(p) {
  const src = RATE_SOURCE[p.id] || "published guideline";
  const rate = state.gPerKg != null ? state.gPerKg : p.g_per_kg_default;
  const adjusted = p && rate !== p.g_per_kg_default;
  const extra = (p.id === "general" || p.id === "older")
    ? " The Guidelines suggest 1.2–1.6 g per kg, adjusted for calorie needs. The adult RDA of 0.8 g per kg is the minimum you can set."
    : "";
  return `Rate: ${rate} g per kg, from the ${src}.` + (adjusted ? " (You adjusted this.)" : "") + extra + (DRAFT ? " Rates pending physician review." : "");
}

function customMathLine() {
  if (state.customInputMode !== "gkg") return "";
  if (!state.weightKg || !(state.customGPerKg > 0)) return "Add your weight to see your daily goal.";
  const kg = Math.round(state.weightKg * 10) / 10;
  const from = state.weightUnit === "lb" ? `${state.weightInput} lb ≈ ${kg} kg` : `${kg} kg`;
  const g = Math.round(state.weightKg * state.customGPerKg);
  return `${from} × ${state.customGPerKg} g per kg = ${g} g a day`;
}

function beginEditGoal() {
  if (state.targetMode !== "custom") {
    const t = dailyTarget();
    if (t > 0) {
      state.customTarget = t;
      state.customInputMode = "g";
      state.targetMode = "custom";
    }
  }
  state.editGoal = true;
  save();
  render();
  const inp = document.getElementById("editGoalInput");
  if (inp) { try { inp.focus(); inp.select(); } catch (_) {} }
}

function commitEditGoal(raw) {
  const v = parseFloat(String(raw).replace(",", "."));
  if (!isFinite(v) || String(raw).trim() === "") {
    if (state.profileId !== "custom" && suggestedTarget()) {
      state.customTarget = null;
      state.targetMode = "suggested";
      state.customInputMode = "g";
      state.editGoal = false;
      save();
      render();
      return;
    }
    return;
  }
  if (v < GOAL_G_MIN || v > GOAL_G_MAX) {
    const err = document.getElementById("editGoalError");
    if (err) {
      err.hidden = false;
      err.textContent = "That one's outside the range we plan for (10–300 g a day). Double-check the number, and we'll take it from there.";
    }
    return; // keep the previous valid goal
  }
  state.customTarget = v;
  state.customInputMode = "g";
  state.targetMode = "custom";
  syncCustomGrams();
  state.editGoal = false;
  save();
  render();
}

function resultCard() {
  const t = dailyTarget();
  const err = customGoalError();
  const custom = state.targetMode === "custom" && t > 0 && !err;
  if (state.editGoal) {
    const current = t || state.customTarget || "";
    return el("div", { class: "resultCard editing", id: "resultCard" },
      el("div", { class: "resultEyebrow", text: "Edit your daily goal" }),
      el("div", { class: "goalEditRow" },
        el("input", {
          type: "number", id: "editGoalInput", min: String(GOAL_G_MIN), max: String(GOAL_G_MAX),
          step: "1", inputmode: "numeric", value: current,
          "aria-label": "Daily protein goal in grams",
          onkeydown: (e) => { if (e.key === "Enter") { e.preventDefault(); commitEditGoal(e.target.value); } },
          onblur: (e) => { commitEditGoal(e.target.value); }
        }),
        el("span", { class: "goalEditUnit", text: "g / day" })
      ),
      el("div", { class: "goalError", id: "editGoalError", hidden: !err, text: err || "" }),
      el("div", { class: "tapHint", text: "Tap outside or press Enter to save." })
    );
  }
  if (!t || err) {
    resultCard._shown = false;
    return el("div", { class: "resultCard empty", id: "resultCard", "aria-live": "polite" },
      el("div", { class: "resultEmoji", "aria-hidden": "true", text: "🎯" }),
      el("div", { class: "resultEmptyText", text: "Your daily goal will pop up here." })
    );
  }
  const fresh = !resultCard._shown;
  resultCard._shown = true;
  return el("div", { class: "resultCard" + (fresh ? " fresh" : ""), id: "resultCard", "aria-live": "polite" },
    el("div", { class: "resultEyebrow", text: custom ? "✅ Your goal" : "🎉 Your daily goal" }),
    el("button", {
      class: "suggestBig tapEdit", type: "button", id: "suggestBig",
      "aria-label": `Daily goal ${t} grams. Tap to edit.`,
      onclick: beginEditGoal,
      "data-countup": fresh ? String(t) : null,
      "data-count-prefix": custom ? "" : "~",
      text: custom ? `${t} g` : `~${t} g`
    }),
    el("div", { class: "resultUnit", text: "of protein a day" }),
    el("div", { class: "resultSplit", id: "resultSplit", text: mealSplitText() }),
    el("div", { class: "resultCheer", text: custom ? "Great, we'll plan around it." : "Next: pick foods you already enjoy." }),
    el("div", { class: "tapHint", text: "Tap the number to edit" })
  );
}

function makeWeightControls(onLive) {
  const weightInput = el("input", {
    type: "number", id: "weightInput", min: "1", step: "0.1", inputmode: "decimal",
    value: state.weightInput, "aria-label": `Your weight in ${state.weightUnit === "lb" ? "pounds" : "kilograms"}`,
    placeholder: state.weightUnit === "lb" ? "e.g. 160" : "e.g. 72",
    oninput: (e) => {
      state.weightInput = e.target.value;
      setWeightFromInput();
      syncCustomGrams();
      save();
      onLive();
    }
  });

  const step = (delta) => {
    const cur = parseFloat(String(state.weightInput).replace(",", "."));
    const base = isFinite(cur) && cur > 0 ? cur : (state.weightUnit === "lb" ? 160 : 72);
    const next = Math.max(1, Math.round((isFinite(cur) && cur > 0 ? base + delta : base) * 10) / 10);
    state.weightInput = String(next);
    weightInput.value = state.weightInput;
    setWeightFromInput();
    syncCustomGrams();
    save();
    onLive();
  };

  const unitBtn = (u) => el("button", {
    type: "button", id: u === "lb" ? "unitLb" : "unitKg", class: state.weightUnit === u ? "on" : "",
    "aria-pressed": state.weightUnit === u ? "true" : "false",
    onclick: () => {
      if (state.weightUnit === u) return;
      const kg = parseWeightInput();
      state.weightUnit = u;
      if (kg) state.weightInput = String(Math.round((u === "lb" ? kgToLb(kg) : kg) * 10) / 10);
      setWeightFromInput();
      syncCustomGrams();
      save();
      render();
    }, text: u
  });

  return { weightInput, step, unitBtn };
}

function canAdjustRate(p) {
  return !!(p && p.id !== "custom" && p.g_per_kg_max != null && p.g_per_kg_min != null && p.g_per_kg_max - p.g_per_kg_min >= 0.15 && (p.id === "athlete" || p.id === "general" || p.id === "older"));
}

function rateStep(delta) {
  const p = profile();
  if (!canAdjustRate(p)) return;
  const min = p.g_per_kg_min, max = p.g_per_kg_max;
  const cur = state.gPerKg != null ? state.gPerKg : p.g_per_kg_default;
  const next = Math.round((cur + delta) * 10) / 10;
  state.gPerKg = Math.min(max, Math.max(min, next));
  if (state.targetMode === "custom" && state.customInputMode === "gkg") {
    /* leave a typed custom grams goal alone; rate only affects suggested math */
  }
  save();
  render();
}

function rateNote(p) {
  if (p.id === "athlete") {
    return "You can set this anywhere in the ACSM range of 1.2–2.0 g per kg (ISSN typically cites 1.4–2.0). Strength training is often toward the higher end.";
  }
  if (p.id === "general" || p.id === "older") {
    return "The 2025–2030 Dietary Guidelines for Americans suggest 1.2–1.6 g per kg, adjusted for calorie needs. The adult RDA of 0.8 g per kg is the minimum you can set here.";
  }
  return "";
}

function rateAdjuster(p) {
  if (!canAdjustRate(p)) return null;
  const cur = state.gPerKg != null ? state.gPerKg : p.g_per_kg_default;
  return el("div", { class: "howBlock", id: "rateAdjust" },
    el("div", { class: "howHead", text: "Protein rate" }),
    el("div", { class: "row mealsStep" },
      el("button", { type: "button", class: "stepBtn", id: "rateMinus", "aria-label": "Lower protein rate",
        disabled: cur <= p.g_per_kg_min + 1e-9,
        onclick: () => rateStep(-0.1), text: "−" }),
      el("b", { id: "rateValue", text: `${cur} g/kg` }),
      el("button", { type: "button", class: "stepBtn", id: "ratePlus", "aria-label": "Raise protein rate",
        disabled: cur >= p.g_per_kg_max - 1e-9,
        onclick: () => rateStep(0.1), text: "+" })
    ),
    el("div", { class: "howSmall", text: rateNote(p) })
  );
}

function mealsAdjuster() {
  return el("div", { class: "howBlock" },
    el("div", { class: "howHead", text: "Meals & snacks a day" }),
    el("div", { class: "row mealsStep" },
      el("button", { type: "button", class: "stepBtn", id: "mealsMinus", "aria-label": "Fewer meals", disabled: state.mealSlots <= 2,
        onclick: () => { state.mealSlots = Math.max(2, state.mealSlots - 1); confirmedFlags()[state.mealSlots] = false; if (state.activeMeal >= state.mealSlots) state.activeMeal = state.mealSlots - 1; save(); render(); }, text: "−" }),
      el("b", { id: "mealsCount", text: String(state.mealSlots) }),
      el("button", { type: "button", class: "stepBtn", id: "mealsPlus", "aria-label": "More meals", disabled: state.mealSlots >= 6,
        onclick: () => { state.mealSlots = Math.min(6, state.mealSlots + 1); save(); render(); }, text: "+" })
    ),
    el("div", { class: "howSmall", text: "We split your goal evenly. A planning aid, not a prescription." })
  );
}

function renderSetup() {
  const p = profile();
  if (!p || p.id === "custom") { return renderCustom(); }
  resultCard._shown = dailyTarget() > 0 && !customGoalError();

  const { weightInput, step, unitBtn } = makeWeightControls(updateSetupLive);

  const customOn = state.targetMode === "custom" && state.customTarget > 0;
  const details = el("details", { class: "howDetails", id: "howDetails", open: state.showCustom || customOn ? true : null,
    ontoggle: (e) => { state.showCustom = e.target.open; } },
    el("summary", { id: "howSummary", text: "How we got this · adjust" }),
    el("div", { class: "howBody" },
      el("div", { class: "howBlock" },
        el("div", { class: "howHead", text: "The math" }),
        el("div", { class: "howMath", id: "suggestBox", text: mathLine() }),
        el("div", { class: "howSmall", id: "rateSourceLine", text: rateSourceLine(p) })
      ),
      rateAdjuster(p),
      el("div", { class: "howBlock" },
        el("label", { class: "howHead", for: "customTargetInput", text: "My clinician gave me a number" }),
        el("div", { class: "row" },
          el("input", {
            type: "number", id: "customTargetInput", min: String(GOAL_G_MIN), max: String(GOAL_G_MAX), step: "1", inputmode: "numeric",
            value: state.customTarget != null ? state.customTarget : "",
            placeholder: "Grams of protein a day",
            oninput: (e) => {
              const v = parseFloat(e.target.value);
              state.customTarget = isFinite(v) && v > 0 ? v : null;
              state.customInputMode = "g";
              state.targetMode = state.customTarget ? "custom" : "suggested";
              save();
              updateSetupLive();
            }
          }),
        ),
        el("div", { class: "howSmall", text: "Their number replaces the suggested goal." }),
        el("div", { class: "goalError", id: "goalError", hidden: !customGoalError(), text: customGoalError() || "" }),
        el("button", { class: "linkish", type: "button", id: "useSuggestedBtn", hidden: !customOn,
          onclick: () => { state.customTarget = null; state.targetMode = "suggested"; state.customInputMode = "g"; state.editGoal = false; save(); render(); },
          text: "Use the suggested goal instead" })
      ),
      mealsAdjuster()
    )
  );

  return [el("div", { class: "card onboard" + (resultCard._shown ? " hasReveal" : "") },
    el("div", { class: "row between" },
      el("button", { class: "linkish backLink", type: "button", id: "backProfileBtn",
        onclick: backFromSetup, text: "‹ Back" }),
      (() => { const m = setupStepMeta(); return quizDots(m.step, m.total, m.label); })()
    ),
    el("button", { class: "profilePill", type: "button", id: "profilePill", "aria-label": `${profileTitle(p)}. Tap to change.`,
      onclick: startQuiz },
      el("span", { "aria-hidden": "true", text: p.emoji }), el("span", { text: profileTitle(p) }), el("span", { class: "pillEdit", text: "Change" })),
    el("h2", { class: "welcomeTitle", text: "About how much do you weigh?" }),
    el("p", { class: "welcomeSub", text: "A rough number is fine. You can change it anytime." }),
    el("div", { class: "weightRow" },
      el("button", { type: "button", class: "stepBtn big", id: "weightMinus", "aria-label": "Decrease weight", onclick: () => step(-1), text: "−" }),
      weightInput,
      el("button", { type: "button", class: "stepBtn big", id: "weightPlus", "aria-label": "Increase weight", onclick: () => step(1), text: "+" })
    ),
    el("div", { class: "unitToggle wide", role: "group", "aria-label": "Weight unit" }, unitBtn("lb"), unitBtn("kg")),
    resultCard(),
    el("button", {
      class: "btn btnPrimary btnBlock btnBig", type: "button", id: "toPlanBtn",
      disabled: !planReady(),
      onclick: () => {
        setWeightFromInput();
        if (!planReady()) return;
        state.targetMode = state.customTarget ? "custom" : "suggested";
        if (!state.mealSlots) state.mealSlots = defaultMealSlots();
        state.editGoal = false;
        state.screen = "play";
        state.tab = "add";
        state.filter = "for-you";
        save();
        render();
      },
      text: "Build my plate →"
    }),
    details,
    (p.id === "general" || p.id === "older" || p.id === "athlete")
      ? el("p", { class: "careNote kidneyNote", text: KIDNEY_CARE_NOTE })
      : null,
    el("p", { class: "careNote", text: CARE_NOTE })
  )];
}

function modeToggle(idG, idKg) {
  const setMode = (mode) => {
    if (state.customInputMode === mode) return;
    state.customInputMode = mode;
    state.targetMode = "custom";
    state.editGoal = false;
    if (mode === "gkg") {
      if (state.customGPerKg == null && state.customGPerKgInput === "") {
        state.customGPerKgInput = "";
      }
    }
    syncCustomGrams();
    save();
    render();
    const id = mode === "gkg" ? "customGPerKgInput" : "customGoalInput";
    const w = document.getElementById(id);
    if (w) { try { w.focus({ preventScroll: true }); } catch (_) {} }
  };
  return el("div", { class: "unitToggle wide modeToggle", role: "group", "aria-label": "Goal units" },
    el("button", {
      type: "button", id: idG, class: state.customInputMode !== "gkg" ? "on" : "",
      "aria-pressed": state.customInputMode !== "gkg" ? "true" : "false",
      onclick: () => setMode("g"), text: "g / day"
    }),
    el("button", {
      type: "button", id: idKg, class: state.customInputMode === "gkg" ? "on" : "",
      "aria-pressed": state.customInputMode === "gkg" ? "true" : "false",
      onclick: () => setMode("gkg"), text: "g / kg"
    })
  );
}

function renderCustom() {
  state.targetMode = "custom";
  if (!state.profileId) state.profileId = "custom";
  resultCard._shown = customGoalReady();

  const gkg = state.customInputMode === "gkg";
  const err = customGoalError();

  const goalInput = gkg
    ? el("input", {
        type: "number", id: "customGPerKgInput", min: "0.3", max: "3", step: "0.1", inputmode: "decimal",
        value: state.customGPerKgInput, "aria-label": "Protein goal in grams per kilogram",
        placeholder: "e.g. 1.2",
        oninput: (e) => {
          state.customGPerKgInput = e.target.value;
          const v = parseFloat(String(e.target.value).replace(",", "."));
          state.customGPerKg = isFinite(v) && v > 0 ? v : null;
          state.targetMode = "custom";
          syncCustomGrams();
          save();
          updateSetupLive();
        }
      })
    : el("input", {
        type: "number", id: "customGoalInput", min: String(GOAL_G_MIN), max: String(GOAL_G_MAX), step: "1", inputmode: "numeric",
        value: state.customTarget != null ? state.customTarget : "",
        "aria-label": "Daily protein goal in grams",
        placeholder: "e.g. 80",
        oninput: (e) => {
          const v = parseFloat(e.target.value);
          state.customTarget = isFinite(v) && v > 0 ? v : null;
          state.customInputMode = "g";
          state.targetMode = "custom";
          save();
          updateSetupLive();
        }
      });

  const weightBlock = gkg ? (() => {
    const { weightInput, step, unitBtn } = makeWeightControls(updateSetupLive);
    return el("div", { class: "customWeight" },
      el("h3", { class: "subHead", text: "And your weight?" }),
      el("p", { class: "welcomeSub tight", text: "A rough number is fine." }),
      el("div", { class: "weightRow" },
        el("button", { type: "button", class: "stepBtn big", id: "weightMinus", "aria-label": "Decrease weight", onclick: () => step(-1), text: "−" }),
        weightInput,
        el("button", { type: "button", class: "stepBtn big", id: "weightPlus", "aria-label": "Increase weight", onclick: () => step(1), text: "+" })
      ),
      el("div", { class: "unitToggle wide", role: "group", "aria-label": "Weight unit" }, unitBtn("lb"), unitBtn("kg")),
      el("div", { class: "howMath", id: "customMathLine", text: customMathLine() })
    );
  })() : null;

  const details = el("details", { class: "howDetails", id: "howDetails", open: state.showCustom ? true : null,
    ontoggle: (e) => { state.showCustom = e.target.open; } },
    el("summary", { id: "howSummary", text: "How we got this · adjust" }),
    el("div", { class: "howBody" },
      el("div", { class: "howBlock" },
        el("div", { class: "howHead", text: "Your number" }),
        el("div", { class: "howMath", text: gkg ? (customMathLine() || "Enter a rate and your weight.") : (state.customTarget > 0 ? `You entered ${Math.round(state.customTarget)} g a day.` : "Enter a daily goal in grams.") }),
        el("div", { class: "howSmall", text: "This is the number we'll plan around. Tap the goal anytime to edit." })
      ),
      mealsAdjuster()
    )
  );

  return [el("div", { class: "card onboard onboardCustom" + (resultCard._shown ? " hasReveal" : "") },
    el("div", { class: "row between" },
      el("button", { class: "linkish backLink", type: "button", id: "backProfileBtn",
        onclick: startQuiz, text: "‹ Back" }),
      el("div", { class: "stepDots", "aria-label": "Your own goal" },
        el("span", { class: "dot on" }), el("b", { text: "Your own goal" }))
    ),
    el("button", { class: "profilePill", type: "button", id: "profilePill", "aria-label": "My own goal. Tap to change.",
      onclick: startQuiz },
      el("span", { "aria-hidden": "true", text: "🎯" }), el("span", { text: "My own goal" }), el("span", { class: "pillEdit", text: "Change" })),
    el("h2", { class: "welcomeTitle", text: "What's your daily protein goal?" }),
    el("p", { class: "welcomeSub", text: "Enter the number from your care team. You can change it anytime." }),
    modeToggle("customModeG", "customModeGkg"),
    el("div", { class: "goalRow" }, goalInput, el("span", { class: "goalUnit", text: gkg ? "g / kg" : "g / day" })),
    el("p", { class: "howSmall goalHint", text: gkg ? "We'll multiply this by your weight." : "Grams of protein for the whole day." }),
    el("div", { class: "goalError", id: "goalError", hidden: !err, text: err || "" }),
    weightBlock,
    resultCard(),
    el("button", {
      class: "btn btnPrimary btnBlock btnBig", type: "button", id: "toPlanBtn",
      disabled: !planReady(),
      onclick: () => {
        setWeightFromInput();
        syncCustomGrams();
        if (!planReady()) return;
        state.targetMode = "custom";
        if (!state.mealSlots) state.mealSlots = 3;
        state.editGoal = false;
        state.screen = "play";
        state.tab = "add";
        state.filter = "for-you";
        save();
        render();
      },
      text: "Build my plate →"
    }),
    details,
    el("p", { class: "careNote", text: CARE_NOTE })
  )];
}


function shakeFoods() {
  return CONTENT.foods.filter((f) =>
    (f.sets || ["us"]).includes(state.foodSet)
    && (f.id.startsWith("shake-") || f.id === "protein-shake-rtd")
  ).sort((a, b) => b.protein - a.protein);
}

function fmtG(n) {
  const r = Math.round(n * 10) / 10;
  return (Number.isInteger(r) ? String(r) : r.toFixed(1)) + "g";
}

/** Estimated dishes (no generic USDA record): computed from USDA ingredients, always labeled. */
function estBadge(f) {
  if (!f || !f.estimate) return null;
  return el("span", { class: "estBadge", title: "Estimate computed from USDA ingredients", text: "Estimate" });
}
function estNote(f) {
  if (!f || !f.estimate) return null;
  return el("div", { class: "estNote", text: "Estimated from USDA ingredients" + (f.kcal != null ? " · ≈" + f.kcal + " kcal" : "") });
}

/** Manufacturer-label foods not in USDA (Dec 29 2026, David bars): labeled like estimates, with a "Label" note. */
function labelBadge(f) {
  if (!f || !f.label) return null;
  return el("span", { class: "estBadge labelBadge", title: f.label_note || "Values from the manufacturer label", text: "Label" });
}
function labelNote(f) {
  if (!f || !f.label) return null;
  return el("div", { class: "estNote labelNote", text: "From the manufacturer's label (not in USDA)" });
}

/** High-sodium marker (Dr D, Dec 29 2026): calm badge for any food (including custom foods) >= 600 mg Na per serving. */
const HIGH_SODIUM_MG = 600;
function isHighSodium(f) {
  return !!(f && f.sodium != null && Number(f.sodium) >= HIGH_SODIUM_MG);
}
function highSodiumBadge(f) {
  if (!isHighSodium(f)) return null;
  return el("span", { class: "highNaBadge", title: f.sodium + " mg sodium per serving (600 mg or more)", text: "High sodium" });
}
function highSodiumText(f) {
  return isHighSodium(f) ? " [High sodium]" : "";
}

/** USDA "as prepared" salt note (Dr D, Dec 29 2026). */
function mayIncludeSaltNote(f) {
  if (!f || !f.may_include_salt) return null;
  return el("div", { class: "saltNote", text: "USDA prepared value — may include salt" });
}
function mayIncludeSaltText(f) {
  return f && f.may_include_salt ? " (may include salt)" : "";
}

function foodCard(f, showM, mealDone) {
  const inPlan = plannedServings(f.id);
  const grocery = isGroceryItem(f);
  const addBtn = el("button", {
    class: "addBtn" + (inPlan ? " inPlan" : ""), type: "button", id: "add-" + f.id,
    "aria-label": "Add " + f.name + " to " + mealLabel(state.activeMeal) + (inPlan ? " (already " + inPlan + " in today's plan)" : ""),
    onclick: () => addFood(f.id)
  }, "+");
  if (inPlan) addBtn.append(el("span", { class: "addCount", "aria-hidden": "true", text: "×" + inPlan }));
  return el("div", { class: "foodItem" + (inPlan ? " added" : "") + (state.lastAdded === f.id ? " justAdded" : ""), dataset: { id: f.id, group: browseGroup(f) } },
    el("div", { class: "emoji", "aria-hidden": "true", text: f.emoji }),
    el("div", { class: "foodBody" },
      el("div", { class: "name" }, f.name, customBadge(f), estBadge(f), labelBadge(f), highSodiumBadge(f)),
      el("div", { class: "metaLine" },
        el("span", { class: "protBadge", text: fmtG(f.protein) }),
        el("span", { class: "serving", text: f.serving }),
        mealServingsOf(f.id, state.activeMeal) ? el("span", { class: "inMealCount", text: "×" + mealServingsOf(f.id, state.activeMeal) + " in meal" }) : null
      ),
      estNote(f),
      labelNote(f),
      mayIncludeSaltNote(f),
      showM ? mineralChips(f.sodium, true) : null
    ),
    el("div", { class: "foodActions" },
      addBtn,
      f.custom ? el("button", {
        class: "editCustomBtn", type: "button", id: "edit-" + f.id,
        "aria-label": "Edit " + f.name, title: "Edit or delete this custom food",
        onclick: () => openCustomFoodForm({ editId: f.id }),
        text: "Edit"
      }) : null,
      grocery ? el("button", {
        class: "shopBtn", type: "button", id: "shop-" + f.id,
        "aria-label": "Shop for " + shopName(f), title: "Shop for this",
        onclick: () => { state.shopFoodId = f.id; state.sheet = "quick"; render(); },
        text: "🛒"
      }) : null
    )
  );
}

function categoryPills() {
  const searched = searchedFoods();
  const counts = { all: searched.length };
  for (const f of searched) { const g = browseGroup(f); counts[g] = (counts[g] || 0) + 1; }
  const popIds = new Set(popularFoods().map((f) => f.id));
  counts.popular = searched.filter((f) => popIds.has(f.id)).length;
  const setCounts = browseCatCounts();
  let active = state.browseCat || "all";
  if (active !== "all" && !setCounts[active]) active = "all";
  const strip = el("div", { class: "catPills", id: "catPills", role: "tablist", "aria-label": "Food categories" });
  const hasEggs = activeSetFoods().some((f) => f.cat === "egg");
  for (const c of BROWSE_CATS) {
    if (c.id !== "all" && !setCounts[c.id]) continue;
    const n = counts[c.id] || 0;
    const on = active === c.id;
    const dairyOnly = c.id === "dairy" && !hasEggs;
    strip.append(el("button", {
      type: "button", role: "tab", "aria-selected": on ? "true" : "false",
      class: "catPill" + (on ? " on" : "") + (!n && !on ? " empty" : ""),
      id: "cat-" + c.id,
      onclick: () => { state.browseCat = c.id; render(); },
    },
      el("span", { class: "catEmoji", "aria-hidden": "true", text: dairyOnly ? "🥛" : c.emoji }),
      el("span", { text: dairyOnly ? "Dairy" : c.label }),
      el("span", { class: "catCount", text: String(n) })
    ));
  }
  return strip;
}

function browseToolbar(total) {
  const sort = effectiveSort();
  const sel = el("select", {
    id: "sortSelect", class: "sortSelect", "aria-label": "Sort foods",
    onchange: (e) => { state.sortBy = e.target.value; render(); }
  }, ...SORT_OPTIONS.filter((o) => !o.mineral || mineralsOn()).map((o) => el("option", { value: o.id, text: o.label })));
  sel.value = sort;
  // set selected option explicitly (attribute-based)
  for (const opt of sel.children) if (opt.getAttribute("value") === sort) opt.setAttribute("selected", "");
  return el("div", { class: "browseBar", id: "browseBar" },
    el("div", { class: "browseCount", id: "browseCount" },
      el("b", { text: String(total) }), " " + (total === 1 ? "food" : "foods")
    ),
    el("label", { class: "sortWrap", for: "sortSelect" },
      el("span", { class: "sortLabel", text: "Sort" }),
      sel
    )
  );
}

function groceryBar() {
  const n = shoppingListItems().length;
  if (!state.plan.length) return null;
  return el("button", {
    class: "groceryBar", type: "button", id: "groceryBarBtn",
    onclick: () => { state.sheet = "shop"; render(); },
  },
    el("span", { class: "gbIcon", "aria-hidden": "true", text: "🛒" }),
    el("span", { class: "gbText" },
      el("b", { text: "Shop today's list" }),
      el("span", { text: n ? n + (n === 1 ? " grocery item" : " grocery items") + " · Amazon, Costco, Walmart, Instacart" : "No grocery items yet" })
    ),
    el("span", { class: "gbArrow", "aria-hidden": "true", text: "›" })
  );
}

function renderAddTab() {
  const showM = profile()?.show_minerals;
  const done = dayComplete();
  const mealDone = mealConfirmed(state.activeMeal);
  const mealReached = mealComplete(state.activeMeal);
  const left = mealLeft(state.activeMeal);
  // Suggestions continue after the meal target is reached, and on a confirmed meal (adding there is allowed).
  const suggestions = suggestForMeal(3);

  // Shown above the builder once every meal is confirmed; it no longer replaces the food list.
  const doneCard = done ? el("div", { class: "card celebrate", id: "doneCard" },
        el("div", { class: "celebEmoji", text: "🎉" }),
        el("h2", { text: "You finished today's plan" }),
        el("p", { class: "muted", text: "Nice work. Share your plan, or shop for today's groceries." }),
        shareActionsRow(),
        el("button", { class: "btn btnPrimary btnBlock", type: "button", id: "doneSeePlanBtn",
          onclick: () => openResults(), text: "✓ Finish & See My Plan" }),
        el("button", { class: "btn btnGhost btnBlock", type: "button", id: "viewPlateBtn",
          onclick: () => { state.tab = "plate"; render(); }, text: "See your plate" }),
        savedDaysEntry("done")
  ) : null;

  const role = activeMealRole();
  const roleEmoji = { breakfast: "🌅", lunch: "☀️", dinner: "🌙", snack: "🍎" }[role] || "🍽️";
  const guide = el("div", { class: "card guide" },
    el("div", { class: "row between" },
      el("div", { class: "mealHeading" },
        el("span", { class: "mealBadge", text: roleEmoji + " " + mealLabel(state.activeMeal) }),
        left != null && !mealDone && !mealReached ? el("div", { class: "leftCue" }, el("b", { text: left + "g" }), " left for this meal") : null
      )
    ),
    mealDone
      ? el("div", { class: "nextMealBlock mealConfirmBlock", id: "mealConfirmedBlock" },
          el("p", { class: "statusLine good", id: "mealConfirmedCue", text: mealLabel(state.activeMeal) + " is marked done ✓. You can still add foods here, or reopen it." }),
          el("div", { class: "mealConfirmRow" },
            el("button", { class: "btn btnGhost", type: "button", id: "reopenMealBtn",
              onclick: () => reopenMeal(state.activeMeal), text: "Reopen meal" }),
            nextOpenMeal() != null ? el("button", {
              class: "btn btnPrimary", type: "button", id: "nextMealBtn",
              onclick: () => { const n = nextOpenMeal(); if (n == null) { render(); return; } state.activeMeal = n; save(); render(); },
              text: "Next: " + mealLabel(nextOpenMeal()) + " →"
            }) : null
          )
        )
      : el("div", {},
          mealReached ? el("p", { class: "statusLine good mealReachedCue", id: "mealReachedCue",
            text: "Protein target reached for " + mealLabel(state.activeMeal) + ". Keep adding if you like, and tap Done when this meal is finished." }) : null,
          el("div", { class: "suggestLabel", text: "Top picks for this meal" }),
          el("div", { class: "suggestRow", id: "suggestRow" },
            ...suggestions.map((f) => el("button", {
              type: "button", class: "suggestCardBtn", id: "sug-" + f.id,
              onclick: () => addFood(f.id),
            },
              el("span", { class: "emoji", text: f.emoji }),
              el("span", { class: "sugBody" }, el("span", { class: "name" }, f.name, estBadge(f), labelBadge(f)), el("span", { class: "sugServing", text: f.serving })),
              el("span", { class: "sugProt" }, el("b", { text: fmtG(f.protein) }), el("span", { text: "Add" }))
            ))
          ),
          suggestions.length ? el("button", {
            class: "btn btnGhost btnBlock", type: "button", id: "fillMealBtn",
            onclick: () => { if (suggestions[0]) addFood(suggestions[0].id); },
            text: "Quick-add " + suggestions[0].emoji + " " + suggestions[0].name
          }) : null,
          el("button", { class: "btn btnPrimary btnBlock mealDoneBtn" + (mealReached ? " ready" : ""), type: "button", id: "mealDoneBtn",
            onclick: () => confirmMeal(state.activeMeal), text: "Done with this meal ✓" })
        )
  );

  const foods = filteredFoods();
  const list = el("div", { class: "foodList browseList", id: "foodList" });
  foods.forEach((f) => list.append(foodCard(f, showM, mealDone)));
  if (!foods.length) {
    list.append(el("div", { class: "emptyBrowse", id: "emptyBrowse" },
      el("p", { class: "muted", text: state.query ? "No foods match “" + state.query + "” here." : "No foods in this category." }),
      el("button", { class: "btn btnPrimary", type: "button", id: "emptyAddCustomBtn",
        onclick: () => openCustomFoodForm({ name: state.query.trim() }),
        text: state.query.trim() ? "+ Add “" + state.query.trim() + "” as your own food" : "+ Add your own food" }),
      el("button", { class: "btn btnGhost", type: "button", id: "resetBrowseBtn",
        onclick: () => { state.query = ""; state.browseCat = "all"; render(); }, text: "Show all foods" })
    ));
  }

  const search = el("div", { class: "searchWrap" },
    el("span", { class: "searchIcon", "aria-hidden": "true", text: "🔎" }),
    el("input", {
      type: "search", id: "foodSearch", placeholder: "Search foods…",
      "aria-label": "Search foods", autocomplete: "off",
      value: state.query,
      oninput: (e) => { state.query = e.target.value; render(); }
    }),
    state.query ? el("button", { class: "searchClear", type: "button", id: "searchClearBtn", "aria-label": "Clear search",
      onclick: () => { state.query = ""; render(); const n = document.getElementById("foodSearch"); if (n) n.focus(); }, text: "✕" }) : null
  );

  const browse = el("div", { class: "card browseCard", id: "browseCard" },
    el("div", { class: "browseHead" },
      el("h2", { class: "browseTitle", text: "Browse foods" }),
      el("button", { class: "btn btnGhost addCustomTopBtn", type: "button", id: "addCustomFoodBtn",
        onclick: () => openCustomFoodForm({ name: state.query.trim() }),
        text: "+ Add food" })
    ),
    search,
    categoryPills(),
    browseToolbar(foods.length),
    mealDone ? el("p", { class: "muted tiny", id: "confirmedAddNote", text: mealLabel(state.activeMeal) + " is marked done. Foods you add here still count, and it stays marked done." }) : null,
    list,
    el("div", { class: "addCustomRow", id: "addCustomRow" },
      el("span", { text: "Can't find it? Add your own food or scan a label." }),
      el("button", { class: "btn btnGhost", type: "button", id: "addCustomFoodBottomBtn",
        onclick: () => openCustomFoodForm({ name: state.query.trim() }),
        text: "+ Add your own food" })
    )
  );

  return el("div", {},
    progressHero(),
    inThisMealStrip(),
    doneCard,
    setSwitch(),
    guide,
    groceryBar(),
    browse,
    loadSavedDays().length ? savedDaysEntry("build") : null
  );
}

function renderPlateTab() {
  const showM = profile()?.show_minerals;
  const list = el("div", { class: "foodList", id: "planList" });
  if (!state.plan.length) {
    list.append(el("p", { class: "muted", text: "Empty plate. Grab something from Add." }));
  } else {
    state.plan.forEach((item, idx) => {
      const f = foodById(item.id);
      if (!f) return;
      list.append(
        el("div", { class: "planItem", dataset: { id: f.id } },
          el("div", { class: "emoji", text: f.emoji }),
          el("div", {},
            el("div", { class: "name" }, f.name, customBadge(f), estBadge(f), labelBadge(f), highSodiumBadge(f)),
            el("div", { class: "meta", text: `${mealLabel(item.meal ?? 0)} · ${item.servings}× · ${Math.round(f.protein * item.servings * 10) / 10}g` }),
            el("div", { class: "meta servingPlate", text: f.serving }),
            estNote(f),
            labelNote(f),
            mayIncludeSaltNote(f),
            showM && f.sodium != null ? mineralChips(Math.round(f.sodium * item.servings), true) : null
          ),
          el("div", {},
            el("div", { class: "qty" },
              el("button", { type: "button", "aria-label": "Less", onclick: () => changeServingsAt(idx, -0.5), text: "−" }),
              el("span", { text: String(item.servings) }),
              el("button", { type: "button", "aria-label": "More", onclick: () => changeServingsAt(idx, 0.5), text: "+" })
            ),
            el("button", { class: "remove", type: "button", onclick: () => changeServingsAt(idx, -item.servings), text: "Remove" })
          )
        )
      );
    });
  }
  return el("div", {},
    progressHero(),
    el("div", { class: "card" },
      el("div", { class: "row between" },
        el("h2", { text: "Your plate" }),
        state.plan.length ? el("button", { class: "linkish danger", type: "button", id: "clearPlanBtn", onclick: clearPlan, text: "Clear" }) : null
      ),
      list
    ),
    state.plan.length ? el("button", { class: "btn btnPrimary btnBlock plateDoneBtn", type: "button", id: "plateDoneBtn",
      onclick: () => openResults(), text: (dayComplete() || dayGoalReached()) ? "✓ Finish & See My Plan" : "📋 See My Day Plan" }) : null,
    savedDaysEntry("plate"),
    state.plan.length ? el("div", { class: "card", id: "shareCardPlate" },
      el("div", { class: "suggestLabel", text: "Share & shop" }),
      shareActionsRow()
    ) : null
  );
}

function sourceItems() {
  const items = [];
  const order = ["ckd", "dialysis", "general", "older", "athlete"];
  for (const id of order) {
    const p = CONTENT.profiles[id];
    if (!p) continue;
    items.push(el("div", { class: "sourceItem" },
      el("div", { class: "howHead", text: p.label }),
      el("p", { class: "howSmall", text: p.citation || p.about || "" }),
      p.citation_url
        ? el("a", { href: p.citation_url, target: "_blank", rel: "noopener noreferrer", text: "Open source" })
        : null
    ));
  }
  return items;
}

function renderMoreTab() {
  const p = profile();
  return el("div", {},
    el("div", { class: "card" },
      el("h2", { text: "More" }),
      el("p", { class: "muted", text: p ? `${p.label} · target ${dailyTarget() || "—"}g` : "" }),
      el("button", { class: "btn btnGhost btnBlock", type: "button", id: "editTargetBtn",
        onclick: goToSetupScreen, text: "Edit weight / target" }),
      el("button", { class: "btn btnGhost btnBlock", type: "button", id: "changeProfileBtn",
        onclick: startQuiz, text: "Change profile" }),
      el("button", { class: "btn btnDanger btnBlock", type: "button", id: "clearAllBtn",
        onclick: () => { if (confirm("Clear this device's saved plan?")) clearAll(); },
        text: "Clear saved plan" }),
      el("p", { class: "disclaimer", text: shortDisclaimer() }),
      DRAFT ? el("p", { class: "tiny muted", id: "draftSignoffNote", text: p ? "Guideline rates need Dr D sign-off." : "" }) : null,
      el("div", { class: "footerLinks" },
        el("a", { href: "privacy.html", text: "Privacy" }),
        DRAFT ? el("a", { href: "CONTENT_REVIEW.md", id: "reviewFileLink", text: "Review file" }) : null
      )
    ),
    renderMoreCustomFoodsCard(),
    el("div", { class: "card", id: "aboutSources" },
      el("h2", { text: "About & sources" }),
      el("p", { class: "muted", text: "Protein goals in this app come from published nutrition guidelines. They are for learning only — your care team has the final say." }),
      el("p", { class: "groupNote kidneyNote", text: KIDNEY_CARE_NOTE }),
      ...sourceItems(),
      el("div", { class: "sourceItem", id: "calorieSourcesAbout" },
        el("div", { class: "howHead", text: "Calorie allowance & weight-change estimate" }),
        el("p", { class: "howSmall", text: "For CKD and dialysis, the calorie allowance uses 30 kcal/kg/day, the midpoint of the KDOQI 2020 range of 25–35 kcal/kg/day. For general adult, older adult, athlete (35 kcal/kg/day) and custom goals, the allowance is an educational default, not a guideline value. You can enter your own allowance from your doctor or dietitian." }),
        el("p", { class: "howSmall", text: "The 30-day weight-change estimate (not shown for CKD or dialysis) uses the 3,500 kcal per lb (7,700 kcal per kg) rule of thumb (Wishnofsky M, American Journal of Clinical Nutrition, 1958). This static rule tends to overestimate real weight change over time as metabolism adapts (Hall KD et al., Quantification of the effect of energy imbalance on bodyweight, Lancet, 2011)." })),
      el("div", { class: "sourceItem", id: "estimatedValuesDisclaimer" },
        el("div", { class: "howHead", text: "Estimated nutrition values" }),
        el("p", { class: "howSmall", text: ESTIMATED_VALUES_DISCLAIMER.replace(/^Estimated nutrition values: /, "") })),
      el("div", { class: "sourceItem", id: "customFoodsAbout" },
        el("div", { class: "howHead", text: "Your custom foods & label scanning" }),
        el("p", { class: "howSmall", text: CUSTOM_FOODS_ABOUT_NOTE }))
    )
  );
}


/* ---------- 🎮 Play: protein games, streaks & badges (draft). Reads USDA values only; never changes them. ---------- */
const PLAY_KEY = "protein-planner-play-v1";
const PLAY_SET_LABELS = { us: "Everyday US", veg: "Vegetarian", desi: "Desi veg", desinv: "Desi non-veg" };
const GUESS_BUCKETS = [
  { id: 0, label: "Under 8g" },
  { id: 1, label: "8–15g" },
  { id: 2, label: "16–25g" },
  { id: 3, label: "25g+" },
];
/** Bucket edges follow the button labels: <8 · 8–15 · 16–25 · >25 (values between 15 and 16 → 8–15g). */
function guessBucket(p) {
  if (p < 8) return 0;
  if (p < 16) return 1;
  if (p <= 25) return 2;
  return 3;
}
const BADGES = [
  { id: "streak3", emoji: "🔥", name: "3-in-a-row", how: "Get 3 right in a row in Higher or Lower" },
  { id: "pro", emoji: "🏆", name: "Protein Pro", how: "Get 7 right in a row in Higher or Lower" },
  { id: "daily", emoji: "📅", name: "Daily Player", how: "Finish a Daily Challenge" },
  { id: "plate", emoji: "🍽️", name: "Plate Builder", how: "Finish a meal in your plan" },
  { id: "goal", emoji: "🎯", name: "Goal Crusher", how: "Hit today's protein goal" },
  { id: "plant", emoji: "🌱", name: "Plant Power", how: "Add 3 different plant foods" },
];

function defaultPlay() {
  return {
    duelStreak: 0, duelBest: 0, guessStreak: 0, guessBest: 0,
    dailyDone: {}, dailyStreak: 0, dailyLast: null,
    badges: {}, plants: [], dailyRuns: {},
  };
}
let play = loadPlay();
function loadPlay() {
  const d = defaultPlay();
  try {
    const raw = localStorage.getItem(PLAY_KEY);
    if (!raw) return d;
    const s = JSON.parse(raw) || {};
    for (const k of ["duelStreak", "duelBest", "guessStreak", "guessBest", "dailyStreak"]) if (Number.isFinite(s[k])) d[k] = s[k];
    for (const k of ["dailyDone", "badges", "dailyRuns"]) if (s[k] && typeof s[k] === "object") d[k] = s[k];
    if (Array.isArray(s.plants)) d.plants = s.plants;
    if (typeof s.dailyLast === "string") d.dailyLast = s.dailyLast;
  } catch (_) { /* ignore */ }
  return d;
}
function savePlay() {
  try { localStorage.setItem(PLAY_KEY, JSON.stringify(play)); } catch (_) { /* ignore */ }
}

function dateKeyOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dailyStreakNow() {
  if (!play.dailyLast) return 0;
  if (play.dailyLast === todayKey() || play.dailyLast === dateKeyOffset(-1)) return play.dailyStreak || 0;
  return 0;
}

/** Ready-to-eat foods from the active set: no dry/uncooked ingredients, no raw items, no dry protein powders. */
function gameFoods() {
  return activeSetFoods().filter((f) =>
    !f.custom
    && !isDryIngredient(f)
    && !/\braw\b/i.test(f.name)
    && !(f.cat === "supplement" && /powder/i.test(f.name))
  );
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffled(arr, rnd) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** 5-round daily puzzle: seeded by local date + food set, always a mix of duels and guesses. */
function buildDailyRounds(dateKey, setId) {
  const rnd = mulberry32(hashSeed("pp-daily|" + dateKey + "|" + setId));
  const pool = CONTENT.foods.filter((f) => (f.sets || ["us"]).includes(setId))
    .filter((f) => !isDryIngredient(f) && !/\braw\b/i.test(f.name) && !(f.cat === "supplement" && /powder/i.test(f.name)))
    .sort((a, b) => a.id.localeCompare(b.id));
  const nDuels = 2 + Math.floor(rnd() * 2); // 2 or 3 duels
  const types = shuffled([...Array(nDuels).fill("duel"), ...Array(5 - nDuels).fill("guess")], rnd);
  const used = new Set();
  const rounds = [];
  for (const type of types) {
    if (type === "guess") {
      // spread guesses across buckets when possible
      const order = shuffled(pool.filter((f) => !used.has(f.id)), rnd);
      const want = Math.floor(rnd() * 4);
      const f = order.find((x) => guessBucket(x.protein) === want) || order[0];
      used.add(f.id);
      rounds.push({ type: "guess", id: f.id });
    } else {
      let pair = null;
      for (let t = 0; t < 200 && !pair; t++) {
        const a = pool[Math.floor(rnd() * pool.length)];
        const b = pool[Math.floor(rnd() * pool.length)];
        if (a.id === b.id || Math.abs(a.protein - b.protein) < 2) continue;
        if (t < 120 && (used.has(a.id) || used.has(b.id))) continue;
        pair = rnd() < 0.5 ? [a, b] : [b, a];
      }
      used.add(pair[0].id); used.add(pair[1].id);
      rounds.push({ type: "duel", a: pair[0].id, b: pair[1].id });
    }
  }
  return rounds;
}

function dailyRunKey() { return todayKey() + "|" + state.foodSet; }
function dailyRun() {
  const key = dailyRunKey();
  let run = play.dailyRuns[key];
  const valid = run && Array.isArray(run.rounds) && run.rounds.length === 5 && run.rounds.every((r) =>
    r.type === "guess" ? !!foodById(r.id) : (!!foodById(r.a) && !!foodById(r.b)));
  if (!valid) {
    run = { rounds: buildDailyRounds(todayKey(), state.foodSet), answers: [], picks: [] };
    play.dailyRuns[key] = run;
    // prune old days
    for (const k of Object.keys(play.dailyRuns)) if (!k.startsWith(todayKey())) delete play.dailyRuns[k];
    savePlay();
  }
  if (!Array.isArray(run.answers)) run.answers = [];
  if (!Array.isArray(run.picks)) run.picks = [];
  return run;
}
function dailyScore(run) { return run.answers.filter(Boolean).length; }
function dailyGrid(run) { return "💪" + run.answers.map((ok) => (ok ? "🟩" : "🟥")).join(""); }
function dailyShareText(run) {
  return "Protein Planner · Daily Challenge " + todayKey() + "\n" + dailyGrid(run) + "\n" + dailyScore(run) + "/5 · " + (PLAY_SET_LABELS[state.foodSet] || "");
}

function unlockBadge(id) {
  if (play.badges[id]) return false;
  play.badges[id] = todayKey();
  return true;
}
let badgeToastQueue = [];
function noteBadges(ids) {
  const fresh = ids.filter((id) => id && unlockBadge(id));
  if (fresh.length) {
    savePlay();
    badgeToastQueue.push(...fresh);
  }
}

/** Called after plan changes: unlock planner badges + celebrate finished meals / daily goal. */
function checkPlannerAchievements(before) {
  const newly = [];
  let mealNow = false, dayNow = false;
  for (let i = 0; i < state.mealSlots; i++) if (mealConfirmed(i) && !before.meals[i]) mealNow = true;
  dayNow = dayComplete() && !before.day;
  if (mealNow || before.meals.some(Boolean) || [...Array(state.mealSlots).keys()].some((i) => mealConfirmed(i))) newly.push("plate");
  if (dayGoalReached()) newly.push("goal");
  const plants = new Set(play.plants || []);
  for (const item of state.plan) {
    const f = foodById(item.id);
    if (f && f.plant && browseGroup(f) === "beans" || (f && f.plant && browseGroup(f) === "nuts")) plants.add(f.id);
  }
  play.plants = [...plants];
  if (plants.size >= 3) newly.push("plant");
  noteBadges(newly);
  savePlay();
  if (dayNow) celebrate("goal");
  else if (mealNow) celebrate("meal");
}
function plannerSnapshot() {
  const meals = [];
  for (let i = 0; i < state.mealSlots; i++) meals.push(mealConfirmed(i));
  return { meals, day: dayComplete(), goal: dayGoalReached() };
}

function celebrate(kind) {
  if (kind === "goal" || kind === "meal") { showCongrats(kind); return; }
  if (prefersReducedMotion()) { state.celebrateStatic = kind; return; }
  state.celebrate = kind;
}

/** Plate-completion congratulations: warm, tailored, non-blocking, easy to dismiss or keep tweaking. */
function plateFoodNames(meal) {
  const names = [];
  for (const item of state.plan) {
    if (meal != null && (item.meal ?? 0) !== meal) continue;
    const f = foodById(item.id);
    if (f && !names.includes(f.name)) names.push(f.name);
  }
  return names;
}
function joinAnd(names) {
  if (names.length <= 1) return names[0] || "";
  if (names.length === 2) return names[0] + " and " + names[1];
  return names.slice(0, -1).join(", ") + ", and " + names[names.length - 1];
}
function joinNames(names) {
  const short = names.map((n) => n.replace(/\s*\(.*?\)\s*/g, " ").replace(/,.*$/, "").trim());
  if (short.length <= 1) return short[0] || "";
  if (short.length === 2) return short[0] + " and " + short[1];
  return short.slice(0, 2).join(", ") + " and " + (short.length - 2) + " more";
}
function congratsContent(kind, meal) {
  const g = (x) => Math.round(x * 10) / 10;
  if (kind === "goal") {
    const names = plateFoodNames(null);
    return { emoji: "🏆", title: "Congratulations! Your plate is complete!",
      msg: "You reached today's protein goal: " + g(totals().protein) + "g" + (names.length ? " with " + joinNames(names) : "") + ". Wonderful planning!" };
  }
  if (kind === "meal") {
    const m = meal ?? state.activeMeal;
    const names = plateFoodNames(m);
    return { emoji: "🎉", title: mealLabel(m) + " is complete!",
      msg: "Great job! " + (names.length ? joinNames(names) + " give" + (names.length === 1 ? "s" : "") + " " : "") + mealLabel(m).toLowerCase() + " " + g(mealProtein(m)) + "g of protein. Keep it up!" };
  }
  const names = plateFoodNames(null);
  const t = dailyTarget();
  const p = totals().protein;
  if (dayComplete()) return congratsContent("goal");
  const pct = t ? Math.round((p / t) * 100) : 0;
  return { emoji: "👏", title: "Nice plate so far!",
    msg: (names.length ? joinNames(names) + ": " : "") + g(p) + "g of protein" + (t ? " (" + pct + "% of today's goal)" : "") + ". Every bit counts. Keep building whenever you're ready!" };
}
function showCongrats(kind, meal) {
  state.congrats = { kind, meal: meal ?? state.activeMeal, at: Date.now() };
  if (!prefersReducedMotion()) state.celebrateBurst = true;
  scheduleCongratsDismiss();
  const app = document.getElementById("app");
  congratsScrollBase = app ? app.scrollTop : 0;
}
let congratsTimer = null;
let congratsScrollBase = null;
const CONGRATS_AUTO_DISMISS_MS = 7000;
function scheduleCongratsDismiss() {
  clearTimeout(congratsTimer);
  congratsTimer = setTimeout(() => { if (state.congrats) dismissCongrats(); }, CONGRATS_AUTO_DISMISS_MS);
}
function dismissCongrats() {
  clearTimeout(congratsTimer);
  state.congrats = null;
  const n = document.getElementById("congratsCard");
  if (n) n.remove();
}
function congratsCard() {
  const c = state.congrats;
  const info = congratsContent(c.kind, c.meal);
  const reduced = prefersReducedMotion();
  const card = el("div", { class: "congratsCard" + (reduced ? " reduced" : ""), id: "congratsCard", role: "status", "aria-live": "polite" },
    el("div", { class: "congratsBurst", "aria-hidden": "true" }, reduced ? null : el("span", { class: "congratsRing" })),
    el("div", { class: "congratsEmoji", "aria-hidden": "true", text: info.emoji }),
    el("div", { class: "congratsBody" },
      el("div", { class: "congratsTitle", text: info.title }),
      el("p", { class: "congratsMsg", text: info.msg }),
      el("div", { class: "congratsActions" },
        el("button", { class: "btn btnPrimary congratsBtn", type: "button", id: "congratsPlateBtn",
          onclick: () => openResults(), text: "See my day plan" }),
        el("button", { class: "btn btnGhost congratsBtn", type: "button", id: "congratsKeepBtn",
          onclick: () => dismissCongrats(), text: "Keep building" })
      )
    ),
    el("button", { class: "congratsClose", type: "button", id: "congratsCloseBtn", "aria-label": "Dismiss congratulations",
      onclick: () => dismissCongrats(), text: "✕" })
  );
  return card;
}
function confettiLayer(kind) {
  const colors = ["#14b8a6", "#f59e0b", "#f43f5e", "#22c55e", "#38bdf8", "#a78bfa", "#fde047"];
  const layer = el("div", { class: "confettiLayer", "aria-hidden": "true", id: "confettiLayer" });
  for (let i = 0; i < 36; i++) {
    const left = Math.random() * 100;
    const delay = Math.random() * 0.25;
    const dur = 1.3 + Math.random() * 0.9;
    const rot = Math.floor(Math.random() * 360);
    layer.append(el("i", { class: "confettiBit" + (i % 3 === 0 ? " round" : ""), style: {
      left: left + "%", background: colors[i % colors.length], animationDelay: delay + "s",
      animationDuration: dur + "s", transform: "rotate(" + rot + "deg)",
    } }));
  }
  const msg = kind === "goal" ? "🎯 Daily goal hit!" : kind === "daily" ? "📅 Daily Challenge done!" : "🍽️ Meal complete!";
  layer.append(el("div", { class: "confettiMsg", text: msg }));
  setTimeout(() => layer.remove(), 2600);
  return layer;
}

/* ----- endless modes (in-memory rounds) ----- */
const endless = { duel: null, guess: null };

function newDuelRound() {
  const pool = gameFoods();
  let a, b, tries = 0;
  do {
    a = pool[Math.floor(Math.random() * pool.length)];
    b = pool[Math.floor(Math.random() * pool.length)];
    tries++;
  } while ((a.id === b.id || Math.abs(a.protein - b.protein) < 2) && tries < 500);
  if (Math.random() < 0.5) [a, b] = [b, a];
  endless.duel = { a: a.id, b: b.id, pick: null, set: state.foodSet };
}
function newGuessRound() {
  const pool = gameFoods();
  let f, tries = 0;
  do { f = pool[Math.floor(Math.random() * pool.length)]; tries++; }
  while (endless.guess && f.id === endless.guess.id && tries < 20 && pool.length > 1);
  endless.guess = { id: f.id, pick: null, set: state.foodSet };
}

function openGameMode(mode) {
  state.gameMode = mode;
  state.dailyReveal = null;
  if (mode === "duel") newDuelRound();
  if (mode === "guess") newGuessRound();
  if (mode === "daily") dailyRun();
  render();
  const app = document.getElementById("app");
  if (app) app.scrollTop = 0;
}

function answerDuel(side) {
  const d = endless.duel;
  if (!d || d.pick) return;
  d.pick = side;
  const a = foodById(d.a), b = foodById(d.b);
  const winner = a.protein > b.protein ? "a" : "b";
  d.correct = side === winner;
  if (d.correct) {
    play.duelStreak += 1;
    play.duelBest = Math.max(play.duelBest, play.duelStreak);
  } else play.duelStreak = 0;
  const ids = [];
  if (play.duelBest >= 3) ids.push("streak3");
  if (play.duelBest >= 7) ids.push("pro");
  noteBadges(ids);
  savePlay();
  render();
}

function answerGuess(bucket) {
  const g = endless.guess;
  if (!g || g.pick != null) return;
  g.pick = bucket;
  const f = foodById(g.id);
  g.correct = guessBucket(f.protein) === bucket;
  if (g.correct) {
    play.guessStreak += 1;
    play.guessBest = Math.max(play.guessBest, play.guessStreak);
  } else play.guessStreak = 0;
  savePlay();
  render();
}

function answerDaily(pick) {
  const run = dailyRun();
  const i = run.answers.length;
  if (i >= 5 || state.dailyReveal) return;
  const r = run.rounds[i];
  let ok;
  if (r.type === "duel") {
    const a = foodById(r.a), b = foodById(r.b);
    ok = pick === (a.protein > b.protein ? "a" : "b");
  } else ok = guessBucket(foodById(r.id).protein) === pick;
  run.answers.push(ok);
  run.picks.push(pick);
  state.dailyReveal = { index: i, ok };
  if (run.answers.length === 5) {
    const today = todayKey();
    if (!play.dailyDone[today]) {
      play.dailyStreak = play.dailyLast === dateKeyOffset(-1) ? (play.dailyStreak || 0) + 1 : 1;
      play.dailyLast = today;
    }
    play.dailyDone[today] = true;
    noteBadges(["daily"]);
    celebrate("daily");
  }
  savePlay();
  render();
}
function nextDailyRound() { state.dailyReveal = null; render(); }

/** "+ Add to plate" from a game: adds to the active meal without leaving the game. */
function gameAddToPlate(id) {
  const before = plannerSnapshot();
  const mealBefore = mealComplete(state.activeMeal);
  const existing = state.plan.find((x) => x.id === id && (x.meal ?? 0) === state.activeMeal);
  if (existing) existing.servings += 1;
  else state.plan.push({ id, servings: 1, meal: state.activeMeal });
  save();
  checkPlannerAchievements(before);
  const f = foodById(id);
  flash("Added " + f.emoji + " " + f.name + " to " + mealLabel(state.activeMeal) + (mealBefore ? "" : ""));
  offerUndo(id, state.activeMeal, 1, before);
  render();
}

function gameAddBtn(f) {
  const n = plannedServings(f.id);
  return el("button", {
    type: "button", class: "gameAddBtn" + (n ? " inPlan" : ""), id: "game-add-" + f.id,
    "aria-label": "Add " + f.name + " to " + mealLabel(state.activeMeal),
    onclick: (e) => { e.stopPropagation(); gameAddToPlate(f.id); },
  }, n ? "✓ On plate ×" + n : "+ Add to plate");
}

function gameMineralChips(f) {
  return mineralsOn() ? mineralChips(f.sodium, true) : null;
}

/** Game prompts hide protein amounts written into food names, e.g. "(30 g)". Build/Plate keep full names. */
function gameFoodName(f) {
  if (!f) return "";
  return String(f.name).replace(/\s*\(\s*\d+(?:\.\d+)?\s*g\s*\)/gi, "").replace(/\s{2,}/g, " ").trim() || f.name;
}

/** Short, non-clinical tip shown after a game answer. Uses only the food's own USDA serving and protein. */
function gameTip(foods) {
  const list = foods.filter(Boolean);
  if (!list.length) return null;
  const text = list.length === 2
    ? "💡 Tip: compare the protein for the serving shown under each food. A bigger serving can hold more protein."
    : "💡 Tip: the protein shown is for the serving listed (" + list[0].serving + "), not the whole package.";
  return el("p", { class: "gameTip", id: "gameTip", text });
}

function duelCards(aId, bId, pick, onPick, opts = {}) {
  const a = foodById(aId), b = foodById(bId);
  const revealed = pick != null;
  const winner = a.protein > b.protein ? "a" : "b";
  const card = (f, side) => {
    const isWinner = revealed && winner === side;
    const isPick = revealed && pick === side;
    const cls = "duelCard" + (revealed ? " revealed" : "") + (isWinner ? " winner" : "") + (revealed && !isWinner ? " loser" : "") + (isPick ? " picked" : "");
    const kids = [
      el("span", { class: "duelEmoji", "aria-hidden": "true", text: f.emoji }),
      el("span", { class: "duelName", text: gameFoodName(f) }),
      el("span", { class: "duelServing", text: f.serving }),
    ];
    if (revealed) {
      kids.push(el("span", { class: "duelProt", id: "duel-prot-" + side, text: fmtG(f.protein) }));
      kids.push(el("span", { class: "duelProtLabel", text: "protein" }));
      const chips = gameMineralChips(f);
      if (chips) kids.push(chips);
      if (isWinner) kids.push(el("span", { class: "duelTag win", text: "More protein" }));
      if (isPick) kids.push(el("span", { class: "duelTag " + (isWinner ? "ok" : "bad"), text: isWinner ? "Your pick ✓" : "Your pick ✗" }));
    } else {
      kids.push(el("span", { class: "duelTap", text: "Tap if more" }));
    }
    const node = revealed
      ? el("div", { class: cls, id: "duel-" + side, dataset: { id: f.id } }, ...kids, gameAddBtn(f))
      : el("button", { type: "button", class: cls, id: "duel-" + side, dataset: { id: f.id },
          "aria-label": gameFoodName(f) + ", " + f.serving + ". Tap if this has more protein.",
          onclick: () => onPick(side) }, ...kids);
    return node;
  };
  return el("div", { class: "duelArena" },
    card(a, "a"),
    el("div", { class: "duelVs", "aria-hidden": "true", text: "VS" }),
    card(b, "b")
  );
}

function guessCard(id) {
  const f = foodById(id);
  return el("div", { class: "guessCard", id: "guessCard", dataset: { id: f.id } },
    el("span", { class: "guessEmoji", "aria-hidden": "true", text: f.emoji }),
    el("span", { class: "guessName", text: gameFoodName(f) }),
    el("span", { class: "guessServing", text: f.serving })
  );
}

function guessButtons(pick, foodId, onPick) {
  const f = foodById(foodId);
  const correct = guessBucket(f.protein);
  return el("div", { class: "guessGrid", id: "guessGrid" },
    ...GUESS_BUCKETS.map((b) => {
      let cls = "guessBtn";
      if (pick != null) {
        if (b.id === correct) cls += " correct";
        else if (b.id === pick) cls += " wrong";
        else cls += " dim";
      }
      return el("button", { type: "button", class: cls, id: "guess-" + b.id, disabled: pick != null,
        onclick: () => onPick(b.id) },
        el("span", { text: b.label }),
        pick != null && b.id === correct ? el("span", { class: "guessMark", text: "✓" }) : null,
        pick != null && b.id === pick && b.id !== correct ? el("span", { class: "guessMark", text: "✗" }) : null
      );
    })
  );
}

function reactionLine(correct, streak, kind) {
  const good = kind === "guess"
    ? ["Nice!", "Spot on!", "You know your protein!", "Great guess!"]
    : ["Nice!", "Great call!", "Protein eye!", "You got it!"];
  const bad = ["Surprise!", "Tricky one!", "Good try!", "Now you know!"];
  const list = correct ? good : bad;
  const word = list[Math.abs(streak + (correct ? 0 : 1)) % list.length];
  return el("div", { class: "reaction " + (correct ? "good" : "bad"), id: "reaction", role: "status" },
    el("b", { text: (correct ? "✅ " : "💡 ") + word }),
    el("span", { text: correct ? (streak > 1 ? " " + streak + " in a row!" : "") : " Streak reset." })
  );
}

function streakPills(streak, best) {
  return el("div", { class: "streakPills" },
    el("span", { class: "streakPill", id: "gameStreak" }, "🔥 Streak ", el("b", { text: String(streak) })),
    el("span", { class: "streakPill", id: "gameBest" }, "⭐ Best ", el("b", { text: String(best) }))
  );
}

/** Combo / momentum meter: fills with the current streak (5 steps), glows when hot, marks a new personal best. */
function comboMeter(streak, best, isNewBest) {
  const steps = 5;
  const filled = Math.min(steps, streak);
  const hot = streak >= 3;
  return el("div", { class: "comboMeter" + (hot ? " hot" : "") + (streak === 0 ? " cold" : ""), id: "comboMeter",
      role: "img", "aria-label": "Streak " + streak + ", best " + best },
    el("div", { class: "comboTop" },
      el("span", { class: "comboLabel" }, hot ? "🔥 Combo ×" + streak : streak > 0 ? "🔥 Streak " + streak : "🔥 Start a streak"),
      el("span", { class: "comboBest" + (isNewBest ? " newBest" : ""), id: "comboBest" }, isNewBest ? "⭐ New best! " + best : "⭐ Best " + best)
    ),
    el("div", { class: "comboTrack", "aria-hidden": "true" },
      ...Array.from({ length: steps }, (_, i) => el("i", { class: "comboSeg" + (i < filled ? " on" : "") + (i === filled - 1 ? " lead" : "") }))
    )
  );
}

function gameTopBar(title) {
  return el("div", { class: "gameTop" },
    el("button", { type: "button", class: "gameBack", id: "gameBackBtn",
      onclick: () => { state.gameMode = "hub"; state.dailyReveal = null; render(); } }, "‹ Play"),
    el("div", { class: "gameTopTitle", text: title }),
    el("span", { class: "gameSetTag", id: "gameSetTag", text: ((CONTENT.foodSets || {})[state.foodSet] || {}).emoji + " " + (PLAY_SET_LABELS[state.foodSet] || "") })
  );
}

function playSetSwitcher() {
  const sets = CONTENT.foodSets || {};
  return el("div", { class: "playSets", id: "playSets", role: "tablist", "aria-label": "Food list for games" },
    el("span", { class: "playSetsLabel", text: "Playing with" }),
    el("div", { class: "playSetBtns" },
      ...["us", "veg", "desi", "desinv"].filter((id) => sets[id]).map((id) => el("button", {
        type: "button", role: "tab", id: "play-set-" + id,
        "aria-selected": state.foodSet === id ? "true" : "false",
        class: "playSetBtn" + (state.foodSet === id ? " on" : ""),
        onclick: () => {
          if (state.foodSet === id) return;
          state.foodSet = id; state.dailyReveal = null;
          save();
          if (state.gameMode === "duel") newDuelRound();
          if (state.gameMode === "guess") newGuessRound();
          render();
        },
      }, el("span", { "aria-hidden": "true", text: sets[id].emoji || "" }), " ", PLAY_SET_LABELS[id]))
    )
  );
}

function badgesStrip() {
  const unlocked = BADGES.filter((b) => play.badges[b.id]).length;
  return el("div", { class: "card badgeCard", id: "badgeCard" },
    el("div", { class: "badgeHead" },
      el("h2", { class: "playH", text: "Streaks & Badges" }),
      el("span", { class: "muted tiny", id: "badgeCount", text: unlocked + "/" + BADGES.length + " badges" })
    ),
    el("div", { class: "streakStats" },
      el("div", { class: "streakStat", id: "statDaily" }, el("b", { text: "📅 " + dailyStreakNow() }), el("span", { text: "day streak" })),
      el("div", { class: "streakStat", id: "statDuel" }, el("b", { text: "⚔️ " + play.duelBest }), el("span", { text: "best duel" })),
      el("div", { class: "streakStat", id: "statGuess" }, el("b", { text: "🎯 " + play.guessBest }), el("span", { text: "best quiz" }))
    ),
    el("div", { class: "badgeGrid", id: "badgeGrid" },
      ...BADGES.map((b) => {
        const on = !!play.badges[b.id];
        return el("div", { class: "badge" + (on ? " on" : " locked"), id: "badge-" + b.id, title: b.how,
          "aria-label": b.name + (on ? ", unlocked" : ", locked") + ". " + b.how },
          el("span", { class: "badgeEmoji", "aria-hidden": "true", text: on ? b.emoji : "🔒" }),
          el("span", { class: "badgeName", text: b.name }),
          el("span", { class: "badgeHow", text: b.how })
        );
      })
    ),
    el("p", { class: "muted tiny playLocal", text: "Streaks and badges stay on this device only." })
  );
}

function renderPlayHub() {
  const run = dailyRun();
  const done = run.answers.length >= 5;
  const started = run.answers.length > 0;
  const daily = el("button", { type: "button", class: "modeCard dailyCard" + (done ? " done" : ""), id: "mode-daily",
    onclick: () => openGameMode("daily") },
    el("span", { class: "modeIcon", "aria-hidden": "true", text: "📅" }),
    el("span", { class: "modeBody" },
      el("span", { class: "modeTitle", text: "Daily Challenge" }),
      el("span", { class: "modeSub", text: done ? "Done today · come back tomorrow for a new one" : started ? "Round " + (run.answers.length + 1) + " of 5 · keep going" : "5 quick rounds · same puzzle all day" }),
      done ? el("span", { class: "modeGrid", id: "hubDailyGrid", text: dailyGrid(run) + "  " + dailyScore(run) + "/5" }) : null
    ),
    el("span", { class: "modeGo", "aria-hidden": "true", text: done ? "See" : started ? "Resume" : "Play" })
  );
  const duel = el("button", { type: "button", class: "modeCard duelMode", id: "mode-duel", onclick: () => openGameMode("duel") },
    el("span", { class: "modeIcon", "aria-hidden": "true", text: "⚔️" }),
    el("span", { class: "modeBody" },
      el("span", { class: "modeTitle", text: "Higher or Lower" }),
      el("span", { class: "modeSub", text: "Protein Duel · which has more protein? Endless streak" })
    ),
    el("span", { class: "modeGo", "aria-hidden": "true", text: "Play" })
  );
  const guess = el("button", { type: "button", class: "modeCard guessMode", id: "mode-guess", onclick: () => openGameMode("guess") },
    el("span", { class: "modeIcon", "aria-hidden": "true", text: "🎯" }),
    el("span", { class: "modeBody" },
      el("span", { class: "modeTitle", text: "Guess the Protein" }),
      el("span", { class: "modeSub", text: "Quick quiz · pick the protein range" })
    ),
    el("span", { class: "modeGo", "aria-hidden": "true", text: "Play" })
  );
  return el("div", { class: "playHub", id: "playHub" },
    playSetSwitcher(),
    el("div", { class: "modeList" }, daily, duel, guess),
    badgesStrip(),
    el("p", { class: "muted tiny playFoot", text: "Games use real USDA protein values for the foods in your list. Education only." })
  );
}

function dailyResultCard(run) {
  const score = dailyScore(run);
  const msg = score === 5 ? "Perfect! 🌟" : score >= 3 ? "Great playing!" : "Nice try — tomorrow's a new puzzle!";
  const text = dailyShareText(run);
  return el("div", { class: "card dailyResult", id: "dailyResult" },
    el("div", { class: "dailyResultEmoji", "aria-hidden": "true", text: score === 5 ? "🏆" : "🎉" }),
    el("div", { class: "dailyScore", id: "dailyScore", text: score + "/5" }),
    el("div", { class: "dailyMsg", text: msg }),
    el("div", { class: "dailyGridBig", id: "dailyGrid", text: dailyGrid(run) }),
    el("div", { class: "muted tiny", text: "📅 Daily streak: " + dailyStreakNow() + (dailyStreakNow() === 1 ? " day" : " days") }),
    el("div", { class: "shareActions two" },
      el("button", { type: "button", class: "btn btnPrimary btnBlock", id: "copyScoreBtn",
        onclick: () => copyText(text, "Score copied!") }, "Copy score"),
      el("button", { type: "button", class: "btn btnGhost btnBlock", id: "shareScoreBtn",
        onclick: async () => {
          if (canNativeShare()) {
            try { await navigator.share({ text }); return; } catch (_) { /* cancelled or unavailable */ }
          }
          copyText(text, "Score copied!");
        } }, "Share score")
    ),
    el("pre", { class: "sharePreview dailySharePreview", id: "dailySharePreview", text }),
    el("div", { class: "shareActions two" },
        el("button", { type: "button", class: "btn btnPrimary btnBlock", id: "dailyNextChallengeBtn",
          onclick: () => openGameMode("duel") }, "⚔️ Play Higher or Lower"),
        el("button", { type: "button", class: "btn btnGhost btnBlock", id: "dailyGuessChallengeBtn",
          onclick: () => openGameMode("guess") }, "🎯 Guess the Protein")
      ),
      el("button", { type: "button", class: "btn btnGhost btnBlock", id: "dailyBackHubBtn",
        onclick: () => { state.gameMode = "hub"; state.dailyReveal = null; render(); } }, "Back to Play")
  );
}

function dailyReview(run) {
  const list = el("div", { class: "dailyReview", id: "dailyReview" });
  run.rounds.forEach((r, i) => {
    const ok = run.answers[i];
    let line;
    if (r.type === "duel") {
      const a = foodById(r.a), b = foodById(r.b);
      line = a.emoji + " " + gameFoodName(a) + " " + fmtG(a.protein) + " vs " + b.emoji + " " + gameFoodName(b) + " " + fmtG(b.protein);
    } else {
      const f = foodById(r.id);
      line = f.emoji + " " + gameFoodName(f) + " · " + fmtG(f.protein) + " (" + GUESS_BUCKETS[guessBucket(f.protein)].label + ")";
    }
    list.append(el("div", { class: "reviewRow" }, el("span", { text: ok ? "🟩" : "🟥" }), el("span", { text: line })));
  });
  return el("div", { class: "card" }, el("h2", { class: "playH", text: "Today's rounds" }), list);
}

function renderDaily() {
  const run = dailyRun();
  const parts = [gameTopBar("Daily Challenge")];
  const reveal = state.dailyReveal;
  if (run.answers.length >= 5 && !reveal) {
    parts.push(dailyResultCard(run), dailyReview(run));
    return el("div", { class: "gameScreen", id: "dailyScreen" }, ...parts);
  }
  const idx = reveal ? reveal.index : run.answers.length;
  const r = run.rounds[idx];
  const dots = el("div", { class: "roundDots", id: "roundDots", "aria-label": "Round " + (idx + 1) + " of 5" },
    ...run.rounds.map((_, i) => el("span", { class: "roundDot" + (i < run.answers.length ? (run.answers[i] ? " ok" : " bad") : i === idx ? " cur" : "") }))
  );
  parts.push(el("div", { class: "roundHead" }, el("span", { id: "roundLabel", text: "Round " + (idx + 1) + " of 5" }), dots));
  const card = el("div", { class: "card gameCard" });
  if (r.type === "duel") {
    card.append(el("p", { class: "gamePrompt", text: "Which has MORE protein per serving?" }));
    const pick = reveal ? run.picks[idx] : null;
    card.append(duelCards(r.a, r.b, pick, (side) => answerDaily(side)));
  } else {
    card.append(el("p", { class: "gamePrompt", text: "How much protein is in this serving?" }));
    card.append(guessCard(r.id));
    card.append(guessButtons(reveal ? run.picks[idx] : null, r.id, (b) => answerDaily(b)));
    if (reveal) {
      const f = foodById(r.id);
      card.append(el("div", { class: "guessReveal", id: "guessReveal" },
        el("b", { text: fmtG(f.protein) }), " protein · " + f.serving,
        gameMineralChips(f),
        gameAddBtn(f)
      ));
    }
  }
  if (reveal) {
    card.append(el("div", { class: "reaction " + (reveal.ok ? "good" : "bad"), id: "reaction", role: "status" },
      el("b", { text: reveal.ok ? "✅ Nice!" : "💡 Surprise!" })));
    card.append(gameTip(r.type === "duel" ? [foodById(r.a), foodById(r.b)] : [foodById(r.id)]));
    const last = run.answers.length >= 5;
    card.append(el("div", { class: "gameNextBar" }, el("button", { type: "button", class: "btn btnPrimary btnBlock", id: "dailyNextBtn",
      onclick: nextDailyRound, text: last ? "See my score →" : "Next round →" })));
  }
  parts.push(card);
  return el("div", { class: "gameScreen", id: "dailyScreen" }, ...parts);
}

function renderDuel() {
  if (!endless.duel || endless.duel.set !== state.foodSet) newDuelRound();
  const d = endless.duel;
  const card = el("div", { class: "card gameCard" },
    el("p", { class: "gamePrompt", text: "Which has MORE protein per serving?" }),
    duelCards(d.a, d.b, d.pick, (side) => answerDuel(side))
  );
  if (d.pick) {
    card.append(reactionLine(d.correct, play.duelStreak, "duel"));
    card.append(gameTip([foodById(d.a), foodById(d.b)]));
    card.append(el("div", { class: "gameNextBar" }, el("button", { type: "button", class: "btn btnPrimary btnBlock", id: "duelNextBtn",
      onclick: () => { newDuelRound(); render(); }, text: "Next challenge →" })));
  }
  return el("div", { class: "gameScreen", id: "duelScreen" },
    gameTopBar("Higher or Lower"),
    comboMeter(play.duelStreak, play.duelBest, !!d.pick && d.correct && play.duelStreak >= 2 && play.duelStreak === play.duelBest),
    card
  );
}

function renderGuess() {
  if (!endless.guess || endless.guess.set !== state.foodSet) newGuessRound();
  const g = endless.guess;
  const f = foodById(g.id);
  const card = el("div", { class: "card gameCard" },
    el("p", { class: "gamePrompt", text: "How much protein is in this serving?" }),
    guessCard(g.id),
    guessButtons(g.pick, g.id, (b) => answerGuess(b))
  );
  if (g.pick != null) {
    card.append(el("div", { class: "guessReveal", id: "guessReveal" },
      el("b", { text: fmtG(f.protein) }), " protein · " + f.serving,
      gameMineralChips(f),
      gameAddBtn(f)
    ));
    card.append(reactionLine(g.correct, play.guessStreak, "guess"));
    card.append(gameTip([f]));
    card.append(el("div", { class: "gameNextBar" }, el("button", { type: "button", class: "btn btnPrimary btnBlock", id: "guessNextBtn",
      onclick: () => { newGuessRound(); render(); }, text: "Next challenge →" })));
  }
  return el("div", { class: "gameScreen", id: "guessScreen" },
    gameTopBar("Guess the Protein"),
    comboMeter(play.guessStreak, play.guessBest, g.pick != null && g.correct && play.guessStreak >= 2 && play.guessStreak === play.guessBest),
    card
  );
}

function renderGameTab() {
  const m = state.gameMode || "hub";
  if (m === "daily") return renderDaily();
  if (m === "duel") return renderDuel();
  if (m === "guess") return renderGuess();
  return renderPlayHub();
}

function renderPlay() {
  const tabs = el("div", { class: "tabs", role: "tablist" },
    ...[["add", "Build"], ["game", "🎮 Play"], ["plate", "Plate"], ["more", "More"]].map(([id, label]) =>
      el("button", {
        type: "button", role: "tab", id: `tab-${id}`,
        class: (state.tab === id || (id === "plate" && state.tab === "results") ? "on" : "") + (id === "game" ? " tabPlay" : ""),
        "aria-selected": state.tab === id,
        onclick: () => { state.tab = id; state.congrats = null; render(); },
        text: label
      })
    )
  );
  const body = state.tab === "add" ? renderAddTab()
    : state.tab === "game" ? renderGameTab()
    : state.tab === "plate" ? renderPlateTab()
    : state.tab === "results" ? renderResultsTab()
    : renderMoreTab();
  return [tabs, body];
}


/* ---------- 📋 Day Plan & Results hub (draft, Dec 28 2026) ----------
   Replaces the quick-dismiss ending with a full results screen: day summary + coaching,
   1-tap close-the-gap adds / trims, grocery & prep checklist, copy/share/print, saved days.
   Every number comes from CONTENT (the app's own USDA-based database) and the user's plate.
   Saved days and grocery check-offs live in localStorage on this device only. */

const SAVED_DAYS_KEY = "protein-planner-saved-days-v1";
const RESULTS_HAVE_KEY = "protein-planner-results-have";
const GAP_UNDER_G = 3; // show add suggestions when more than 3 g remain
const GAP_OVER_G = 5;  // show trim suggestions when more than 5 g over
const MAX_SAVED_DAYS = 30;

const resultsUI = { gapMeal: null, saveOpen: false, saveLabel: "", savedOpen: false, copyMsg: {}, confirmLoad: null, confirmDelete: null, pendingSavedScroll: false };

function r1(n) { return Math.round(n * 10) / 10; }
function numG(n) { const r = r1(n); return Number.isInteger(r) ? String(r) : r.toFixed(1); }

/** Calories for the plate, from each food's own USDA kcal. Estimates are flagged with ≈. */
function calorieTotals(plan = state.plan) {
  let kcal = 0, missing = 0, estimated = false, items = 0;
  for (const item of plan) {
    const f = foodById(item.id);
    if (!f) continue;
    items++;
    if (f.estimate) estimated = true;
    if (f.kcal == null) { missing++; continue; }
    kcal += f.kcal * item.servings;
  }
  return { kcal: Math.round(kcal), missing, estimated, items };
}
function calorieText(c) {
  if (!c.items) return "—";
  if (c.missing === c.items) return "not listed";
  return (c.estimated ? "≈" : "") + c.kcal.toLocaleString("en-US") + " kcal";
}
function calorieNote(c) {
  const notes = [];
  if (c.estimated) notes.push("≈ includes estimated dishes (computed from USDA ingredients).");
  if (c.missing && c.missing < c.items) notes.push("Calories are not listed for " + c.missing + (c.missing === 1 ? " food" : " foods") + " on this plate, so the total leaves them out.");
  return notes.join(" ");
}

function planHasEstimate(plan = state.plan) { return plan.some((x) => { const f = foodById(x.id); return f && f.estimate; }); }

function dayStatusInfo() {
  const t = dailyTarget();
  const p = totals().protein;
  if (!t) return { id: "none", label: "No target set", emoji: "🎯", diff: 0, pct: 0 };
  const diff = r1(p - t);
  const pct = Math.round((p / t) * 100);
  if (diff > GAP_OVER_G) return { id: "over", label: "Over target", emoji: "📈", diff, pct };
  if (diff > 0) return { id: "slightover", label: "Slightly over", emoji: "👍", diff, pct };
  if (-diff > GAP_UNDER_G) return { id: "under", label: "Under target", emoji: "🥄", diff, pct };
  return { id: "hit", label: "Target hit", emoji: "🎯", diff, pct };
}

function mealRows() {
  const rows = [];
  for (let i = 0; i < state.mealSlots; i++) {
    rows.push({ i, label: mealLabel(i), protein: mealProtein(i), items: state.plan.filter((x) => (x.meal ?? 0) === i) });
  }
  return rows;
}

/** Friendly coaching callouts from the plate and the selected profile. Non-prescriptive. */
function coachingCallouts() {
  const out = [];
  const t = dailyTarget();
  const p = totals().protein;
  const st = dayStatusInfo();
  const pid = state.profileId;
  const kidney = pid === "ckd" || pid === "dialysis";
  if (t) {
    if (st.id === "hit") {
      out.push({ tone: "good", emoji: "🌟", title: "Right in your target zone",
        text: numG(p) + "g of " + t + "g (" + st.pct + "%). " + (pid === "ckd" ? "Nicely planned within your daily target." : "Great planning!") });
    } else if (st.id === "slightover") {
      out.push({ tone: pid === "ckd" ? "warn" : "good", emoji: pid === "ckd" ? "🧭" : "👍", title: "Slightly over target",
        text: numG(st.diff) + "g over your " + t + "g target. " + (pid === "dialysis"
          ? "Nice work meeting your protein goal. People on dialysis usually need plenty of protein."
          : pid === "ckd"
          ? "For kidney health, staying close to your target matters. A small trim below can bring you right into range."
          : "That's close to your goal.") });
    } else if (st.id === "over") {
      out.push({ tone: "warn", emoji: "🧭", title: numG(st.diff) + "g over your target",
        text: pid === "dialysis"
          ? "You've gone past your " + t + "g protein target. People on dialysis usually need more protein, not less, so this is often fine. Your care team's goal comes first."
          : pid === "ckd"
          ? "For CKD, going well over the protein target is worth a look. The 1-tap trims below can bring your day back toward " + t + "g. Check with your care team about your goal."
          : "You're above your " + t + "g target. Use a 1-tap trim below if you'd like to come closer." });
    } else {
      out.push({ tone: "info", emoji: "💪", title: numG(-st.diff) + "g to go",
        text: "You're at " + st.pct + "% of your " + t + "g target. Pick a suggestion below to close the gap, or keep building your plate." });
    }
  }
  // Meal balance
  const rows = mealRows();
  if (p > 0 && rows.length > 1) {
    const top = rows.reduce((a, b) => (b.protein > a.protein ? b : a), rows[0]);
    const share = top.protein / p;
    const empty = rows.filter((r) => !r.items.length);
    if (share > 0.5) {
      out.push({ tone: "info", emoji: "⚖️", title: "Most protein is in " + top.label,
        text: top.label + " has " + Math.round(share * 100) + "% of today's protein. Spreading protein across meals can make each meal more satisfying." });
    }
    if (empty.length) {
      out.push({ tone: "info", emoji: "🍽️", title: joinAnd(empty.map((r) => r.label)) + (empty.length === 1 ? " is" : " are") + " empty",
        text: "Adding some protein to " + (empty.length === 1 ? "it" : "them") + " helps spread your protein through the day." });
    }
    if (share <= 0.5 && !empty.length) {
      out.push({ tone: "good", emoji: "✅", title: "Nicely spread out",
        text: "Your protein is spread across all " + rows.length + " eating times. Lovely balance!" });
    }
  }
  if (kidney) {
    out.push({ tone: "note", emoji: "🩺", title: "Your care team's goal comes first", text: KIDNEY_CARE_NOTE });
  }
  return out;
}

/* ----- Close the gap: adds (under) ----- */
function lightestMealIndex() {
  let best = 0, bestP = Infinity;
  for (let i = 0; i < state.mealSlots; i++) {
    const items = state.plan.filter((x) => (x.meal ?? 0) === i);
    const score = items.length ? mealProtein(i) : -1; // empty meals first
    if (score < bestP) { bestP = score; best = i; }
  }
  return best;
}
function gapMealIndex() {
  const m = resultsUI.gapMeal;
  if (m != null && m >= 0 && m < state.mealSlots) return m;
  return lightestMealIndex();
}
function roleOfMeal(i) {
  const label = mealLabel(i).toLowerCase();
  if (label.startsWith("breakfast")) return "breakfast";
  if (label.startsWith("lunch")) return "lunch";
  if (label.startsWith("dinner")) return "dinner";
  if (label.startsWith("snack")) return "snack";
  return "dinner";
}

/** 3–5 foods from the active diet list whose own protein fits the remaining gap. */
function gapAddSuggestions(n = 5) {
  const t = dailyTarget();
  if (!t) return [];
  const gap = r1(t - totals().protein);
  if (gap <= GAP_UNDER_G) return [];
  const meal = gapMealIndex();
  const role = roleOfMeal(meal);
  const onPlate = new Set(state.plan.map((x) => x.id));
  const pool = CONTENT.foods.filter((f) => (f.sets || ["us"]).includes(state.foodSet) && !isDryIngredient(f) && f.protein > 0);
  const scored = [];
  for (const f of pool) {
    const fit = mealFitScore(f, role);
    if (fit <= -90) continue;
    let best = null;
    for (const q of [1, 0.5]) {
      const add = f.protein * q;
      if (add < Math.min(2, gap * 0.25)) continue;
      const after = r1(totals().protein + add - t); // >0 means overshoot
      if (after > GAP_OVER_G) continue;
      // distance from target after adding; small bonus for landing at/under target; meal fit; prefer foods not already on plate
      const dist = Math.abs(after);
      const score = -dist * 2 + (after <= 0 ? 1.5 : 0) + fit / 25 + relevanceScore(f, role) / 40 - (onPlate.has(f.id) ? 1 : 0) - (q === 0.5 ? 0.6 : 0)
        - ((f.restaurant || f.cat === "restaurant") ? 3 : 0) + profileScore(f) / 30;
      if (!best || score > best.score) best = { f, servings: q, add: r1(add), after: r1(totals().protein + add), score };
    }
    if (best) scored.push(best);
  }
  scored.sort((a, b) => b.score - a.score);
  // Whole foods first: protein powders and shakes (supplements) come after whole-food suggestions,
  // and at most one supplement is offered. Powders sold as 2 scoops are suggested at 1 scoop.
  const isSupp = (f) => f.cat === "supplement";
  const whole = scored.filter((s) => !isSupp(s.f));
  const supps = scored.filter((s) => isSupp(s.f)).map((s) => {
    if (/^powder-/.test(s.f.id) && /2 scoops/i.test(s.f.serving) && s.servings === 1) {
      return { ...s, servings: 0.5, add: r1(s.f.protein * 0.5), after: r1(totals().protein + s.f.protein * 0.5) };
    }
    return s;
  });
  // diversify: at most 2 per browse group
  const out = [], groups = {};
  for (const s of whole) {
    const g = browseGroup(s.f);
    if ((groups[g] || 0) >= 2) continue;
    groups[g] = (groups[g] || 0) + 1;
    out.push(s);
    if (out.length >= n) break;
  }
  if (supps.length && out.length < n && (out.length < 3)) out.push(supps[0]);
  return out;
}

function gapAddFood(id, servings, meal) {
  const f = foodById(id);
  if (!f) return;
  const achBefore = plannerSnapshot();
  const existing = state.plan.find((x) => x.id === id && (x.meal ?? 0) === meal);
  if (existing) existing.servings = r1(existing.servings + servings);
  else state.plan.push({ id, servings, meal });
  save();
  flash("Added " + (servings === 1 ? "" : servings + "× ") + f.name.replace(/\s*\(.*?\)\s*/g, " ").trim() + " to " + mealLabel(meal) + ".");
  checkPlannerAchievements(achBefore);
  state.congrats = null; // stay on the results screen; it updates live
  offerUndo(id, meal, servings, achBefore);
  render();
}

/* ----- Close the gap: trims (over) ----- */
function gapTrimSuggestions(n = 4) {
  const t = dailyTarget();
  if (!t) return [];
  const p = totals().protein;
  if (r1(p - t) <= GAP_OVER_G) return [];
  const opts = [];
  state.plan.forEach((item, idx) => {
    const f = foodById(item.id);
    if (!f || f.protein <= 0) return;
    const steps = item.servings > 0.5 ? [0.5, 1] : [item.servings];
    for (const step of steps) {
      if (step > item.servings) continue;
      const cut = r1(f.protein * step);
      if (cut <= 0) continue;
      const after = r1(p - cut);
      const removesAll = step >= item.servings;
      const label = removesAll
        ? (item.servings === 1 || item.servings === 0.5 ? "Remove " : "Remove ") + f.name
        : "Trim " + (step === 1 ? "1 serving" : step + " serving") + " of " + f.name;
      // prefer landing inside the zone [target-3, target+5]; then closest to target; prefer smaller trims
      const inZone = after >= t - GAP_UNDER_G && after <= t + GAP_OVER_G;
      const score = (inZone ? 100 : 0) - Math.abs(after - t) * 2 - (after < t - GAP_UNDER_G ? 20 : 0) - (removesAll && item.servings > 1 ? 1 : 0);
      opts.push({ idx, f, step, cut, after, label, meal: item.meal ?? 0, score, removesAll });
    }
  });
  opts.sort((a, b) => b.score - a.score);
  const out = [], seen = new Set();
  for (const o of opts) {
    if (seen.has(o.idx)) continue;
    seen.add(o.idx);
    out.push(o);
    if (out.length >= n) break;
  }
  return out;
}

function gapTrim(idx, step) {
  const item = state.plan[idx];
  if (!item) return;
  const f = foodById(item.id);
  item.servings = r1(item.servings - step);
  if (item.servings <= 0) state.plan.splice(idx, 1);
  save();
  flash("Trimmed " + (f ? f.name.replace(/\s*\(.*?\)\s*/g, " ").trim() : "item") + ".");
  state.congrats = null;
  render();
}

/* ----- Grocery & prep checklist ----- */
const RESULT_GROUPS = [
  { id: "proteins", emoji: "🍗", label: "Proteins" },
  { id: "dairy", emoji: "🥚", label: "Dairy & Eggs" },
  { id: "dals", emoji: "🫘", label: "Dals, Beans & Grains" },
  { id: "nuts", emoji: "🥜", label: "Nuts, Seeds & Extras" },
  { id: "prepared", emoji: "🍲", label: "Prepared / Other" },
];
function resultGroupOf(f) {
  if (f.estimate || f.restaurant || f.cat === "restaurant" || !isGroceryItem(f)) return "prepared";
  const g = browseGroup(f);
  if (g === "meat" || g === "fish") return "proteins";
  if (g === "dairy") return "dairy";
  if (g === "beans" || g === "grains") return "dals";
  if (g === "nuts") return "nuts";
  if (g === "shakes") return "nuts";
  return "prepared";
}
function prepNoteFor(f) {
  const blob = (f.name + " " + f.serving).toLowerCase();
  // "dry-roasted" / "dry roasted" nuts and seeds and "cooked, dry heat" fish are ready to eat, not dry ingredients.
  const cleaned = blob.replace(/\bdry[- ]roasted\b/g, " ").replace(/\bdry heat\b/g, " ");
  if (isDryIngredient(f) || /\bdry\b|uncooked/.test(cleaned)) return "Dry / uncooked: cook or prepare before eating";
  if (/\bcooked\b|\bprepared\b|\bboiled\b/.test(blob)) return "Cooked / prepared amount";
  if (f.estimate) return "Prepared dish (estimate)";
  return "";
}
function resultsGroceryItems(plan = state.plan) {
  const map = new Map();
  for (const item of plan) {
    const f = foodById(item.id);
    if (!f) continue;
    const prev = map.get(f.id);
    if (prev) prev.servings = r1(prev.servings + item.servings);
    else map.set(f.id, { key: f.id, f, name: f.name, servings: item.servings, group: resultGroupOf(f), prep: prepNoteFor(f) });
  }
  return [...map.values()];
}
function loadResultsHave() {
  try { const a = JSON.parse(localStorage.getItem(RESULTS_HAVE_KEY) || "[]"); return new Set(Array.isArray(a) ? a : []); } catch (_) { return new Set(); }
}
function saveResultsHave(set) { try { localStorage.setItem(RESULTS_HAVE_KEY, JSON.stringify([...set])); } catch (_) {} }

function buildResultsGroceryText() {
  const items = resultsGroceryItems();
  const have = loadResultsHave();
  const left = items.filter((it) => !have.has(it.key));
  if (!items.length) return "Grocery & prep list: nothing on today's plate yet.";
  if (!left.length) return "Grocery & prep list: everything on today's plate is already at home. ✅";
  const lines = ["🛒 Grocery & prep list (Protein Planner" + (DRAFT ? ", DRAFT" : "") + "):"];
  for (const g of RESULT_GROUPS) {
    const rows = left.filter((it) => it.group === g.id);
    if (!rows.length) continue;
    lines.push("");
    lines.push(g.emoji + " " + g.label);
    for (const it of rows) lines.push("☐ " + it.name + " — " + servingText(it.servings) + " (" + it.f.serving + ")" + (it.prep ? " · " + it.prep : ""));
  }
  if (have.size) lines.push("", "(Items already at home are left off.)");
  return lines.join("\n");
}

/* ----- Plan text for copy / share ----- */
function buildResultsPlanText() {
  const p = profile();
  const t = totals();
  const target = dailyTarget();
  const cals = calorieTotals();
  const st = dayStatusInfo();
  const lines = [];
  lines.push("🍽️ My Protein Planner Day Plan" + (DRAFT ? " (DRAFT)" : ""));
  lines.push(new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
  lines.push("Profile: " + (p ? p.label : "—") + " · Diet list: " + ((CONTENT.foodSets[state.foodSet] || {}).label || state.foodSet));
  if (state.weightKg) lines.push("Weight: " + weightBothUnits());
  lines.push("Daily protein target: " + (target != null ? target + "g" : "—"));
  lines.push("Total protein: " + numG(t.protein) + "g" + (target ? " (" + st.pct + "% of target) · " + st.label : ""));
  lines.push("Total calories: " + calorieText(cals));
  for (const l of calorieBalanceLines()) lines.push(l);
  if (p && p.show_minerals) lines.push("Sodium: " + t.sodium + " mg");
  lines.push("");
  for (const row of mealRows()) {
    lines.push(row.label + " — " + numG(row.protein) + "g protein");
    if (!row.items.length) { lines.push("  (nothing added)"); continue; }
    for (const item of row.items) {
      const f = foodById(item.id);
      if (!f) continue;
      lines.push("  • " + f.name + customTextLabel(f) + highSodiumText(f) + mayIncludeSaltText(f) + " — " + item.servings + "× " + f.serving + " · " + numG(f.protein * item.servings) + "g protein");
    }
  }
  lines.push("");
  lines.push(buildResultsGroceryText());
  if (planHasEstimate()) { lines.push(""); lines.push("Estimate: dishes marked (estimate) are computed from USDA ingredients."); }
  if (planHasCustom()) { lines.push(""); lines.push("Your foods: items marked (your food) were entered by you on this device and are not reviewed."); }
  lines.push("");
  lines.push(shortDisclaimer() + (DRAFT ? " Values pending review." : ""));
  lines.push(ESTIMATED_VALUES_DISCLAIMER);
  return lines.join("\n");
}

function setCopyMsg(key, msg) {
  resultsUI.copyMsg[key] = msg;
  render();
  clearTimeout(setCopyMsg["_t" + key]);
  setCopyMsg["_t" + key] = setTimeout(() => { resultsUI.copyMsg[key] = ""; render(); }, 2200);
}
async function copyWithFeedback(text, key) {
  const ok = await copyText(text, "Copied!");
  setCopyMsg(key, ok ? "Copied!" : "Copy failed");
}
async function shareResultsPlan() {
  const text = buildResultsPlanText();
  if (canNativeShare()) {
    try { await navigator.share({ title: "My Protein Planner Day Plan", text }); return; }
    catch (err) { if (err && err.name === "AbortError") return; }
  }
  await copyWithFeedback(text, "share");
}
function printResultsPlan() {
  try { window.print(); } catch (_) { flash("Printing isn't available here. Try Copy Plan Text."); }
}

/* ----- Saved days (localStorage only) ----- */
function loadSavedDays() {
  try { const a = JSON.parse(localStorage.getItem(SAVED_DAYS_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (_) { return []; }
}
function storeSavedDays(list) { try { localStorage.setItem(SAVED_DAYS_KEY, JSON.stringify(list.slice(0, MAX_SAVED_DAYS))); return true; } catch (_) { return false; } }
function defaultSavedLabel() {
  const n = loadSavedDays().length + 1;
  const set = (CONTENT.foodSets[state.foodSet] || {}).short || "";
  return "Day " + n + (set ? " · " + set : "");
}
function savedDaySignature(foodSet, mealSlots, plan) {
  return foodSet + "|" + mealSlots + "|" + (plan || []).map((x) => x.id + ":" + r1(x.servings) + ":" + (x.meal ?? 0)).sort().join(",");
}
function saveThisDay(label) {
  if (!state.plan.length) return;
  const list = loadSavedDays();
  const sig = savedDaySignature(state.foodSet, state.mealSlots, state.plan);
  const dup = list.find((d) => savedDaySignature(d.foodSet, d.mealSlots, d.plan) === sig);
  if (dup) {
    resultsUI.saveOpen = false; resultsUI.saveLabel = ""; resultsUI.savedOpen = true;
    flash("This day is already saved as “" + dup.label + "”.");
    render();
    return;
  }
  const droppingOldest = list.length >= MAX_SAVED_DAYS;
  const cals = calorieTotals();
  list.unshift({
    id: "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    label: (label || "").trim().slice(0, 60) || defaultSavedLabel(),
    savedAt: new Date().toISOString(),
    profileId: state.profileId, foodSet: state.foodSet, mealSlots: state.mealSlots,
    target: dailyTarget(), protein: totals().protein,
    kcal: cals.kcal, kcalMissing: cals.missing, kcalEstimated: cals.estimated,
    plan: state.plan.map((x) => ({ id: x.id, servings: x.servings, meal: x.meal ?? 0 })),
  });
  const ok = storeSavedDays(list);
  resultsUI.saveOpen = false; resultsUI.saveLabel = "";
  flash(!ok ? "Couldn't save on this device." : droppingOldest ? "Day saved. You have " + MAX_SAVED_DAYS + " saved days, so the oldest one was removed." : "Day saved on this device.");
  render();
}
function askDeleteSavedDay(id) {
  resultsUI.confirmDelete = id; resultsUI.confirmLoad = null; resultsUI.savedOpen = true;
  render();
}
function deleteSavedDay(id) {
  storeSavedDays(loadSavedDays().filter((d) => d.id !== id));
  resultsUI.confirmDelete = null;
  flash("Saved day deleted.");
  render();
}
function loadSavedDay(id, force) {
  const d = loadSavedDays().find((x) => x.id === id);
  if (!d) return;
  const switchesDiet = ["us", "veg", "desi", "desinv"].includes(d.foodSet) && d.foodSet !== state.foodSet;
  if (!force && (state.plan.length || switchesDiet)) { resultsUI.confirmLoad = id; resultsUI.confirmDelete = null; resultsUI.savedOpen = true; render(); return; }
  resultsUI.confirmLoad = null;
  state.plan = (d.plan || []).filter((x) => foodById(x.id)).map((x) => ({ id: x.id, servings: x.servings, meal: Math.min(x.meal ?? 0, 5) }));
  if (d.mealSlots) state.mealSlots = Math.min(6, Math.max(2, d.mealSlots));
  resetMealConfirmations(); // a loaded saved day starts with no meals marked done
  if (["us", "veg", "desi", "desinv"].includes(d.foodSet)) state.foodSet = d.foodSet;
  if (state.activeMeal >= state.mealSlots) state.activeMeal = 0;
  state.congrats = null;
  resultsUI.savedOpen = false;
  resultsUI.gapMeal = null;
  save();
  if (state.screen === "play") state.tab = "results";
  flash("Loaded “" + d.label + "”.");
  render();
}
function savedDayDate(iso) {
  try { return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" }); } catch (_) { return ""; }
}

function openResults() {
  state.congrats = null;
  state.sheet = null;
  state.tab = "results";
  resultsUI.gapMeal = null;
  render();
  const app = document.getElementById("app");
  if (app) app.scrollTop = 0;
}

/* ----- Rendering ----- */
function resultsGauge(st, target, protein) {
  const pct = target ? Math.min(100, (protein / target) * 100) : 0;
  const r = 52, c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return el("div", { class: "resGauge status-" + st.id, "aria-hidden": "true" },
    el("svg", { viewBox: "0 0 120 120", width: "128", height: "128" },
      el("circle", { cx: "60", cy: "60", r: String(r), class: "resGaugeTrack" }),
      el("circle", { cx: "60", cy: "60", r: String(r), class: "resGaugeFill",
        style: { strokeDasharray: dash + " " + c, transform: "rotate(-90deg)", transformOrigin: "50% 50%" } })
    ),
    el("div", { class: "resGaugeCenter" },
      el("div", { class: "resGaugeEmoji", text: st.emoji }),
      el("div", { class: "resGaugePct", id: "resultsPct", text: target ? st.pct + "%" : "—" })
    )
  );
}


/* ---------- 🔥 Calorie allowance & deficit / surplus (draft, Dec 28 2026) ----------
   Allowance = body weight (kg) × a published kcal/kg/day default for the profile, unless the user
   enters their own allowance (e.g. from their doctor or dietitian). Defaults — NEEDS DR D VERIFICATION:
   - CKD (not on dialysis) and Dialysis: 30 kcal/kg/day, midpoint of KDOQI 2020 25–35 kcal/kg/day.
   - General adult, Older adult, custom goal: 30 kcal/kg/day (educational default, same midpoint).
   - Active / athlete: 35 kcal/kg/day (educational default within common athlete energy ranges).
   Deficit / surplus = allowance − day's total calories (USDA kcal from the app's food database). */
const KCAL_PER_KG = { ckd: 30, dialysis: 30, general: 30, older: 30, athlete: 35, custom: 30 };
const KCAL_ALLOW_MIN = 1200, KCAL_ALLOW_MAX = 6000; // floor raised from 500 to 1,200 kcal/day (Dr D, Dec 28 2026)
const KCAL_ON_TARGET = 50;

function kcalPerKgForProfile() { return KCAL_PER_KG[state.profileId] ?? 30; }
function estimatedCalorieAllowance() {
  if (!state.weightKg) return null;
  return Math.round(state.weightKg * kcalPerKgForProfile());
}
function customCalorieAllowance() {
  const v = state.customKcalAllowance;
  return (typeof v === "number" && isFinite(v) && v >= KCAL_ALLOW_MIN && v <= KCAL_ALLOW_MAX) ? Math.round(v) : null;
}
function calorieAllowance() {
  const c = customCalorieAllowance();
  return c != null ? c : estimatedCalorieAllowance();
}
function allowanceSourceText() {
  if (customCalorieAllowance() != null) return "Your entered allowance";
  if (!state.weightKg) return "";
  const p = profile();
  const kg = Math.round(state.weightKg * 10) / 10;
  const kidney = state.profileId === "ckd" || state.profileId === "dialysis";
  return "Weight estimate: " + kg + " kg × " + kcalPerKgForProfile() + " kcal/kg/day" + (p ? " (" + p.label + ")" : "")
    + (kidney ? " · KDOQI 2020 range 25–35 kcal/kg/day" : " · educational default (see Sources)");
}
const CAL_PENDING_NOTE = "Finish and mark all meals done to see your calorie balance.";
function calorieBalance() {
  const cals = calorieTotals();
  const allow = calorieAllowance();
  if (allow == null || !cals.items || cals.missing === cals.items) return { allow, cals, id: "na" };
  if (!allMealsConfirmed()) return { allow, cals, id: "pending", label: CAL_PENDING_NOTE, sub: "" };
  const diff = allow - cals.kcal; // positive = deficit
  const approx = cals.estimated ? "≈" : "";
  if (diff > KCAL_ON_TARGET) return { allow, cals, diff, id: "deficit", label: approx + diff.toLocaleString("en-US") + " kcal deficit", sub: "below allowance" };
  if (diff < -KCAL_ON_TARGET) return { allow, cals, diff, id: "surplus", label: approx + (-diff).toLocaleString("en-US") + " kcal surplus", sub: "above allowance" };
  return { allow, cals, diff, id: "on", label: "On target", sub: "within " + KCAL_ON_TARGET + " kcal of allowance" };
}
function calorieBalanceNote() {
  const kidney = state.profileId === "ckd" || state.profileId === "dialysis";
  if (kidney) return "KDOQI 2020 recommends 25–35 kcal/kg/day for adults with kidney disease. Check with your nephrologist or renal dietitian before running a large calorie deficit, to avoid muscle loss.";
  return "If weight loss is your goal, a steady deficit of about 300–500 kcal a day is typical for gradual weight loss. Check with your doctor or dietitian about what's right for you.";
}
/* ---------- ⚖️ 1-month estimated weight change (draft, Dec 28 2026) — NEEDS DR D VERIFICATION ----------
   Monthly energy balance = (day's total calories − daily calorie allowance) × 30 days.
   Weight change ≈ |monthly balance| ÷ 3,500 kcal per lb, and ÷ 7,700 kcal per kg (the common
   "3,500 kcal ≈ 1 lb" rule of thumb; 7,700 kcal ≈ 1 kg). Below allowance → loss; above → gain.
   Within ±50 kcal/day of the allowance (the same band as "On target") → roughly weight-neutral. */
const KCAL_PER_LB = 3500, KCAL_PER_KG_BODY = 7700, WEIGHT_PROJ_DAYS = 30;
const WEIGHT_LOSS_DISCLAIMER = "Weight-loss disclaimer: This is an educational rough estimate only. The static 3,500 kcal/lb (7,700 kcal/kg) rule of thumb tends to overestimate real weight change over time as metabolism adapts. Real weight change varies with metabolism, activity, hydration, and lean vs. fat mass. This is not medical advice — check with a clinician or dietitian before starting a weight-loss plan.";
const WEIGHT_LOSS_CAUTION_KIDNEY = "Weight-loss caution: In kidney disease, intentional weight loss or large calorie deficits can risk muscle loss and protein-energy wasting. Fluid balance affects scale weight. Review any weight-loss goal with your nephrologist or renal dietitian.";
const WEIGHT_SOURCES = "Sources: KDOQI 2020 Clinical Practice Guideline for Nutrition in CKD (energy 25–35 kcal/kg/day). 3,500 kcal/lb rule: Wishnofsky M, Am J Clin Nutr, 1958. Limits of the static rule: Hall KD et al., Lancet, 2011.";
const PARTIAL_DAY_NOTE = "Finish and mark all meals done to see a 30-day weight estimate.";
function isKidneyProfile() { return state.profileId === "ckd" || state.profileId === "dialysis"; }
/** Dr D, Dec 28 2026: no 1-month weight projection on CKD / dialysis profiles. */
function weightProjectionHidden() { return isKidneyProfile(); }
function weightProjectionDisclaimer() {
  return isKidneyProfile() ? WEIGHT_LOSS_CAUTION_KIDNEY : WEIGHT_LOSS_DISCLAIMER;
}
/** A day looks complete for the 30-day estimate: every meal is marked done (Dr D, Dec 29 2026),
    at least 2 different meals have food, and either >= 600 kcal or >= 50% of protein target is on the plate. */
function dayLooksCompleteForProjection() {
  if (!allMealsConfirmed()) return false;
  const meals = new Set(state.plan.map((x) => x.meal ?? 0));
  if (meals.size < 2) return false;
  const cals = calorieTotals();
  const t = dailyTarget();
  const pct = t ? totals().protein / t : 0;
  return cals.kcal >= 600 || pct >= 0.5;
}
function weightProjection() {
  const b = calorieBalance();
  if (b.id === "na") return { id: "na", text: "" };
  if (weightProjectionHidden()) return { id: "hidden", text: "" };
  if (b.id === "pending" || !dayLooksCompleteForProjection()) return { id: "partial", text: PARTIAL_DAY_NOTE };
  if (b.id === "on") return { id: "on", text: "Roughly weight-neutral over 30 days" };
  const monthlyKcal = (b.cals.kcal - b.allow) * WEIGHT_PROJ_DAYS; // negative = deficit
  const lb = (Math.abs(monthlyKcal) / KCAL_PER_LB).toFixed(1);
  const kg = (Math.abs(monthlyKcal) / KCAL_PER_KG_BODY).toFixed(1);
  const approx = "≈";
  const amounts = state.weightUnit === "kg"
    ? approx + kg + " kg (" + approx + lb + " lb)"
    : approx + lb + " lb (" + approx + kg + " kg)";
  const dir = monthlyKcal < 0 ? "loss" : "gain";
  return { id: dir, lb, kg, monthlyKcal, text: amounts + " " + dir + " over 30 days" };
}

function missingKcalNames() {
  const names = [];
  for (const item of state.plan) {
    const f = foodById(item.id);
    if (f && f.kcal == null && !names.includes(f.name)) names.push(f.name);
  }
  return names;
}
function setCustomAllowance(raw) {
  const n = parseFloat(String(raw).replace(/,/g, ""));
  if (!isFinite(n) || n < KCAL_ALLOW_MIN || n > KCAL_ALLOW_MAX) {
    resultsUI.allowError = "Enter a daily calorie allowance between " + KCAL_ALLOW_MIN.toLocaleString("en-US") + " and " + KCAL_ALLOW_MAX.toLocaleString("en-US") + " kcal.";
    render();
    return;
  }
  state.customKcalAllowance = Math.round(n);
  resultsUI.allowError = ""; resultsUI.allowEdit = false;
  save(); render();
}

function resultsCalorieCard() {
  const b = calorieBalance();
  const cals = b.cals;
  const est = estimatedCalorieAllowance();
  const custom = customCalorieAllowance();
  const missingNames = missingKcalNames();
  const rows = [
    el("div", { class: "calRow" }, el("span", { text: "Total calories today" }), el("b", { id: "calTotal", text: calorieText(cals) })),
    el("div", { class: "calRow" }, el("span", { text: "Daily calorie allowance" }),
      el("b", { id: "calAllowance", text: b.allow != null ? b.allow.toLocaleString("en-US") + " kcal" : "not set" })),
  ];
  const bal = b.id === "na"
    ? el("div", { class: "calBalance na", id: "calBalance", text: b.allow == null ? "Enter a calorie allowance to see your deficit or surplus." : "Calories are not listed for the foods on this plate." })
    : b.id === "pending"
      ? el("div", { class: "calBalance na", id: "calBalance", text: b.label })
      : el("div", { class: "calBalance bal-" + b.id, id: "calBalance" },
          el("span", { class: "calBalLabel", text: b.label }),
          el("span", { class: "calBalSub", text: b.sub }));
  const notes = [];
  const cn = calorieNote(cals);
  if (cn) notes.push(cn);
  if (missingNames.length) notes.push("No USDA calorie value for: " + missingNames.join(", ") + ".");
  const editOpen = resultsUI.allowEdit || custom != null;
  const input = el("input", { type: "number", inputmode: "numeric", id: "calAllowInput", class: "calAllowInput",
    min: String(KCAL_ALLOW_MIN), max: String(KCAL_ALLOW_MAX), step: "10",
    value: custom != null ? String(custom) : (est != null ? String(est) : ""),
    "aria-label": "Custom daily calorie allowance in kcal",
    onkeydown: (e) => { if (e.key === "Enter") setCustomAllowance(e.target.value); } });
  return el("section", { class: "card resCalories", id: "resultsCalorieAllowance" },
    el("h3", { class: "resH", text: "🔥 Calories: allowance & deficit / surplus" }),
    ...rows,
    allowanceSourceText() ? el("p", { class: "tiny muted", id: "calAllowSource", text: allowanceSourceText() }) : null,
    bal,
    ...notes.map((n) => el("p", { class: "tiny muted", text: n })),
    (() => { const wp = weightProjection();
      if (wp.id === "hidden") return b.id === "na" ? null : el("div", { class: "weightProj wp-kidney", id: "kidneyCalorieNote" },
        el("div", { class: "wpTitle", text: "🩺 Calories and kidney nutrition" }),
        el("p", { class: "wlDisc", id: "weightLossDisclaimer", text: WEIGHT_LOSS_CAUTION_KIDNEY }));
      if (wp.id === "na") return null;
      if (wp.id === "partial") return el("div", { class: "weightProj wp-partial", id: "weightProjection" },
        el("div", { class: "wpTitle", text: "⚖️ 1-month estimated weight change" }),
        el("p", { class: "wpPartial", id: "weightProjectionPartial", text: PARTIAL_DAY_NOTE }),
        el("p", { class: "wlDisc", id: "weightLossDisclaimer", text: WEIGHT_LOSS_DISCLAIMER }));
      return el("div", { class: "weightProj wp-" + wp.id, id: "weightProjection" },
        el("div", { class: "wpTitle", text: "⚖️ 1-month estimated weight change" }),
        el("div", { class: "wpValue", id: "weightProjectionValue", text: wp.text }),
        missingNames.length ? el("p", { class: "tiny muted", text: "This estimate uses the calorie total above, which leaves out: " + missingNames.join(", ") + "." }) : null,
        el("p", { class: "wlDisc", id: "weightLossDisclaimer", text: WEIGHT_LOSS_DISCLAIMER })); })(),
    el("div", { class: "calAllowEdit" },
      editOpen ? el("div", { class: "calAllowForm", id: "calAllowForm" },
        el("label", { class: "tiny", for: "calAllowInput", text: "Custom allowance (kcal/day)" }),
        el("div", { class: "calAllowControls" },
          el("button", { class: "btn btnGhost calStep", type: "button", id: "calAllowMinus", "aria-label": "Decrease allowance by 50 kcal",
            onclick: () => { const i = document.getElementById("calAllowInput"); i.value = String(Math.max(KCAL_ALLOW_MIN, (parseFloat(i.value) || est || 2000) - 50)); }, text: "−" }),
          input,
          el("button", { class: "btn btnGhost calStep", type: "button", id: "calAllowPlus", "aria-label": "Increase allowance by 50 kcal",
            onclick: () => { const i = document.getElementById("calAllowInput"); i.value = String(Math.min(KCAL_ALLOW_MAX, (parseFloat(i.value) || est || 2000) + 50)); }, text: "+" }),
          el("button", { class: "btn btnPrimary calStep", type: "button", id: "calAllowSave", onclick: () => setCustomAllowance(document.getElementById("calAllowInput").value), text: "Save" })
        ),
        resultsUI.allowError ? el("p", { class: "goalError", id: "calAllowError", role: "alert", text: resultsUI.allowError }) : null,
        custom != null ? el("button", { class: "linkish", type: "button", id: "calAllowReset",
          onclick: () => { state.customKcalAllowance = null; resultsUI.allowEdit = false; resultsUI.allowError = ""; save(); render(); },
          text: "Reset to weight estimate" + (est != null ? " (" + est.toLocaleString("en-US") + " kcal)" : "") }) : null,
        el("p", { class: "tiny muted", text: "Saved on this device only." })
      ) : el("button", { class: "linkish", type: "button", id: "calAllowEditBtn",
          onclick: () => { resultsUI.allowEdit = true; render(); const i = document.getElementById("calAllowInput"); if (i) i.focus(); },
          text: "✏️ Custom allowance (from my doctor or dietitian)" })
    ),
    isKidneyProfile() ? null : el("p", { class: "disclaimer", id: "calBalanceNote", text: calorieBalanceNote() }),
    el("p", { class: "tiny muted", id: "calorieSources", text: WEIGHT_SOURCES })
  );
}

function calorieBalanceLines() {
  const b = calorieBalance();
  const lines = [];
  lines.push("Daily calorie allowance: " + (b.allow != null ? b.allow.toLocaleString("en-US") + " kcal" : "not set") + (allowanceSourceText() ? " (" + allowanceSourceText() + ")" : ""));
  if (b.id === "pending") lines.push("Calorie balance: " + b.label);
  else if (b.id !== "na") lines.push("Calorie balance: " + b.label + " (" + b.sub + ")");
  const missingNames = missingKcalNames();
  if (missingNames.length) lines.push("No USDA calorie value for: " + missingNames.join(", ") + ".");
  const wp = weightProjection();
  if (wp.id === "hidden") {
    if (b.id !== "na") lines.push(WEIGHT_LOSS_CAUTION_KIDNEY);
  } else if (wp.id === "partial") {
    lines.push("1-month estimated weight change: " + PARTIAL_DAY_NOTE);
    lines.push(WEIGHT_LOSS_DISCLAIMER);
  } else if (wp.id !== "na") {
    lines.push("1-month estimated weight change: " + wp.text + (missingNames.length ? " (leaves out the foods with no USDA calorie value listed above)" : ""));
    lines.push(WEIGHT_LOSS_DISCLAIMER);
  }
  if (!isKidneyProfile()) lines.push(calorieBalanceNote());
  lines.push(WEIGHT_SOURCES);
  return lines;
}

/** Weight in both units, with the user's selected unit first. */
function weightBothUnits() {
  if (!state.weightKg) return "";
  const lb = Math.round(kgToLb(state.weightKg)) + " lb", kg = r1(state.weightKg) + " kg";
  return state.weightUnit === "kg" ? kg + " (" + lb + ")" : lb + " (" + kg + ")";
}

function resultsSummaryCard() {
  const t = dailyTarget();
  const tot = totals();
  const st = dayStatusInfo();
  const cals = calorieTotals();
  const p = profile();
  const note = calorieNote(cals);
  const diffText = !t ? "" : st.diff > 0 ? numG(st.diff) + "g over" : st.diff < 0 ? numG(-st.diff) + "g to go" : "Exactly on target";
  return el("section", { class: "card resHero status-" + st.id, id: "resultsSummary" },
    el("div", { class: "resHeroTop" },
      el("div", { class: "resKicker", text: "Your Day Plan & Results" }),
      el("h2", { class: "resTitle", id: "resultsTitle", text: st.id === "hit" ? "Wonderful! You hit your target 🎉" : st.id === "slightover" ? "Nicely done, almost exactly on target!" : st.id === "over" ? "Your day plan is ready" : st.pct < 70 ? "Your day so far" : "Keep building your day 💪" })
    ),
    el("div", { class: "resHeroRow" },
      resultsGauge(st, t, tot.protein),
      el("div", { class: "resHeroStats" },
        el("div", { class: "resStatusPill status-" + st.id, id: "resultsStatus", text: st.emoji + " " + st.label }),
        el("div", { class: "resBig", id: "resultsProtein" }, el("b", { text: numG(tot.protein) + "g" }), t ? el("span", { text: " of " + t + "g protein" }) : null),
        diffText ? el("div", { class: "resDiff", id: "resultsDiff", text: diffText }) : null,
        el("div", { class: "resCals", id: "resultsCalories" }, "🔥 Calories: ", el("b", { text: calorieText(cals) })),
        p && p.show_minerals ? el("div", { class: "resCals", id: "resultsSodium", text: "Sodium: " + tot.sodium + " mg" }) : null
      )
    ),
    note ? el("p", { class: "tiny muted resCalNote", id: "resultsCalNote", text: note }) : null,
    el("div", { class: "resMeta", text: (p ? p.label : "") + " · " + ((CONTENT.foodSets[state.foodSet] || {}).label || "") + (state.weightKg ? " · " + weightBothUnits() : "") })
  );
}

function resultsMealsCard() {
  const t = dailyTarget();
  const p = totals().protein;
  const per = perMealTarget();
  const rows = mealRows();
  return el("section", { class: "card", id: "resultsMeals" },
    el("h3", { class: "resH", text: "Meal by meal" }),
    per ? el("p", { class: "tiny muted", text: "Even split guide: about " + numG(per) + "g per eating time (" + state.mealSlots + " total)." }) : null,
    el("div", { class: "resMealList" }, ...rows.map((row) => {
      const share = p > 0 ? Math.round((row.protein / p) * 100) : 0;
      const width = per ? Math.min(100, (row.protein / per) * 100) : 0;
      return el("div", { class: "resMeal" + (!row.items.length ? " empty" : ""), dataset: { meal: String(row.i) } },
        el("div", { class: "resMealHead" },
          el("b", { text: row.label }),
          el("span", { class: "resMealNums", text: numG(row.protein) + "g" + (per ? " / " + numG(per) + "g" : "") + (p > 0 ? " · " + share + "% of day" : "") })
        ),
        el("div", { class: "resBar", "aria-hidden": "true" }, el("span", { style: { width: width + "%" }, class: share > 50 ? "heavy" : "" })),
        row.items.length
          ? el("ul", { class: "resMealFoods" }, ...row.items.map((item) => {
              const f = foodById(item.id);
              if (!f) return null;
              return el("li", {}, f.emoji + " " + f.name + customTextLabel(f) + mayIncludeSaltText(f) + " · " + item.servings + "× " + f.serving + " · " + numG(f.protein * item.servings) + "g", highSodiumBadge(f));
            }))
          : el("p", { class: "tiny muted", text: "Nothing added yet" })
      );
    })),
    t ? null : null
  );
}

function resultsCoachingCard() {
  const calls = coachingCallouts();
  return el("section", { class: "card", id: "resultsCoaching" },
    el("h3", { class: "resH", text: "Coach's notes" }),
    ...calls.map((c) => el("div", { class: "coachCall tone-" + c.tone },
      el("span", { class: "coachEmoji", "aria-hidden": "true", text: c.emoji }),
      el("div", {}, el("div", { class: "coachTitle", text: c.title }), el("p", { class: "coachText", text: c.text }))
    )),
    el("p", { class: "disclaimer", text: shortDisclaimer() + " Suggestions are ideas for learning, not a prescription." })
  );
}

function resultsGapCard() {
  const t = dailyTarget();
  if (!t) return null;
  const st = dayStatusInfo();
  if (st.id === "under") {
    const sugg = gapAddSuggestions(5);
    const meal = gapMealIndex();
    const gap = r1(t - totals().protein);
    const picker = el("div", { class: "gapMealPick", id: "gapMealPick", role: "group", "aria-label": "Add suggestions to meal" },
      el("span", { class: "tiny muted", text: "Add to:" }),
      ...[...Array(state.mealSlots).keys()].map((i) => el("button", { type: "button", class: "gapMealBtn" + (i === meal ? " on" : ""),
        id: "gapMeal-" + i, "aria-pressed": i === meal ? "true" : "false",
        onclick: () => { resultsUI.gapMeal = i; render(); }, text: mealLabel(i) }))
    );
    return el("section", { class: "card resGap", id: "resultsGap" },
      el("h3", { class: "resH", text: "✨ Close the gap · " + numG(gap) + "g to go" }),
      picker,
      sugg.length ? el("div", { class: "gapList" }, ...sugg.map((s) => el("div", { class: "gapItem", dataset: { id: s.f.id } },
        el("span", { class: "emoji", "aria-hidden": "true", text: s.f.emoji }),
        el("div", { class: "gapBody" },
          el("div", { class: "name" }, (s.servings === 1 ? "" : s.servings + "× ") + s.f.name, estBadge(s.f)),
          el("div", { class: "tiny muted", text: "+" + numG(s.add) + "g protein · " + s.servings + "× " + s.f.serving + " · day would be " + numG(s.after) + "g" })
        ),
        el("button", { class: "btn btnPrimary gapBtn", type: "button", id: "gapAdd-" + s.f.id,
          "aria-label": "Add " + s.f.name + " to " + mealLabel(meal),
          onclick: () => gapAddFood(s.f.id, s.servings, meal), text: "+ Add" })
      ))) : el("p", { class: "muted", text: "No single food on your diet list fits this gap neatly. Try adding a smaller portion from the Build tab." })
    );
  }
  if (st.id === "over" || (st.id === "slightover" && st.diff > GAP_OVER_G)) {
    if (state.profileId === "dialysis") {
      // Dialysis patients typically need higher protein: no trim nudges; acknowledge positively.
      return el("section", { class: "card resGap resGapDone", id: "resultsGap" },
        el("h3", { class: "resH", text: "✅ You've met your protein target" }),
        el("p", { class: "muted", text: "Your day is " + numG(totals().protein) + "g of protein, " + numG(st.diff) + "g above your " + t + "g target. People on dialysis usually need more protein, not less. Follow the goal from your care team." })
      );
    }
    const trims = gapTrimSuggestions(4);
    return el("section", { class: "card resGap", id: "resultsGap" },
      el("h3", { class: "resH", text: "✂️ Ease back toward " + t + "g · " + numG(st.diff) + "g over" }),
      el("div", { class: "gapList" }, ...trims.map((o) => el("div", { class: "gapItem", dataset: { idx: String(o.idx) } },
        el("span", { class: "emoji", "aria-hidden": "true", text: o.f.emoji }),
        el("div", { class: "gapBody" },
          el("div", { class: "name", text: o.label }),
          el("div", { class: "tiny muted", text: mealLabel(o.meal) + " · −" + numG(o.cut) + "g protein · day would be " + numG(o.after) + "g" })
        ),
        el("button", { class: "btn btnGhost gapBtn", type: "button", id: "gapTrim-" + o.idx,
          onclick: () => gapTrim(o.idx, o.step), text: o.removesAll ? "Remove" : "Trim" })
      )))
    );
  }
  return el("section", { class: "card resGap resGapDone", id: "resultsGap" },
    el("h3", { class: "resH", text: "✅ You're in your target zone" }),
    el("p", { class: "muted", text: "No changes needed. Your day is " + numG(totals().protein) + "g of " + t + "g." })
  );
}

function resultsGroceryCard() {
  const items = resultsGroceryItems();
  const have = loadResultsHave();
  const leftN = items.filter((it) => !have.has(it.key)).length;
  const body = [];
  for (const g of RESULT_GROUPS) {
    const rows = items.filter((it) => it.group === g.id);
    if (!rows.length) continue;
    body.push(el("div", { class: "grocGroup", dataset: { group: g.id } },
      el("div", { class: "grocGroupHead", text: g.emoji + " " + g.label }),
      ...rows.map((it) => {
        const checked = have.has(it.key);
        const cb = el("input", { type: "checkbox", id: "have-" + it.key, checked: checked,
          onchange: (e) => { const s = loadResultsHave(); if (e.target.checked) s.add(it.key); else s.delete(it.key); saveResultsHave(s); render(); } });
        return el("label", { class: "grocItem" + (checked ? " have" : ""), for: "have-" + it.key },
          cb,
          el("span", { class: "grocText" },
            el("span", { class: "grocName" }, it.name, estBadge(it.f)),
            el("span", { class: "tiny muted grocAmt", text: servingText(it.servings) + " · " + it.f.serving }),
            it.prep ? el("span", { class: "grocPrep" + (/Dry/.test(it.prep) ? " dry" : ""), text: it.prep }) : null
          )
        );
      })
    ));
  }
  return el("section", { class: "card", id: "resultsGrocery" },
    el("h3", { class: "resH", text: "🛒 Grocery & prep list" }),
    el("p", { class: "tiny muted", text: items.length ? "Tick what you already have at home. " + leftN + " of " + items.length + " still to get." : "Add foods to your plate to build a list." }),
    ...body,
    items.length ? el("button", { class: "btn btnGhost btnBlock", type: "button", id: "copyGroceryBtn",
      onclick: () => copyWithFeedback(buildResultsGroceryText(), "grocery"),
      text: resultsUI.copyMsg.grocery || "Copy Grocery List" }) : null
  );
}

function resultsShareCard() {
  return el("section", { class: "card", id: "resultsShare" },
    el("h3", { class: "resH", text: "📤 Share your plan" }),
    el("p", { class: "tiny muted", text: "Send a clean summary to yourself, family, or your doctor or dietitian. Nothing is uploaded by the app." }),
    el("div", { class: "resShareGrid" },
      el("button", { class: "btn btnPrimary", type: "button", id: "resultsCopyBtn",
        onclick: () => copyWithFeedback(buildResultsPlanText(), "copy"), text: resultsUI.copyMsg.copy || "📋 Copy Plan Text" }),
      el("button", { class: "btn btnGhost", type: "button", id: "resultsShareBtn",
        onclick: () => shareResultsPlan(), text: resultsUI.copyMsg.share || "📤 Share Plan" }),
      el("button", { class: "btn btnGhost", type: "button", id: "resultsPrintBtn",
        onclick: () => printResultsPlan(), text: "🖨️ Print / Save PDF (for Doctor or Dietitian)" })
    )
  );
}

function savedDaysList() {
  const list = loadSavedDays();
  if (!list.length) return el("p", { class: "muted", id: "savedDaysEmpty", text: "No saved days yet. Build a day you like, then tap “Save This Day”." });
  return el("div", { class: "savedList", id: "savedDaysList" }, ...list.map((d) => {
    const set = CONTENT.foodSets[d.foodSet] || {};
    const cals = d.kcalMissing && d.kcalMissing >= (d.plan || []).length ? "calories not listed" : (d.kcalEstimated ? "≈" : "") + Number(d.kcal || 0).toLocaleString("en-US") + " kcal";
    const confirming = resultsUI.confirmLoad === d.id;
    const deleting = resultsUI.confirmDelete === d.id;
    const switchesDiet = ["us", "veg", "desi", "desinv"].includes(d.foodSet) && d.foodSet !== state.foodSet;
    const curLabel = (CONTENT.foodSets[state.foodSet] || {}).label || state.foodSet;
    const savedLabel = set.label || d.foodSet;
    const confirmText = (switchesDiet ? "This saved day uses " + savedLabel + " and will switch your current " + curLabel + " diet list. " : "")
      + (state.plan.length ? "Replace today's plate?" : "Continue?");
    return el("div", { class: "savedItem", dataset: { id: d.id } },
      el("div", { class: "savedBody" },
        el("div", { class: "savedLabel", text: d.label }),
        el("div", { class: "tiny muted", text: numG(d.protein || 0) + "g protein" + (d.target ? " of " + d.target + "g" : "") + " · " + cals + " · " + savedDayDate(d.savedAt) }),
        el("span", { class: "savedBadge", text: (set.emoji || "") + " " + (set.label || d.foodSet) })
      ),
      confirming
        ? el("div", { class: "savedActions" },
            el("span", { class: "tiny savedConfirmText", id: "confirmLoadText-" + d.id, text: confirmText }),
            el("button", { class: "btn btnPrimary savedBtn", type: "button", id: "confirmLoad-" + d.id, onclick: () => loadSavedDay(d.id, true), text: state.plan.length ? "Replace" : "Continue" }),
            el("button", { class: "btn btnGhost savedBtn", type: "button", onclick: () => { resultsUI.confirmLoad = null; render(); }, text: "Cancel" }))
        : deleting
        ? el("div", { class: "savedActions" },
            el("span", { class: "tiny savedConfirmText", id: "confirmDeleteText-" + d.id, text: "Delete this saved day?" }),
            el("button", { class: "btn btnGhost savedBtn danger", type: "button", id: "confirmDelete-" + d.id, onclick: () => deleteSavedDay(d.id), text: "Delete" }),
            el("button", { class: "btn btnGhost savedBtn", type: "button", id: "cancelDelete-" + d.id, onclick: () => { resultsUI.confirmDelete = null; render(); }, text: "Keep" }))
        : el("div", { class: "savedActions" },
            el("button", { class: "btn btnPrimary savedBtn", type: "button", id: "loadDay-" + d.id, onclick: () => loadSavedDay(d.id, false), text: "Load Day" }),
            el("button", { class: "btn btnGhost savedBtn danger", type: "button", id: "deleteDay-" + d.id, "aria-label": "Delete " + d.label, onclick: () => askDeleteSavedDay(d.id), text: "Delete" }))
    );
  }));
}

function resultsSavedCard() {
  const input = el("input", { type: "text", id: "saveDayLabel", class: "saveDayInput", maxlength: "60",
    placeholder: defaultSavedLabel(), value: resultsUI.saveLabel, "aria-label": "Name for this saved day",
    oninput: (e) => { resultsUI.saveLabel = e.target.value; } });
  return el("section", { class: "card", id: "resultsSaved" },
    el("h3", { class: "resH", text: "⭐ Saved days · weekly rotation" }),
    state.plan.length ? (resultsUI.saveOpen
      ? el("div", { class: "saveDayForm", id: "saveDayForm" },
          input,
          el("button", { class: "btn btnPrimary", type: "button", id: "confirmSaveDayBtn", onclick: () => saveThisDay(resultsUI.saveLabel || defaultSavedLabel()), text: "Save" }),
          el("button", { class: "btn btnGhost", type: "button", onclick: () => { resultsUI.saveOpen = false; render(); }, text: "Cancel" }))
      : el("button", { class: "btn btnPrimary btnBlock", type: "button", id: "saveDayBtn",
          onclick: () => { resultsUI.saveOpen = true; resultsUI.saveLabel = defaultSavedLabel(); render(); const i = document.getElementById("saveDayLabel"); if (i) { i.focus(); i.select(); } },
          text: "💾 Save This Day" })) : null,
    el("p", { class: "tiny muted", id: "savedDaysCapNote", text: "Saved on this device only — never uploaded. Saves up to " + MAX_SAVED_DAYS + " days on this device." }),
    el("button", { class: "linkish", type: "button", id: "toggleSavedBtn", "aria-expanded": resultsUI.savedOpen ? "true" : "false",
      onclick: () => { resultsUI.savedOpen = !resultsUI.savedOpen; render(); },
      text: (resultsUI.savedOpen ? "Hide" : "Show") + " saved days (" + loadSavedDays().length + ")" }),
    resultsUI.savedOpen ? savedDaysList() : null
  );
}

/** Compact Saved Days entry for the Plate tab and Build tab so people can return to their rotation. */
function savedDaysEntry(where) {
  const n = loadSavedDays().length;
  return el("button", { class: "savedEntry", type: "button", id: "savedDaysEntry-" + where,
    onclick: () => { resultsUI.savedOpen = true; resultsUI.pendingSavedScroll = true; if (state.plan.length) openResults(); else { state.tab = "results"; state.congrats = null; render(); } } },
    el("span", { "aria-hidden": "true", text: "⭐" }),
    el("span", { class: "savedEntryText" }, el("b", { text: "Saved Days" }), el("span", { text: n ? n + (n === 1 ? " saved day" : " saved days") + " · your weekly rotation" : "Save favorite days for a weekly rotation" })),
    el("span", { "aria-hidden": "true", text: "›" })
  );
}

function renderResultsTab() {
  if (!state.plan.length) {
    return el("div", { class: "resultsView", id: "resultsView" },
      el("section", { class: "card" },
        el("h2", { text: "Your Day Plan & Results" }),
        el("p", { class: "muted", text: "Your plate is empty. Add some foods on the Build tab, then come back to see your day plan." }),
        el("button", { class: "btn btnPrimary btnBlock", type: "button", onclick: () => { state.tab = "add"; render(); }, text: "Go to Build" })
      ),
      el("section", { class: "card", id: "resultsSaved" },
        el("h3", { class: "resH", text: "⭐ Saved days · weekly rotation" }),
        el("p", { class: "tiny muted", text: "Saved on this device only — never uploaded. Saves up to " + MAX_SAVED_DAYS + " days on this device." }),
        savedDaysList())
    );
  }
  return el("div", { class: "resultsView", id: "resultsView" },
    resultsSummaryCard(),
    resultsCalorieCard(),
    resultsCoachingCard(),
    resultsGapCard(),
    resultsMealsCard(),
    resultsGroceryCard(),
    resultsShareCard(),
    resultsSavedCard(),
    el("div", { class: "resFooterActions" },
      el("button", { class: "btn btnGhost", type: "button", id: "resultsBackPlateBtn", onclick: () => { state.tab = "plate"; render(); }, text: "← Back to plate" }),
      el("button", { class: "btn btnGhost", type: "button", id: "resultsKeepBtn", onclick: () => { state.tab = "add"; render(); }, text: "Keep building" })
    ),
    el("p", { class: "disclaimer", text: shortDisclaimer() })
  );
}

/** Print-only one-page summary (hidden on screen). */
function printPlanSheet() {
  const p = profile();
  const t = totals();
  const target = dailyTarget();
  const cals = calorieTotals();
  const st = dayStatusInfo();
  const note = calorieNote(cals);
  const groc = resultsGroceryItems();
  return el("div", { id: "printPlan", class: "printPlan" },
    el("div", { class: "ppHead" },
      el("h1", { text: "Protein Planner — Day Plan" + (DRAFT ? " (DRAFT)" : "") }),
      el("div", { text: new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) })
    ),
    el("table", { class: "ppInfo" }, el("tbody", {},
      el("tr", {}, el("th", { text: "Profile" }), el("td", { text: p ? p.label : "—" }),
        el("th", { text: "Diet list" }), el("td", { text: (CONTENT.foodSets[state.foodSet] || {}).label || state.foodSet })),
      el("tr", {}, el("th", { text: "Weight" }), el("td", { text: state.weightKg ? weightBothUnits() : "—" }),
        el("th", { text: "Daily protein target" }), el("td", { text: target != null ? target + " g" + (state.targetMode === "custom" ? " (entered goal)" : "") : "—" })),
      el("tr", {}, el("th", { text: "Total protein" }), el("td", { text: numG(t.protein) + " g" + (target ? " (" + st.pct + "% of target, " + st.label.toLowerCase() + ")" : "") }),
        el("th", { text: "Total calories" }), el("td", { text: calorieText(cals) + (p && p.show_minerals ? " · Sodium " + t.sodium + " mg" : "") }))
    )),
    note ? el("p", { class: "ppNote", text: note }) : null,
    (() => { const b = calorieBalance(); const miss = missingKcalNames();
      return el("p", { class: "ppNote ppCalBal" },
        el("b", { text: "Calorie allowance: " }),
        (b.allow != null ? b.allow.toLocaleString("en-US") + " kcal" : "not set") + (allowanceSourceText() ? " (" + allowanceSourceText() + ")" : ""),
        b.id !== "na" ? " · " : "",
        b.id !== "na" ? el("b", { text: "Balance: " }) : "",
        b.id === "pending" ? b.label : (b.id !== "na" ? b.label + " (" + b.sub + ")" : ""),
        miss.length ? " · No USDA calorie value for: " + miss.join(", ") + "." : "",
        (() => { const wp = weightProjection();
          if (wp.id === "hidden") return b.id === "na" ? "" : [el("br"), el("b", { class: "ppWl", text: WEIGHT_LOSS_CAUTION_KIDNEY })];
          if (wp.id === "na") return "";
          if (wp.id === "partial") return [el("br"), el("b", { text: "1-month estimated weight change: " }), PARTIAL_DAY_NOTE,
            el("br"), el("b", { class: "ppWl", text: WEIGHT_LOSS_DISCLAIMER })];
          return [el("br"), el("b", { text: "1-month estimated weight change: " }), wp.text + (miss.length ? " (leaves out the foods with no USDA calorie value above)" : ""),
            el("br"), el("b", { class: "ppWl", text: WEIGHT_LOSS_DISCLAIMER })]; })(),
        isKidneyProfile() ? "" : [el("br"), calorieBalanceNote()],
        el("br"), el("span", { class: "ppSrc", text: WEIGHT_SOURCES })); })(),
    el("h2", { text: "Meals" }),
    el("table", { class: "ppMeals" },
      el("colgroup", {}, el("col", { style: { width: "20%" } }), el("col", { style: { width: "36%" } }), el("col", { style: { width: "32%" } }), el("col", { style: { width: "12%" } })),
      el("thead", {}, el("tr", {}, el("th", { text: "Meal" }), el("th", { text: "Food" }), el("th", { text: "Amount" }), el("th", { text: "Protein" }))),
      el("tbody", {}, ...mealRows().flatMap((row) => row.items.length
        ? row.items.map((item, k) => { const f = foodById(item.id); return el("tr", {},
            el("td", { text: k === 0 ? row.label + " (" + numG(row.protein) + " g)" : "" }),
            el("td", {}, f ? f.name + customTextLabel(f) + highSodiumText(f) + mayIncludeSaltText(f) : item.id, f && f.estimate && !/estimate/i.test(f.name) ? " [Estimate]" : ""),
            el("td", { text: f ? item.servings + " × " + f.serving : "" }),
            el("td", { text: f ? numG(f.protein * item.servings) + " g" : "" })); })
        : [el("tr", {}, el("td", { text: row.label }), el("td", { text: "(nothing added)" }), el("td", {}), el("td", { text: "0 g" }))]))
    ),
    groc.length ? el("h2", { text: "Grocery & prep list" }) : null,
    groc.length ? el("ul", { class: "ppGroc" }, ...groc.map((it) => el("li", { text: it.name + " — " + servingText(it.servings) + " (" + it.f.serving + ")" + (it.prep ? " · " + it.prep : "") }))) : null,
    planHasEstimate() ? el("p", { class: "ppNote", text: "Estimate: dishes marked [Estimate] are computed from USDA ingredients, not measured recipes." }) : null,
    planHasCustom() ? el("p", { class: "ppNote", id: "printCustomFoodsNote", text: "Your foods: items marked (your food) were entered by you on this device and are not reviewed." }) : null,
    el("p", { class: "ppDisc", text: shortDisclaimer() + (DRAFT ? " DRAFT: values pending physician review." : "") + " " + KIDNEY_CARE_NOTE }),
    el("p", { class: "ppDisc", id: "printEstimatedValuesDisclaimer", text: ESTIMATED_VALUES_DISCLAIMER })
  );
}

let lastRenderKey = null;
function render() {
  // Preserve search focus/caret across full re-renders (typing must not feel like a refresh)
  const prevSearch = document.getElementById("foodSearch");
  const keepSearch = prevSearch && document.activeElement === prevSearch;
  const selStart = keepSearch ? prevSearch.selectionStart : null;
  const selEnd = keepSearch ? prevSearch.selectionEnd : null;

  const app = document.getElementById("app");
  // Keep scroll position when adding / filtering; jump to top only on screen or tab change.
  const renderKey = state.screen + "|" + state.tab + "|" + (state.tab === "game" ? state.gameMode : "");
  const prevScroll = app.scrollTop;
  const prevPills = document.getElementById("catPills");
  const prevPillScroll = prevPills ? prevPills.scrollLeft : 0;
  const prevSheet = document.querySelector(".sheet");
  const prevSheetScroll = prevSheet && state.sheet ? prevSheet.scrollTop : 0;
  const sameView = lastRenderKey === renderKey;
  lastRenderKey = renderKey;
  app.innerHTML = "";
  app.classList.toggle("widePlay", state.screen === "play");
  app.append(
    el("div", { class: "draftBanner", id: "draftBanner", hidden: !DRAFT,
      text: "DRAFT · education only · values pending review" }),
    el("header", {},
      el("div", { class: "brand" },
        el("div", { class: "logo", text: "🍽️" }),
        el("div", { class: "title" },
          el("h1", { text: "Protein Planner" }),
          el("p", { text: profile() ? profile().short : "Fill your protein plate" })
        )
      ),
      state.screen === "play" ? el("div", { class: "headerActions" },
        state.plan.length ? el("button", {
          class: "iconBtn headerShop", type: "button", id: "headerShopBtn",
          "aria-label": "Shop today's grocery list", title: "Shop today's list",
          onclick: () => { state.sheet = "shop"; render(); },
          text: "🛒"
        }) : null,
        el("button", {
          class: "iconBtn", type: "button", id: "headerTargetBtn",
          onclick: goToSetupScreen,
          text: dailyTarget() ? dailyTarget() + "g" : "Set"
        })
      ) : null
    )
  );
  const parts = state.screen === "play" ? renderPlay() : renderOpening();
  for (const part of parts) app.append(part);
  maybeCountUp();
  animateProgress();
  showProteinPop();
  if (!sameView && !prefersReducedMotion()) {
    app.classList.remove("viewIn"); void app.offsetWidth; app.classList.add("viewIn");
  }
  if (state.screen === "play") syncPlannerBadgesQuiet();
  if (state.celebrate) {
    const old = document.getElementById("confettiLayer");
    if (old) old.remove();
    document.body.append(confettiLayer(state.celebrate));
    state.celebrate = null;
  }
  if (state.celebrateStatic) {
    app.append(el("div", { class: "celebrateStatic", role: "status", id: "celebrateStatic",
      text: state.celebrateStatic === "goal" ? "🎯 Daily goal hit!" : state.celebrateStatic === "daily" ? "📅 Daily Challenge done!" : "🍽️ Meal complete!" }));
    state.celebrateStatic = null;
  }
  document.querySelectorAll("#congratsCard").forEach((n) => n.remove());
  if (state.congrats && state.screen === "play") {
    if (state.celebrateBurst) {
      const old = document.getElementById("confettiLayer");
      if (old) old.remove();
      const layer = confettiLayer(state.congrats.kind === "goal" ? "goal" : "meal");
      const m = layer.querySelector(".confettiMsg"); if (m) m.remove();
      document.body.append(layer);
      state.celebrateBurst = false;
    }
    document.body.append(congratsCard());
    if (!congratsTimer) scheduleCongratsDismiss();
  } else if (state.congrats && state.screen !== "play") {
    state.congrats = null;
  }
  if (badgeToastQueue.length) {
    const ids = badgeToastQueue.splice(0);
    const names = ids.map((id) => { const b = BADGES.find((x) => x.id === id); return b ? b.emoji + " " + b.name : id; });
    document.querySelectorAll(".badgeToast").forEach((n) => n.remove());
    const t = el("div", { class: "badgeToast", role: "status", id: "badgeToast", text: (names.length > 1 ? "Badges unlocked: " : "Badge unlocked: ") + names.join(", ") });
    document.body.append(t);
    const db = document.getElementById("draftBanner");
    if (db && !db.hidden) {
      const dr = db.getBoundingClientRect();
      if (dr.height > 0 && dr.bottom > 0) t.style.top = Math.round(dr.bottom + 8) + "px";
    }
    setTimeout(() => t.remove(), 2800);
  }
  renderUndoToast();
  syncHeroCompact();
  if (state.sheet === "share") app.append(renderShareSheet());
  else if (state.sheet === "shop") app.append(renderShopSheet());
  else if (state.sheet === "quick") { const q = renderQuickShopSheet(); if (q) app.append(q); }
  else if (state.sheet === "customFood") app.append(renderCustomFoodSheet());

  document.querySelectorAll("#printPlan").forEach((n) => n.remove());
  if (state.screen === "play" && state.tab === "results" && state.plan.length) document.body.append(printPlanSheet());
  if (resultsUI.pendingSavedScroll) {
    resultsUI.pendingSavedScroll = false;
    const sc = document.getElementById("resultsSaved");
    if (sc) { app.scrollTop = Math.max(0, sc.offsetTop - 8); }
  }

  app.scrollTop = sameView ? prevScroll : 0;
  if (state.screen === "play" && state.tab === "game") revealGameNext();
  const nextPills = document.getElementById("catPills");
  if (nextPills) {
    nextPills.scrollLeft = sameView ? prevPillScroll : 0;
    const onPill = nextPills.querySelector(".catPill.on");
    if (onPill) {
      const pl = onPill.offsetLeft, pr = pl + onPill.offsetWidth;
      if (pl < nextPills.scrollLeft) nextPills.scrollLeft = Math.max(0, pl - 12);
      else if (pr > nextPills.scrollLeft + nextPills.clientWidth) nextPills.scrollLeft = pr - nextPills.clientWidth + 12;
    }
  }
  const nextSheet = document.querySelector(".sheet");
  if (nextSheet && prevSheetScroll) nextSheet.scrollTop = prevSheetScroll;

  if (keepSearch) {
    const next = document.getElementById("foodSearch");
    if (next) {
      next.focus();
      try {
        const len = next.value.length;
        const a = selStart == null ? len : Math.min(selStart, len);
        const b = selEnd == null ? len : Math.min(selEnd, len);
        next.setSelectionRange(a, b);
      } catch (_) {}
    }
  }
}

load();
render();

if ("serviceWorker" in navigator) {
  // Reload once when an updated service worker takes control, so a deploy never leaves the old UI on screen.
  const hadController = !!navigator.serviceWorker.controller;
  let reloadingForUpdate = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloadingForUpdate) return;
    reloadingForUpdate = true;
    window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      try { reg.update(); } catch (_) {}
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") { try { reg.update(); } catch (_) {} }
      });
    }).catch(() => {});
  });
}

window.__PP = { allMealsConfirmed, isHighSodium, HIGH_SODIUM_MG, undoLastAdd, inMealServings: mealServingsOf, customFoods: () => customFoods, saveCustomFood, deleteCustomFood, validateCustomFood, parseNutritionLabel, openCustomFoodForm, mealConfirmed, mealTargetReached, confirmMeal, reopenMeal, dayGoalReached, dayLooksCompleteForProjection, DRAFT: () => DRAFT, weightProjection, weightProjectionDisclaimer, calorieAllowance, estimatedCalorieAllowance, calorieBalance, kcalPerKgForProfile, openResults, dayStatusInfo, gapAddSuggestions, gapTrimSuggestions, calorieTotals, resultsGroceryItems, buildResultsPlanText, buildResultsGroceryText, loadSavedDays, coachingCallouts, gameFoodName, weightBoundsError, searchMatches, play: () => play, gameFoods, guessBucket, buildDailyRounds, dailyRun, state, dailyTarget, totals, suggestedTarget, profile, addFood, changeServings, changeServingsAt, save, render, relevanceScore, profileScore, mealFitScore, healthyProteinBoost, activeMealRole, perMealTarget, mealProtein, defaultMealSlots, mealComplete, dayComplete, suggestForMeal, nextOpenMeal, mealLabel, filteredFoods, shakeFoods, buildPlanText, buildShoppingListText, shoppingListItems, shopName, isGroceryItem, amazonSearchUrl, costcoSearchUrl, browseGroup, browseCatCounts, isDryIngredient, aisleOf, groceryToBuy, STORES, canNativeShare, customGoalError, customGoalReady, planReady, GOAL_G_MIN, GOAL_G_MAX, GOAL_GKG_MIN, GOAL_GKG_MAX, startCustomPath, startQuiz, pickProfile, answerKidney, answerAge, answerActivity, answerCkdType };

function syncPlannerBadgesQuiet() {
  const ids = [];
  for (let i = 0; i < state.mealSlots; i++) if (mealConfirmed(i)) { ids.push("plate"); break; }
  if (dayGoalReached()) ids.push("goal");
  const plants = new Set(play.plants || []);
  for (const item of state.plan) {
    const f = foodById(item.id);
    if (f && f.plant && (browseGroup(f) === "beans" || browseGroup(f) === "nuts")) plants.add(f.id);
  }
  if (plants.size !== (play.plants || []).length) { play.plants = [...plants]; savePlay(); }
  if (plants.size >= 3) ids.push("plant");
  const fresh = ids.filter((id) => !play.badges[id]);
  if (fresh.length) { fresh.forEach((id) => unlockBadge(id)); savePlay(); }
}

/* Collapse the pinned progress card to one line while scrolling the food list (phones and iPad). */
function syncHeroCompact() {
  const app = document.getElementById("app");
  if (!app) return;
  if (!syncHeroCompact.bound) {
    syncHeroCompact.bound = true;
    app.addEventListener("scroll", () => syncHeroCompact(), { passive: true });
    // Congratulations card never blocks the food list: dismiss it once the user scrolls.
    app.addEventListener("scroll", () => {
      if (!state.congrats) return;
      const c = document.getElementById("congratsCard");
      if (!c) return;
      if (congratsScrollBase == null) { congratsScrollBase = app.scrollTop; return; }
      if (Math.abs(app.scrollTop - congratsScrollBase) > 24) dismissCongrats();
    }, { passive: true });
    window.addEventListener("resize", () => syncHeroCompact(), { passive: true });
  }
  const hero = app.querySelector(".hero");
  if (!hero) return;
  const y = app.scrollTop;
  const compact = hero.classList.contains("heroCompact");
  if (!compact && y > 70) hero.classList.add("heroCompact");
  else if (y < 16 && compact) hero.classList.remove("heroCompact");
}

/* After answering a game, bring the Next button into view if it is below the fold. */
function revealGameNext() {
  const btn = document.querySelector(".gameNextBar");
  if (!btn) return;
  const app = document.getElementById("app");
  const r = btn.getBoundingClientRect();
  const limit = app ? app.getBoundingClientRect().bottom : window.innerHeight;
  if (r.bottom > limit - 4 || r.top < 0) {
    if (app) {
      // Scroll just enough to show the Next button (keeps the answered cards in view when they fit).
      app.scrollTop += (r.bottom - limit) + 10;
      return;
    }
    try { btn.scrollIntoView({ block: "end", behavior: prefersReducedMotion() ? "auto" : "smooth" }); } catch (_) { btn.scrollIntoView(false); }
  }
}
