// ****************************************
// MAINTENANCE
// ****************************************

// ----------------------------------------
// Per-universe configuration (see ptreConfigSchema in 01-init.js)
// ----------------------------------------

function getConfigField(name) {
    const field = ptreConfigFields[name];
    if (!field) {
        throw new Error('[EasyPTRE] Unknown config field: ' + name);
    }
    return field;
}

// Returns the value converted to the field type (numbers are clamped), or undefined if it is not valid
// Also converts values stored before Config v2 (booleans were stored as 'true' / 'false' strings)
function sanitizeConfigValue(field, value) {
    if (value === undefined || value === null) {
        return undefined;
    }
    if (field.type === 'bool') {
        if (typeof value === 'boolean') {
            return value;
        }
        if (value === 'true' || value === 'false') {
            return value === 'true';
        }
        return undefined;
    }
    if (field.type === 'number') {
        if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
            return undefined;
        }
        let num = Number(value);
        if (!Number.isFinite(num)) {
            return undefined;
        }
        if (field.min !== undefined) {
            num = Math.max(field.min, num);
        }
        if (field.max !== undefined) {
            num = Math.min(field.max, num);
        }
        return num;
    }
    if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
    }
    return undefined;
}

// Keeps only known fields with a valid value
function sanitizeConfig(config) {
    const out = {};
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
        return out;
    }
    ptreConfigSchema.forEach(function(field) {
        if (Object.prototype.hasOwnProperty.call(config, field.name)) {
            const value = sanitizeConfigValue(field, config[field.name]);
            if (value !== undefined) {
                out[field.name] = value;
            }
        }
    });
    return out;
}

function readStoredConfig(configKey = ptreConfig) {
    const config = GM_getValue(configKey, {});
    return (config && typeof config === 'object' && !Array.isArray(config)) ? config : {};
}

// Current universe value, or the field default value if it is not stored
function getConfig(name) {
    const field = getConfigField(name);
    const config = readStoredConfig();
    return Object.prototype.hasOwnProperty.call(config, name) ? config[name] : field.default;
}

function setConfig(name, value) {
    setConfigs({[name]: value});
}

// Writes several values in a single storage write (nothing is written if no value changed)
// Stored config is read just before writing, to keep values written by other tabs
// Fields removed from ptreConfigSchema are deleted at the same time
function setConfigs(values) {
    const config = readStoredConfig();
    let changed = false;
    Object.keys(config).forEach(function(name) {
        if (!ptreConfigFields[name]) {
            delete config[name];
            changed = true;
        }
    });
    Object.keys(values).forEach(function(name) {
        const value = sanitizeConfigValue(getConfigField(name), values[name]);
        if (value === undefined) {
            console.log('[EasyPTRE] [CONFIG] Invalid value ignored for ' + name + ': ' + values[name]);
            return;
        }
        if (config[name] !== value) {
            config[name] = value;
            changed = true;
        }
    });
    if (changed) {
        GM_setValue(ptreConfig, config);
    }
}

// ----------------------------------------
// Per-universe account data (see ptreAccountDataDefaults in 01-init.js)
// ----------------------------------------

function getAccountData(name) {
    const data = GM_getValue(ptreAccountData, {});
    return name in data ? data[name] : ptreAccountDataDefaults[name];
}

// Stored data is read just before writing, to keep values written by other tabs
function setAccountData(values) {
    GM_setValue(ptreAccountData, Object.assign(GM_getValue(ptreAccountData, {}), values));
}

// Keys used before Config v2 (and keys of removed features) that exist for a universe
function getLegacyConfigKeys(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    return ptreConfigSchema.map(field => field.legacy).filter(Boolean).concat(ptreObsoletePerUniKeySuffixes)
        .map(suffix => prefix + suffix)
        .filter(key => existingKeys.has(key));
}

// Builds a Config v2 object from the keys used before Config v2 (nothing is written)
function readLegacyConfig(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    const config = {};
    ptreConfigSchema.forEach(function(field) {
        // Field added after Config v2: nothing to migrate
        if (!field.legacy) {
            return;
        }
        const key = prefix + field.legacy;
        if (existingKeys.has(key)) {
            const value = sanitizeConfigValue(field, GM_getValue(key));
            if (value !== undefined) {
                config[field.name] = value;
            }
        }
    });
    return config;
}

