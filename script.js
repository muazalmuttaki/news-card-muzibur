// ----------------------------
// Storage Keys & Constants
// ----------------------------
const STORAGE_KEYS = {
    AUTOSAVE: 'protibedon_news_autosave_v4',
    BRAND_PRESET: 'protibedon_brand_preset_v4'
};
const DEFAULT_LOGO_SRC = 'assets/logo.png';
const DEFAULT_LOGO_SIZE = 145;

function createEmptySlot() {
    return {
        image: null,
        zoom: 1,
        posX: 0,
        posY: 0,
        brightness: 100,
        contrast: 100,
        saturation: 100
    };
}

// ----------------------------
// DOM Elements
// ----------------------------
const card = document.getElementById('card');
const cardBody = document.getElementById('cardBody');
const logoContainer = document.getElementById('logoContainer');
const logoPill = document.getElementById('logoPill');
const watermark = document.getElementById('watermark');
const imgInput = document.getElementById('imgInput');
const imageFrame = document.getElementById('imageFrame');
const imageCanvas = document.getElementById('imageCanvas');
const imagePlaceholder = document.getElementById('imagePlaceholder');
const dragHint = document.getElementById('dragHint');
const dropZone = document.getElementById('dropZone');
const dropZoneHint = document.getElementById('dropZoneHint');
const uploadBtn = document.getElementById('uploadBtn');
const removeImgBtn = document.getElementById('removeImgBtn');
const imageControls = document.getElementById('imageControls');
const resetImageTransformBtn = document.getElementById('resetImageTransformBtn');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const resetAllBtn = document.getElementById('resetAllBtn');
const autoSaveStatus = document.getElementById('autoSaveStatus');

// Full-Bleed Elements
const fullbleedGradient = document.getElementById('fullbleedGradient');
const textStack = document.getElementById('textStack');
const fullbleedHeaderWrap = document.getElementById('fullbleedHeaderWrap');
const fullbleedCategoryBadge = document.getElementById('fullbleedCategoryBadge');

// Dual Photo Elements
const dualModePanel = document.getElementById('dualModePanel');
const dualPlaceholders = document.getElementById('dualPlaceholders');
const dualEmptyLeft = document.getElementById('dualEmptyLeft');
const dualEmptyRight = document.getElementById('dualEmptyRight');
const dualActiveIndicator = document.getElementById('dualActiveIndicator');
const dualLabelsWrap = document.getElementById('dualLabelsWrap');
const dualLabelLeft = document.getElementById('dualLabelLeft');
const dualLabelRight = document.getElementById('dualLabelRight');
const dualLabelsOptions = document.getElementById('dualLabelsOptions');
const dualLabelLeftInput = document.getElementById('dualLabelLeftInput');
const dualLabelRightInput = document.getElementById('dualLabelRightInput');
const toggleDualLabels = document.getElementById('toggleDualLabels');
const toggleVsBadge = document.getElementById('toggleVsBadge');
const vsBadgeWrap = document.getElementById('vsBadgeWrap');
const vsBadgeText = document.getElementById('vsBadgeText');
const swapSlotsBtn = document.getElementById('swapSlotsBtn');
const activeSlotTag = document.getElementById('activeSlotTag');

const zoomSlider = document.getElementById('zoomSlider');
const posXSlider = document.getElementById('posXSlider');
const posYSlider = document.getElementById('posYSlider');
const frameHeightSlider = document.getElementById('frameHeightSlider');
const frameHeightLabel = document.getElementById('frameHeightLabel');

const zoomVal = document.getElementById('zoomVal');
const posXVal = document.getElementById('posXVal');
const posYVal = document.getElementById('posYVal');
const frameHeightVal = document.getElementById('frameHeightVal');

const brightnessSlider = document.getElementById('brightnessSlider');
const contrastSlider = document.getElementById('contrastSlider');
const saturationSlider = document.getElementById('saturationSlider');
const brightnessVal = document.getElementById('brightnessVal');
const contrastVal = document.getElementById('contrastVal');
const saturationVal = document.getElementById('saturationVal');
const toggleShade = document.getElementById('toggleShade');

const headline = document.getElementById('headline');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const lineHeightSlider = document.getElementById('lineHeightSlider');
const fontSizeVal = document.getElementById('fontSizeVal');
const lineHeightVal = document.getElementById('lineHeightVal');
const fontSelect = document.getElementById('fontSelect');

const quoteBadgeWrap = document.getElementById('quoteBadgeWrap');
const quoteCategoryBadge = document.getElementById('quoteCategoryBadge');
const newsBadgeWrap = document.getElementById('newsBadgeWrap');
const newsCategoryBadge = document.getElementById('newsCategoryBadge');
const photoCreditWrap = document.getElementById('photoCreditWrap');
const photoCreditText = document.getElementById('photoCreditText');
const quoteDecor = document.getElementById('quoteDecor');
const quoteAuthorWrap = document.getElementById('quoteAuthorWrap');
const quoteAuthorName = document.getElementById('quoteAuthorName');
const quoteAuthorRole = document.getElementById('quoteAuthorRole');

const cardFooter = document.getElementById('cardFooter');
const footerBrand = document.getElementById('footerBrand');
const footerDate = document.getElementById('footerDate');
const footerCta = document.getElementById('footerCta');
const footerAccentBar = document.getElementById('footerAccentBar');

const toggleBadge = document.getElementById('toggleBadge');
const badgeOptions = document.getElementById('badgeOptions');
const badgeInput = document.getElementById('badgeInput');

const toggleCredit = document.getElementById('toggleCredit');
const creditOptions = document.getElementById('creditOptions');
const creditInput = document.getElementById('creditInput');

const toggleLogo = document.getElementById('toggleLogo');
const logoInput = document.getElementById('logoInput');
const uploadLogoBtn = document.getElementById('uploadLogoBtn');
const logoSizeSlider = document.getElementById('logoSizeSlider');
const logoSizeVal = document.getElementById('logoSizeVal');
const saveBrandPresetBtn = document.getElementById('saveBrandPresetBtn');
const clearBrandPresetBtn = document.getElementById('clearBrandPresetBtn');
const presetStatusText = document.getElementById('presetStatusText');

const downloadBtn = document.getElementById('downloadBtn');
const downloadBtnText = document.getElementById('downloadBtnText');
const copyImageBtn = document.getElementById('copyImageBtn');
const copyBtnText = document.getElementById('copyBtnText');
const toastEl = document.getElementById('toast');

// ----------------------------
// App State
// ----------------------------
const state = {
    photoMode: 'single', // 'single' | 'dual'
    activeSlot: 0,       // 0 = Main / Left, 1 = Right
    slots: [createEmptySlot(), createEmptySlot()],
    showDualLabels: false,
    showVsBadge: false,
    frameHeight: 240,
    quoteCircleSize: 136,
    fullbleedHeight: 460,
    showShade: false,
    theme: 'classic',    // 'classic' | 'breaking' | 'white' | 'quote' | 'fullbleed'
    ratio: 'auto',       // 'auto' | '1:1' | '4:5'
    fontClass: 'font-solaiman',
    fontSize: 22,
    lineHeight: 1.4,
    showBadge: false,
    showCredit: false,
    showLogo: true,
    logoAlign: 'justify-center',
    logoSize: DEFAULT_LOGO_SIZE,
    customLogoDataUrl: null,
    exportFormat: 'png',
    dateManuallyEdited: false,
    savedRange: null
};

let toastTimer = null;
let autoSaveTimer = null;
let isRestoring = false;

function getActiveSlot() {
    return state.slots[state.activeSlot];
}

function hasAnyVisibleImage() {
    if (state.photoMode === 'dual' && state.theme !== 'quote') {
        return Boolean(state.slots[0].image || state.slots[1].image);
    }
    return Boolean(state.slots[0].image);
}

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('opacity-0');
    toastEl.classList.add('opacity-100');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.remove('opacity-100');
        toastEl.classList.add('opacity-0');
    }, 2400);
}

// ----------------------------
// Auto-Save & Brand Presets
// ----------------------------
function scheduleAutoSave() {
    if (isRestoring) return;
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(saveDraftToStorage, 300);
}

