/* Voynich Living Manuscript Studio — Step A Archival Workbench */
const STORAGE_KEY = "voynich_studio_state_v1";
const LANG_STORAGE_KEY = "voynich_studio_lang_v1";

const LAYER_DEFS = [
  { id: "L0", color: "#8c8273" },
  { id: "L1", color: "#2b6cb0" },
  { id: "L2", color: "#175d5b" },
  { id: "L3", color: "#b7791f" },
  { id: "L4", color: "#6b46c1" },
  { id: "L5", color: "#91482f" },
  { id: "L6", color: "#2c7a7b" },
  { id: "L7", color: "#975a16" },
];

const I18N = {
  en: {
    toggle_left_title: "Toggle sidebar",
    sidebar_aria: "Sidebar",
    page_nav_aria: "Folio navigation",
    prev_folio_title: "Previous folio",
    next_folio_title: "Next folio",
    return_origin: "↩ Return to previous view",
    return_origin_title: "Return to location before jumping",
    view_mode_aria: "Workspace mode",
    view_read: "Read",
    view_inspect: "Inspect",
    view_compare: "Compare",
    search_placeholder: "Search manuscript (daldy, dalkar...)",
    search_scope_aria: "Search scope",
    scope_page: "This folio",
    scope_all: "Whole book",
    fit_folio: "Fit folio",
    fit_folio_title: "Fit folio to screen",
    readings_gloss: "Readings & Gloss",
    readings_gloss_title: "Show/hide phonetic readings and gloss proposals on folio",
    mode_select: "Select / Pan",
    mode_rect: "Draw Box",
    mode_poly: "Draw Polygon",
    annotate_menu: "Annotate ▾",
    draw_rect_menu: "Draw Box ▾",
    draw_poly_menu: "Draw Polygon ▾",
    tools_menu: "Tools ▾",
    scan_tiffs: "Scan New TIFFs (beinecke_hires)",
    integrity_check: "Integrity Check",
    export_json: "Export JSON",
    static_showcase_badge: "Read-only Live Showcase · Contribute on GitHub",
    lang_aria: "Language",
    folios_heading: "Folios",
    occurrences_this_folio: "Occurrences",
    occurrences_all_book: "All-book occurrences",
    layers_heading: "Layers",
    layers_hint: "Visibility",
    filters_heading: "Filters",
    filters_hint: "Status & Source",
    research_status_label: "Research status",
    filter_all: "All",
    source_label: "Source",
    source_all: "All Sources",
    layer_L0: "Folio",
    layer_L1: "Figures & Lines",
    layer_L2: "Word",
    layer_L3: "Morpheme / Affix",
    layer_L4: "Phonetic Reading",
    layer_L5: "Phrase",
    layer_L6: "Sentence",
    layer_L7: "Notes & Refs",
    layer_opt_L0: "Folio (L0)",
    layer_opt_L1: "Figures & Lines (L1)",
    layer_opt_L2: "Word (L2)",
    layer_opt_L3: "Morpheme / Affix (L3)",
    layer_opt_L4: "Phonetic Reading (L4)",
    layer_opt_L5: "Phrase (L5)",
    layer_opt_L6: "Sentence (L6)",
    layer_opt_L7: "Notes & Refs (L7)",
    status_observation: "⚪ Observation",
    status_hypothesis: "🔵 Hypothesis",
    status_under_review: "🟡 Under review",
    status_verified: "🟢 Verified",
    status_refuted: "🔴 Refuted",
    viewer_error_title: "Image failed to load",
    viewer_error_msg: "High-resolution folio tiles could not be loaded.",
    viewer_error_unknown: "Unknown viewer error",
    viewer_no_source: "No DZI or preview source found for this folio.",
    viewer_osd_missing: "OpenSeadragon library could not be loaded.",
    viewer_osd_missing_detail: "Local static/vendor/openseadragon.min.js is missing or corrupted.",
    viewer_open_failed: "High-resolution folio could not be opened.",
    viewer_tile_failed: "Folio tile failed to load.",
    fallback_preview_alt: "Folio preview",
    retry: "Retry",
    tech_details: "Technical details",
    hud_loading: "Loading…",
    hud_preview: "Preparing preview…",
    hud_ready: "Ready · {folio}",
    hud_error: "Image failed to load",
    pure_view_hint: "Pure view (release key to restore overlays)",
    finish_polygon: "Finish Polygon",
    compare_desk_heading: "Comparison Desk",
    clear: "Clear",
    expand: "Expand",
    collapse: "Collapse",
    compare_empty_hint: "Click “Add to desk” on the right card to compare occurrences.",
    compare_remove_title: "Remove from desk",
    compare_ctx_crop: "Crop",
    compare_ctx_context: "Context",
    compare_go_source: "Go to source",
    empty_inspector_html: `<h3>Marginalia &amp; Inspection</h3><p>Select an occurrence on the folio or choose <strong>Annotate</strong> in the top bar to draw a new crop.</p><p class="muted-note">Tip: Hold <kbd>Space</kbd> or <kbd>H</kbd> to temporarily hide all overlays.</p>`,
    empty_inspector_static_html: `<h3>Marginalia &amp; Inspection</h3><p>Select an occurrence on the folio to inspect its high-resolution crop, phonetic/gloss proposals, and research notes.</p><p class="muted-note">This is a read-only live showcase. Use the GitHub link in the top bar to contribute or suggest edits.</p><p class="muted-note">Tip: Hold <kbd>Space</kbd> or <kbd>H</kbd> to temporarily hide all overlays.</p>`,
    close_inspector_title: "Close inspector (Read)",
    selected_crop_alt: "Selected crop",
    ctx_cycle_title: "Crop → Context → Folio view cycle",
    ctx_show_context: "Show context",
    ctx_show_folio: "Full folio",
    ctx_zoom_crop: "Zoom to crop",
    eva_label: "EVA Label",
    phonetic_reading_label: "Phonetic reading (above)",
    phonetic_placeholder: "e.g. dal-di / sak-su?",
    meaning_proposal_label: "Meaning proposal (below)",
    meaning_placeholder: "e.g. dive / water channel?",
    location_note_label: "Location note",
    location_placeholder: "e.g. Above 3rd figure from left",
    location_empty: "No location note yet",
    layer_label: "Layer",
    tech_id_label: "Technical ID",
    save: "Save",
    add_to_desk: "Add to desk",
    actions_menu: "Actions ▾",
    split_crop: "Split Crop (2 parts)",
    merge_crops: "Merge Selected Crops",
    delete_crop: "Delete Crop",
    similar_title: "Selected item + {count} other records",
    same_eva_label: "Same EVA label",
    no_other_records: "No other records.",
    search_all_btn: "Search all",
    wiki_tab_occ: "Note for this crop",
    wiki_tab_form: "Shared form entry",
    wiki_desc_occ: "Applies only to this occurrence; does not affect other folios.",
    wiki_desc_form: "Shared lexicon entry for all “{eva}” occurrences.",
    wiki_read: "Read",
    wiki_edit: "Edit",
    wiki_placeholder: "Write research notes in Markdown...",
    conflict_title: "Conflict detected:",
    conflict_body: "The file changed on disk in another session. Both versions are preserved; review and save again.",
    conflict_overwrite: "Save my version",
    wiki_loading: "Loading…",
    wiki_saved: "Saved",
    wiki_saved_check: "Saved ✓",
    wiki_new_note: "New note",
    wiki_draft_restored: "Draft restored",
    wiki_draft_browser: "Unsaved draft (stored in browser)",
    wiki_draft_session: "Unsaved draft (this session only)",
    wiki_conflict: "Conflict!",
    wiki_readonly: "Read-only",
    wiki_no_note_yet: "No note yet",
    save_note: "Save Note",
    page_meta_sub: "{count} records · {w}×{h}",
    opacity_title: "Opacity",
    opacity_label: "Opacity",
    no_matches: "No matching records found.",
    pager_prev: "Prev",
    pager_next: "Next",
    cluster_zoom_aria: "Zoom to {count} words in this area",
    split_holdout_title: "Locked blind test set (V10.0 Prospective Hold-out)",
    split_dev_title: "Locked split: Development{grp}",
    split_val_title: "Locked split: Validation{grp}",
    toast_viewer_not_ready: "Cannot annotate until the image is ready.",
    toast_occ_created: "Crop created: {label}",
    toast_poly_saved: "Polygon saved: {label}",
    toast_scan_done: "Scan complete: +{added} new folios ({skipped} existing)",
    toast_integrity_ok: "Integrity OK ({pages} folios, {occs} crops)",
    toast_integrity_err: "Integrity errors: {count}",
    toast_exported: "JSON exported: {filename}",
    toast_occ_saved: "Occurrence details saved",
    toast_added_compare: "Added to Comparison Desk",
    toast_occ_split: "Crop split into two parts",
    toast_merge_need_two: "Shift+Click at least 2 crops to merge",
    toast_occ_merged: "Crops merged",
    toast_occ_deleted: "Crop deleted",
    toast_wiki_occ_saved: "Occurrence note saved",
    toast_wiki_form_saved: "Shared form entry saved",
    toast_wiki_conflict: "File changed externally — both versions preserved.",
    toast_wiki_save_err: "Could not save note: {msg}",
    prompt_new_crop: "New crop label (EVA or observation name):",
    prompt_new_poly: "Polygon region/crop label:",
    prompt_merge_label: "Merged crop label:",
    confirm_delete_crop: "Delete crop “{label}”?",
    boot_no_source: "Neither local FastAPI (/api/health) nor static bundle (./data/bundle.json) could be loaded.",
    boot_failed: "Studio failed to start.",
  },
  tr: {
    toggle_left_title: "Kenar çubuğunu aç/kapat",
    sidebar_aria: "Kenar çubuğu",
    page_nav_aria: "Yaprak gezintisi",
    prev_folio_title: "Önceki yaprak",
    next_folio_title: "Sonraki yaprak",
    return_origin: "↩ Önceki konuma dön",
    return_origin_title: "Karşılaştırma öncesi konuma dön",
    view_mode_aria: "Çalışma biçimi",
    view_read: "Oku",
    view_inspect: "İncele",
    view_compare: "Karşılaştır",
    search_placeholder: "Kitapta ara (daldy, dalkar...)",
    search_scope_aria: "Arama kapsamı",
    scope_page: "Bu yaprak",
    scope_all: "Tüm kitap",
    fit_folio: "Sayfaya sığdır",
    fit_folio_title: "Yaprağı ekrana sığdır",
    readings_gloss: "Okuma & Anlam",
    readings_gloss_title: "Fonetik okuma ve Türkçe anlamları kitap üzerinde göster/gizle",
    mode_select: "Seç / Gezin",
    mode_rect: "Kutu Çiz",
    mode_poly: "Çokgen Çiz",
    annotate_menu: "İşaretle ▾",
    draw_rect_menu: "Kutu Çiz ▾",
    draw_poly_menu: "Çokgen Çiz ▾",
    tools_menu: "Araçlar ▾",
    scan_tiffs: "Yeni TIFF Tara (beinecke_hires)",
    integrity_check: "Bütünlük Denetimi",
    export_json: "JSON Dışa Aktar",
    static_showcase_badge: "Salt-okunur Canlı Vitrin · GitHub'da Katkı Ver",
    lang_aria: "Dil",
    folios_heading: "Yapraklar",
    occurrences_this_folio: "Bu yapraktaki kesitler",
    occurrences_all_book: "Tüm kitapta kesitler",
    layers_heading: "Katmanlar",
    layers_hint: "Görünürlük",
    filters_heading: "Filtreler",
    filters_hint: "Durum & Kaynak",
    research_status_label: "Araştırma durumu",
    filter_all: "Tümü",
    source_label: "Kaynak",
    source_all: "Tüm Kaynaklar",
    layer_L0: "Sayfa",
    layer_L1: "Figür ve Satır",
    layer_L2: "Kelime",
    layer_L3: "Kök ve Ek",
    layer_L4: "Fonetik Okuma",
    layer_L5: "Kelime Öbeği",
    layer_L6: "Cümle",
    layer_L7: "Not ve Referans",
    layer_opt_L0: "Sayfa (L0)",
    layer_opt_L1: "Figür ve Satır (L1)",
    layer_opt_L2: "Kelime (L2)",
    layer_opt_L3: "Kök ve Ek (L3)",
    layer_opt_L4: "Fonetik Okuma (L4)",
    layer_opt_L5: "Kelime Öbeği (L5)",
    layer_opt_L6: "Cümle (L6)",
    layer_opt_L7: "Not ve Referans (L7)",
    status_observation: "⚪ Gözlem",
    status_hypothesis: "🔵 Hipotez",
    status_under_review: "🟡 İnceleniyor",
    status_verified: "🟢 Doğrulandı",
    status_refuted: "🔴 Çürütüldü",
    viewer_error_title: "Görüntü açılamadı",
    viewer_error_msg: "Yüksek çözünürlüklü yaprak döşemeleri yüklenemedi.",
    viewer_error_unknown: "Bilinmeyen görüntüleyici hatası",
    viewer_no_source: "Bu yaprak için DZI veya önizleme kaynağı bulunamadı.",
    viewer_osd_missing: "OpenSeadragon kütüphanesi yüklenemedi.",
    viewer_osd_missing_detail: "Yerel static/vendor/openseadragon.min.js dosyası eksik veya bozuk.",
    viewer_open_failed: "Yüksek çözünürlüklü yaprak açılamadı.",
    viewer_tile_failed: "Yaprak döşemesi yüklenemedi.",
    fallback_preview_alt: "Yaprak önizlemesi",
    retry: "Yeniden dene",
    tech_details: "Teknik ayrıntı",
    hud_loading: "Yükleniyor…",
    hud_preview: "Önizleme hazırlanıyor…",
    hud_ready: "Hazır · {folio}",
    hud_error: "Görüntü açılamadı",
    pure_view_hint: "Özgün görünüm (tuşu bırakınca işaretler döner)",
    finish_polygon: "Çokgeni Tamamla",
    compare_desk_heading: "Karşılaştırma Masası",
    clear: "Temizle",
    expand: "Genişlet",
    collapse: "Daralt",
    compare_empty_hint: "Karşılaştırmak için sağ karttan “Masaya Ekle” düğmesine tıklayın.",
    compare_remove_title: "Masadan çıkar",
    compare_ctx_crop: "Kesit",
    compare_ctx_context: "Çevre",
    compare_go_source: "Kaynağa Git",
    empty_inspector_html: `<h3>Kenar Notu &amp; İnceleme</h3><p>Yaprak üzerindeki bir yazıyı seçin veya üst menüden <strong>İşaretle</strong> ile yeni bir kesit çizin.</p><p class="muted-note">İpucu: <kbd>Boşluk</kbd> veya <kbd>H</kbd> tuşuna basılı tutarak bütün işaretleri geçici olarak gizleyebilirsiniz.</p>`,
    empty_inspector_static_html: `<h3>Kenar Notu &amp; İnceleme</h3><p>Yaprak üzerindeki bir yazıyı seçerek yüksek çözünürlüklü kesitini, fonetik okuma/anlam önerilerini ve araştırma notlarını inceleyebilirsiniz.</p><p class="muted-note">Bu görünüm salt-okunur canlı vitrindir. Katkı ve öneriler için üst şeritteki GitHub bağlantısını kullanabilirsiniz.</p><p class="muted-note">İpucu: <kbd>Boşluk</kbd> veya <kbd>H</kbd> tuşuna basılı tutarak bütün işaretleri geçici olarak gizleyebilirsiniz.</p>`,
    close_inspector_title: "Kenar notunu kapat (Oku)",
    selected_crop_alt: "Seçili kesit",
    ctx_cycle_title: "Kesit → Çevre → Yaprak görünüm döngüsü",
    ctx_show_context: "Çevresini göster",
    ctx_show_folio: "Tam yaprağı göster",
    ctx_zoom_crop: "Kesite yaklaş",
    eva_label: "EVA Etiketi",
    phonetic_reading_label: "Fonetik okuma (yaprak üstü)",
    phonetic_placeholder: "örn. dal-dı / sak-su?",
    meaning_proposal_label: "Türkçe anlam önerisi (yaprak altı)",
    meaning_placeholder: "örn. dalmak / su kanalı?",
    location_note_label: "Konum açıklaması",
    location_placeholder: "örn. Soldan 3. figür üstü",
    location_empty: "Konum açıklaması eklenmemiş",
    layer_label: "Katman",
    tech_id_label: "Teknik kimlik",
    save: "Kaydet",
    add_to_desk: "Masaya Ekle",
    actions_menu: "İşlemler ▾",
    split_crop: "Kesiti Böl (2 parça)",
    merge_crops: "Seçili Kesitleri Birleştir",
    delete_crop: "Kesiti Sil",
    similar_title: "Seçili örnek + diğer {count} kayıt",
    same_eva_label: "Aynı EVA etiketi",
    no_other_records: "Başka kayıt yok.",
    search_all_btn: "Tümünü ara",
    wiki_tab_occ: "Bu kesite not",
    wiki_tab_form: "Ortak sözlük maddesi",
    wiki_desc_occ: "Yalnızca bu örneğe aittir; diğer yaprakları değiştirmez.",
    wiki_desc_form: "Tüm “{eva}” örneklerinin paylaştığı ortak sözlük maddesidir.",
    wiki_read: "Oku",
    wiki_edit: "Düzenle",
    wiki_placeholder: "Araştırma notlarınızı Markdown biçiminde yazın...",
    conflict_title: "Çakışma tespit edildi:",
    conflict_body: "Dosya disk üzerinde başka bir oturumda değişmiş. İki sürüm de korunuyor; inceleyip yeniden kaydedebilirsiniz.",
    conflict_overwrite: "Kendi sürümümle kaydet",
    wiki_loading: "Yükleniyor…",
    wiki_saved: "Kaydedildi",
    wiki_saved_check: "Kaydedildi ✓",
    wiki_new_note: "Yeni not",
    wiki_draft_restored: "Taslak geri yüklendi",
    wiki_draft_browser: "Taslak bu tarayıcıda saklandı",
    wiki_draft_session: "Taslak yalnızca bu oturumda",
    wiki_conflict: "Çakışma!",
    wiki_readonly: "Salt-okunur",
    wiki_no_note_yet: "Henüz not yok",
    save_note: "Notu Kaydet",
    page_meta_sub: "{count} kayıt · {w}×{h}",
    opacity_title: "Saydamlık ayarı",
    opacity_label: "Saydamlık",
    no_matches: "Eşleşen kayıt bulunamadı.",
    pager_prev: "Önceki",
    pager_next: "Sonraki",
    cluster_zoom_aria: "Bu alandaki {count} kelimeye yaklaş",
    split_holdout_title: "V10.0 kör test kümesi — kilitli",
    split_dev_title: "Kilitli veri ayrımı: Development{grp}",
    split_val_title: "Kilitli veri ayrımı: Validation{grp}",
    toast_viewer_not_ready: "Görüntü hazır olmadan işaretleme yapılamaz.",
    toast_occ_created: "Kesit oluşturuldu: {label}",
    toast_poly_saved: "Çokgen kaydedildi: {label}",
    toast_scan_done: "Tarama tamamlandı: +{added} yeni yaprak ({skipped} mevcut)",
    toast_integrity_ok: "Bütünlük OK ({pages} yaprak, {occs} kesit)",
    toast_integrity_err: "Hata: {count}",
    toast_exported: "JSON dışa aktarıldı: {filename}",
    toast_occ_saved: "Kesit bilgileri kaydedildi",
    toast_added_compare: "Karşılaştırma masasına eklendi",
    toast_occ_split: "Kesit iki parçaya bölündü",
    toast_merge_need_two: "Birleştirmek için Shift+Tık ile en az 2 kesit seçin",
    toast_occ_merged: "Kesitler birleştirildi",
    toast_occ_deleted: "Kesit silindi",
    toast_wiki_occ_saved: "Bu kesite özel not kaydedildi",
    toast_wiki_form_saved: "Ortak sözlük maddesi kaydedildi",
    toast_wiki_conflict: "Dosya dışarıda değişmiş — iki sürüm korundu.",
    toast_wiki_save_err: "Not kaydedilemedi: {msg}",
    prompt_new_crop: "Yeni kesit etiketi (EVA veya gözlem adı):",
    prompt_new_poly: "Çokgen bölge/kesit etiketi:",
    prompt_merge_label: "Birleştirilen kesit etiketi:",
    confirm_delete_crop: "“{label}” kesitini silmek istiyor musunuz?",
    boot_no_source: "Ne yerel FastAPI sunucusu (/api/health) ne de statik paket (./data/bundle.json) yüklenebildi.",
    boot_failed: "Stüdyo başlatılamadı.",
  },
};

