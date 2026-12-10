const ptreTranslateLanguages = [
    ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt', 'Português'],
    ['pl', 'Polski'], ['nl', 'Nederlands'], ['tr', 'Türkçe'], ['ro', 'Română'], ['cs', 'Čeština'],
    ['hu', 'Magyar'], ['el', 'Ελληνικά'], ['ru', 'Русский'], ['ja', '日本語'], ['zh-CN', '中文'],
];
const ptreTranslateRootSelector = '#ptreMainWrapper, .ptrePopup, #ptreGalaxyToolBar, #ptreToasts, #ptreTopRightMenuButton, #optionPTRE, .ptreMessageButton, .ptreOrionBox, .ptreOrionDanger, .ptreOrionTransporters, .ptreOrionScannerBar';
const ptreTranslateSkipSelector = '.notranslate, [translate="no"], script, style, textarea, input, select, code, .ptreMonospace';
const ptreTranslateAttributes = ['title', 'data-tooltip-title', 'placeholder', 'aria-label'];
const ptreTranslateAttributeSelector = ptreTranslateAttributes.map(name => '[' + name + ']').join(',');
const ptreTranslateBatchMaxChars = 1500;
const ptreTranslateCacheMaxEntries = 5000;
const ptreTranslatePauseMiliSec = 5*60*1000;
const ptreTranslateNamesKey = "ptre-TranslateNames";
const ptreTranslateProtectedTerms = ['EasyPTRE', 'PTRE', 'AGR', 'OGLight', 'OGInfinity', 'OGL', 'OGI', 'GEE', 'XPD', 'Expedetector', 'Discord', 'GitHub', 'Tampermonkey', 'TM', 'MD', 'ML', 'DNP', 'MSU', 'Li', 'ID', 'API', 'F&P', 'Infinity', 'Phalanxes', 'phalanxes', 'Phalanx', 'phalanx', 'Coords', 'coords', 'Coord', 'coord'];
const ptreTranslateProtectedRegex = new RegExp('(\\b\\d+:\\d+:\\d+\\b|\\b\\d{1,2}:\\d{2}(?::\\d{2})?\\b|\\b[A-Z]{2,}-\\d+\\b|\\b(?:' + ptreTranslateProtectedTerms.map(escapePTRERegex).join('|') + ')\\b)');
const ptreTranslateProtectedRegexGlobal = new RegExp(ptreTranslateProtectedRegex.source, 'g');
const ptreTranslateSplitMarker = '\u0001split';
const ptreTranslateFixes = {
    es: {
        'Planeta izquierdo': 'Planeta abandonado',
        'planeta izquierdo': 'planeta abandonado',
        'Luna izquierda': 'Luna abandonada',
        'luna izquierda': 'luna abandonada',
        '<- detrás': '<- atrás',
    },
};
const ptreTranslateOverrides = {
    es: {
        'Overview': 'Vista general',
        'Settings': 'Ajustes',
        'Galaxy Events': 'Eventos de galaxia',
        'Fight Events': 'Eventos de combate',
        'Friends & Phalanx': 'Amigos y Phalanx',
        'Shared Data': 'Datos compartidos',
        'PTRE Targets': 'Objetivos PTRE',
        'AGR Targets': 'Objetivos AGR',
        'Shared Notes': 'Notas compartidas',
        'Help': 'Ayuda',
        'Tools Compat': 'Compatibilidad',
        'Changelog': 'Novedades',
        'Galaxy': 'Galaxia',
        'Updates': 'Actualizaciones',
        'Logs': 'Registros',
        'TM Keys': 'Claves TM',
        'Discord': 'Discord',
    },
};
let ptreTranslateNames = new Set();
let ptreTranslateNamesLoading = false;

let ptreTranslateActive = false;
let ptreTranslateLang = 'es';
let ptreTranslateCacheAll = {};
let ptreTranslateReverse = new Map();
let ptreTranslateObserver = null;
let ptreTranslateTextRecords = new WeakMap();
let ptreTranslateAttrRecords = new WeakMap();
const ptreTranslateQueue = new Set();
const ptreTranslatePending = new Set();
const ptreTranslateFailedKeys = new Set();
let ptreTranslateBusy = false;
let ptreTranslateFlushTimer = null;
let ptreTranslateSaveTimer = null;
let ptreTranslatePausedUntil = 0;
let ptreTranslateErrorShown = false;