function saveDraftToStorage() {
    const draft = {
        photoMode: state.photoMode,
        showDualLabels: state.showDualLabels,
        dualLabelLeft: dualLabelLeftInput.value,
        dualLabelRight: dualLabelRightInput.value,
        showVsBadge: state.showVsBadge,
        vsBadgeText: vsBadgeText.textContent,
        theme: state.theme,
        ratio: state.ratio,
        fontClass: state.fontClass,
        fontSize: state.fontSize,
        lineHeight: state.lineHeight,
        frameHeight: state.frameHeight,
        quoteCircleSize: state.quoteCircleSize,
        fullbleedHeight: state.fullbleedHeight,
        showShade: state.showShade,
        showBadge: state.showBadge,
        badgeText: badgeInput.value,
        showCredit: state.showCredit,
        creditText: creditInput.value,
        showLogo: state.showLogo,
        logoAlign: state.logoAlign,
        logoSize: state.logoSize,
        customLogoDataUrl: state.customLogoDataUrl,
        exportFormat: state.exportFormat,
        headlineHtml: headline.innerHTML,
        quoteAuthorName: quoteAuthorName.textContent,
        quoteAuthorRole: quoteAuthorRole.textContent,
        footerBrand: footerBrand.textContent,
        footerCta: footerCta.textContent,
        footerDate: state.dateManuallyEdited ? footerDate.textContent : null,
        dateManuallyEdited: state.dateManuallyEdited
    };

    try {
        localStorage.setItem(STORAGE_KEYS.AUTOSAVE, JSON.stringify(draft));
        if (autoSaveStatus) {
            autoSaveStatus.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-[#3E7300]"></span>অটো-সেভ হয়েছে';
        }
    } catch (err) {
        console.warn('Auto-save skipped:', err);
    }
}

function getBrandPreset() {
    try {
        const raw = localStorage.getItem(STORAGE_KEYS.BRAND_PRESET);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function updatePresetUI() {
    const preset = getBrandPreset();
    if (preset) {
        presetStatusText.textContent = 'কাস্টম ব্র্যান্ড প্রিসেট সেভ করা আছে';
        presetStatusText.className = 'text-[11px] font-semibold text-[#3E7300]';
        clearBrandPresetBtn.classList.remove('hidden');
    } else {
        presetStatusText.textContent = 'ডিফল্ট ব্র্যান্ড সেটিংস চলছে';
        presetStatusText.className = 'text-[11px] text-slate-500';
        clearBrandPresetBtn.classList.add('hidden');
    }
}

function applyBrandPresetData(preset) {
    if (!preset) return;
    if (preset.theme && THEMES[preset.theme]) state.theme = preset.theme;
    if (preset.fontClass && FONT_CLASSES.includes(preset.fontClass)) state.fontClass = preset.fontClass;
    if (typeof preset.showLogo === 'boolean') state.showLogo = preset.showLogo;
    if (preset.logoAlign) state.logoAlign = preset.logoAlign;
    if (preset.logoSize) state.logoSize = preset.logoSize;
    state.customLogoDataUrl = preset.customLogoDataUrl || null;

    if (preset.footerBrand) footerBrand.textContent = preset.footerBrand;
    if (preset.footerCta) footerCta.textContent = preset.footerCta;
    if (preset.creditText) {
        creditInput.value = preset.creditText;
        photoCreditText.textContent = preset.creditText;
    }

    applyLogoUI();
    applyFontUI();
    applyTheme(state.theme);
}

saveBrandPresetBtn.addEventListener('click', () => {
    const preset = {
        theme: state.theme,
        fontClass: state.fontClass,
        showLogo: state.showLogo,
        logoAlign: state.logoAlign,
        logoSize: state.logoSize,
        customLogoDataUrl: state.customLogoDataUrl,
        footerBrand: footerBrand.textContent.trim(),
        footerCta: footerCta.textContent.trim(),
        creditText: creditInput.value.trim()
    };

    try {
        localStorage.setItem(STORAGE_KEYS.BRAND_PRESET, JSON.stringify(preset));
        updatePresetUI();
        showToast('ব্র্যান্ড প্রিসেট সেভ হয়েছে! প্রতিবার এটাই লোড হবে');
    } catch (err) {
        console.error('Preset save failed:', err);
        showToast('লোগো ফাইলটি বেশি বড়, ছোট সাইজের লোগো ব্যবহার করুন');
    }
});

clearBrandPresetBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.BRAND_PRESET);
    state.customLogoDataUrl = null;
    state.showLogo = true;
    state.logoAlign = 'justify-center';
    state.logoSize = DEFAULT_LOGO_SIZE;
    footerBrand.textContent = '© Protibedon Chitro';
    footerCta.textContent = 'বিস্তারিত কমেন্টে';
    applyLogoUI();
    updatePresetUI();
    scheduleAutoSave();
    showToast('সেভ করা ব্র্যান্ড প্রিসেট মুছে ফেলা হয়েছে');
});

function restoreFromStorage() {
    isRestoring = true;
    try {
        const preset = getBrandPreset();
        const rawDraft = localStorage.getItem(STORAGE_KEYS.AUTOSAVE);
        const draft = rawDraft ? JSON.parse(rawDraft) : null;

        if (draft) {
            state.photoMode = draft.photoMode === 'dual' ? 'dual' : 'single';
            state.showDualLabels = Boolean(draft.showDualLabels);
            state.showVsBadge = Boolean(draft.showVsBadge);
            state.theme = THEMES[draft.theme] ? draft.theme : 'classic';
            if (state.theme === 'quote') state.photoMode = 'single';

            state.ratio = ['auto', '1:1', '4:5'].includes(draft.ratio) ? draft.ratio : 'auto';
            state.fontClass = FONT_CLASSES.includes(draft.fontClass) ? draft.fontClass : 'font-solaiman';
            state.fontSize = Number(draft.fontSize) || 22;
            state.lineHeight = Number(draft.lineHeight) || 1.4;
            state.frameHeight = Number(draft.frameHeight) || 240;
            state.quoteCircleSize = Number(draft.quoteCircleSize) || 136;
            state.fullbleedHeight = Number(draft.fullbleedHeight) || 460;
            state.showShade = Boolean(draft.showShade);
            state.showBadge = Boolean(draft.showBadge);
            state.showCredit = Boolean(draft.showCredit);
            state.showLogo = typeof draft.showLogo === 'boolean' ? draft.showLogo : true;
            state.logoAlign = draft.logoAlign || 'justify-center';
            state.logoSize = Number(draft.logoSize) || DEFAULT_LOGO_SIZE;
            state.customLogoDataUrl = draft.customLogoDataUrl || (preset ? preset.customLogoDataUrl : null);
            state.exportFormat = ['png', 'jpeg', 'webp'].includes(draft.exportFormat) ? draft.exportFormat : 'png';

            if (draft.dualLabelLeft) {
                dualLabelLeftInput.value = draft.dualLabelLeft;
                dualLabelLeft.textContent = draft.dualLabelLeft;
            }
            if (draft.dualLabelRight) {
                dualLabelRightInput.value = draft.dualLabelRight;
                dualLabelRight.textContent = draft.dualLabelRight;
            }
            if (draft.vsBadgeText) vsBadgeText.textContent = draft.vsBadgeText;
            if (draft.badgeText) {
                syncBadgeText(draft.badgeText);
            }
            if (draft.creditText) {
                creditInput.value = draft.creditText;
                photoCreditText.textContent = draft.creditText;
            }
            if (typeof draft.headlineHtml === 'string') headline.innerHTML = draft.headlineHtml;
            if (draft.quoteAuthorName) quoteAuthorName.textContent = draft.quoteAuthorName;
            if (draft.quoteAuthorRole) quoteAuthorRole.textContent = draft.quoteAuthorRole;
            if (draft.footerBrand) footerBrand.textContent = draft.footerBrand;
            if (draft.footerCta) footerCta.textContent = draft.footerCta;
            if (draft.dateManuallyEdited && draft.footerDate) {
                state.dateManuallyEdited = true;
                footerDate.textContent = draft.footerDate;
            }
        } else if (preset) {
            applyBrandPresetData(preset);
        }

        toggleDualLabels.checked = state.showDualLabels;
        dualLabelsOptions.classList.toggle('hidden', !state.showDualLabels);
        toggleVsBadge.checked = state.showVsBadge;

        toggleBadge.checked = state.showBadge;
        badgeOptions.classList.toggle('hidden', !state.showBadge);
        toggleCredit.checked = state.showCredit;
        creditOptions.classList.toggle('hidden', !state.showCredit);

        headline.style.fontSize = `${state.fontSize}px`;
        headline.style.lineHeight = state.lineHeight;
        fontSizeSlider.value = state.fontSize;
        lineHeightSlider.value = state.lineHeight;
        fontSizeVal.textContent = `${state.fontSize}px`;
        lineHeightVal.textContent = state.lineHeight;

        applyFontUI();
        applyLogoUI();
        applyFormatUI();
        applyTheme(state.theme);
        updatePhotoModeUI();
        updatePresetUI();
    } catch (err) {
        console.warn('Could not restore saved state:', err);
        applyTheme('classic');
        updatePhotoModeUI();
    } finally {
        isRestoring = false;
    }
}