const state = {
  lang: "en",
  staticMode: false,
  bundle: null,
  pages: [],
  sources: [],
  currentPage: null,
  occurrences: [],       // visible list in sidebar (page or all-book depending on searchScope)
  pageOccurrences: [],   // always current page occurrences for SVG overlay
  selectedIds: new Set(),
  selectedOcc: null,
  compareItems: [],      // array of occurrence objects
  viewMode: "read",      // read | inspect | compare
  leftCollapsed: false,
  mode: "select",        // select | rect | poly
  showReadingsOnPage: true,
  layers: Object.fromEntries(LAYER_DEFS.map((l) => [l.id, { visible: true, opacity: 0.9, color: l.color }])),
  openOpacityLayer: null,
  filters: { status: "", source: "", q: "", scope: "page" },
  viewer: null,
  viewerState: "loading", // loading | preview | ready | error
  viewerReady: false,
  pendingViewport: null,
  contextStage: 0,       // 0=crop, 1=surroundings, 2=page
  returnOrigin: null,    // { pageId, zoom, center, occId }
  wikiScope: "occurrence", // occurrence | form
  wikiView: "edit",        // edit | read
  wikiPath: "",
  wikiHash: null,
  wikiLoad: 0,
  drafts: new Map(),
  listOffset: 0,
  listTotal: 0,
  searchMatches: new Set(),
  wikiStatusKey: "wiki_saved",
  wikiStatusDirty: false,
  lastSimRes: null,
  drawRectStart: null,
  drawRectCurrent: null,
  polyPoints: [],
};

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let str = dict[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function getLayerName(layerId) {
  return t(`layer_${layerId}`);
}

function getStatusLabel(status) {
  const key = `status_${status}`;
  return I18N[state.lang]?.[key] || I18N.en[key] || status;
}

function loadSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "tr" ? "tr" : "en";
  } catch {
    return "en";
  }
}

function updateEmptyInspectorCopy() {
  const emptyInsp = $("#emptyInspector");
  if (!emptyInsp) return;
  emptyInsp.innerHTML = state.staticMode ? t("empty_inspector_static_html") : t("empty_inspector_html");
}

function updateDrawMenuButtonLabel() {
  const btn = $("#btnDrawMenu");
  if (!btn) return;
  btn.textContent =
    state.mode === "rect" ? t("draw_rect_menu") : state.mode === "poly" ? t("draw_poly_menu") : t("annotate_menu");
}