function initPTRETranslator() {
    const stored = GM_getValue(ptreTranslateCacheKey, {});
    ptreTranslateCacheAll = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    const storedLang = GM_getValue(ptreTranslateLangKey, '');
    ptreTranslateLang = ptreTranslateLanguages.some(lang => lang[0] === storedLang) ? storedLang : getPTRETranslateDefaultLang();
    rebuildPTRETranslateReverse();
    window.addEventListener('pagehide', function() {
        if (ptreTranslateSaveTimer) {
            savePTRETranslationCache();
        }
    });
    if (GM_getValue(ptreTranslateEnabledKey, false) === true) {
        ptreTranslateActive = true;
        loadPTRETranslateNames();
        startPTRETranslateObserver();
        translatePTREAll();
    }
    updatePTRETranslateButton();
}

function getPTRETranslateDefaultLang() {
    const browserLang = String(navigator.language || '').toLowerCase();
    const found = ptreTranslateLanguages.find(lang => browserLang === lang[0].toLowerCase() || browserLang.split('-')[0] === lang[0].split('-')[0].toLowerCase());
    return found ? found[0] : 'es';
}

function getPTRETranslateLangName(code) {
    const found = ptreTranslateLanguages.find(lang => lang[0] === code);
    return found ? found[1] : code;
}

function setPTRETranslation(enabled, lang) {
    if (lang && ptreTranslateLanguages.some(item => item[0] === lang)) {
        ptreTranslateLang = lang;
        GM_setValue(ptreTranslateLangKey, lang);
    }
    rebuildPTRETranslateReverse();
    GM_setValue(ptreTranslateEnabledKey, enabled === true);
    stopPTRETranslateObserver();
    ptreTranslateActive = false;
    restorePTREOriginalTexts();
    ptreTranslateActive = enabled === true;
    if (ptreTranslateActive) {
        ptreTranslateErrorShown = false;
        ptreTranslatePausedUntil = 0;
        ptreTranslateFailedKeys.clear();
        loadPTRETranslateNames();
        startPTRETranslateObserver();
        translatePTREAll();
    }
    updatePTRETranslateButton();
}

function updatePTRETranslateButton() {
    const btn = document.getElementById('ptreMainTranslate');
    if (btn) {
        const langName = getPTRETranslateLangName(ptreTranslateLang);
        btn.classList.toggle('ptreTranslateOn', ptreTranslateActive);
        btn.innerHTML = '&#127760;<span class="ptreHeaderBtnLabel notranslate"> ' + (ptreTranslateActive ? ptreTranslateLang.toUpperCase() : 'EN') + '</span>';
        btn.title = ptreTranslateActive
            ? 'Google Translate: ' + langName + '. Click to display the original texts'
            : 'Translate EasyPTRE with Google Translate (' + langName + ')';
    }
    const checkbox = document.getElementById('ptreTranslateEnabled');
    if (checkbox) {
        checkbox.checked = ptreTranslateActive;
    }
}

function clearPTRETranslationCache() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = null;
    ptreTranslateCacheAll = {};
    rebuildPTRETranslateReverse();
    GM_deleteValue(ptreTranslateCacheKey);
    addToLogs('[TRANSLATE] Cache cleared');
    setPTRETranslation(ptreTranslateActive);
}

function startPTRETranslateObserver() {
    if (ptreTranslateObserver || !document.body) {
        return;
    }
    ptreTranslateObserver = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes') {
                if (mutation.target.closest && mutation.target.closest(ptreTranslateRootSelector)) {
                    translatePTREAttribute(mutation.target, mutation.attributeName);
                }
                return;
            }
            mutation.addedNodes.forEach(translatePTREAddedNode);
        });
    });
    ptreTranslateObserver.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ptreTranslateAttributes});
}

function stopPTRETranslateObserver() {
    if (ptreTranslateObserver) {
        ptreTranslateObserver.disconnect();
        ptreTranslateObserver = null;
    }
}

function translatePTREAddedNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
        if (node.parentElement && node.parentElement.closest(ptreTranslateRootSelector)) {
            translatePTRETextNode(node);
        }
        return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
        return;
    }
    if (node.closest(ptreTranslateRootSelector)) {
        translatePTRETree(node);
    } else {
        node.querySelectorAll(ptreTranslateRootSelector).forEach(translatePTRETree);
    }
}

function translatePTREAll() {
    if (!ptreTranslateActive) {
        return;
    }
    document.querySelectorAll(ptreTranslateRootSelector).forEach(translatePTRETree);
}