// ----------------------------
// Dual Photo Mode Controls
// ----------------------------
function setPhotoMode(mode) {
    if (mode === 'dual' && state.theme === 'quote') {
        applyTheme('classic');
        showToast('কোট কার্ডে একক ছবি ব্যবহৃত হয়, তাই ব্র্যান্ড ক্লাসিক থিমে নেওয়া হলো');
    }

    state.photoMode = mode;
    if (mode === 'single') {
        state.activeSlot = 0;
    }

    updatePhotoModeUI();
    renderImageCanvas();
    scheduleAutoSave();
}

function setActiveSlot(slotIndex) {
    state.activeSlot = slotIndex === 1 && state.photoMode === 'dual' ? 1 : 0;
    updatePhotoModeUI();
}

function updatePhotoModeUI() {
    const isDual = state.photoMode === 'dual' && state.theme !== 'quote';
    const isFullbleed = state.theme === 'fullbleed';

    document.querySelectorAll('.photo-mode-btn').forEach((btn) => {
        const active = btn.dataset.mode === (isDual ? 'dual' : 'single');
        btn.classList.toggle('bg-white', active);
        btn.classList.toggle('text-[#3E7300]', active);
        btn.classList.toggle('shadow-sm', active);
        btn.classList.toggle('text-slate-600', !active);
    });

    dualModePanel.classList.toggle('hidden', !isDual);

    document.querySelectorAll('.slot-tab-btn').forEach((btn) => {
        const idx = Number(btn.dataset.slot);
        const active = idx === state.activeSlot;
        const hasImg = Boolean(state.slots[idx].image);
        const baseName = idx === 0 ? 'বাম ছবি (১)' : 'ডান ছবি (২)';
        btn.textContent = hasImg ? `${baseName} ✓` : baseName;

        btn.classList.toggle('bg-[#3E7300]', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('shadow-sm', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('text-slate-700', !active);
        btn.classList.toggle('border', !active);
        btn.classList.toggle('border-slate-200', !active);
    });

    if (isDual) {
        const slotLabel = state.activeSlot === 0 ? 'বাম ছবি' : 'ডান ছবি';
        activeSlotTag.textContent = `• ${slotLabel}`;
        activeSlotTag.classList.remove('hidden');
        uploadBtn.textContent = state.slots[state.activeSlot].image ? `${slotLabel} বদলান` : `${slotLabel} নির্বাচন করুন`;
        removeImgBtn.textContent = `${slotLabel} মুছুন`;
        dropZoneHint.innerHTML = `এখন <strong>${slotLabel}</strong> সিলেক্ট আছে • ড্র্যাগ বা <kbd class="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px]">Ctrl+V</kbd> করুন`;
    } else {
        activeSlotTag.classList.add('hidden');
        uploadBtn.textContent = state.slots[0].image ? 'ছবি পরিবর্তন করুন' : 'ছবি নির্বাচন করুন';
        removeImgBtn.textContent = 'ছবি মুছুন';
        dropZoneHint.innerHTML = 'ড্র্যাগ করে ছাড়ুন অথবা <kbd class="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[11px]">Ctrl+V</kbd> দিয়ে পেস্ট করুন';
    }

    if (isDual) {
        dualActiveIndicator.classList.remove('hidden');
        dualActiveIndicator.style.left = state.activeSlot === 0 ? '0%' : '50%';
    } else {
        dualActiveIndicator.classList.add('hidden');
    }

    const anyImage = hasAnyVisibleImage();
    imageCanvas.classList.toggle('hidden', !anyImage);

    if (isDual) {
        imagePlaceholder.classList.add('hidden');
        dualPlaceholders.classList.remove('hidden');
        dualEmptyLeft.classList.toggle('opacity-0', Boolean(state.slots[0].image));
        dualEmptyRight.classList.toggle('opacity-0', Boolean(state.slots[1].image));
    } else {
        dualPlaceholders.classList.add('hidden');
        imagePlaceholder.classList.toggle('hidden', Boolean(state.slots[0].image));
    }

    const activeHasImage = Boolean(getActiveSlot().image);
    removeImgBtn.classList.toggle('hidden', !activeHasImage);
    dragHint.classList.toggle('hidden', !anyImage || state.theme === 'quote');

    if (anyImage) {
        imageFrame.classList.remove('border', 'border-dashed', 'border-[#bbb]', 'bg-[#f0f0f0]', 'bg-[#e7efe0]', 'cursor-pointer');
        imageFrame.classList.add('cursor-grab', 'bg-transparent');
    } else if (isFullbleed) {
        imageFrame.classList.remove('border', 'border-dashed', 'border-[#bbb]', 'bg-[#f0f0f0]', 'cursor-grab', 'cursor-grabbing', 'bg-transparent');
        imageFrame.classList.add('bg-[#e7efe0]', 'cursor-pointer');
    } else {
        imageFrame.classList.remove('bg-[#e7efe0]', 'cursor-grab', 'cursor-grabbing', 'bg-transparent');
        imageFrame.classList.add('border', 'border-dashed', 'border-[#bbb]', 'bg-[#f0f0f0]', 'cursor-pointer');
    }

    imageControls.classList.toggle('opacity-50', !activeHasImage);
    imageControls.classList.toggle('pointer-events-none', !activeHasImage);

    syncSlidersFromActiveSlot();
    updateOverlayVisibility();
}

document.querySelectorAll('.photo-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setPhotoMode(btn.dataset.mode));
});

document.querySelectorAll('.slot-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveSlot(Number(btn.dataset.slot)));
});

swapSlotsBtn.addEventListener('click', () => {
    const temp = state.slots[0];
    state.slots[0] = state.slots[1];
    state.slots[1] = temp;
    updatePhotoModeUI();
    renderImageCanvas();
    showToast('বাম ও ডান ছবি অদলবদল হয়েছে');
});

toggleDualLabels.addEventListener('change', () => {
    state.showDualLabels = toggleDualLabels.checked;
    dualLabelsOptions.classList.toggle('hidden', !state.showDualLabels);
    updateOverlayVisibility();
    scheduleAutoSave();
});

toggleVsBadge.addEventListener('change', () => {
    state.showVsBadge = toggleVsBadge.checked;
    updateOverlayVisibility();
    scheduleAutoSave();
});

dualLabelLeftInput.addEventListener('input', () => {
    dualLabelLeft.textContent = dualLabelLeftInput.value;
    scheduleAutoSave();
});

dualLabelRightInput.addEventListener('input', () => {
    dualLabelRight.textContent = dualLabelRightInput.value;
    scheduleAutoSave();
});

dualLabelLeft.addEventListener('input', () => {
    dualLabelLeftInput.value = dualLabelLeft.textContent;
    scheduleAutoSave();
});

dualLabelRight.addEventListener('input', () => {
    dualLabelRightInput.value = dualLabelRight.textContent;
    scheduleAutoSave();
});

vsBadgeText.addEventListener('input', scheduleAutoSave);

function setDualLabelPreset(leftText, rightText) {
    dualLabelLeftInput.value = leftText;
    dualLabelRightInput.value = rightText;
    dualLabelLeft.textContent = leftText;
    dualLabelRight.textContent = rightText;
    if (!state.showDualLabels) {
        state.showDualLabels = true;
        toggleDualLabels.checked = true;
        dualLabelsOptions.classList.remove('hidden');
        updateOverlayVisibility();
    }
    scheduleAutoSave();
}