// Config of any universe (prefix: "ptre-<country>-<universe>-"), even if it is not migrated yet
function getUniverseConfig(prefix, allKeys) {
    const storedConfig = sanitizeConfig(readStoredConfig(prefix + ptreConfigKeySuffix));
    if (Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 0)) >= ptreConfigVersionCurrent) {
        return storedConfig;
    }
    return Object.assign(readLegacyConfig(prefix, allKeys), storedConfig);
}

// Team Key of any universe, even if it is not migrated yet
function getUniverseTeamKey(prefix, allKeys) {
    return getUniverseConfig(prefix, allKeys).teamKey || '';
}

// Migrates the current universe config (one key per value) to a single Config object
// Runs once per universe (ConfigVersion), each universe is migrated when it is played
function migrateConfigToV2() {
    if (!/^[a-z]+$/.test(country) || !(Number(universe) > 0)) {
        return;
    }
    if (Number(GM_getValue(ptreConfigVersion, 0)) >= ptreConfigVersionCurrent) {
        return;
    }
    const allKeys = GM_listValues();
    const legacyKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, allKeys);
    // Config may already exist (written by another tab): its values are kept
    const config = Object.assign(readLegacyConfig(ptrePerUniKeysPrefix, allKeys), sanitizeConfig(readStoredConfig()));
    GM_setValue(ptreConfig, config);
    GM_setValue(ptreConfigVersion, ptreConfigVersionCurrent);
    legacyKeys.forEach(key => GM_deleteValue(key));
    ptreObsoleteGlobalKeys.forEach(key => GM_deleteValue(key));
    if (legacyKeys.length > 0) {
        const message = '[CONFIG] Migrated ' + legacyKeys.length + ' keys to Config v' + ptreConfigVersionCurrent;
        if (modeEasyPTRE == "ingame") {
            addToLogs(message);
        } else {
            console.log('[EasyPTRE] ' + message);
        }
    }
}

// Removes every field of a universe Config, except the Team Key
// Returns true if the Config was changed
function stripConfigToTeamKey(configKey) {
    const config = readStoredConfig(configKey);
    if (Object.keys(config).every(name => name === 'teamKey')) {
        return false;
    }
    if (config.teamKey) {
        GM_setValue(configKey, {teamKey: config.teamKey});
    } else {
        GM_deleteValue(configKey);
    }
    return true;
}

// ----------------------------------------
// Configuration backup (export / import)
// ----------------------------------------

// uniKeys: array of "<country>-<universe>"
function buildConfigExport(uniKeys) {
    const allKeys = GM_listValues();
    const universes = {};
    uniKeys.forEach(function(uniKey) {
        universes[uniKey] = {configVersion: ptreConfigVersionCurrent, config: getUniverseConfig('ptre-' + uniKey + '-', allKeys)};
    });
    const exportData = {tool: ptreToolName, type: 'config', version: GM_info.script.version, exportDate: new Date().toISOString(), global: {}, universes: universes};
    const panelPosition = GM_getValue(ptreMainPanelPosition, null);
    if (panelPosition) {
        exportData.global.mainPanelPosition = panelPosition;
    }
    return exportData;
}

function downloadJSONFile(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportConfig(uniKeys, fileLabel) {
    downloadJSONFile('easyptre-config-' + fileLabel + '-' + new Date().toISOString().slice(0, 10) + '.json', buildConfigExport(uniKeys));
    addToLogs('[CONFIG] Exported config (' + uniKeys.join(', ') + ')');
}

// Parses an export file content: returns {version, exportDate, universes: {uniKey: config}, global}
// Throws an Error with a user message if the file is not valid
function parseConfigImport(text) {
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error('Invalid file: this is not a JSON file.');
    }
    if (!data || data.tool !== ptreToolName || data.type !== 'config' || !data.universes || typeof data.universes !== 'object') {
        throw new Error('Invalid file: this is not an EasyPTRE configuration export.');
    }
    const universes = {};
    Object.keys(data.universes).forEach(function(uniKey) {
        const entry = data.universes[uniKey];
        if (/^[a-z]+-\d+$/.test(uniKey) && entry && typeof entry === 'object') {
            universes[uniKey] = sanitizeConfig(entry.config);
        }
    });
    if (Object.keys(universes).length === 0) {
        throw new Error('Invalid file: no universe configuration found.');
    }
    const global = {};
    const panelPosition = data.global ? data.global.mainPanelPosition : null;
    if (panelPosition && Number.isFinite(panelPosition.left) && Number.isFinite(panelPosition.top)) {
        global.mainPanelPosition = {left: panelPosition.left, top: panelPosition.top};
    }
    return {version: String(data.version || '?'), exportDate: String(data.exportDate || '?'), universes: universes, global: global};
}