function updateCompareToggleLabel() {
  const btn = $("#btnToggleCompare");
  if (!btn) return;
  btn.textContent = state.viewMode === "compare" ? t("collapse") : t("expand");
}

function updateContextCycleLabel() {
  const btn = $("#btnContextCycle");
  if (!btn) return;
  const keys = ["ctx_show_context", "ctx_show_folio", "ctx_zoom_crop"];
  btn.textContent = t(keys[state.contextStage] || "ctx_show_context");
}

function applyViewerHudForCurrentState() {
  const hud = $("#viewerHud");
  if (!hud) return;
  let text = t("hud_loading");
  if (state.viewerState === "preview") text = t("hud_preview");
  else if (state.viewerState === "ready") text = t("hud_ready", { folio: state.currentPage?.folio_code || "" });
  else if (state.viewerState === "error") text = t("hud_error");
  hud.textContent = text;
  hud.className = `viewer-hud state-${state.viewerState}`;
}

function applyLanguage(lang, persist = true) {
  state.lang = lang === "tr" ? "tr" : "en";
  document.documentElement.lang = state.lang;
  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, state.lang);
    } catch {
      // ignore storage errors
    }
  }

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });

  updateDrawMenuButtonLabel();
  updateCompareToggleLabel();
  applyViewerHudForCurrentState();
  updateEmptyInspectorCopy();

  renderPagesList();
  renderOccurrencesList();
  renderLayersUI();
  renderCompareStrip();

  if (state.selectedOcc) {
    const occ = state.selectedOcc;
    const folioShort = (occ.page_folio || state.currentPage?.folio_code || occ.page_id).split(" ")[0];
    $("#inspLocationLine").textContent = `${folioShort} · ${occ.location_note || t("location_empty")}`;
    $("#inspStatusBadge").textContent = getStatusLabel(occ.epistemic_status);
    updateContextCycleLabel();
    const target = getWikiTarget(occ, state.wikiScope);
    $("#wikiScopeDesc").textContent = target.desc;
    updateWikiStatusLabelKey(state.wikiStatusKey, state.wikiStatusDirty);
    if (state.lastSimRes) {
      renderSimilarList(occ, state.lastSimRes);
    }
  }
}

const $ = (sel) => document.querySelector(sel);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSimpleMarkdown(md) {
  const lines = String(md || "").split(/\r?\n/);
  const out = [];
  for (const raw of lines) {
    const line = escapeHtml(raw);
    if (line.startsWith("### ")) out.push(`<h3>${line.slice(4)}</h3>`);
    else if (line.startsWith("## ")) out.push(`<h2>${line.slice(3)}</h2>`);
    else if (line.startsWith("# ")) out.push(`<h1>${line.slice(2)}</h1>`);
    else if (line.startsWith("- ")) out.push(`<div>• ${line.slice(2)}</div>`);
    else if (line.trim() === "") out.push(`<div style="height:6px"></div>`);
    else {
      const styled = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/`(.+?)`/g, "<code>$1</code>");
      out.push(`<div>${styled}</div>`);
    }
  }
  return out.join("");
}

function assetUrl(relPath) {
  if (!relPath) return "";
  return `./${String(relPath).replace(/^\/+/, "")}`;
}

function cropUrl(occId, pad = 12, bustCache = false) {
  if (state.staticMode) {
    const bucket = pad > 12 ? 80 : 12;
    return `./cache/crops/${occId}_pad${bucket}.png`;
  }
  return `/api/crops/${occId}?pad=${pad}${bustCache ? `&t=${Date.now()}` : ""}`;
}

async function detectRuntimeMode() {
  try {
    const healthRes = await fetch("/api/health", { cache: "no-store" });
    if (healthRes.ok) {
      const data = await healthRes.json();
      if (data && data.status === "ok") {
        return { staticMode: false, bundle: null };
      }
    }
  } catch {
    // No local FastAPI server — fall back to static bundle.json
  }

  const bundleRes = await fetch("./data/bundle.json", { cache: "no-cache" });
  if (bundleRes.ok) {
    const bundle = await bundleRes.json();
    return { staticMode: true, bundle };
  }
  throw new Error(t("boot_no_source"));
}

function applyStaticModeUI() {
  document.body.classList.add("static-mode");
  const link = $("#staticShowcaseLink");
  if (link) link.classList.remove("hidden");

  ["#drawMenuWrap", "#toolsMenuWrap", "#btnSaveOcc", "#occOpsWrap", ".inspector-sticky-bar", "#btnWikiEdit", "#wikiEditor", "#wikiConflictBox"].forEach((sel) => {
    const el = $(sel);
    if (el) el.classList.add("hidden");
  });

  ["#inspLabel", "#inspPhonetic", "#inspMeaning", "#inspLocationInput"].forEach((sel) => {
    const el = $(sel);
    if (el) el.readOnly = true;
  });
  ["#inspStatus", "#inspLayer"].forEach((sel) => {
    const el = $(sel);
    if (el) el.disabled = true;
  });

  updateEmptyInspectorCopy();

  state.wikiView = "read";
  $("#btnWikiRead").classList.add("active");
  $("#btnWikiEdit").classList.remove("active");
  $("#wikiEditor").classList.add("hidden");
  $("#wikiPreview").classList.remove("hidden");
}

function queryStaticOccurrences(params = {}) {
  const all = state.bundle?.occurrences || [];
  let rows = all;
  if (params.ids) {
    const idSet = new Set(params.ids.split(","));
    rows = rows.filter((o) => idSet.has(o.id));
  }
  if (params.page_id) {
    rows = rows.filter((o) => o.page_id === params.page_id);
  }
  if (params.epistemic_status) {
    rows = rows.filter((o) => o.epistemic_status === params.epistemic_status);
  }
  if (params.source_id) {
    rows = rows.filter((o) => o.source_id === params.source_id);
  }
  if (params.q) {
    const needle = String(params.q).toLocaleLowerCase("tr-TR");
    rows = rows.filter((o) =>
      [o.label, o.eva_text, o.location_note, o.phonetic_reading, o.turkish_meaning]
        .some((field) => String(field || "").toLocaleLowerCase("tr-TR").includes(needle))
    );
  }
  const total = rows.length;
  if (typeof params.limit === "number") {
    const offset = params.offset || 0;
    rows = rows.slice(offset, offset + params.limit);
  }
  return { occurrences: rows, total };
}

function queryStaticSimilar(occ, limit = 8) {
  const all = state.bundle?.occurrences || [];
  const others = all.filter(
    (o) => o.id !== occ.id && ((occ.form_id && o.form_id === occ.form_id) || (occ.eva_text && o.eva_text === occ.eva_text))
  );
  return {
    target_id: occ.id,
    match_method: t("same_eva_label"),
    self_included: false,
    other_count: others.length,
    total_count: others.length + 1,
    similar: others.slice(0, limit),
  };
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2800);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    ...opts,
  });
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(text || `HTTP ${res.status}`);
    err.status = res.status;
    try {
      err.payload = JSON.parse(text);
    } catch {
      err.payload = null;
    }
    throw err;
  }
  return res.json();
}