// ----------------------------
// Brand-Matched Standard Themes (5 Themes incl. Full-Bleed Photo)
// ----------------------------
const THEMES = {
    classic: {
        cardBg: 'linear-gradient(to bottom, #FFFFFF 0%, #F4F9EC 48%, #E2F0CE 100%)',
        cardBorder: '#CBE2AE',
        logoBarBg: 'transparent',
        logoBarBorder: 'none',
        headlineColor: '#111827',
        footerBg: '#3E7300',
        footerText: '#FFFFFF',
        accentBarBg: '#F23838',
        badgeBg: '#E52E2E',
        badgeText: '#FFFFFF',
        quoteIconColor: '#F23838',
        authorNameColor: '#111827',
        placeholder: 'এখানে শিরোনাম লিখুন'
    },
    breaking: {
        cardBg: 'linear-gradient(to bottom, #8F1616 0%, #450A0A 58%, #180404 100%)',
        cardBorder: '#991B1B',
        logoBarBg: '#FFFFFF',
        logoBarBorder: '3px solid #F23838',
        headlineColor: '#FFFFFF',
        footerBg: '#D92626',
        footerText: '#FFFFFF',
        accentBarBg: '#FACC15',
        badgeBg: '#FACC15',
        badgeText: '#111827',
        quoteIconColor: '#FACC15',
        authorNameColor: '#FACC15',
        placeholder: 'এখানে ব্রেকিং শিরোনাম লিখুন'
    },
    white: {
        cardBg: '#FFFFFF',
        cardBorder: '#E2E8F0',
        logoBarBg: '#FFFFFF',
        logoBarBorder: '1px solid #EEF2E6',
        headlineColor: '#111827',
        footerBg: '#19290C',
        footerText: '#FFFFFF',
        accentBarBg: '#F23838',
        badgeBg: '#3E7300',
        badgeText: '#FFFFFF',
        quoteIconColor: '#3E7300',
        authorNameColor: '#3E7300',
        placeholder: 'এখানে শিরোনাম লিখুন'
    },
    quote: {
        cardBg: 'linear-gradient(to bottom, #1B2E10 0%, #0D1707 100%)',
        cardBorder: '#2D4A1B',
        logoBarBg: '#FFFFFF',
        logoBarBorder: '3px solid #3E7300',
        headlineColor: '#F8FAFC',
        footerBg: '#091005',
        footerText: '#E2E8F0',
        accentBarBg: '#F23838',
        badgeBg: '#F23838',
        badgeText: '#FFFFFF',
        quoteIconColor: '#F23838',
        authorNameColor: '#A3E635',
        placeholder: 'এখানে গুরুত্বপূর্ণ উক্তিটি লিখুন...'
    },
    fullbleed: {
        cardBg: '#0D1707',
        cardBorder: '#2D4A1B',
        logoBarBg: 'transparent',
        logoBarBorder: 'none',
        headlineColor: '#FFFFFF',
        footerBg: '#3E7300',
        footerText: '#FFFFFF',
        accentBarBg: '#F23838',
        badgeBg: '#F23838',
        badgeText: '#FFFFFF',
        quoteIconColor: '#F23838',
        authorNameColor: '#A3E635',
        placeholder: 'এখানে বড় শিরোনাম লিখুন'
    }
};

function applyTheme(themeKey) {
    state.theme = themeKey;
    const t = THEMES[themeKey];
    const isQuote = themeKey === 'quote';
    const isFullbleed = themeKey === 'fullbleed';

    card.style.background = t.cardBg;
    card.style.borderColor = t.cardBorder;

    logoContainer.style.backgroundColor = t.logoBarBg;
    logoContainer.style.borderBottom = t.logoBarBorder;

    // Floating white logo pill in Full-Bleed mode vs standard masthead bar
    logoContainer.classList.toggle('absolute', isFullbleed);
    logoContainer.classList.toggle('top-0', isFullbleed);
    logoContainer.classList.toggle('left-0', isFullbleed);
    logoContainer.classList.toggle('right-0', isFullbleed);
    logoContainer.classList.toggle('pointer-events-none', isFullbleed);
    logoContainer.classList.toggle('py-2.5', !isFullbleed);
    logoContainer.classList.toggle('pt-3', isFullbleed);
    logoContainer.classList.toggle('pb-0', isFullbleed);

    logoPill.classList.toggle('bg-white/95', isFullbleed);
    logoPill.classList.toggle('px-3', isFullbleed);
    logoPill.classList.toggle('py-1.5', isFullbleed);
    logoPill.classList.toggle('rounded-lg', isFullbleed);
    logoPill.classList.toggle('shadow-md', isFullbleed);
    logoPill.classList.toggle('border-b-2', isFullbleed);
    logoPill.classList.toggle('border-[#F23838]', isFullbleed);

    // Card Body layout: bottom-aligned over photo in Full-Bleed, centered otherwise
    cardBody.classList.toggle('justify-end', isFullbleed);
    cardBody.classList.toggle('justify-center', !isFullbleed);
    cardBody.classList.toggle('pt-[84px]', isFullbleed);
    cardBody.classList.toggle('pb-[18px]', isFullbleed);
    cardBody.classList.toggle('pt-2.5', !isFullbleed);
    cardBody.classList.toggle('pb-3', !isFullbleed);

    // Full-Bleed gradient & brand header accent
    fullbleedGradient.classList.toggle('hidden', !isFullbleed);
    fullbleedHeaderWrap.classList.toggle('hidden', !isFullbleed);
    fullbleedHeaderWrap.classList.toggle('flex', isFullbleed);
    textStack.classList.toggle('pointer-events-none', isFullbleed);

    // Placeholders stay clear of top logo pill & bottom headline in Full-Bleed
    imagePlaceholder.classList.toggle('pb-24', isFullbleed);
    imagePlaceholder.classList.toggle('pt-14', isFullbleed);
    dualPlaceholders.classList.toggle('pb-24', isFullbleed);
    dualPlaceholders.classList.toggle('pt-14', isFullbleed);

    // Headline styling
    headline.style.color = t.headlineColor;
    headline.style.textShadow = isFullbleed ? '0 2px 10px rgba(0, 0, 0, 0.82)' : 'none';
    headline.setAttribute('data-placeholder', t.placeholder);

    cardFooter.style.backgroundColor = t.footerBg;
    cardFooter.style.color = t.footerText;
    footerAccentBar.style.backgroundColor = t.accentBarBg;

    newsCategoryBadge.style.backgroundColor = t.badgeBg;
    newsCategoryBadge.style.color = t.badgeText;
    quoteCategoryBadge.style.backgroundColor = t.badgeBg;
    quoteCategoryBadge.style.color = t.badgeText;
    fullbleedCategoryBadge.style.backgroundColor = t.badgeBg;
    fullbleedCategoryBadge.style.color = t.badgeText;

    quoteDecor.style.color = t.quoteIconColor;
    quoteAuthorName.style.color = t.authorNameColor;

    if (isQuote && state.photoMode === 'dual') {
        state.photoMode = 'single';
        state.activeSlot = 0;
    }

    quoteDecor.classList.toggle('hidden', !isQuote);
    quoteAuthorWrap.classList.toggle('hidden', !isQuote);

    // Reset imageFrame layout classes cleanly for all 3 modes
    imageFrame.classList.remove(
        'relative', 'absolute', 'inset-0', 'w-full', 'h-full', 'my-[4px]', 'my-0',
        'rounded-[12px]', 'rounded-none', 'rounded-full', 'mx-auto',
        'ring-[3px]', 'ring-[#F23838]', 'shadow-lg', 'z-0'
    );

    if (isFullbleed) {
        imageFrame.classList.add('absolute', 'inset-0', 'w-full', 'h-full', 'my-0', 'rounded-none', 'z-0');
        frameHeightLabel.textContent = 'কার্ডের উচ্চতা';
        frameHeightSlider.min = 360;
        frameHeightSlider.max = 580;
        frameHeightSlider.value = state.fullbleedHeight;
    } else if (isQuote) {
        imageFrame.classList.add('relative', 'mx-auto', 'my-[4px]', 'rounded-full', 'ring-[3px]', 'ring-[#F23838]', 'shadow-lg');
        frameHeightLabel.textContent = 'বক্তার ছবির সাইজ';
        frameHeightSlider.min = 100;
        frameHeightSlider.max = 190;
        frameHeightSlider.value = state.quoteCircleSize;
    } else {
        imageFrame.classList.add('relative', 'w-full', 'my-[4px]', 'rounded-[12px]');
        frameHeightLabel.textContent = 'ফ্রেমের উচ্চতা';
        frameHeightSlider.min = 160;
        frameHeightSlider.max = 350;
        frameHeightSlider.value = state.frameHeight;
    }

    document.querySelectorAll('.theme-btn').forEach((btn) => {
        const active = btn.dataset.theme === themeKey;
        btn.classList.toggle('border-2', active);
        btn.classList.toggle('border-[#3E7300]', active);
        btn.classList.toggle('bg-[#F4F9EC]', active);
        btn.classList.toggle('text-[#2A4D00]', active);
        btn.classList.toggle('border', !active);
        btn.classList.toggle('border-slate-200', !active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('text-slate-700', !active);
    });

    applyAspectRatio(false);
    applyImageFrameDimensions();
    updatePhotoModeUI();
    requestAnimationFrame(() => renderImageCanvas());
    scheduleAutoSave();
}

function applyImageFrameDimensions() {
    if (state.theme === 'fullbleed') {
        imageFrame.style.width = '';
        imageFrame.style.height = '';
        frameHeightVal.textContent = state.ratio === 'auto' ? `${state.fullbleedHeight}px` : state.ratio;
    } else if (state.theme === 'quote') {
        imageFrame.style.width = `${state.quoteCircleSize}px`;
        imageFrame.style.height = `${state.quoteCircleSize}px`;
        frameHeightVal.textContent = `${state.quoteCircleSize}px`;
    } else {
        imageFrame.style.width = '100%';
        imageFrame.style.height = `${state.frameHeight}px`;
        frameHeightVal.textContent = `${state.frameHeight}px`;
    }
}

document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme));
});