// Replaces a universe Config (fields missing from the imported config get their default value)
function importUniverseConfig(uniKey, config) {
    const prefix = 'ptre-' + uniKey + '-';
    GM_setValue(prefix + ptreConfigKeySuffix, sanitizeConfig(config));
    GM_setValue(prefix + ptreConfigVersionKeySuffix, ptreConfigVersionCurrent);
    // Universe not migrated yet: its old keys would never be migrated
    getLegacyConfigKeys(prefix, GM_listValues()).forEach(key => GM_deleteValue(key));
    if (prefix === ptrePerUniKeysPrefix) {
        ptreEnableConsoleDebugValue = getConfig('enableConsoleDebug');
    }
}

function addToLogs(message) {
    const currentUnixTS = getCurrentUnixTS();
    console.log('[EasyPTRE] ' + message);
    var logsJSON = GM_getValue(ptreLogsList, '');
    var logsList = [];
    if (logsJSON != '') {
        logsList = JSON.parse(logsJSON);
    }
    var newLog = {ts: currentUnixTS, uni: country + "-" + universe, log: message};
    logsList.push(newLog);
    // Keep only the most recent logs
    if (logsList.length > ptreLogsMaxEntries) {
        logsList.splice(0, logsList.length - ptreLogsMaxEntries);
    }

    logsJSON = JSON.stringify(logsList);
    GM_setValue(ptreLogsList, logsJSON);
}

// Clean universe logs
function cleanCurrentUniverseLogs() {
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var logsList = JSON.parse(logsJSON);
        logsList = logsList.filter(function(item) { return item.uni !== country + "-" + universe; });
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
        addToLogs('[PURGE] Cleaned logs for ' + country + '-' + universe);
    }
}

// Exports the logs of every universes, with each universe GC state (no config value, no Team Key)
function exportLogs() {
    const logsJSON = GM_getValue(ptreLogsList, '');
    const logsList = logsJSON != '' ? JSON.parse(logsJSON) : [];
    logsList.sort((a, b) => b.ts - a.ts);
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+-\d+)-(.+)$/);
        if (match) {
            if (!universes[match[1]]) {
                const prefix = 'ptre-' + match[1] + '-';
                universes[match[1]] = {
                    keys: 0,
                    lastGarbageCollection: Number(GM_getValue(prefix + ptreLastGarbageCollectionKeySuffix, 0)),
                    inactivitySince: Number(GM_getValue(prefix + ptreInactivitySinceKeySuffix, 0)),
                    configVersion: Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 1)),
                };
            }
            universes[match[1]].keys++;
        }
    });
    const exportData = {tool: ptreToolName, type: 'logs', version: GM_info.script.version, exportDate: new Date().toISOString(),
        currentUniverse: country + '-' + universe, currentUnixTS: getCurrentUnixTS(), universes: universes, logs: logsList};
    downloadJSONFile('easyptre-logs-' + new Date().toISOString().slice(0, 10) + '.json', exportData);
}