/* ---------- CONTINUITY (localStorage) ---------- */
function savePersistedState() {
  try {
    let viewport = null;
    if (state.viewer && state.viewerReady && state.viewer.viewport) {
      const c = state.viewer.viewport.getCenter(true);
      const z = state.viewer.viewport.getZoom(true);
      if (Number.isFinite(z) && Number.isFinite(c.x) && Number.isFinite(c.y)) {
        viewport = { zoom: z, x: c.x, y: c.y };
      }
    }
    const payload = {
      currentPageId: state.currentPage?.id || null,
      viewMode: state.viewMode,
      leftCollapsed: state.leftCollapsed,
      selectedOccId: state.selectedOcc?.id || null,
      showReadingsOnPage: state.showReadingsOnPage,
      layers: state.layers,
      filters: state.filters,
      compareIds: state.compareItems.map((i) => i.id),
      wikiScope: state.wikiScope,
      viewport,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

function loadPersistedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/* ---------- VIEWER LIFECYCLE & HUD ---------- */
function setViewerState(kind, label) {
  state.viewerState = kind;
  state.viewerReady = kind === "ready";
  const hud = $("#viewerHud");
  hud.textContent = label;
  hud.className = `viewer-hud state-${kind}`;
  // Lock drawing if viewer is not ready
  if (!state.viewerReady && state.mode !== "select") {
    setDrawMode("select");
  }
}

function showViewerError(message, detail) {
  setViewerState("error", t("hud_error"));
  $("#viewerErrorMsg").textContent = message;
  $("#viewerErrorDetail").textContent = detail || t("viewer_error_unknown");
  const fb = $("#viewerFallbackImg");
  if (state.currentPage?.preview_path) {
    fb.src = assetUrl(state.currentPage.preview_path);
    fb.classList.remove("hidden");
  } else {
    fb.classList.add("hidden");
  }
  $("#viewerErrorOverlay").classList.remove("hidden");
}

function hideViewerError() {
  $("#viewerErrorOverlay").classList.add("hidden");
}

function buildTileSource(page) {
  if (page.dzi_path) {
    return assetUrl(page.dzi_path);
  }
  if (page.preview_path) {
    return { type: "image", url: assetUrl(page.preview_path) };
  }
  return null;
}

function initViewer(page, restoreViewport = null) {
  hideViewerError();
  setViewerState("loading", t("hud_loading"));
  state.pendingViewport = restoreViewport;

  const tileSource = buildTileSource(page);
  if (!tileSource) {
    showViewerError(t("viewer_no_source"), JSON.stringify(page, null, 2));
    return;
  }

  if (typeof OpenSeadragon === "undefined") {
    showViewerError(
      t("viewer_osd_missing"),
      t("viewer_osd_missing_detail")
    );
    return;
  }

  if (state.viewer) {
    state.viewer.open(tileSource);
    return;
  }

  state.viewer = OpenSeadragon({
    id: "osdViewer",
    tileSources: tileSource,
    showNavigationControl: false,
    gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true },
    maxZoomPixelRatio: 4,
    minZoomImageRatio: 0.5,
    visibilityRatio: 0.7,
    animationTime: 0.35,
  });

  state.viewer.addHandler("open", () => {
    setViewerState("preview", t("hud_preview"));
    if (state.pendingViewport) {
      const vp = state.pendingViewport;
      state.pendingViewport = null;
      state.viewer.viewport.zoomTo(vp.zoom, null, true);
      state.viewer.viewport.panTo(new OpenSeadragon.Point(vp.x, vp.y), true);
    }
    renderOverlay();
  });

  state.viewer.addHandler("tile-drawn", () => {
    if (state.viewerState !== "ready") {
      hideViewerError();
      setViewerState("ready", t("hud_ready", { folio: state.currentPage?.folio_code || "" }));
      if (state.pendingFocus?.page_id === state.currentPage?.id) {
        zoomToOccurrence(state.pendingFocus, 1);
      }
      state.pendingFocus = null;
      renderOverlay();
    }
  });

  state.viewer.addHandler("open-failed", (ev) => {
    showViewerError(
      t("viewer_open_failed"),
      `source=${ev.source}\nmessage=${ev.message || "open-failed"}`
    );
  });

  state.viewer.addHandler("tile-load-failed", (ev) => {
    if (state.viewerState !== "ready") {
      showViewerError(
        t("viewer_tile_failed"),
        `tile=${ev.tile?.url || "?"}\nmessage=${ev.message || "tile-load-failed"}`
      );
    }
  });

  state.viewer.addHandler("viewport-change", () => {
    scheduleOverlay();
  });

  state.viewer.addHandler("update-viewport", () => {
    scheduleOverlay();
  });

  state.viewer.addHandler("resize", () => {
    scheduleOverlay();
  });

  state.viewer.addHandler("animation-finish", () => {
    savePersistedState();
  });

  window.addEventListener("resize", () => {
    requestAnimationFrame(() => renderOverlay());
  });
}

/* ---------- WORKSPACE MODES ---------- */
function setViewMode(mode) {
  state.viewMode = mode;
  document.body.dataset.viewMode = mode;
  document.querySelectorAll(".seg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === mode);
  });

  const bottom = $("#bottomPanel");
  const toggleBtn = $("#btnToggleCompare");
  if (mode === "compare") {
    bottom.classList.remove("collapsed");
  } else {
    bottom.classList.add("collapsed");
  }
  updateCompareToggleLabel();

  savePersistedState();
  // Let CSS grid transition settle, then re-align SVG overlay without losing zoom/pan
  setTimeout(() => renderOverlay(), 180);
}

function setLeftCollapsed(collapsed) {
  state.leftCollapsed = collapsed;
  document.body.classList.toggle("left-collapsed", collapsed);
  savePersistedState();
  setTimeout(() => renderOverlay(), 180);
}

function setDrawMode(mode) {
  if (state.staticMode && mode !== "select") {
    return;
  }
  if (mode !== "select" && !state.viewerReady) {
    toast(t("toast_viewer_not_ready"));
    return;
  }
  state.mode = mode;
  state.drawRectStart = null;
  state.drawRectCurrent = null;
  state.polyPoints = [];
  $("#btnFinishPoly").classList.add("hidden");

  document.querySelectorAll("#drawMenu .menu-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });
  updateDrawMenuButtonLabel();
  $("#btnDrawMenu").classList.toggle("active", mode !== "select");

  const svg = $("#overlaySvg");
  svg.classList.toggle("drawing", mode !== "select");
  if (state.viewer) {
    state.viewer.setMouseNavEnabled(mode === "select");
  }
  renderOverlay();
}

/* ---------- COORDINATE CONVERSION ---------- */
function imageToScreen(ix, iy) {
  if (!state.viewer || !state.viewer.viewport) return { x: 0, y: 0 };
  const item = state.viewer.world?.getItemAt(0);
  const vpPt = item
    ? item.imageToViewportCoordinates(ix, iy)
    : state.viewer.viewport.imageToViewportCoordinates(ix, iy);
  const elPt = state.viewer.viewport.viewportToViewerElementCoordinates(vpPt);
  return { x: elPt.x, y: elPt.y };
}

function screenToImage(sx, sy) {
  if (!state.viewer || !state.viewer.viewport) return { x: 0, y: 0 };
  const vpPt = state.viewer.viewport.viewerElementToViewportCoordinates(new OpenSeadragon.Point(sx, sy));
  const item = state.viewer.world?.getItemAt(0);
  const imgPt = item
    ? item.viewportToImageCoordinates(vpPt)
    : state.viewer.viewport.viewportToImageCoordinates(vpPt);
  return { x: Math.max(0, imgPt.x), y: Math.max(0, imgPt.y) };
}

/* ---------- SVG OVERLAY (Boxes + On-Manuscript Readings/Meanings) ---------- */
let overlayFrame = 0;
function scheduleOverlay() {
  if (overlayFrame) return;
  overlayFrame = requestAnimationFrame(() => {
    overlayFrame = 0;
    renderOverlay();
  });
}

function renderOverlay() {
  const svg = $("#overlaySvg");
  if (!svg || !state.viewer || !state.viewer.viewport || !state.currentPage) return;
  svg.innerHTML = "";

  const ns = "http://www.w3.org/2000/svg";
  const zoom = state.viewer.viewport.getZoom(true);
  const detailed = zoom >= 1.8;

  const width = svg.clientWidth;
  const height = svg.clientHeight;
  const denseOverview = !detailed && state.pageOccurrences.length > 45;
  const occupied = [];
  const clusters = new Map();
  const reserve = (x, y, w, h) => {
    if (x < 0 || y < 0 || x + w > width || y + h > height) return false;
    if (occupied.some((r) => x < r.x + r.w + 2 && x + w + 2 > r.x &&
        y < r.y + r.h + 2 && y + h + 2 > r.y)) return false;
    occupied.push({ x, y, w, h });
    return true;
  };
  const selectedFirst = state.pageOccurrences.filter((o) => state.selectedIds.has(o.id));
  const others = state.pageOccurrences.filter((o) => !state.selectedIds.has(o.id));
  [...selectedFirst, ...others].forEach((occ) => {
    const layerCfg = state.layers[occ.layer] || { visible: true, opacity: 0.9, color: "#175d5b" };
    if (!layerCfg.visible) return;

    const isSelected = state.selectedIds.has(occ.id);
    const strokeColor = isSelected ? "#175d5b" : layerCfg.color;
    const g = document.createElementNS(ns, "g");
    g.setAttribute("opacity", String(isSelected ? 1 : layerCfg.opacity));

    const p0 = imageToScreen(occ.x, occ.y);
    const p1 = imageToScreen(occ.x + occ.w, occ.y + occ.h);
    if (p1.x < 0 || p1.y < 0 || p0.x > width || p0.y > height) return;
    const isWord = ["L2", "L3", "L4"].includes(occ.layer);
    const matches = state.filters.q && state.searchMatches.has(occ.id);
    if (denseOverview && isWord && !isSelected && !matches) {
      const col = Math.floor(Math.max(0, p0.x) / 112);
      const row = Math.floor(Math.max(0, p0.y) / 80);
      const key = col + ":" + row;
      if (!clusters.has(key)) clusters.set(key, { col, row, items: [] });
      clusters.get(key).items.push(occ);
      return;
    }
    const rw = Math.max(4, p1.x - p0.x);
    const rh = Math.max(4, p1.y - p0.y);

    // 1. Geometry: transparent fill inside selected box so ink is never obscured!
    if (occ.geometry_type === "polygon" && Array.isArray(occ.polygon) && occ.polygon.length >= 3) {
      const pts = occ.polygon
        .map(([px, py]) => {
          const sp = imageToScreen(px, py);
          return `${sp.x.toFixed(1)},${sp.y.toFixed(1)}`;
        })
        .join(" ");
      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute("points", pts);
      poly.setAttribute("fill", isSelected ? "rgba(23,93,91,0.06)" : "transparent");
      poly.setAttribute("stroke", strokeColor);
      poly.setAttribute("stroke-width", isSelected ? "2.4" : "1.5");
      poly.setAttribute("class", "occ-shape");
      poly.addEventListener("click", (ev) => onOccurrenceClick(ev, occ));
      g.appendChild(poly);
    } else {
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", p0.x.toFixed(1));
      rect.setAttribute("y", p0.y.toFixed(1));
      rect.setAttribute("width", rw.toFixed(1));
      rect.setAttribute("height", rh.toFixed(1));
      rect.setAttribute("rx", "2");
      rect.setAttribute("fill", isSelected ? "rgba(23,93,91,0.05)" : "transparent");
      rect.setAttribute("stroke", strokeColor);
      rect.setAttribute("stroke-width", isSelected ? "2.4" : detailed ? "1.6" : "1.2");
      if (!isSelected && !detailed) {
        rect.setAttribute("stroke-dasharray", "3 2");
      }
      rect.setAttribute("class", "occ-shape");
      rect.addEventListener("click", (ev) => onOccurrenceClick(ev, occ));
      g.appendChild(rect);

      // Subtle corner brackets on selected or zoomed-in occurrences
      if (isSelected || detailed) {
        const cLen = Math.min(10, rw * 0.25, rh * 0.35);
        const corners = [
          `M${p0.x},${p0.y + cLen} L${p0.x},${p0.y} L${p0.x + cLen},${p0.y}`,
          `M${p1.x - cLen},${p0.y} L${p1.x},${p0.y} L${p1.x},${p0.y + cLen}`,
          `M${p0.x},${p1.y - cLen} L${p0.x},${p1.y} L${p0.x + cLen},${p1.y}`,
          `M${p1.x - cLen},${p1.y} L${p1.x},${p1.y} L${p1.x},${p1.y - cLen}`,
        ];
        const path = document.createElementNS(ns, "path");
        path.setAttribute("d", corners.join(" "));
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", strokeColor);
        path.setAttribute("stroke-width", isSelected ? "2.8" : "2");
        g.appendChild(path);
      }
    }

    // 2. Short index pill outside top-left corner (never covers ink!)
    const badgeText = detailed || isSelected ? `#${occ.page_number} ${occ.label}` : `#${occ.page_number}`;
    const badgeW = Math.max(22, badgeText.length * 6.5 + 10);
    const badgeY = p0.y - 18;
    if ((isSelected || matches || !denseOverview) && reserve(p0.x, badgeY, badgeW, 16)) {
      const pillBg = document.createElementNS(ns, "rect");
      pillBg.setAttribute("x", p0.x.toFixed(1));
      pillBg.setAttribute("y", badgeY.toFixed(1));
      pillBg.setAttribute("width", badgeW.toFixed(1));
      pillBg.setAttribute("height", "16");
      pillBg.setAttribute("rx", "3");
      pillBg.setAttribute("fill", isSelected ? "#175d5b" : "rgba(244,239,228,0.92)");
      pillBg.setAttribute("stroke", strokeColor);
      pillBg.setAttribute("stroke-width", "0.9");
      pillBg.setAttribute("class", "occ-shape");
      pillBg.addEventListener("click", (ev) => onOccurrenceClick(ev, occ));
      g.appendChild(pillBg);

      const pillTxt = document.createElementNS(ns, "text");
      pillTxt.setAttribute("x", (p0.x + 5).toFixed(1));
      pillTxt.setAttribute("y", (badgeY + 12).toFixed(1));
      pillTxt.setAttribute("fill", isSelected ? "#ffffff" : "#302920");
      pillTxt.setAttribute("font-size", "11");
      pillTxt.setAttribute("font-weight", "600");
      pillTxt.setAttribute("font-family", "Segoe UI, sans-serif");
      pillTxt.textContent = badgeText;
      pillTxt.setAttribute("class", "occ-shape");
      pillTxt.addEventListener("click", (ev) => onOccurrenceClick(ev, occ));
      g.appendChild(pillTxt);
    }

    // 3. On-manuscript Phonetic Reading (above) & Turkish Meaning (below) when toggled ON!
    if (state.showReadingsOnPage && (isSelected || detailed)) {
      const phonetic = (occ.phonetic_reading || "").trim();
      const meaning = (occ.turkish_meaning || "").trim();
      const pw = Math.max(36, phonetic.length * 6.6 + 12);
      const py = p0.y - 36;
      if (phonetic && reserve(p0.x, py, pw, 16)) {
        const rbg = document.createElementNS(ns, "rect");
        rbg.setAttribute("x", p0.x.toFixed(1));
        rbg.setAttribute("y", py.toFixed(1));
        rbg.setAttribute("width", pw.toFixed(1));
        rbg.setAttribute("height", "16");
        rbg.setAttribute("rx", "3");
        rbg.setAttribute("fill", "rgba(250,247,240,0.94)");
        rbg.setAttribute("stroke", "#6b46c1");
        rbg.setAttribute("stroke-width", "0.9");
        g.appendChild(rbg);

        const rtxt = document.createElementNS(ns, "text");
        rtxt.setAttribute("x", (p0.x + 5).toFixed(1));
        rtxt.setAttribute("y", (py + 12).toFixed(1));
        rtxt.setAttribute("fill", "#4c2d91");
        rtxt.setAttribute("font-size", "11");
        rtxt.setAttribute("font-weight", "600");
        rtxt.textContent = phonetic;
        g.appendChild(rtxt);
      }
      const mw = Math.max(40, meaning.length * 6.5 + 12);
      const my = p1.y + 4;
      if (meaning && reserve(p0.x, my, mw, 17)) {
        const mbg = document.createElementNS(ns, "rect");
        mbg.setAttribute("x", p0.x.toFixed(1));
        mbg.setAttribute("y", my.toFixed(1));
        mbg.setAttribute("width", mw.toFixed(1));
        mbg.setAttribute("height", "17");
        mbg.setAttribute("rx", "3");
        mbg.setAttribute("fill", "rgba(244,239,228,0.95)");
        mbg.setAttribute("stroke", "#91482f");
        mbg.setAttribute("stroke-width", "0.9");
        g.appendChild(mbg);

        const mtxt = document.createElementNS(ns, "text");
        mtxt.setAttribute("x", (p0.x + 5).toFixed(1));
        mtxt.setAttribute("y", (my + 12.5).toFixed(1));
        mtxt.setAttribute("fill", "#6e321e");
        mtxt.setAttribute("font-size", "11");
        mtxt.setAttribute("font-weight", "600");
        mtxt.textContent = meaning;
        g.appendChild(mtxt);
      }
    }

    svg.appendChild(g);
  });

  for (const { col, row, items } of clusters.values()) {
    const x = Math.min(width - 42, col * 112 + 7);
    const y = Math.min(height - 22, row * 80 + 5);
    if (!reserve(x, y, 38, 20)) continue;
    const marker = document.createElementNS(ns, "g");
    marker.setAttribute("class", "occ-shape occurrence-cluster");
    marker.setAttribute("transform", `translate(${x} ${y})`);
    marker.setAttribute("role", "button");
    marker.setAttribute("tabindex", "0");
    marker.setAttribute("aria-label", t("cluster_zoom_aria", { count: items.length }));
    marker.innerHTML = `<rect width="38" height="20" rx="5"></rect><text x="19" y="14" text-anchor="middle">${items.length}</text>`;
    const focus = () => {
      const first = items[0];
      if (items.length === 1) return onOccurrenceClick(null, first, true);
      const left = Math.min(...items.map((o) => o.x));
      const top = Math.min(...items.map((o) => o.y));
      const right = Math.max(...items.map((o) => o.x + o.w));
      const bottom = Math.max(...items.map((o) => o.y + o.h));
      zoomToOccurrence({ x: left, y: top, w: right - left, h: bottom - top });
    };
    marker.addEventListener("click", focus);
    marker.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") focus();
    });
    svg.appendChild(marker);
  }

  // Live drawing preview
  if (state.drawRectStart && state.drawRectCurrent) {
    const x = Math.min(state.drawRectStart.x, state.drawRectCurrent.x);
    const y = Math.min(state.drawRectStart.y, state.drawRectCurrent.y);
    const w = Math.abs(state.drawRectCurrent.x - state.drawRectStart.x);
    const h = Math.abs(state.drawRectCurrent.y - state.drawRectStart.y);
    const r = document.createElementNS(ns, "rect");
    r.setAttribute("x", x);
    r.setAttribute("y", y);
    r.setAttribute("width", w);
    r.setAttribute("height", h);
    r.setAttribute("fill", "rgba(23,93,91,0.16)");
    r.setAttribute("stroke", "#175d5b");
    r.setAttribute("stroke-width", "2");
    r.setAttribute("stroke-dasharray", "4 3");
    svg.appendChild(r);
  }

  if (state.polyPoints.length > 0) {
    const pts = state.polyPoints
      .map(([ix, iy]) => {
        const sp = imageToScreen(ix, iy);
        return `${sp.x.toFixed(1)},${sp.y.toFixed(1)}`;
      })
      .join(" ");
    const pl = document.createElementNS(ns, "polyline");
    pl.setAttribute("points", pts);
    pl.setAttribute("fill", "rgba(145,72,47,0.14)");
    pl.setAttribute("stroke", "#91482f");
    pl.setAttribute("stroke-width", "2");
    svg.appendChild(pl);
  }
}