// ----------------------------
// Aspect Ratio Switcher
// ----------------------------
function applyAspectRatio(userTriggered = false) {
    const width = card.offsetWidth || 420;
    const isFullbleed = state.theme === 'fullbleed';

    if (state.ratio === '1:1') {
        card.style.minHeight = `${Math.round(width)}px`;
        if (userTriggered && state.theme !== 'quote' && !isFullbleed) {
            state.frameHeight = 195;
            frameHeightSlider.value = 195;
        }
    } else if (state.ratio === '4:5') {
        card.style.minHeight = `${Math.round(width * 1.25)}px`;
        if (userTriggered && state.theme !== 'quote' && !isFullbleed) {
            state.frameHeight = 255;
            frameHeightSlider.value = 255;
        }
    } else {
        card.style.minHeight = isFullbleed ? `${state.fullbleedHeight}px` : '340px';
        if (userTriggered && state.theme !== 'quote' && !isFullbleed) {
            state.frameHeight = 240;
            frameHeightSlider.value = 240;
        }
    }

    applyImageFrameDimensions();

    document.querySelectorAll('.ratio-btn').forEach((btn) => {
        const active = btn.dataset.ratio === state.ratio;
        btn.classList.toggle('bg-[#3E7300]', active);
        btn.classList.toggle('border-[#3E7300]', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-slate-50', !active);
        btn.classList.toggle('border-slate-200', !active);
        btn.classList.toggle('text-slate-700', !active);
    });

    requestAnimationFrame(() => renderImageCanvas());
    if (userTriggered) scheduleAutoSave();
}

document.querySelectorAll('.ratio-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.ratio = btn.dataset.ratio;
        applyAspectRatio(true);
    });
});

// ----------------------------
// Bengali Font Selector
// ----------------------------
const FONT_CLASSES = ['font-solaiman', 'font-hind', 'font-notoserif', 'font-tiro'];

function applyFontUI() {
    card.classList.remove(...FONT_CLASSES);
    card.classList.add(state.fontClass);
    fontSelect.value = state.fontClass;
}

fontSelect.addEventListener('change', () => {
    state.fontClass = fontSelect.value;
    applyFontUI();
    scheduleAutoSave();
});

// ----------------------------
// Overlays (Badge, Credit, Dual Labels, VS, Drag Hint)
// ----------------------------
function syncBadgeText(val, sourceEl = null) {
    const clean = val || 'সংবাদ';
    if (sourceEl !== badgeInput) badgeInput.value = val;
    if (sourceEl !== newsCategoryBadge) newsCategoryBadge.textContent = clean;
    if (sourceEl !== quoteCategoryBadge) quoteCategoryBadge.textContent = clean;
    if (sourceEl !== fullbleedCategoryBadge) fullbleedCategoryBadge.textContent = clean;
}

function updateOverlayVisibility() {
    const isQuote = state.theme === 'quote';
    const isFullbleed = state.theme === 'fullbleed';
    const isDual = state.photoMode === 'dual' && !isQuote;

    // Category Badge placement per theme
    newsBadgeWrap.classList.toggle('hidden', !state.showBadge || isQuote || isFullbleed);
    quoteBadgeWrap.classList.toggle('hidden', !state.showBadge || !isQuote);
    quoteBadgeWrap.classList.toggle('flex', state.showBadge && isQuote);
    fullbleedCategoryBadge.classList.toggle('hidden', !state.showBadge || !isFullbleed);

    // Photo credit smart positioning (zero overlap with logo, dual labels, or headline)
    photoCreditWrap.classList.toggle('hidden', !state.showCredit || isQuote);
    photoCreditWrap.classList.remove('bottom-2', 'left-2', 'top-2.5', 'right-2.5', 'top-[64px]');
    if (isFullbleed) {
        photoCreditWrap.classList.add('top-[64px]', 'right-2.5');
    } else if (isDual && state.showDualLabels) {
        photoCreditWrap.classList.add('top-2.5', 'right-2.5');
    } else {
        photoCreditWrap.classList.add('bottom-2', 'left-2');
    }

    // Dual labels move below logo pill in Full-Bleed so bottom stays clear for headline
    dualLabelsWrap.classList.toggle('hidden', !(isDual && state.showDualLabels));
    dualLabelsWrap.classList.remove('bottom-2', 'top-[64px]');
    dualLabelsWrap.classList.add(isFullbleed ? 'top-[64px]' : 'bottom-2');

    // VS badge shifts slightly higher in Full-Bleed to sit cleanly above headline
    vsBadgeWrap.classList.toggle('hidden', !(isDual && state.showVsBadge));
    vsBadgeWrap.classList.remove('top-1/2', 'top-[40%]');
    vsBadgeWrap.classList.add(isFullbleed ? 'top-[40%]' : 'top-1/2');

    // Drag hint position
    dragHint.classList.remove('top-2', 'right-2', 'top-[64px]', 'left-2.5');
    if (isFullbleed) {
        dragHint.classList.add('top-[64px]', 'left-2.5');
    } else {
        dragHint.classList.add('top-2', 'right-2');
    }
}

toggleBadge.addEventListener('change', () => {
    state.showBadge = toggleBadge.checked;
    badgeOptions.classList.toggle('hidden', !state.showBadge);
    updateOverlayVisibility();
    scheduleAutoSave();
});

badgeInput.addEventListener('input', () => {
    syncBadgeText(badgeInput.value, badgeInput);
    scheduleAutoSave();
});

[newsCategoryBadge, quoteCategoryBadge, fullbleedCategoryBadge].forEach((badgeEl) => {
    badgeEl.addEventListener('input', () => {
        syncBadgeText(badgeEl.textContent, badgeEl);
        scheduleAutoSave();
    });
});

function setBadgePreset(label) {
    syncBadgeText(label);
    if (!state.showBadge) {
        toggleBadge.checked = true;
        state.showBadge = true;
        badgeOptions.classList.remove('hidden');
        updateOverlayVisibility();
    }
    scheduleAutoSave();
}

toggleCredit.addEventListener('change', () => {
    state.showCredit = toggleCredit.checked;
    creditOptions.classList.toggle('hidden', !state.showCredit);
    updateOverlayVisibility();
    scheduleAutoSave();
});

creditInput.addEventListener('input', () => {
    photoCreditText.textContent = creditInput.value;
    scheduleAutoSave();
});

photoCreditText.addEventListener('input', () => {
    creditInput.value = photoCreditText.textContent;
    scheduleAutoSave();
});

// ----------------------------
// Custom Logo & Alignment
// ----------------------------
function applyLogoUI() {
    toggleLogo.checked = state.showLogo;
    logoContainer.classList.toggle('hidden', !state.showLogo);

    logoContainer.classList.remove('justify-start', 'justify-center', 'justify-end');
    logoContainer.classList.add(state.logoAlign);

    watermark.style.width = `${state.logoSize}px`;
    logoSizeSlider.value = state.logoSize;
    logoSizeVal.textContent = `${state.logoSize}px`;

    if (state.customLogoDataUrl) {
        watermark.src = state.customLogoDataUrl;
        watermark.classList.remove('hidden');
    } else if (watermark.getAttribute('src') !== DEFAULT_LOGO_SRC) {
        watermark.src = DEFAULT_LOGO_SRC;
        watermark.classList.remove('hidden');
    }

    document.querySelectorAll('.logo-align-btn').forEach((b) => {
        const active = b.dataset.align === state.logoAlign;
        b.classList.toggle('bg-[#3E7300]', active);
        b.classList.toggle('border-[#3E7300]', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-white', !active);
        b.classList.toggle('border-slate-200', !active);
        b.classList.toggle('text-slate-600', !active);
    });
}

toggleLogo.addEventListener('change', () => {
    state.showLogo = toggleLogo.checked;
    applyLogoUI();
    scheduleAutoSave();
});

uploadLogoBtn.addEventListener('click', () => logoInput.click());

function compressLogoToDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const maxW = 500;
            const scale = Math.min(1, maxW / img.width);
            const c = document.createElement('canvas');
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, c.width, c.height);
            callback(c.toDataURL('image/png'));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