function walkPTRETextNodes(root, callback) {
    if (root.nodeType === Node.TEXT_NODE) {
        callback(root);
        return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        callback(node);
    }
}

function getPTRETranslatableElements(root) {
    const list = Array.from(root.querySelectorAll(ptreTranslateAttributeSelector));
    if (root.matches(ptreTranslateAttributeSelector)) {
        list.unshift(root);
    }
    return list;
}

function translatePTRETree(root) {
    walkPTRETextNodes(root, translatePTRETextNode);
    getPTRETranslatableElements(root).forEach(function(element) {
        ptreTranslateAttributes.forEach(name => translatePTREAttribute(element, name));
    });
}

function getPTRETranslateKey(text) {
    return String(text).replace(/\s+/g, ' ').trim();
}

function isPTRETranslateNeeded(key) {
    return key.length > 1 && /\p{L}{2,}/u.test(key);
}

function escapePTRERegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capitalizePTREText(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function matchPTRETranslateCase(source, translated) {
    const first = source.charAt(0);
    if (first !== first.toLowerCase() && translated.charAt(0) === translated.charAt(0).toLowerCase()) {
        return capitalizePTREText(translated);
    }
    return translated;
}

function getPTRETranslateOverride(key) {
    const overrides = ptreTranslateOverrides[ptreTranslateLang];
    return (overrides && overrides[key] !== undefined) ? overrides[key] : undefined;
}

function getPTRECachedTranslation(key) {
    const override = getPTRETranslateOverride(key);
    if (override !== undefined) {
        return override;
    }
    const cache = ptreTranslateCacheAll[ptreTranslateLang];
    if (cache && cache[key] !== undefined && cache[key] !== ptreTranslateSplitMarker) {
        return applyPTRETranslateFixes(matchPTRETranslateCase(key, cache[key]));
    }
    if (ptreTranslateFailedKeys.has(key) || ptreTranslateReverse.has(key)) {
        return key;
    }
    return undefined;
}

function addPTRETranslateReverse(key, translation) {
    if (translation === key || translation === ptreTranslateSplitMarker) {
        return;
    }
    ptreTranslateReverse.set(translation, key);
    ptreTranslateReverse.set(matchPTRETranslateCase(key, translation), key);
    ptreTranslateReverse.set(applyPTRETranslateFixes(matchPTRETranslateCase(key, translation)), key);
}

function rebuildPTRETranslateReverse() {
    ptreTranslateReverse = new Map();
    const cache = ptreTranslateCacheAll[ptreTranslateLang] || {};
    Object.keys(cache).forEach(key => addPTRETranslateReverse(key, cache[key]));
    const overrides = ptreTranslateOverrides[ptreTranslateLang] || {};
    Object.keys(overrides).forEach(key => addPTRETranslateReverse(key, overrides[key]));
}

function isPTREProtectedName(key) {
    return ptreTranslateNames.has(key);
}

function countPTREOccurrences(text, token) {
    return (text.match(new RegExp('(?:^|[^\\p{L}\\p{N}])' + escapePTRERegex(token) + '(?=$|[^\\p{L}\\p{N}])', 'gu')) || []).length;
}

function isPTREWholeTranslationValid(key, translation) {
    if (translation === ptreTranslateSplitMarker) {
        return false;
    }
    const tokens = key.match(ptreTranslateProtectedRegexGlobal) || [];
    return tokens.every(token => countPTREOccurrences(translation, token) >= countPTREOccurrences(key, token));
}

function applyPTRETranslateFixes(translation) {
    const fixes = ptreTranslateFixes[ptreTranslateLang];
    if (!fixes) {
        return translation;
    }
    return Object.keys(fixes).reduce((text, wrong) => text.split(wrong).join(fixes[wrong]), translation);
}

function mapPTRETextChunks(text, isHTML, mode, target) {
    let missing = false;
    const escape = value => isHTML ? value.replace(/</g, '&lt;').replace(/>/g, '&gt;') : value;
    const wrap = (source, value) => source.match(/^\s*/)[0] + value + source.match(/\s*$/)[0];
    const translateKey = function(key) {
        const cached = getPTRECachedTranslation(key);
        if (cached === undefined) {
            requestPTRETranslation(key, target);
            missing = true;
            return undefined;
        }
        return escape(cached);
    };
    const parts = isHTML ? String(text).split(/(<[^>]*>)/) : [String(text)];
    const out = parts.map(function(part) {
        if (isHTML && part.startsWith('<')) {
            return part;
        }
        const partKey = getPTRETranslateKey(part);
        if (!isPTRETranslateNeeded(partKey) || isPTREProtectedName(partKey)) {
            return part;
        }
        if (mode === 'original' && ptreTranslateReverse.has(partKey)) {
            return wrap(part, ptreTranslateReverse.get(partKey));
        }
        const override = getPTRETranslateOverride(partKey);
        if (override !== undefined) {
            return mode === 'original' ? part : wrap(part, escape(override));
        }
        const hasProtected = new RegExp(ptreTranslateProtectedRegex.source).test(partKey);
        if (hasProtected && !partKey.split(ptreTranslateProtectedRegex).some((chunk, index) => index % 2 === 0 && isPTRETranslateNeeded(getPTRETranslateKey(chunk)))) {
            return part;
        }
        if (!hasProtected) {
            if (mode === 'original') {
                return part;
            }
            const value = translateKey(partKey);
            return value === undefined ? part : wrap(part, value);
        }
        if (mode === 'translate') {
            const cache = ptreTranslateCacheAll[ptreTranslateLang] || {};
            const whole = cache[partKey];
            if (whole === undefined && !ptreTranslateFailedKeys.has(partKey)) {
                requestPTRETranslation(partKey, target);
                missing = true;
                return part;
            }
            if (whole !== undefined && isPTREWholeTranslationValid(partKey, whole)) {
                return wrap(part, escape(applyPTRETranslateFixes(matchPTRETranslateCase(partKey, whole))));
            }
        }
        return part.split(ptreTranslateProtectedRegex).map(function(chunk, index) {
            if (index % 2 === 1) {
                return chunk;
            }
            const key = getPTRETranslateKey(chunk);
            if (!isPTRETranslateNeeded(key) || isPTREProtectedName(key)) {
                return chunk;
            }
            if (mode === 'original') {
                return ptreTranslateReverse.has(key) ? wrap(chunk, ptreTranslateReverse.get(key)) : chunk;
            }
            const value = translateKey(key);
            return value === undefined ? chunk : wrap(chunk, value);
        }).join('');
    }).join('');
    return missing ? undefined : out;
}

function getPTREOriginalText(text, isHTML) {
    return mapPTRETextChunks(text, isHTML, 'original', null);
}

function getPTRETranslatedText(text, isHTML, target) {
    return mapPTRETextChunks(text, isHTML, 'translate', target);
}

function translatePTRETextNode(node) {
    if (!ptreTranslateActive) {
        return;
    }
    const parent = node.parentElement;
    if (!parent || parent.closest(ptreTranslateSkipSelector)) {
        return;
    }
    const value = node.nodeValue;
    let record = ptreTranslateTextRecords.get(node);
    if (record && record.translated !== null && value === record.translated) {
        return;
    }
    if (!record || value !== record.orig) {
        if (!isPTRETranslateNeeded(getPTRETranslateKey(value))) {
            ptreTranslateTextRecords.delete(node);
            return;
        }
        record = {orig: getPTREOriginalText(value, false), translated: null};
        ptreTranslateTextRecords.set(node, record);
    }
    const translated = getPTRETranslatedText(value, false, node);
    if (translated === undefined) {
        return;
    }
    record.translated = translated;
    if (node.nodeValue !== translated) {
        node.nodeValue = translated;
    }
}

function translatePTREAttribute(element, name) {
    if (!ptreTranslateActive || element.closest('.notranslate, [translate="no"]')) {
        return;
    }
    const value = element.getAttribute(name);
    if (!value) {
        return;
    }
    let records = ptreTranslateAttrRecords.get(element);
    if (!records) {
        records = {};
        ptreTranslateAttrRecords.set(element, records);
    }
    let record = records[name];
    if (record && record.translated !== null && value === record.translated) {
        return;
    }
    const isHTML = (name === 'title' || name === 'data-tooltip-title');
    if (!record || value !== record.orig) {
        record = {orig: getPTREOriginalText(value, isHTML), translated: null};
        records[name] = record;
    }
    const translated = getPTRETranslatedText(value, isHTML, element);
    if (translated === undefined) {
        return;
    }
    record.translated = translated;
    if (value !== translated) {
        element.setAttribute(name, translated);
    }
}

function loadPTRETranslateNames() {
    if (ptreTranslateNamesLoading || modeEasyPTRE !== "ingame" || !/\.ogame\.gameforge\.com$/.test(location.host)) {
        return;
    }
    const host = location.host;
    const stored = GM_getValue(ptreTranslateNamesKey, {});
    const all = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    const now = Date.now();
    Object.keys(all).forEach(function(key) {
        if (!all[key] || now - all[key].ts > 7*24*3600*1000) {
            delete all[key];
        }
    });
    if (all[host] && Array.isArray(all[host].names)) {
        ptreTranslateNames = new Set(all[host].names);
        if (now - all[host].ts < 24*3600*1000) {
            return;
        }
    }
    const fetchXML = path => fetch(location.origin + path, {credentials: 'omit'})
        .then(response => response.ok ? response.text() : '')
        .then(text => new DOMParser().parseFromString(text, 'text/xml'))
        .catch(() => null);
    ptreTranslateNamesLoading = true;
    Promise.all([fetchXML('/api/players.xml'), fetchXML('/api/alliances.xml')]).then(function(docs) {
        ptreTranslateNamesLoading = false;
        const names = new Set();
        if (docs[0]) {
            docs[0].querySelectorAll('player').forEach(player => names.add(getPTRETranslateKey(player.getAttribute('name') || '')));
        }
        if (docs[1]) {
            docs[1].querySelectorAll('alliance').forEach(function(alliance) {
                names.add(getPTRETranslateKey(alliance.getAttribute('name') || ''));
                names.add(getPTRETranslateKey(alliance.getAttribute('tag') || ''));
            });
        }
        names.delete('');
        if (names.size === 0) {
            return;
        }
        ptreTranslateNames = names;
        all[host] = {ts: Date.now(), names: Array.from(names)};
        GM_setValue(ptreTranslateNamesKey, all);
        consoleDebug('[TRANSLATE] ' + names.size + ' player and alliance names protected');
        if (ptreTranslateActive) {
            setPTRETranslation(true);
        }
    });
}

function requestPTRETranslation(key, target) {
    if (Date.now() < ptreTranslatePausedUntil) {
        ptreTranslateFailedKeys.add(key);
        return;
    }
    ptreTranslateQueue.add(key);
    ptreTranslatePending.add(target);
    schedulePTRETranslateFlush(50);
}

function schedulePTRETranslateFlush(delay) {
    if (ptreTranslateFlushTimer) {
        return;
    }
    ptreTranslateFlushTimer = setTimeout(flushPTRETranslateQueue, delay);
}

function flushPTRETranslateQueue() {
    ptreTranslateFlushTimer = null;
    if (ptreTranslateBusy || !ptreTranslateActive) {
        return;
    }
    const lang = ptreTranslateLang;
    const batch = [];
    let size = 0;
    for (const key of ptreTranslateQueue) {
        const known = ptreTranslateCacheAll[lang];
        if ((known && known[key] !== undefined) || getPTRECachedTranslation(key) !== undefined) {
            ptreTranslateQueue.delete(key);
            continue;
        }
        if (batch.length > 0 && size + key.length > ptreTranslateBatchMaxChars) {
            break;
        }
        batch.push(key);
        size += key.length + 1;
    }
    batch.forEach(key => ptreTranslateQueue.delete(key));
    if (batch.length === 0) {
        applyPTREPendingTranslations();
        return;
    }
    ptreTranslateBusy = true;
    consoleDebug('[TRANSLATE] Translating ' + batch.length + ' texts (' + lang + ')');
    googleTranslatePTRETexts(batch, lang)
        .then(function(translations) {
            if (!ptreTranslateCacheAll[lang]) {
                ptreTranslateCacheAll[lang] = {};
            }
            batch.forEach(function(key, i) {
                let translation = translations[i] || key;
                if (new RegExp(ptreTranslateProtectedRegex.source).test(key) && !isPTREWholeTranslationValid(key, translation)) {
                    translation = ptreTranslateSplitMarker;
                }
                ptreTranslateCacheAll[lang][key] = translation;
                if (lang === ptreTranslateLang) {
                    addPTRETranslateReverse(key, translation);
                }
            });
            schedulePTRETranslationSave();
        })
        .catch(function(error) {
            batch.forEach(key => ptreTranslateFailedKeys.add(key));
            ptreTranslatePausedUntil = Date.now() + ptreTranslatePauseMiliSec;
            ptreTranslateQueue.forEach(key => ptreTranslateFailedKeys.add(key));
            ptreTranslateQueue.clear();
            addToLogs('[TRANSLATE] ' + error.message);
            if (!ptreTranslateErrorShown) {
                ptreTranslateErrorShown = true;
                displayPTREPopUpMessage('<span class="notranslate">Google Translate: ' + escapeHTML(error.message) + '. Original texts are displayed.</span>', 'warning');
            }
        })
        .then(function() {
            ptreTranslateBusy = false;
            applyPTREPendingTranslations();
            if (ptreTranslateQueue.size > 0) {
                schedulePTRETranslateFlush(250);
            }
        });
}

function applyPTREPendingTranslations() {
    const targets = Array.from(ptreTranslatePending);
    ptreTranslatePending.clear();
    targets.forEach(function(target) {
        if (!target.isConnected) {
            return;
        }
        if (target.nodeType === Node.TEXT_NODE) {
            translatePTRETextNode(target);
        } else {
            ptreTranslateAttributes.forEach(name => translatePTREAttribute(target, name));
        }
    });
}

function googleTranslatePTRERequest(text, lang) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl=' + encodeURIComponent(lang) + '&q=' + encodeURIComponent(text);
    return new Promise(function(resolve, reject) {
        GM_xmlhttpRequest({
            method: 'GET',
            url: url,
            timeout: ptreHttpTimeoutMiliSec,
            nocache: true,
            anonymous: true,
            onload: function(response) {
                if (response.status !== 200) {
                    reject(new Error('HTTP ' + response.status));
                    return;
                }
                let data;
                try {
                    data = JSON.parse(response.responseText);
                } catch (e) {
                    reject(new Error('Invalid response'));
                    return;
                }
                const segments = (data && Array.isArray(data[0])) ? data[0] : [];
                resolve(segments.map(segment => (segment && typeof segment[0] === 'string') ? segment[0] : '').join(''));
            },
            onerror: function() {
                reject(new Error('Unable to reach Google Translate'));
            },
            ontimeout: function() {
                reject(new Error('Timeout'));
            }
        });
    });
}