// Garbage collection function
// Runs at most once a day per played universe (see ptreGarbageCollectionTimeout)
// In order to avoid storage being too large for nothing
function runGarbageCollection() {
    console.log("[EasyPTRE] [GC] Running Garbage Collector...");
    // GC reads galaxy storage: write pending changes first
    flushGalaxyStorage();
    const currentTime = getIGCurrentTS();
    const currentUnixTS = getCurrentUnixTS();

    // ----------------------------------------
    // Logs (all universes): remove logs older than retention
    // ----------------------------------------
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var minTs = currentUnixTS - ptreLogsRetentionDuration;
        var logsList = [];
        logsList = JSON.parse(logsJSON);
        logsList.splice(0, logsList.length, ...logsList.filter(item => item.ts >= minTs));
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
    }

    // ----------------------------------------
    // Config (current universe): old keys written after the Config v2 migration
    // (by a tab still running an older EasyPTRE version) are useless
    // ----------------------------------------
    const leftoverConfigKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, GM_listValues());
    if (leftoverConfigKeys.length > 0) {
        leftoverConfigKeys.forEach(key => GM_deleteValue(key));
        addToLogs("[GC] Removed " + leftoverConfigKeys.length + " old config keys");
    }

    // ----------------------------------------
    // Galaxy storage (current universe): delete positions older than retention
    // Will make more requests to PTRE when going to newly empty systems, but it's fine
    // ----------------------------------------
    const limitTS = currentTime - ptreGalaxyStorageRetention*24*60*60;
    var removedCount = 0;
    for(var gala = 1; gala <= 15 ; gala++) {
        const galaxyData = GM_getValue(ptreGalaxyData+gala, '');
        if (galaxyData != '') {
            for (const systemKey of Object.keys(galaxyData)) {
                const system = galaxyData[systemKey];
                for (const posKey of Object.keys(system)) {
                    const pos = system[posKey];
                    if (pos.ts < limitTS) {
                        delete system[posKey];
                        removedCount++;
                    }
                }
                if (Object.keys(system).length === 0) {
                    delete galaxyData[systemKey];
                }
            }
            GM_setValue(ptreGalaxyData+gala, galaxyData);
            ptreGalaxyCache[gala] = galaxyData; // Keep in-memory cache in sync after GC
        }
    }
    if (removedCount > 0) {
        addToLogs("[GC] Cleaned " + removedCount + " old positions");
    }

    // ----------------------------------------
    // Other universes: EasyPTRE never runs on a universe that is not played anymore, so it is cleaned from here
    // Reference date = its LastGarbageCollection (real activity), or else its InactivitySince (activity unknown)
    // - no reference date: InactivitySince is created now, nothing is deleted
    // - inactive >= ptreGalaxyStorageRetention days: galaxy data is deleted (all positions are expired anyway)
    // - inactive >= ptreInactiveUniverseFullPurgeDays days: every key is deleted, except the Team Key and both dates
    //   (Team Key is in Config, or in the old TK key if the universe is not migrated yet)
    // Only Unix TS are compared here (IG TS of another universe are not usable)
    // ----------------------------------------
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+)-(\d+)-(.+)$/);
        if (!match || (match[1] === country && match[2] === String(universe))) {
            return;
        }
        const uniKey = match[1] + '-' + match[2];
        if (!universes[uniKey]) {
            universes[uniKey] = {prefix: 'ptre-' + uniKey + '-', keys: []};
        }
        universes[uniKey].keys.push(key);
    });
    Object.keys(universes).forEach(function(uniKey) {
        const uni = universes[uniKey];
        const lastGCKey = uni.prefix + ptreLastGarbageCollectionKeySuffix;
        const inactivitySinceKey = uni.prefix + ptreInactivitySinceKeySuffix;
        const referenceTS = Number(GM_getValue(lastGCKey, 0)) || Number(GM_getValue(inactivitySinceKey, 0));
        if (referenceTS <= 0) {
            GM_setValue(inactivitySinceKey, currentUnixTS);
            consoleDebug('[GC] ' + uniKey + ': activity unknown, tracked from now');
            return;
        }
        const inactiveDays = Math.floor((currentUnixTS - referenceTS) / (24*60*60));
        let keysToDelete = [];
        let label = '';
        let configStripped = false;
        if (inactiveDays >= ptreInactiveUniverseFullPurgeDays) {
            const keptKeys = [uni.prefix + 'TK', lastGCKey, inactivitySinceKey, uni.prefix + ptreConfigKeySuffix, uni.prefix + ptreConfigVersionKeySuffix];
            keysToDelete = uni.keys.filter(k => !keptKeys.includes(k));
            configStripped = stripConfigToTeamKey(uni.prefix + ptreConfigKeySuffix);
            label = 'keys (all except TK)';
        } else if (inactiveDays >= ptreGalaxyStorageRetention) {
            keysToDelete = uni.keys.filter(k => k.startsWith(uni.prefix + 'GalaxyDataG'));
            label = 'galaxy keys';
        }
        if (keysToDelete.length > 0 || configStripped) {
            keysToDelete.forEach(k => GM_deleteValue(k));
            addToLogs('[GC] ' + uniKey + ' inactive for ' + inactiveDays + ' days: removed ' + keysToDelete.length + ' ' + label + (configStripped ? ', config reset' : ''));
        }
    });

    // ----------------------------------------
    // Current universe activity: real activity date is now known
    // ----------------------------------------
    GM_deleteValue(ptreInactivitySince);
    GM_setValue(ptreLastGarbageCollection, currentUnixTS);
}

function validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys) {
    ptreCurrentView = () => validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys);
    setupMainBox('Delete keys for ' + targetCountry + '-' + targetUniverse + '?', 'TMKeys');
    const prefix = 'ptre-' + targetCountry + '-' + targetUniverse + '-';
    const tkKey = prefix + 'TK'; // Universe not migrated to Config v2 yet
    const configKey = prefix + ptreConfigKeySuffix;
    // Team Key stored in Config: the Config is reset, only the Team Key is kept
    const keepConfigTK = keys.includes(configKey) && (readStoredConfig(configKey).teamKey || '') !== '';
    const isTKPreserved = function() {
        return !document.getElementById('purgeUniKeysWithTK').checked;
    };
    // By default the Team Key is preserved, the checkbox allows to delete everything
    const getKeysToDelete = function() {
        if (!isTKPreserved()) {
            return keys.slice();
        }
        return keys.filter(function(k) { return k !== tkKey && !(keepConfigTK && k === configKey); });
    };

    var content = ptreMessageBlock('error', '<span id="purgeUniKeysSummary"></span>');
    content += '<label><input type="checkbox" id="purgeUniKeysWithTK"> Also delete the Team Key (TK): every key of this universe will be deleted</label><br><br>';
    content += '<div class="ptreSectionActions">' + ptreButton('confirmPurgeUniKeys', 'PURGE, REALLY?') + ptreButton('cancelPurgeUniKeys', 'CANCEL') + '</div>';
    content += ptreSection('Keys to delete', '<ul id="purgeUniKeysList" class="ptreList notranslate"></ul>');

    document.getElementById('ptreMainContent').innerHTML = content;

    const refreshPurgeDetails = function() {
        const keysToDelete = getKeysToDelete();
        var summary = 'This will delete ' + keysToDelete.length + ' key(s) for universe ' + targetCountry + '-' + targetUniverse + '. ';
        summary += isTKPreserved() ? 'The Team Key (TK) will be preserved.' : 'The Team Key (TK) will be DELETED.';
        document.getElementById('purgeUniKeysSummary').textContent = summary;
        var listHtml = keysToDelete.map(k => '<li>' + escapeHTML(k) + '</li>').join('');
        if (isTKPreserved() && keepConfigTK) {
            listHtml += '<li>' + escapeHTML(configKey) + ' (reset: only the Team Key is kept)</li>';
        }
        document.getElementById('purgeUniKeysList').innerHTML = listHtml;
    };
    refreshPurgeDetails();
    document.getElementById('purgeUniKeysWithTK').addEventListener('change', refreshPurgeDetails);

    document.getElementById('confirmPurgeUniKeys').addEventListener('click', function() {
        const keysToDelete = getKeysToDelete();
        const isCurrentUniverse = (targetCountry === country && targetUniverse === universe);
        if (isCurrentUniverse) {
            // Write pending changes first, so nothing is written after the purge
            flushGalaxyStorage();
        }
        keysToDelete.forEach(function(k) {
            GM_deleteValue(k);
        });
        if (isTKPreserved() && keepConfigTK) {
            stripConfigToTeamKey(configKey);
        }
        if (isCurrentUniverse) {
            ptreGalaxyCache = {}; // Clear in-memory cache after purge
        }
        // Purge logs for this universe
        var logsJSON = GM_getValue(ptreLogsList, '');
        if (logsJSON != '') {
            var logsList = JSON.parse(logsJSON);
            var targetUni = targetCountry + '-' + targetUniverse;
            logsList = logsList.filter(function(item) { return item.uni !== targetUni; });
            GM_setValue(ptreLogsList, JSON.stringify(logsList));
        }
        addToLogs('[PURGE] Purged ' + keysToDelete.length + ' keys for ' + targetCountry + '-' + targetUniverse);
        displayTamperMonkeyKeys();
    });

    document.getElementById('cancelPurgeUniKeys').addEventListener('click', function() {
        displayTamperMonkeyKeys();
    });
}