logoInput.addEventListener('change', function () {
    const file = this.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    compressLogoToDataUrl(file, (dataUrl) => {
        state.customLogoDataUrl = dataUrl;
        state.showLogo = true;
        applyLogoUI();
        scheduleAutoSave();
        showToast('কাস্টম লোগো যুক্ত হয়েছে (প্রিসেট সেভ করতে পারেন)');
    });
    this.value = '';
});

logoSizeSlider.addEventListener('input', () => {
    state.logoSize = Number(logoSizeSlider.value);
    watermark.style.width = `${state.logoSize}px`;
    logoSizeVal.textContent = `${state.logoSize}px`;
    scheduleAutoSave();
});

document.querySelectorAll('.logo-align-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.logoAlign = btn.dataset.align;
        applyLogoUI();
        scheduleAutoSave();
    });
});

// ----------------------------
// Image Loading (Slot-Aware Click, Drag & Drop, Paste)
// ----------------------------
let pendingUploadSlot = null;

function triggerUpload(slotIndex = state.activeSlot) {
    pendingUploadSlot = state.photoMode === 'dual' && state.theme !== 'quote' ? slotIndex : 0;
    imgInput.click();
}

function getSlotFromClientX(clientX) {
    if (state.photoMode !== 'dual' || state.theme === 'quote') return 0;
    const rect = imageFrame.getBoundingClientRect();
    return clientX - rect.left < rect.width / 2 ? 0 : 1;
}

uploadBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerUpload(state.activeSlot);
});

dropZone.addEventListener('click', () => triggerUpload(state.activeSlot));

imageFrame.addEventListener('click', (e) => {
    if (e.target.closest('[contenteditable="true"]')) return;
    if (didDragMove) {
        didDragMove = false;
        return;
    }
    const slotIdx = getSlotFromClientX(e.clientX);
    setActiveSlot(slotIdx);
    if (!state.slots[slotIdx].image) {
        triggerUpload(slotIdx);
    }
});

imageFrame.addEventListener('dblclick', (e) => {
    if (e.target.closest('[contenteditable="true"]')) return;
    const slotIdx = getSlotFromClientX(e.clientX);
    setActiveSlot(slotIdx);
    triggerUpload(slotIdx);
});

imgInput.addEventListener('change', function () {
    const file = this.files[0];
    const targetSlot = pendingUploadSlot !== null ? pendingUploadSlot : state.activeSlot;
    pendingUploadSlot = null;
    if (file) handleImageFile(file, targetSlot);
    this.value = '';
});

function handleImageFile(file, targetSlot = state.activeSlot, sourceLabel = null) {
    if (!file || !file.type.startsWith('image/')) {
        showToast('দয়া করে একটি সঠিক ছবি (JPG/PNG/WebP) বেছে নিন');
        return;
    }

    const idx = state.photoMode === 'dual' && state.theme !== 'quote' ? targetSlot : 0;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            state.slots[idx] = {
                ...createEmptySlot(),
                image: img
            };
            state.activeSlot = idx;
            updatePhotoModeUI();
            renderImageCanvas();

            const slotName = state.photoMode === 'dual' ? (idx === 0 ? 'বাম ছবি' : 'ডান ছবি') : 'ছবি';
            showToast(sourceLabel || `${slotName} আপলোড হয়েছে`);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

removeImgBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const idx = state.activeSlot;
    state.slots[idx] = createEmptySlot();
    updatePhotoModeUI();
    renderImageCanvas();
    const slotName = state.photoMode === 'dual' ? (idx === 0 ? 'বাম ছবি' : 'ডান ছবি') : 'ছবি';
    showToast(`${slotName} সরানো হয়েছে`);
});

imageFrame.addEventListener('dragover', (e) => {
    e.preventDefault();
    imageFrame.classList.add('ring-2', 'ring-[#3E7300]');
});

imageFrame.addEventListener('dragleave', () => {
    imageFrame.classList.remove('ring-2', 'ring-[#3E7300]');
});

imageFrame.addEventListener('drop', (e) => {
    e.preventDefault();
    imageFrame.classList.remove('ring-2', 'ring-[#3E7300]');
    const file = e.dataTransfer?.files?.[0];
    if (file) {
        const slotIdx = getSlotFromClientX(e.clientX);
        const slotName = state.photoMode === 'dual' ? (slotIdx === 0 ? 'বাম ছবি' : 'ডান ছবি') : 'ছবি';
        handleImageFile(file, slotIdx, `ড্র্যাগ করে ${slotName} বসানো হয়েছে`);
    }
});

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('ring-2', 'ring-[#3E7300]');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('ring-2', 'ring-[#3E7300]');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('ring-2', 'ring-[#3E7300]');
    const file = e.dataTransfer?.files?.[0];
    if (file) {
        const slotName = state.photoMode === 'dual' ? (state.activeSlot === 0 ? 'বাম ছবি' : 'ডান ছবি') : 'ছবি';
        handleImageFile(file, state.activeSlot, `ড্র্যাগ করে ${slotName} বসানো হয়েছে`);
    }
});

window.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
        if (item.type.startsWith('image/')) {
            e.preventDefault();
            const file = item.getAsFile();
            if (file) {
                const slotName = state.photoMode === 'dual' ? (state.activeSlot === 0 ? 'বাম ছবিতে' : 'ডান ছবিতে') : 'কার্ডে';
                handleImageFile(file, state.activeSlot, `ক্লিপবোর্ড থেকে ${slotName} পেস্ট হয়েছে`);
            }
            return;
        }
    }
});

// ----------------------------
// High-Res Canvas Renderer (Single + Dual Split + Full-Bleed Edge-to-Edge)
// ----------------------------
function drawRoundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function getSlotGeometry(slotIndex) {
    const slot = state.slots[slotIndex];
    const rect = imageFrame.getBoundingClientRect();
    const scaleFactor = 3;
    const cw = Math.max(1, Math.round(rect.width * scaleFactor));
    const ch = Math.max(1, Math.round(rect.height * scaleFactor));
    const isDual = state.photoMode === 'dual' && state.theme !== 'quote';
    const gap = isDual ? 4 * scaleFactor : 0;

    const slotW = isDual ? (cw - gap) / 2 : cw;
    const slotH = ch;
    const slotX = isDual && slotIndex === 1 ? slotW + gap : 0;

    if (!slot.image) {
        return { rect, cw, ch, scaleFactor, gap, slotX, slotW, slotH, drawW: 0, drawH: 0, maxOffsetX: 0, maxOffsetY: 0 };
    }

    const imgRatio = slot.image.width / slot.image.height;
    const boxRatio = slotW / slotH;

    let baseW, baseH;
    if (imgRatio > boxRatio) {
        baseH = slotH;
        baseW = baseH * imgRatio;
    } else {
        baseW = slotW;
        baseH = baseW / imgRatio;
    }

    const drawW = baseW * slot.zoom;
    const drawH = baseH * slot.zoom;
    const maxOffsetX = Math.max(0, (drawW - slotW) / 2);
    const maxOffsetY = Math.max(0, (drawH - slotH) / 2);

    return { rect, cw, ch, scaleFactor, gap, slotX, slotW, slotH, drawW, drawH, maxOffsetX, maxOffsetY };
}

function drawSlotOnContext(ctx, slotIndex) {
    const slot = state.slots[slotIndex];
    const geo = getSlotGeometry(slotIndex);

    ctx.save();
    ctx.beginPath();
    ctx.rect(geo.slotX, 0, geo.slotW, geo.slotH);
    ctx.clip();

    if (slot.image) {
        const offsetX = (slot.posX / 100) * geo.maxOffsetX;
        const offsetY = (slot.posY / 100) * geo.maxOffsetY;
        const drawX = geo.slotX + (geo.slotW - geo.drawW) / 2 + offsetX;
        const drawY = (geo.slotH - geo.drawH) / 2 + offsetY;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.filter = `brightness(${slot.brightness}%) contrast(${slot.contrast}%) saturate(${slot.saturation}%)`;
        ctx.drawImage(slot.image, drawX, drawY, geo.drawW, geo.drawH);
        ctx.filter = 'none';
    } else {
        ctx.fillStyle = state.theme === 'fullbleed' ? '#1e2c15' : '#f1f5f9';
        ctx.fillRect(geo.slotX, 0, geo.slotW, geo.slotH);
    }

    ctx.restore();
}