function googleTranslatePTRETexts(texts, lang) {
    return googleTranslatePTRERequest(texts.join('\n'), lang).then(function(full) {
        const lines = full.split('\n').map(line => getPTRETranslateKey(line));
        if (lines.length === texts.length) {
            return lines;
        }
        consoleDebug('[TRANSLATE] Batch split mismatch (' + lines.length + '/' + texts.length + '): one request per text');
        return texts.reduce(function(chain, text) {
            return chain.then(list => googleTranslatePTRERequest(text, lang).then(result => list.concat([getPTRETranslateKey(result)])));
        }, Promise.resolve([]));
    });
}

function schedulePTRETranslationSave() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = setTimeout(savePTRETranslationCache, 2000);
}

function savePTRETranslationCache() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = null;
    const stored = GM_getValue(ptreTranslateCacheKey, {});
    const all = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    Object.keys(ptreTranslateCacheAll).forEach(function(lang) {
        const merged = Object.assign({}, all[lang] || {}, ptreTranslateCacheAll[lang]);
        const keys = Object.keys(merged);
        keys.slice(0, Math.max(0, keys.length - ptreTranslateCacheMaxEntries)).forEach(key => delete merged[key]);
        all[lang] = merged;
        ptreTranslateCacheAll[lang] = merged;
    });
    GM_setValue(ptreTranslateCacheKey, all);
}

function restorePTREOriginalTexts() {
    document.querySelectorAll(ptreTranslateRootSelector).forEach(function(root) {
        walkPTRETextNodes(root, function(node) {
            const record = ptreTranslateTextRecords.get(node);
            if (record && record.translated !== null && node.nodeValue === record.translated) {
                node.nodeValue = record.orig;
            }
        });
        getPTRETranslatableElements(root).forEach(function(element) {
            const records = ptreTranslateAttrRecords.get(element);
            if (!records) {
                return;
            }
            Object.keys(records).forEach(function(name) {
                const record = records[name];
                if (record.translated !== null && element.getAttribute(name) === record.translated) {
                    element.setAttribute(name, record.orig);
                }
            });
        });
    });
    ptreTranslateTextRecords = new WeakMap();
    ptreTranslateAttrRecords = new WeakMap();
    ptreTranslateQueue.clear();
    ptreTranslatePending.clear();
}

function ptreNoTranslate(html) {
    return '<span class="notranslate">' + html + '</span>';
}