/* ---------- DATA LOADING & SIDEBAR RENDERING ---------- */
function formatSplitBadgeHtml(page) {
  const sp = page?.research_split || "Unmapped";
  if (sp === "Prospective Hold-out") {
    return `<span class="split-badge split-badge-holdout" title="${escapeHtml(t("split_holdout_title"))}">🔒 HOLD-OUT</span>`;
  }
  if (sp === "Development") {
    const grp = page.research_group ? ` · ${escapeHtml(page.research_group)}` : "";
    return `<span class="split-badge split-badge-dev" title="${escapeHtml(t("split_dev_title", { grp }))}">DEV</span>`;
  }
  if (sp === "Validation") {
    const grp = page.research_group ? ` · ${escapeHtml(page.research_group)}` : "";
    return `<span class="split-badge split-badge-val" title="${escapeHtml(t("split_val_title", { grp }))}">VAL</span>`;
  }
  return "";
}

function renderPagesList() {
  const wrap = $("#pagesList");
  $("#pagesCount").textContent = String(state.pages.length);
  wrap.innerHTML = "";
  for (const p of state.pages) {
    const card = document.createElement("div");
    card.className = "page-card" + (state.currentPage?.id === p.id ? " active" : "");
    const thumbSrc = p.preview_path ? assetUrl(p.preview_path) : "";
    const splitBadge = formatSplitBadgeHtml(p);
    card.innerHTML = `
      <img class="page-thumb" src="${thumbSrc}" alt="${escapeHtml(p.folio_code)}" />
      <div style="min-width:0">
        <div class="page-meta-title">${escapeHtml(p.folio_code)}${splitBadge}</div>
        <div class="page-meta-sub">${escapeHtml(t("page_meta_sub", { count: p.occurrence_count ?? 0, w: p.width_px, h: p.height_px }))}</div>
      </div>
    `;
    card.addEventListener("click", () => selectPage(p.id));
    wrap.appendChild(card);
  }
  if (state.currentPage) {
    const splitTag = state.currentPage.holdout_locked
      ? " [🔒 HOLD-OUT]"
      : state.currentPage.research_split && state.currentPage.research_split !== "Unmapped"
        ? ` [${state.currentPage.research_split}]`
        : "";
    $("#topPageLabel").textContent = state.currentPage.folio_code + splitTag;
    $("#toolsMetaInfo").textContent = `${state.currentPage.id} · ${state.currentPage.dzi_format || "png"} · SHA ${state.currentPage.sha256.slice(0, 8)}${splitTag}`;
  }
}

function renderLayersUI() {
  const wrap = $("#layersList");
  wrap.innerHTML = "";
  const counts = {};
  for (const o of state.pageOccurrences) {
    counts[o.layer] = (counts[o.layer] || 0) + 1;
  }

  for (const l of LAYER_DEFS) {
    const cfg = state.layers[l.id];
    const rowWrap = document.createElement("div");
    rowWrap.className = "layer-row-wrap";

    const row = document.createElement("div");
    row.className = "layer-row";
    const lName = getLayerName(l.id);
    row.innerHTML = `
      <input type="checkbox" ${cfg.visible ? "checked" : ""} aria-label="${escapeHtml(lName)}" />
      <span class="layer-dot" style="background:${l.color}"></span>
      <span class="layer-name" title="${l.id} · ${escapeHtml(lName)}">${escapeHtml(lName)}</span>
      <span class="layer-count">${counts[l.id] || 0}</span>
      <button class="layer-slider-btn" title="${escapeHtml(t("opacity_title"))}">◐</button>
    `;
    row.querySelector("input[type=checkbox]").addEventListener("change", (e) => {
      state.layers[l.id].visible = e.target.checked;
      renderOverlay();
      savePersistedState();
    });
    row.querySelector(".layer-slider-btn").addEventListener("click", () => {
      state.openOpacityLayer = state.openOpacityLayer === l.id ? null : l.id;
      renderLayersUI();
    });
    rowWrap.appendChild(row);

    if (state.openOpacityLayer === l.id) {
      const opRow = document.createElement("div");
      opRow.className = "layer-opacity-row";
      opRow.innerHTML = `
        <span>${escapeHtml(t("opacity_label"))}</span>
        <input type="range" min="0.1" max="1" step="0.05" value="${cfg.opacity}" />
        <span>${Math.round(cfg.opacity * 100)}%</span>
      `;
      const slider = opRow.querySelector("input");
      const valSpan = opRow.querySelectorAll("span")[1];
      slider.addEventListener("input", (e) => {
        state.layers[l.id].opacity = parseFloat(e.target.value);
        valSpan.textContent = `${Math.round(state.layers[l.id].opacity * 100)}%`;
        renderOverlay();
        savePersistedState();
      });
      rowWrap.appendChild(opRow);
    }
    wrap.appendChild(rowWrap);
  }
}

const LIST_SIZE = 50;
let occurrenceLoad = 0;

function renderOccurrencesList() {
  const wrap = $("#occList");
  const isAll = state.filters.scope === "all";
  $("#occHeading").textContent = isAll ? t("occurrences_all_book") : t("occurrences_this_folio");
  $("#occCount").textContent = String(state.listTotal);
  wrap.innerHTML = "";

  if (!state.occurrences.length) {
    wrap.innerHTML = `<div class="muted-note" style="padding:4px">${escapeHtml(t("no_matches"))}</div>`;
    return;
  }

  let lastPage;
  state.occurrences.forEach((o) => {
    if (isAll && o.page_id !== lastPage) {
      const heading = document.createElement("div");
      heading.className = "occ-page-heading";
      heading.textContent = o.page_folio || o.page_id;
      wrap.appendChild(heading);
      lastPage = o.page_id;
    }
    const item = document.createElement("div");
    item.className = "occ-item" + (state.selectedIds.has(o.id) ? " active" : "");
    const statusIcon = getStatusLabel(o.epistemic_status).split(" ")[0];
    const pageTag = isAll ? `${(o.page_folio || o.page_id).split(" ")[0]} · ` : "";
    const locText = o.location_note || `x:${Math.round(o.x)}, y:${Math.round(o.y)}`;
    const glossParts = [o.phonetic_reading, o.turkish_meaning].filter(Boolean);
    const glossHtml = glossParts.length ? `<div class="occ-item-gloss">${escapeHtml(glossParts.join(" — "))}</div>` : "";
    item.innerHTML = `
      <div class="occ-item-top">
        <span class="occ-item-label">#${o.page_number} ${escapeHtml(o.label)}</span>
        <span>${statusIcon}</span>
      </div>
      <div class="occ-item-loc" title="${escapeHtml(locText)}">${escapeHtml(pageTag + locText)}</div>
      ${glossHtml}
    `;
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.addEventListener("click", (ev) => onOccurrenceClick(ev, o, true));
    item.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") onOccurrenceClick(ev, o, true);
    });
    wrap.appendChild(item);
  });

  if (state.listTotal > LIST_SIZE) {
    const pager = document.createElement("div");
    pager.className = "occ-pager";
    const range = document.createElement("span");
    range.textContent = `${state.listOffset + 1}–${state.listOffset + state.occurrences.length} / ${state.listTotal}`;
    for (const [label, step] of [[t("pager_prev"), -LIST_SIZE], [t("pager_next"), LIST_SIZE]]) {
      const button = document.createElement("button");
      button.className = "btn btn-sm";
      button.textContent = label;
      const offset = state.listOffset + step;
      button.disabled = offset < 0 || offset >= state.listTotal;
      button.onclick = async () => {
        await loadOccurrences(offset);
        wrap.scrollTop = 0;
        wrap.querySelector(".occ-item")?.focus();
      };
      if (step > 0) pager.appendChild(range);
      pager.appendChild(button);
    }
    wrap.appendChild(pager);
  }
}