function renderImageCanvas() {
    if (!hasAnyVisibleImage()) return;

    const { cw, ch, scaleFactor, gap } = getSlotGeometry(0);
    if (cw <= 1 || ch <= 1) return;

    imageCanvas.width = cw;
    imageCanvas.height = ch;

    const ctx = imageCanvas.getContext('2d');
    ctx.clearRect(0, 0, cw, ch);

    ctx.save();
    if (state.theme === 'quote') {
        ctx.beginPath();
        ctx.arc(cw / 2, ch / 2, Math.min(cw, ch) / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        drawSlotOnContext(ctx, 0);
    } else {
        if (state.theme === 'fullbleed') {
            ctx.beginPath();
            ctx.rect(0, 0, cw, ch);
            ctx.clip();
        } else {
            drawRoundedRectPath(ctx, 0, 0, cw, ch, 12 * scaleFactor);
            ctx.clip();
        }

        if (state.photoMode === 'dual') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, cw, ch);

            drawSlotOnContext(ctx, 0);
            drawSlotOnContext(ctx, 1);

            ctx.fillStyle = '#ffffff';
            ctx.fillRect((cw - gap) / 2, 0, gap, ch);
        } else {
            drawSlotOnContext(ctx, 0);
        }
    }

    // Optional extra dark gradient vignette
    if (state.showShade) {
        const grad = ctx.createLinearGradient(0, ch * 0.4, 0, ch);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);
    }

    ctx.restore();
}

let lastCardWidth = 0;
let resizeRaf = null;
const resizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
        if (card.offsetWidth !== lastCardWidth) {
            lastCardWidth = card.offsetWidth;
            applyAspectRatio(false);
        } else {
            renderImageCanvas();
        }
    });
});
resizeObserver.observe(card);
resizeObserver.observe(imageFrame);

// ----------------------------
// Image Framing & Filter Sliders (Bound to Active Slot)
// ----------------------------
function syncSlidersFromActiveSlot() {
    const slot = getActiveSlot();

    zoomSlider.value = Math.round(slot.zoom * 100);
    posXSlider.value = Math.round(slot.posX);
    posYSlider.value = Math.round(slot.posY);

    zoomVal.textContent = `${zoomSlider.value}%`;
    posXVal.textContent = `${posXSlider.value}%`;
    posYVal.textContent = `${posYSlider.value}%`;

    brightnessSlider.value = slot.brightness;
    contrastSlider.value = slot.contrast;
    saturationSlider.value = slot.saturation;
    toggleShade.checked = state.showShade;

    brightnessVal.textContent = `${slot.brightness}%`;
    contrastVal.textContent = `${slot.contrast}%`;
    saturationVal.textContent = `${slot.saturation}%`;

    applyImageFrameDimensions();
}

zoomSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.zoom = Number(zoomSlider.value) / 100;
    zoomVal.textContent = `${zoomSlider.value}%`;
    renderImageCanvas();
});

posXSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.posX = Number(posXSlider.value);
    posXVal.textContent = `${posXSlider.value}%`;
    renderImageCanvas();
});

posYSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.posY = Number(posYSlider.value);
    posYVal.textContent = `${posYSlider.value}%`;
    renderImageCanvas();
});

frameHeightSlider.addEventListener('input', () => {
    const val = Number(frameHeightSlider.value);
    if (state.theme === 'fullbleed') {
        state.fullbleedHeight = val;
        if (state.ratio !== 'auto') {
            state.ratio = 'auto';
        }
        applyAspectRatio(false);
    } else if (state.theme === 'quote') {
        state.quoteCircleSize = val;
        applyImageFrameDimensions();
        renderImageCanvas();
    } else {
        state.frameHeight = val;
        applyImageFrameDimensions();
        renderImageCanvas();
    }
    scheduleAutoSave();
});

brightnessSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.brightness = Number(brightnessSlider.value);
    brightnessVal.textContent = `${slot.brightness}%`;
    renderImageCanvas();
});

contrastSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.contrast = Number(contrastSlider.value);
    contrastVal.textContent = `${slot.contrast}%`;
    renderImageCanvas();
});

saturationSlider.addEventListener('input', () => {
    const slot = getActiveSlot();
    slot.saturation = Number(saturationSlider.value);
    saturationVal.textContent = `${slot.saturation}%`;
    renderImageCanvas();
});

toggleShade.addEventListener('change', () => {
    state.showShade = toggleShade.checked;
    renderImageCanvas();
    scheduleAutoSave();
});

resetFiltersBtn.addEventListener('click', () => {
    const slot = getActiveSlot();
    slot.brightness = 100;
    slot.contrast = 100;
    slot.saturation = 100;
    state.showShade = false;
    syncSlidersFromActiveSlot();
    renderImageCanvas();
    scheduleAutoSave();
    showToast('কালার ফিল্টার রিসেট হয়েছে');
});

resetImageTransformBtn.addEventListener('click', () => {
    const slot = getActiveSlot();
    slot.zoom = 1;
    slot.posX = 0;
    slot.posY = 0;
    slot.brightness = 100;
    slot.contrast = 100;
    slot.saturation = 100;
    state.showShade = false;

    if (state.theme === 'fullbleed') {
        state.fullbleedHeight = 460;
        frameHeightSlider.value = 460;
        applyAspectRatio(false);
    } else if (state.theme === 'quote') {
        state.quoteCircleSize = 136;
        frameHeightSlider.value = 136;
    } else {
        state.frameHeight = state.ratio === '1:1' ? 195 : state.ratio === '4:5' ? 255 : 240;
        frameHeightSlider.value = state.frameHeight;
    }
    syncSlidersFromActiveSlot();
    renderImageCanvas();
    scheduleAutoSave();
    showToast('ছবির পজিশন ও ফিল্টার রিসেট হয়েছে');
});

// Mouse & Touch Drag inside Image Frame
let isDragging = false;
let didDragMove = false;
let dragSlotIndex = 0;
let dragStartX = 0;
let dragStartY = 0;
let startPosX = 0;
let startPosY = 0;

function startPan(clientX, clientY, target) {
    if (target.closest('[contenteditable="true"]')) return;

    const slotIdx = getSlotFromClientX(clientX);
    if (slotIdx !== state.activeSlot) {
        setActiveSlot(slotIdx);
    }

    const slot = state.slots[slotIdx];
    if (!slot.image) return;

    isDragging = true;
    didDragMove = false;
    dragSlotIndex = slotIdx;
    dragStartX = clientX;
    dragStartY = clientY;
    startPosX = slot.posX;
    startPosY = slot.posY;
    imageFrame.classList.remove('cursor-grab');
    imageFrame.classList.add('cursor-grabbing');
}

function movePan(clientX, clientY) {
    if (!isDragging) return;
    const slot = state.slots[dragSlotIndex];
    if (!slot.image) return;

    if (Math.abs(clientX - dragStartX) > 3 || Math.abs(clientY - dragStartY) > 3) {
        didDragMove = true;
    }

    const { rect, cw, ch, maxOffsetX, maxOffsetY } = getSlotGeometry(dragSlotIndex);
    const dx = (clientX - dragStartX) * (cw / rect.width);
    const dy = (clientY - dragStartY) * (ch / rect.height);

    if (maxOffsetX > 0) {
        slot.posX = Math.max(-100, Math.min(100, startPosX + (dx / maxOffsetX) * 100));
    }
    if (maxOffsetY > 0) {
        slot.posY = Math.max(-100, Math.min(100, startPosY + (dy / maxOffsetY) * 100));
    }

    syncSlidersFromActiveSlot();
    renderImageCanvas();
}

function endPan() {
    if (!isDragging) return;
    isDragging = false;
    imageFrame.classList.remove('cursor-grabbing');
    imageFrame.classList.add('cursor-grab');
}

imageFrame.addEventListener('mousedown', (e) => startPan(e.clientX, e.clientY, e.target));
window.addEventListener('mousemove', (e) => movePan(e.clientX, e.clientY));
window.addEventListener('mouseup', endPan);

imageFrame.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
        startPan(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }
}, { passive: true });

window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
        e.preventDefault();
        movePan(e.touches[0].clientX, e.touches[0].clientY);
    }
}, { passive: false });

window.addEventListener('touchend', endPan);

// ----------------------------
// Headline Controls & Brand-Matched Word Highlight
// ----------------------------
headline.addEventListener('paste', function (e) {
    const items = e.clipboardData?.items;
    if (items) {
        for (const item of items) {
            if (item.type.startsWith('image/')) return;
        }
    }
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
});