async function loadOccurrences(offset = 0) {
  if (!state.currentPage) return;
  const load = ++occurrenceLoad;
  const pageId = state.currentPage.id;
  const { status, source, q, scope } = state.filters;

  let pageRes;
  let listRes;
  let matches;
  if (state.staticMode) {
    pageRes = queryStaticOccurrences({ page_id: pageId, epistemic_status: status, source_id: source });
    listRes = queryStaticOccurrences({
      page_id: scope === "all" ? null : pageId,
      epistemic_status: status,
      source_id: source,
      q,
      limit: LIST_SIZE,
      offset,
    });
    matches = q ? queryStaticOccurrences({ page_id: pageId, epistemic_status: status, source_id: source, q }) : null;
  } else {
    const pageParams = new URLSearchParams({ page_id: pageId });
    if (status) pageParams.set("epistemic_status", status);
    if (source) pageParams.set("source_id", source);
    const listParams = new URLSearchParams(pageParams);
    if (scope === "all") listParams.delete("page_id");
    if (q) listParams.set("q", q);
    listParams.set("limit", LIST_SIZE);
    listParams.set("offset", offset);
    const matchParams = new URLSearchParams(pageParams);
    if (q) matchParams.set("q", q);
    [pageRes, listRes, matches] = await Promise.all([
      api(`/api/occurrences?${pageParams}`),
      api(`/api/occurrences?${listParams}`),
      q ? api(`/api/occurrences?${matchParams}`) : null,
    ]);
  }
  if (load !== occurrenceLoad || state.currentPage.id !== pageId) return;
  state.pageOccurrences = pageRes.occurrences;
  state.searchMatches = new Set(matches?.occurrences.map((o) => o.id));
  state.occurrences = listRes.occurrences;
  state.listOffset = offset;
  state.listTotal = listRes.total;
  renderOccurrencesList();
  renderLayersUI();
  renderOverlay();
}

async function selectPage(pageId, opts = {}) {
  const { restoreViewport = null, keepSelection = false } = opts;
  let page = state.pages.find((p) => p.id === pageId);
  if (!page) return;
  if (!state.staticMode && (!page.dzi_path || page.dzi_format === "legacy")) {
    const fresh = await api(`/api/pages/${pageId}`);
    Object.assign(page, fresh);
  }
  state.currentPage = page;
  state.pageOccurrences = [];
  if (!keepSelection) {
    selectionRequest++;
    state.pendingFocus = null;
    state.wikiLoad++;
    state.wikiPath = null;
    state.selectedIds.clear();
    state.selectedOcc = null;
  }
  renderPagesList();
  initViewer(page, restoreViewport);
  await loadOccurrences();
  savePersistedState();
}

/* ---------- SELECTION, CONTEXT ZOOM & INSPECTOR ---------- */
function zoomToOccurrence(occ, stage = 0) {
  if (!state.viewer || !state.viewer.viewport || !state.currentPage) return;
  if (stage === 2) {
    state.viewer.viewport.goHome();
    return;
  }
  const padFactor = stage === 1 ? 3.5 : 1.0;
  const rx = Math.max(0, occ.x - occ.w * padFactor);
  const ry = Math.max(0, occ.y - occ.h * padFactor);
  const rw = occ.w * (1 + padFactor * 2);
  const rh = occ.h * (1 + padFactor * 2);
  const rect = state.viewer.viewport.imageToViewportRectangle(rx, ry, rw, rh);
  state.viewer.viewport.fitBounds(rect);
}

let selectionRequest = 0;
async function onOccurrenceClick(ev, occ, fromList = false) {
  const request = ++selectionRequest;
  state.pendingFocus = fromList ? occ : null;
  if (ev && ev.shiftKey) {
    if (state.selectedIds.has(occ.id)) state.selectedIds.delete(occ.id);
    else state.selectedIds.add(occ.id);
  } else {
    state.selectedIds = new Set([occ.id]);
  }

  // If clicking an occurrence from another page (e.g., all-book search), switch page first
  if (state.currentPage?.id !== occ.page_id) {
    await selectPage(occ.page_id, { keepSelection: true });
    if (request !== selectionRequest) return;
    const fresh = state.pageOccurrences.find((o) => o.id === occ.id);
    if (fresh) occ = fresh;
  }

  state.selectedOcc = occ;
  state.contextStage = 0;
  updateContextCycleLabel();

  if (state.viewMode === "read") {
    setViewMode("inspect");
  }
  if (fromList && state.viewerReady && state.pendingFocus) {
    state.pendingFocus = null;
    zoomToOccurrence(occ, 1);
  }

  renderOccurrencesList();
  renderOverlay();
  await openInspector(occ);
  savePersistedState();
}

function renderSimilarList(occ, simRes) {
  $("#similarTitle").textContent = t("similar_title", { count: simRes.other_count });
  $("#similarMethod").textContent = t("same_eva_label");
  const simList = $("#similarList");
  simList.innerHTML = "";
  if (!simRes.similar.length) {
    simList.innerHTML = `<div class="muted-note" style="font-size:12px">${escapeHtml(t("no_other_records"))}</div>`;
  } else {
    for (const s of simRes.similar) {
      const card = document.createElement("div");
      card.className = "sim-item";
      const sFolio = (s.page_folio || s.page_id).split(" ")[0];
      card.innerHTML = `
        <img src="${cropUrl(s.id, 8)}" alt="${escapeHtml(s.label)}" />
        <div class="sim-item-meta"><strong>${escapeHtml(sFolio)}</strong> · ${escapeHtml(s.location_note || s.label)}</div>
      `;
      card.addEventListener("click", () => jumpWithReturn(s));
      simList.appendChild(card);
    }
  }

  if (simRes.other_count > simRes.similar.length) {
    const all = document.createElement("button");
    all.className = "btn btn-sm";
    all.textContent = t("search_all_btn");
    all.onclick = () => {
      $("#globalSearch").value = occ.eva_text || occ.label;
      $("#searchScope").value = "all";
      state.filters.q = $("#globalSearch").value;
      state.filters.scope = "all";
      loadOccurrences();
    };
    simList.appendChild(all);
  }
}

async function openInspector(occ) {
  $("#emptyInspector").classList.add("hidden");
  $("#inspectorBody").classList.remove("hidden");

  const number = state.pageOccurrences.find((o) => o.id === occ.id)?.page_number ?? occ.page_number;
  $("#inspNumBadge").textContent = number ? `#${number}` : "•";
  $("#inspTitle").textContent = occ.label;
  const folioShort = (occ.page_folio || state.currentPage?.folio_code || occ.page_id).split(" ")[0];
  $("#inspLocationLine").textContent = `${folioShort} · ${occ.location_note || t("location_empty")}`;
  $("#inspStatusBadge").textContent = getStatusLabel(occ.epistemic_status);

  $("#inspCropImg").src = cropUrl(occ.id, 12, !state.staticMode);
  $("#inspCoords").textContent = `x:${Math.round(occ.x)} y:${Math.round(occ.y)} · ${Math.round(occ.w)}×${Math.round(occ.h)} px`;

  $("#inspLabel").value = occ.label || "";
  $("#inspStatus").value = occ.epistemic_status || "observation";
  $("#inspPhonetic").value = occ.phonetic_reading || "";
  $("#inspMeaning").value = occ.turkish_meaning || "";
  $("#inspLocationInput").value = occ.location_note || "";
  $("#inspLayer").value = occ.layer || "L2";
  $("#inspTechId").textContent = occ.id;

  // Similar occurrences (strictly excluding self!)
  void loadActiveWiki(occ).catch((err) => toast(err.message));
  const simRes = state.staticMode
    ? queryStaticSimilar(occ, 8)
    : await api(`/api/occurrences/${occ.id}/similar?limit=8`);
  if (state.selectedOcc?.id !== occ.id) return;
  state.lastSimRes = simRes;
  renderSimilarList(occ, simRes);
}

async function jumpWithReturn(targetOcc) {
  if (state.currentPage && state.viewer && state.viewer.viewport) {
    const c = state.viewer.viewport.getCenter(true);
    state.returnOrigin = {
      pageId: state.currentPage.id,
      zoom: state.viewer.viewport.getZoom(true),
      x: c.x,
      y: c.y,
      occId: state.selectedOcc?.id || null,
    };
    $("#btnReturnOrigin").classList.remove("hidden");
  }
  await onOccurrenceClick(null, targetOcc, true);
}

async function returnToOrigin() {
  if (!state.returnOrigin) return;
  const orig = state.returnOrigin;
  state.returnOrigin = null;
  $("#btnReturnOrigin").classList.add("hidden");
  await selectPage(orig.pageId, { restoreViewport: { zoom: orig.zoom, x: orig.x, y: orig.y } });
  if (orig.occId) {
    const found = state.pageOccurrences.find((o) => o.id === orig.occId);
    if (found) {
      state.selectedIds = new Set([found.id]);
      state.selectedOcc = found;
      await openInspector(found);
      renderOverlay();
      renderOccurrencesList();
    }
  }
}

/* ---------- SEPARATE PER-OCCURRENCE vs SHARED FORM WIKI ---------- */
function getWikiTarget(occ, scope) {
  if (scope === "occurrence") {
    const path = occ.occurrence_wiki_path || `wiki/occurrences/${occ.id}.md`;
    const defaultBody = `# Kesit Notu: ${occ.label} (${occ.id})\n\n- **Yaprak:** ${occ.page_folio || occ.page_id}\n- **Konum:** ${occ.location_note || "—"}\n\n## Bu Örneğe Özel Gözlem\n`;
    return {
      path,
      entityType: "occurrence",
      entityId: occ.id,
      title: `Kesit: ${occ.label} (${occ.id})`,
      desc: t("wiki_desc_occ"),
      defaultBody,
    };
  }
  const eva = occ.eva_text || occ.label;
  const path = occ.form_wiki_path || occ.wiki_path || `wiki/forms/${eva}.md`;
  const defaultBody = `# Ortak Sözlük Maddesi: \`${eva}\`\n\n## Genel Notlar\n`;
  return {
    path,
    entityType: "form",
    entityId: occ.form_id || `form_${eva}`,
    title: `Ortak Madde: ${eva}`,
    desc: t("wiki_desc_form", { eva }),
    defaultBody,
  };
}

function readDraft(path) {
  if (state.drafts.has(path)) return state.drafts.get(path);
  try {
    return JSON.parse(localStorage.getItem(`${STORAGE_KEY}:draft:${path}`));
  } catch {
    return null;
  }
}