[headline, quoteAuthorName, quoteAuthorRole, footerBrand, footerCta].forEach((el) => {
    el.addEventListener('input', scheduleAutoSave);
});

fontSizeSlider.addEventListener('input', () => {
    state.fontSize = Number(fontSizeSlider.value);
    headline.style.fontSize = `${state.fontSize}px`;
    fontSizeVal.textContent = `${state.fontSize}px`;
    scheduleAutoSave();
});

lineHeightSlider.addEventListener('input', () => {
    state.lineHeight = Number(lineHeightSlider.value);
    headline.style.lineHeight = state.lineHeight;
    lineHeightVal.textContent = state.lineHeight;
    scheduleAutoSave();
});

document.addEventListener('selectionchange', () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed && headline.contains(sel.anchorNode) && headline.contains(sel.focusNode)) {
        state.savedRange = sel.getRangeAt(0).cloneRange();
    }
});

function restoreHeadlineSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed && headline.contains(sel.anchorNode)) {
        return sel;
    }
    if (state.savedRange) {
        headline.focus();
        sel.removeAllRanges();
        sel.addRange(state.savedRange);
        return sel;
    }
    return null;
}

function applyHighlight(styleType) {
    const sel = restoreHeadlineSelection();
    if (!sel || sel.isCollapsed) {
        showToast('আগে শিরোনামের যেকোনো শব্দ সিলেক্ট করুন');
        return;
    }

    document.execCommand('styleWithCSS', false, true);

    if (styleType === 'red-text') {
        document.execCommand('hiliteColor', false, 'transparent');
        document.execCommand('foreColor', false, '#E52E2E');
    } else if (styleType === 'green-text') {
        document.execCommand('hiliteColor', false, 'transparent');
        document.execCommand('foreColor', false, '#3E7300');
    } else if (styleType === 'yellow-text') {
        document.execCommand('hiliteColor', false, 'transparent');
        document.execCommand('foreColor', false, '#fde047');
    } else if (styleType === 'yellow-bg') {
        document.execCommand('hiliteColor', false, '#fde047');
        document.execCommand('foreColor', false, '#000000');
    } else if (styleType === 'red-bg') {
        document.execCommand('hiliteColor', false, '#E52E2E');
        document.execCommand('foreColor', false, '#ffffff');
    } else if (styleType === 'clear') {
        document.execCommand('removeFormat', false, null);
    }

    state.savedRange = null;
    scheduleAutoSave();
}

// ----------------------------
// Multi-Format Export (PNG, JPG, WebP) & Copy Image
// ----------------------------
const FORMAT_META = {
    png: { mime: 'image/png', ext: 'png', label: 'PNG', quality: 1 },
    jpeg: { mime: 'image/jpeg', ext: 'jpg', label: 'JPG', quality: 0.92 },
    webp: { mime: 'image/webp', ext: 'webp', label: 'WebP', quality: 0.92 }
};

function applyFormatUI() {
    const meta = FORMAT_META[state.exportFormat] || FORMAT_META.png;
    downloadBtnText.textContent = `${meta.label} ডাউনলোড`;

    document.querySelectorAll('.format-btn').forEach((btn) => {
        const active = btn.dataset.format === state.exportFormat;
        btn.classList.toggle('bg-[#3E7300]', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('text-slate-600', !active);
    });
}

document.querySelectorAll('.format-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        state.exportFormat = btn.dataset.format;
        applyFormatUI();
        scheduleAutoSave();
    });
});

function generateFileName(ext) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const modeTag = state.photoMode === 'dual' ? '-dual' : '';
    return `protibedon-${state.theme}${modeTag}-${yyyy}-${mm}-${dd}-${hh}${min}.${ext}`;
}

async function renderCardToCanvas(forJpeg = false) {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
    }

    if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
    }

    renderImageCanvas();

    const targetScale = Math.max(3, Math.ceil(1260 / card.offsetWidth));

    return html2canvas(card, {
        scale: targetScale,
        useCORS: true,
        allowTaint: false,
        logging: false,
        backgroundColor: forJpeg ? '#ffffff' : null
    });
}

async function downloadCard() {
    const meta = FORMAT_META[state.exportFormat] || FORMAT_META.png;
    downloadBtn.disabled = true;
    downloadBtn.classList.add('opacity-70', 'cursor-wait');
    downloadBtnText.textContent = 'তৈরি হচ্ছে...';

    try {
        const canvas = await renderCardToCanvas(state.exportFormat === 'jpeg');
        const dataUrl = canvas.toDataURL(meta.mime, meta.quality);

        const link = document.createElement('a');
        link.download = generateFileName(meta.ext);
        link.href = dataUrl;
        link.click();

        showToast(`${meta.label} ফরম্যাটে কার্ড ডাউনলোড হয়েছে!`);
    } catch (err) {
        console.error('Download Error:', err);
        showToast('ডাউনলোডে সমস্যা হয়েছে, লোকাল সার্ভারে চালিয়ে চেষ্টা করুন');
    } finally {
        downloadBtn.disabled = false;
        downloadBtn.classList.remove('opacity-70', 'cursor-wait');
        downloadBtnText.textContent = `${meta.label} ডাউনলোড`;
    }
}

async function copyCardToClipboard() {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
        showToast('এই ব্রাউজারে ছবি কপি সাপোর্ট নেই (localhost বা HTTPS ব্যবহার করুন)');
        return;
    }

    copyImageBtn.disabled = true;
    copyImageBtn.classList.add('opacity-70', 'cursor-wait');
    copyBtnText.textContent = 'কপি হচ্ছে...';

    try {
        const canvas = await renderCardToCanvas(false);
        const blob = await new Promise((resolve, reject) => {
            canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Blob failed'))), 'image/png');
        });

        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('কার্ড কপি হয়েছে! এখন সরাসরি Ctrl+V করে পেস্ট করুন');
    } catch (err) {
        console.error('Clipboard Copy Error:', err);
        showToast('কপি করা যায়নি—localhost বা HTTPS-এ চালু করে চেষ্টা করুন');
    } finally {
        copyImageBtn.disabled = false;
        copyImageBtn.classList.remove('opacity-70', 'cursor-wait');
        copyBtnText.textContent = 'ক্লিপবোর্ডে কপি';
    }
}

downloadBtn.addEventListener('click', downloadCard);
copyImageBtn.addEventListener('click', copyCardToClipboard);

// ----------------------------
// New Card Reset (Preserves Saved Brand Preset)
// ----------------------------
resetAllBtn.addEventListener('click', () => {
    state.slots = [createEmptySlot(), createEmptySlot()];
    state.activeSlot = 0;
    state.showShade = false;
    state.dateManuallyEdited = false;

    headline.innerHTML = '';
    state.fontSize = 22;
    state.lineHeight = 1.4;
    headline.style.fontSize = '22px';
    headline.style.lineHeight = '1.4';
    fontSizeSlider.value = 22;
    lineHeightSlider.value = 1.4;
    fontSizeVal.textContent = '22px';
    lineHeightVal.textContent = '1.4';

    quoteAuthorName.textContent = 'বক্তার নাম লিখুন';
    quoteAuthorRole.textContent = 'পদবি বা পরিচয়';

    const preset = getBrandPreset();
    if (preset) {
        applyBrandPresetData(preset);
    }

    updatePhotoModeUI();
    updateFooterDate();
    scheduleAutoSave();
    showToast('নতুন কার্ডের জন্য রিসেট হয়েছে (ব্র্যান্ড প্রিসেট অক্ষুণ্ণ আছে)');
});

// ----------------------------
// Dynamic Bengali Date
// ----------------------------
function toBengaliNumber(num) {
    const en = '0123456789';
    const bn = '০১২৩৪৫৬৭৮৯';
    return num.toString().split('').map(d => bn[en.indexOf(d)] ?? d).join('');
}

const bengaliMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

function updateFooterDate() {
    if (!footerDate || state.dateManuallyEdited) return;

    const today = new Date();
    const dayNumber = today.getDate().toString().padStart(2, '0');
    const day = toBengaliNumber(dayNumber);
    const month = bengaliMonths[today.getMonth()];
    const year = toBengaliNumber(today.getFullYear());

    footerDate.textContent = `${day} ${month} ${year}`;
}

footerDate.addEventListener('input', () => {
    state.dateManuallyEdited = true;
    scheduleAutoSave();
});

// ----------------------------
// Initialize App
// ----------------------------
restoreFromStorage();
updateFooterDate();
setInterval(updateFooterDate, 60 * 60 * 1000);