function storeDraft(path, draft) {
  state.drafts.set(path, draft);
  try {
    const key = `${STORAGE_KEY}:draft:${path}`;
    if (draft) localStorage.setItem(key, JSON.stringify(draft));
    else localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

async function loadActiveWiki(occ = state.selectedOcc) {
  if (!occ) return;
  const load = ++state.wikiLoad;
  const target = getWikiTarget(occ, state.wikiScope);
  const editor = $("#wikiEditor");
  state.wikiPath = null;
  editor.disabled = true;
  editor.value = "";
  $("#wikiPreview").textContent = "";
  $("#btnSaveWiki").disabled = true;
  updateWikiStatusLabelKey("wiki_loading");
  $("#tabOccWiki").classList.toggle("active", state.wikiScope === "occurrence");
  $("#tabFormWiki").classList.toggle("active", state.wikiScope === "form");
  $("#wikiScopeDesc").textContent = target.desc;
  $("#wikiConflictBox").classList.add("hidden");

  if (state.staticMode) {
    const wikis = state.bundle?.wikis || {};
    const normalized = String(target.path || "").replace(/^\/+/, "");
    const exists = Object.prototype.hasOwnProperty.call(wikis, normalized);
    const text = exists ? wikis[normalized] : target.defaultBody;
    state.wikiPath = normalized;
    state.wikiHash = null;
    editor.value = text;
    editor.disabled = true;
    $("#btnSaveWiki").disabled = true;
    $("#wikiPreview").innerHTML = renderSimpleMarkdown(text);
    $("#wikiEditor").classList.add("hidden");
    $("#wikiPreview").classList.remove("hidden");
    updateWikiStatusLabelKey(exists ? "wiki_readonly" : "wiki_no_note_yet", false);
    return;
  }

  const res = await api(`/api/wiki?path=${encodeURIComponent(target.path)}`);
  if (load !== state.wikiLoad || occ.id !== state.selectedOcc?.id) return;
  const draft = readDraft(target.path);
  state.wikiPath = target.path;
  state.wikiHash = draft ? draft.baseHash : res.content_hash;
  const text = draft?.content ?? (res.exists ? res.content : target.defaultBody);
  editor.value = text;
  editor.disabled = false;
  $("#btnSaveWiki").disabled = false;
  $("#wikiPreview").innerHTML = renderSimpleMarkdown(text);
  updateWikiStatusLabelKey(draft ? "wiki_draft_restored" : res.exists ? "wiki_saved" : "wiki_new_note", Boolean(draft));
}

function updateWikiStatusLabelKey(key, dirty = false) {
  state.wikiStatusKey = key;
  state.wikiStatusDirty = dirty;
  const el = $("#wikiStatusLabel");
  el.textContent = t(key);
  el.classList.toggle("dirty", dirty);
}

async function saveActiveWiki(forceOverwrite = false) {
  if (state.staticMode) return;
  if (!state.selectedOcc || !state.wikiPath) return;
  const target = getWikiTarget(state.selectedOcc, state.wikiScope);
  if (target.path !== state.wikiPath) return;
  const load = state.wikiLoad;
  const content = $("#wikiEditor").value;
  $("#btnSaveWiki").disabled = true;
  try {
    const res = await api("/api/wiki", {
      method: "PUT",
      body: JSON.stringify({
        path: target.path,
        content,
        entity_type: target.entityType,
        entity_id: target.entityId,
        title: target.title,
        author: "bayram",
        expected_hash: forceOverwrite ? null : state.wikiHash,
      }),
    });
    const draft = readDraft(target.path);
    const editedSinceSave = draft && draft.content !== content;
    storeDraft(target.path, editedSinceSave ? { ...draft, baseHash: res.content_hash } : null);
    if (load !== state.wikiLoad || target.path !== state.wikiPath) return;
    state.wikiHash = res.content_hash;
    if (editedSinceSave) return;
    $("#wikiConflictBox").classList.add("hidden");
    $("#wikiPreview").innerHTML = renderSimpleMarkdown(content);
    updateWikiStatusLabelKey("wiki_saved_check", false);
    toast(state.wikiScope === "occurrence" ? t("toast_wiki_occ_saved") : t("toast_wiki_form_saved"));
  } catch (err) {
    if (load !== state.wikiLoad || target.path !== state.wikiPath) return;
    if (err.status === 409 && err.payload?.detail) {
      $("#wikiConflictDisk").textContent = err.payload.detail.current_content || "";
      $("#wikiConflictBox").classList.remove("hidden");
      updateWikiStatusLabelKey("wiki_conflict", true);
      toast(t("toast_wiki_conflict"));
    } else {
      toast(t("toast_wiki_save_err", { msg: err.message }));
    }
  } finally {
    if (load === state.wikiLoad && target.path === state.wikiPath) $("#btnSaveWiki").disabled = false;
  }
}

/* ---------- COMPARISON DESK ---------- */
function renderCompareStrip() {
  $("#compareCount").textContent = String(state.compareItems.length);
  const strip = $("#compareStrip");
  strip.innerHTML = "";
  if (!state.compareItems.length) {
    strip.innerHTML = `<div class="empty-hint">${escapeHtml(t("compare_empty_hint"))}</div>`;
    return;
  }

  for (const item of state.compareItems) {
    const pad = item._ctxPad ?? 10;
    const card = document.createElement("div");
    card.className = "compare-card";
    const folioShort = (item.page_folio || item.page_id).split(" ")[0];
    card.innerHTML = `
      <div class="compare-card-head">
        <span>${escapeHtml(item.label)} · ${escapeHtml(folioShort)}</span>
        <button class="icon-btn btn-rm" title="${escapeHtml(t("compare_remove_title"))}">✕</button>
      </div>
      <img src="${cropUrl(item.id, pad)}" alt="${escapeHtml(item.label)}" />
      <div class="compare-card-loc" title="${escapeHtml(item.location_note || "")}">${escapeHtml(item.location_note || `x:${Math.round(item.x)}, y:${Math.round(item.y)}`)}</div>
      <div class="compare-card-actions">
        <button class="btn btn-sm btn-ctx">${escapeHtml(pad > 10 ? t("compare_ctx_crop") : t("compare_ctx_context"))}</button>
        <button class="btn btn-sm btn-go">${escapeHtml(t("compare_go_source"))}</button>
      </div>
    `;
    card.querySelector(".btn-rm").addEventListener("click", () => {
      state.compareItems = state.compareItems.filter((c) => c.id !== item.id);
      renderCompareStrip();
      savePersistedState();
    });
    card.querySelector(".btn-ctx").addEventListener("click", () => {
      item._ctxPad = pad > 10 ? 10 : 80;
      renderCompareStrip();
    });
    card.querySelector(".btn-go").addEventListener("click", () => jumpWithReturn(item));
    strip.appendChild(card);
  }
}

/* ---------- DRAWING INTERACTIONS ---------- */
function bindDrawingEvents() {
  const svg = $("#overlaySvg");

  svg.addEventListener("mousedown", (e) => {
    if (state.mode === "select" || !state.viewerReady) return;
    const rect = svg.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (state.mode === "rect") {
      state.drawRectStart = { x: sx, y: sy };
      state.drawRectCurrent = { x: sx, y: sy };
      renderOverlay();
    } else if (state.mode === "poly") {
      const imgPt = screenToImage(sx, sy);
      state.polyPoints.push([Number(imgPt.x.toFixed(1)), Number(imgPt.y.toFixed(1))]);
      if (state.polyPoints.length >= 3) {
        $("#btnFinishPoly").classList.remove("hidden");
      }
      renderOverlay();
    }
  });

  svg.addEventListener("mousemove", (e) => {
    if (state.mode !== "rect" || !state.drawRectStart) return;
    const rect = svg.getBoundingClientRect();
    state.drawRectCurrent = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    renderOverlay();
  });

  svg.addEventListener("mouseup", async () => {
    if (state.mode !== "rect" || !state.drawRectStart || !state.drawRectCurrent) return;
    const p0 = screenToImage(
      Math.min(state.drawRectStart.x, state.drawRectCurrent.x),
      Math.min(state.drawRectStart.y, state.drawRectCurrent.y)
    );
    const p1 = screenToImage(
      Math.max(state.drawRectStart.x, state.drawRectCurrent.x),
      Math.max(state.drawRectStart.y, state.drawRectCurrent.y)
    );
    state.drawRectStart = null;
    state.drawRectCurrent = null;
    const w = p1.x - p0.x;
    const h = p1.y - p0.y;
    if (w < 8 || h < 8) {
      renderOverlay();
      return;
    }
    const label = prompt(t("prompt_new_crop"), "new_crop");
    if (!label) {
      renderOverlay();
      return;
    }
    const created = await api("/api/occurrences", {
      method: "POST",
      body: JSON.stringify({
        page_id: state.currentPage.id,
        layer: "L2",
        geometry_type: "rect",
        x: Number(p0.x.toFixed(1)),
        y: Number(p0.y.toFixed(1)),
        w: Number(w.toFixed(1)),
        h: Number(h.toFixed(1)),
        label: label.trim(),
        eva_text: label.trim(),
        epistemic_status: "observation",
      }),
    });
    toast(t("toast_occ_created", { label: created.label }));
    setDrawMode("select");
    await refreshPagesAndOccurrences(created.id);
  });

  $("#btnFinishPoly").addEventListener("click", async () => {
    if (state.polyPoints.length < 3) return;
    const xs = state.polyPoints.map((p) => p[0]);
    const ys = state.polyPoints.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys);
    const x1 = Math.max(...xs), y1 = Math.max(...ys);
    const label = prompt(t("prompt_new_poly"), "region_1");
    if (!label) return;
    const created = await api("/api/occurrences", {
      method: "POST",
      body: JSON.stringify({
        page_id: state.currentPage.id,
        layer: "L1",
        geometry_type: "polygon",
        x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0),
        polygon: state.polyPoints,
        label: label.trim(),
        eva_text: label.trim(),
        epistemic_status: "observation",
      }),
    });
    toast(t("toast_poly_saved", { label: created.label }));
    setDrawMode("select");
    await refreshPagesAndOccurrences(created.id);
  });
}

async function refreshPagesAndOccurrences(selectOccId = null) {
  const pagesRes = await api("/api/pages");
  state.pages = pagesRes.pages;
  if (state.currentPage) {
    state.currentPage = state.pages.find((p) => p.id === state.currentPage.id) || state.pages[0];
  }
  renderPagesList();
  await loadOccurrences();
  if (selectOccId) {
    const found = state.pageOccurrences.find((o) => o.id === selectOccId);
    if (found) await onOccurrenceClick(null, found, false);
  }
}

/* ---------- DROPDOWNS & KEYBOARD SHORTCUTS ---------- */
function closeAllMenus() {
  document.querySelectorAll(".dropdown-menu").forEach((m) => m.classList.add("hidden"));
}

function isTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

function bindUIEvents() {
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) closeAllMenus();
  });

  // Language switcher (EN | TR)
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => applyLanguage(b.dataset.lang));
  });

  $("#btnToggleLeft").addEventListener("click", () => setLeftCollapsed(!state.leftCollapsed));

  $("#btnPrevPage").addEventListener("click", () => {
    const idx = state.pages.findIndex((p) => p.id === state.currentPage?.id);
    if (idx > 0) selectPage(state.pages[idx - 1].id);
  });
  $("#btnNextPage").addEventListener("click", () => {
    const idx = state.pages.findIndex((p) => p.id === state.currentPage?.id);
    if (idx >= 0 && idx < state.pages.length - 1) selectPage(state.pages[idx + 1].id);
  });
  $("#btnReturnOrigin").addEventListener("click", returnToOrigin);

  // 3 Workspace Modes
  document.querySelectorAll(".seg-btn").forEach((b) => {
    b.addEventListener("click", () => setViewMode(b.dataset.view));
  });

  // Search & scope
  let searchTimer = null;
  $("#globalSearch").addEventListener("input", (e) => {
    state.filters.q = e.target.value.trim();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      loadOccurrences();
      savePersistedState();
    }, 180);
  });
  $("#searchScope").addEventListener("change", (e) => {
    state.filters.scope = e.target.value;
    loadOccurrences();
    savePersistedState();
  });

  // Fit page & Reading/Meaning on manuscript
  $("#btnFitPage").addEventListener("click", () => {
    if (state.viewer?.viewport) state.viewer.viewport.goHome();
  });
  $("#btnToggleReadings").addEventListener("click", () => {
    state.showReadingsOnPage = !state.showReadingsOnPage;
    $("#btnToggleReadings").classList.toggle("active", state.showReadingsOnPage);
    renderOverlay();
    savePersistedState();
  });

  // Draw dropdown
  $("#btnDrawMenu").addEventListener("click", (e) => {
    e.stopPropagation();
    const menu = $("#drawMenu");
    const wasHidden = menu.classList.contains("hidden");
    closeAllMenus();
    if (wasHidden) menu.classList.remove("hidden");
  });
  document.querySelectorAll("#drawMenu .menu-item").forEach((b) => {
    b.addEventListener("click", () => {
      setDrawMode(b.dataset.mode);
      closeAllMenus();
    });
  });

  // Tools dropdown
  $("#btnToolsMenu").addEventListener("click", (e) => {
    e.stopPropagation();
    const menu = $("#toolsMenu");
    const wasHidden = menu.classList.contains("hidden");
    closeAllMenus();
    if (wasHidden) menu.classList.remove("hidden");
  });
  $("#btnScanTiff").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode) return;
    const res = await api("/api/import/scan", { method: "POST" });
    toast(t("toast_scan_done", { added: res.hires_added, skipped: res.skipped_existing }));
    await refreshPagesAndOccurrences();
  });
  $("#btnIntegrity").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode) return;
    const res = await api("/api/integrity");
    toast(res.ok ? t("toast_integrity_ok", { pages: res.stats.pages, occs: res.stats.occurrences }) : t("toast_integrity_err", { count: res.error_count }));
  });
  $("#btnExport").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode) return;
    const res = await api("/api/export", { method: "POST" });
    toast(t("toast_exported", { filename: res.filename }));
  });

  // Retry viewer on error
  $("#btnRetryViewer").addEventListener("click", () => {
    if (state.currentPage) initViewer(state.currentPage);
  });

  // Filters
  $("#filterStatus").addEventListener("change", (e) => {
    state.filters.status = e.target.value;
    loadOccurrences();
    savePersistedState();
  });
  $("#filterSource").addEventListener("change", (e) => {
    state.filters.source = e.target.value;
    loadOccurrences();
    savePersistedState();
  });

  // Bottom compare bar toggle
  $("#bottomHeaderBar").addEventListener("click", (e) => {
    if (e.target.closest("button")) return;
    setViewMode(state.viewMode === "compare" ? "read" : "compare");
  });
  $("#btnToggleCompare").addEventListener("click", () => {
    setViewMode(state.viewMode === "compare" ? "read" : "compare");
  });
  $("#btnClearCompare").addEventListener("click", () => {
    state.compareItems = [];
    renderCompareStrip();
    savePersistedState();
  });

  // Inspector controls
  $("#btnCloseInspector").addEventListener("click", () => setViewMode("read"));
  $("#btnContextCycle").addEventListener("click", () => {
    if (!state.selectedOcc) return;
    state.contextStage = (state.contextStage + 1) % 3;
    updateContextCycleLabel();
    zoomToOccurrence(state.selectedOcc, state.contextStage);
  });

  $("#btnSaveOcc").addEventListener("click", async () => {
    if (state.staticMode || !state.selectedOcc) return;
    const updated = await api(`/api/occurrences/${state.selectedOcc.id}`, {
      method: "PATCH",
      body: JSON.stringify({
        label: $("#inspLabel").value.trim(),
        eva_text: $("#inspLabel").value.trim(),
        epistemic_status: $("#inspStatus").value,
        phonetic_reading: $("#inspPhonetic").value.trim(),
        turkish_meaning: $("#inspMeaning").value.trim(),
        location_note: $("#inspLocationInput").value.trim(),
        layer: $("#inspLayer").value,
      }),
    });
    toast(t("toast_occ_saved"));
    await refreshPagesAndOccurrences(updated.id);
  });

  $("#btnAddCompare").addEventListener("click", () => {
    if (!state.selectedOcc) return;
    if (!state.compareItems.some((c) => c.id === state.selectedOcc.id)) {
      state.compareItems.push({ ...state.selectedOcc });
    }
    renderCompareStrip();
    setViewMode("compare");
    toast(t("toast_added_compare"));
  });

  // Separate destructive/structural operations menu
  $("#btnOccOpsMenu").addEventListener("click", (e) => {
    e.stopPropagation();
    const menu = $("#occOpsMenu");
    const wasHidden = menu.classList.contains("hidden");
    closeAllMenus();
    if (wasHidden) menu.classList.remove("hidden");
  });
  $("#btnSplitOcc").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode || !state.selectedOcc) return;
    await api(`/api/occurrences/${state.selectedOcc.id}/split`, {
      method: "POST",
      body: JSON.stringify({ axis: "vertical", ratio: 0.5 }),
    });
    toast(t("toast_occ_split"));
    state.selectedOcc = null;
    state.selectedIds.clear();
    $("#inspectorBody").classList.add("hidden");
    $("#emptyInspector").classList.remove("hidden");
    await refreshPagesAndOccurrences();
  });
  $("#btnMergeOcc").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode) return;
    const ids = Array.from(state.selectedIds);
    if (ids.length < 2) {
      toast(t("toast_merge_need_two"));
      return;
    }
    const label = prompt(t("prompt_merge_label"), "merged");
    if (!label) return;
    const res = await api("/api/occurrences/merge", {
      method: "POST",
      body: JSON.stringify({ occurrence_ids: ids, label }),
    });
    toast(t("toast_occ_merged"));
    await refreshPagesAndOccurrences(res.merged_id);
  });
  $("#btnDeleteOcc").addEventListener("click", async () => {
    closeAllMenus();
    if (state.staticMode || !state.selectedOcc) return;
    if (!confirm(t("confirm_delete_crop", { label: state.selectedOcc.label }))) return;
    await api(`/api/occurrences/${state.selectedOcc.id}`, { method: "DELETE" });
    toast(t("toast_occ_deleted"));
    state.selectedOcc = null;
    state.selectedIds.clear();
    $("#inspectorBody").classList.add("hidden");
    $("#emptyInspector").classList.remove("hidden");
    await refreshPagesAndOccurrences();
  });

  // Wiki tabs & read/edit toggle
  document.querySelectorAll(".wiki-tab").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const nextScope = btn.dataset.wikiScope;
      if (nextScope === state.wikiScope) return;
      state.wikiScope = nextScope;
      savePersistedState();
      await loadActiveWiki();
    });
  });

  $("#btnWikiRead").addEventListener("click", () => {
    state.wikiView = "read";
    $("#btnWikiRead").classList.add("active");
    $("#btnWikiEdit").classList.remove("active");
    $("#wikiPreview").innerHTML = renderSimpleMarkdown($("#wikiEditor").value);
    $("#wikiEditor").classList.add("hidden");
    $("#wikiPreview").classList.remove("hidden");
  });
  $("#btnWikiEdit").addEventListener("click", () => {
    if (state.staticMode) return;
    state.wikiView = "edit";
    $("#btnWikiEdit").classList.add("active");
    $("#btnWikiRead").classList.remove("active");
    $("#wikiPreview").classList.add("hidden");
    $("#wikiEditor").classList.remove("hidden");
  });

  $("#wikiEditor").addEventListener("input", () => {
    if (!state.wikiPath) return;
    const persisted = storeDraft(state.wikiPath, { content: $("#wikiEditor").value, baseHash: state.wikiHash });
    updateWikiStatusLabelKey(persisted ? "wiki_draft_browser" : "wiki_draft_session", true);
  });

  $("#btnSaveWiki").addEventListener("click", () => saveActiveWiki(false));
  $("#btnResolveOverwrite").addEventListener("click", () => saveActiveWiki(true));

  // Pure Manuscript View shortcut (hold Space or H outside text inputs)
  window.addEventListener("keydown", (e) => {
    if (isTypingTarget(document.activeElement)) return;
    if (e.code === "Space" || e.key === "h" || e.key === "H") {
      e.preventDefault();
      $("#overlaySvg").classList.add("pure-hidden");
      $("#pureViewHint").classList.remove("hidden");
    } else if (e.key === "Escape") {
      if (state.mode !== "select") setDrawMode("select");
      else if (state.returnOrigin) returnToOrigin();
    }
  });
  window.addEventListener("keyup", (e) => {
    if (e.code === "Space" || e.key === "h" || e.key === "H") {
      $("#overlaySvg").classList.remove("pure-hidden");
      $("#pureViewHint").classList.add("hidden");
    }
  });
}

/* ---------- BOOTSTRAP ---------- */
async function bootstrap() {
  state.lang = loadSavedLang();
  const runtime = await detectRuntimeMode();
  state.staticMode = runtime.staticMode;
  state.bundle = runtime.bundle;

  bindUIEvents();
  if (!state.staticMode) {
    bindDrawingEvents();
  } else {
    applyStaticModeUI();
  }
  applyLanguage(state.lang, false);

  const saved = loadPersistedState();
  if (saved) {
    if (saved.layers) {
      for (const l of LAYER_DEFS) {
        if (saved.layers[l.id]) state.layers[l.id] = { ...state.layers[l.id], ...saved.layers[l.id] };
      }
    }
    if (typeof saved.showReadingsOnPage === "boolean") {
      state.showReadingsOnPage = saved.showReadingsOnPage;
    }
    if (saved.filters) state.filters = { ...state.filters, ...saved.filters };
    if (saved.wikiScope) state.wikiScope = saved.wikiScope;
    if (saved.leftCollapsed) setLeftCollapsed(true);
  }

  $("#btnToggleReadings").classList.toggle("active", state.showReadingsOnPage);
  $("#globalSearch").value = state.filters.q || "";
  $("#searchScope").value = state.filters.scope || "page";
  $("#filterStatus").value = state.filters.status || "";

  let srcRes;
  let pagesRes;
  if (state.staticMode) {
    srcRes = { sources: state.bundle.sources || [] };
    pagesRes = { pages: state.bundle.pages || [] };
  } else {
    [srcRes, pagesRes] = await Promise.all([api("/api/sources"), api("/api/pages")]);
  }
  state.sources = srcRes.sources;
  state.pages = pagesRes.pages;

  const srcSel = $("#filterSource");
  for (const s of state.sources) {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = s.title;
    srcSel.appendChild(opt);
  }
  srcSel.value = state.filters.source || "";

  if (!state.pages.length) return;

  const initialPageId =
    saved?.currentPageId && state.pages.some((p) => p.id === saved.currentPageId)
      ? saved.currentPageId
      : state.pages[0].id;

  await selectPage(initialPageId, { restoreViewport: saved?.viewport || null });

  // Restore comparison desk items if persisted
  if (saved?.compareIds?.length) {
    let allOccs;
    if (state.staticMode) {
      allOccs = queryStaticOccurrences({ ids: saved.compareIds.join(",") }).occurrences;
    } else {
      const ids = saved.compareIds;
      const chunks = [];
      for (let i = 0; i < ids.length; i += 200) {
        chunks.push(api(`/api/occurrences?ids=${encodeURIComponent(ids.slice(i, i + 200).join(","))}`));
      }
      const batches = await Promise.all(chunks);
      allOccs = batches.flatMap((batch) => batch.occurrences);
    }
    const byId = new Map(allOccs.map((o) => [o.id, o]));
    state.compareItems = saved.compareIds.map((id) => byId.get(id)).filter(Boolean);
    renderCompareStrip();
  }

  // Restore selected occurrence & view mode
  if (saved?.selectedOccId) {
    const found = state.pageOccurrences.find((o) => o.id === saved.selectedOccId);
    if (found) {
      state.selectedIds = new Set([found.id]);
      state.selectedOcc = found;
      await openInspector(found);
      renderOccurrencesList();
      renderOverlay();
    }
  }
  setViewMode(saved?.viewMode || "read");
}

bootstrap().catch((err) => {
  console.error(err);
  showViewerError(t("boot_failed"), err.message);
});
