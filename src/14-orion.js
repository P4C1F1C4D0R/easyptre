// ****************************************
// ORION (page=ingame&component=orion)
// Tabs are loaded with AJAX (orion.fetchTabContent): improvePageOrion() (03-improve-view.js)
// calls improveOrionActiveTab() on each content change, every tab function must be idempotent
// ****************************************

// PTRE infos of anomalies, shared by all tabs for the page lifetime: {"g:s:p": {html, summary}}
const ptreOrionInfos = {};
const ptreOrionPendingCoords = new Set();
let ptreOrionCurrentTab = null;

// Tab name (data-tab of the tabs bar) => container displayed in #orionContent
const ptreOrionTabs = {
    missions: '#orionMission',
    lithiumproduction: '.lithiumProduction',
    scanner: '#scanner',
    controlcenter: '#controlcentercomponent'
};

// Displayed tab, from #orionContent (the tabs bar may change before the content is loaded)
function getOrionActiveTab() {
    const content = document.getElementById('orionContent');
    if (content) {
        const tab = Object.keys(ptreOrionTabs).find(name => content.querySelector(':scope > ' + ptreOrionTabs[name]));
        if (tab) {
            return tab;
        }
    }
    return document.querySelector('#tab-orion li.aktiv a[data-tab]')?.dataset.tab || null;
}

function improveOrionActiveTab() {
    const tab = getOrionActiveTab();
    if (tab !== ptreOrionCurrentTab) {
        consoleDebug("[ORION] Tab displayed: " + tab);
        ptreOrionCurrentTab = tab;
    }
    if (tab === 'missions') {
        improvePageOrionMissions();
    } else if (tab === 'lithiumproduction') {
        improvePageOrionProduction();
    } else if (tab === 'scanner') {
        improvePageOrionScanner();
    }
}

// Countdowns and lithium amount are refreshed every second by the game, and our own elements
// trigger the page observer too: these mutations do not need to improve the tab again
function isOrionContentMutation(mutation) {
    const target = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement;
    if (target && target.closest('.missionCountdown, .orionLithiumAmount, #lithiumAmount')) {
        return false;
    }
    const nodes = [...mutation.addedNodes, ...mutation.removedNodes];
    return !nodes.length || !nodes.every(node => node.nodeType === Node.ELEMENT_NODE && node.matches('.ptreOrionButton, .ptreOrionBox, .ptreOrionTransporters, .ptreOrionDanger, .ptreOrionScannerBar'));
}

// Missions tab: PTRE button on the target coords only (cell with the mission name), not on our origin coords
function improvePageOrionMissions() {
    const links = [];
    document.querySelectorAll('.anomalyMission .routeLabelCell').forEach(cell => {
        const link = cell.querySelector('a.nodeCoords');
        if (link && cell.querySelector('.missionNameCompact')) {
            links.push(link);
        }
    });
    addOrionInfosButtons(links, (link, btn) => {
        btn.width = 20;
        btn.height = 20;
        link.after(btn);
        return true;
    });
    // Danger badge at the end of the mission subtitle (level, type...)
    links.forEach(link => {
        const subtitle = link.closest('.anomalyMission')?.querySelector('.missionDetailsSubtitle');
        if (subtitle) {
            addOrionDangerBadge(link.dataset.ptreOrion, subtitle, null);
        }
    });
    addOrionDeliveryTransporters();
}

// NPC transporters cargo (no bonus) and technology-icon attribute of our transporters
const ptreOrionNpcCargo = {202: 5000, 203: 25000};
const ptreOrionTransporterIcons = {202: 'transportersmall', 203: 'transporterlarge'};

// Delivery missions: our transporters needed to carry the biggest wave cargo, under the possible rewards
// Our cargo capacity is saved by the fleet page: nothing is displayed before a visit on it
// Orion Helper feature (enableOrionHelper setting)
function addOrionDeliveryTransporters() {
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionTransporters').forEach(line => line.remove());
        return;
    }
    const cargo = getAccountData('shipsCargo');
    if (!(cargo[202] > 0) || !(cargo[203] > 0)) {
        return;
    }
    let lineAdded = false;
    document.querySelectorAll('.anomalyMission').forEach(mission => {
        // Mission type from its class (language independent)
        const rewardsList = mission.querySelector('.possibleRewardsList');
        if (!rewardsList || !mission.querySelector('.missionDetailsSubtitle .scannerResultTypeIcon.delivery')) {
            return;
        }
        const waves = Array.from(mission.querySelectorAll('.waveApiButton'), getOrionWave).filter(wave => wave.cargo > 0);
        if (waves.length === 0) {
            return;
        }
        const biggest = waves.reduce((max, wave) => wave.cargo > max.cargo ? wave : max);
        const needed = Object.keys(ptreOrionNpcCargo).map(id => ({id: id, amount: Math.ceil(biggest.cargo / cargo[id])}));
        // Nothing changed: no DOM update (would trigger the page observer again), no new debug logs
        const key = needed.map(ship => ship.amount).join('|');
        let line = rewardsList.querySelector('.ptreOrionTransporters');
        if (line && line.dataset.ptreOrionKey === key) {
            return;
        }
        const missionId = mission.dataset.spaceObjectId;
        // Waves already arrived are not listed by the game anymore
        consoleDebug("[ORION] ===== Delivery " + missionId + " (listed waves: " + waves.map(wave => wave.number).join(', ') + ") =====");
        waves.forEach(wave => {
            consoleDebug("[ORION] Delivery " + missionId + " wave " + wave.number + " (" + wave.state + "): "
                + Object.keys(wave.ships).map(id => wave.ships[id].toLocaleString() + ' ' + (ptreShipNames[id] || id)).join(', ')
                + " -> cargo " + wave.cargo.toLocaleString());
        });
        consoleDebug("[ORION] Delivery " + missionId + ": biggest wave " + biggest.number + " (cargo " + biggest.cargo.toLocaleString() + ") -> "
            + needed.map(ship => ship.amount.toLocaleString() + ' ' + ptreShipNames[ship.id] + ' (' + cargo[ship.id].toLocaleString() + ' each)').join(' or '));

        line?.remove();
        // Full width line (the rewards list wraps), with the framed box centered in it
        line = document.createElement('span');
        line.className = 'ptreOrionTransporters';
        line.dataset.ptreOrionKey = key;
        const box = document.createElement('span');
        box.className = 'ptreOrionTransportersBox tooltip';
        box.title = 'EasyPTRE: transporters needed for the biggest wave (' + biggest.number + ')<br>Wave cargo: ' + biggest.cargo.toLocaleString()
            + needed.map(ship => '<br>' + ptreShipNames[ship.id] + ': ' + ship.amount.toLocaleString() + ' (' + cargo[ship.id].toLocaleString() + ' each)').join('');
        box.innerHTML = '<img src="' + imgPTREOK + '" width="16" height="16">'
            + needed.map(ship => '<technology-icon regular ' + ptreOrionTransporterIcons[ship.id] + ' sq20></technology-icon>'
                + '<span>' + ship.amount.toLocaleString() + '</span>').join('');
        line.appendChild(box);
        line.appendChild(createOrionDisableInfo());
        rewardsList.appendChild(line);
        lineAdded = true;
    });
    if (lineAdded) {
        initPTRETooltips('.ptreOrionTransporters');
    }
}

// NPC wave from the JSON of its API button (ships by id: language independent): {number, state, ships: {id: amount}, cargo}
// Wave state and number from the id of its row ("incoming_<missionId>_w1", "upcoming_<missionId>_w2")
function getOrionWave(apiButton) {
    const wave = {number: '?', state: '?', ships: {}, cargo: 0};
    const row = apiButton.closest('.missionDetailsRow');
    const match = row && row.querySelector('[id*="_w"]')?.id.match(/^(\w+?)_\d+_w(\d+)$/);
    if (match) {
        wave.state = match[1];
        wave.number = match[2];
    }
    const template = document.createElement('template');
    template.innerHTML = apiButton.getAttribute('data-tooltip-title') || apiButton.getAttribute('title') || '';
    try {
        const ships = JSON.parse(template.content.querySelector('input')?.value || '{}').ships || {};
        Object.keys(ships).forEach(id => {
            wave.ships[id] = ships[id].amount;
            wave.cargo += ships[id].amount * (ptreOrionNpcCargo[id] || 0);
        });
    } catch (e) {
        consoleDebug("[ORION] Invalid wave JSON: " + e);
    }
    return wave;
}

// Lithium production tab: account hourly production (total row of the conversions overview) saved on each display
function improvePageOrionProduction() {
    const total = document.querySelector('.spaceObjectLithiumConversionOverviewTableRow.footer .cell.lithium');
    if (!total || total.dataset.ptreOrionSaved) {
        return;
    }
    const text = total.textContent.trim();
    // Full number expected ("2.015.276"), an abbreviated one ("2,01M") would be wrong
    const prod = /^[\d.,\s]+$/.test(text) ? parseOrionNumber(text) : NaN;
    if (isNaN(prod)) {
        consoleDebug("[ORION] Lithium hourly production not found: '" + text + "'");
        return;
    }
    total.dataset.ptreOrionSaved = '1';
    setAccountData({lithiumHourlyProd: prod, lithiumHourlyProdUpdate: getIGCurrentTS()});
    consoleDebug("[ORION] Lithium hourly production saved: " + prod);
}

// Scanner tab: MSU/Li badges, sort bar, and PTRE button on the first galaxy link of each result
function improvePageOrionScanner() {
    improveOrionScannerResults();
    addOrionScannerSortBar();
    sortOrionScannerResults();
    const links = [];
    document.querySelectorAll('.scannerResultRow').forEach(row => {
        const link = row.querySelector('a[href*="component=galaxy"]');
        if (link) {
            links.push(link);
        }
    });
    // Coords cell is too narrow: use the lithium cost cell of the row instead
    addOrionInfosButtons(links, (link, btn) => {
        const lithiumIcon = link.closest('.scannerResultRow').querySelector('lithium-icon');
        if (!lithiumIcon) {
            return false;
        }
        lithiumIcon.closest('.cell').appendChild(btn);
        return true;
    });
    // Danger badge in the card title, before the MSU/Li box (recreated at the end of the title)
    links.forEach(link => {
        const title = link.closest('.scannerResultCard')?.querySelector('.scannerResultTitle');
        if (title) {
            addOrionDangerBadge(link.dataset.ptreOrion, title, title.querySelector(':scope > .ptreOrionBox'));
        }
    });
}

// Anomaly coords from a galaxy link: missions tab links have no position in href, only in text ("9:144:9")
function getOrionLinkCoords(link) {
    const params = new URL(link.href, location.origin).searchParams;
    let galaxy = parseInt(params.get('galaxy'));
    let system = parseInt(params.get('system'));
    let position = parseInt(params.get('position'));
    if (!position) {
        const match = link.textContent.match(/(\d+):(\d+):(\d+)/);
        if (match) {
            galaxy = parseInt(match[1]);
            system = parseInt(match[2]);
            position = parseInt(match[3]);
        }
    }
    if (!galaxy || !system || !position) {
        return null;
    }
    return {galaxy: galaxy, system: system, position: position};
}

// Fetches PTRE infos of new anomaly coords links (once per link), then adds a PTRE button on links with infos
// place(link, btn) inserts the button, it returns false when it can not be done yet (retried on next call)
function addOrionInfosButtons(links, place) {
    const coordsToFetch = [];
    links.forEach(link => {
        if (link.dataset.ptreOrion) {
            return;
        }
        const anomaly = getOrionLinkCoords(link);
        if (!anomaly) {
            return;
        }
        const coords = anomaly.galaxy + ':' + anomaly.system + ':' + anomaly.position;
        link.dataset.ptreOrion = coords;
        if (!ptreOrionInfos[coords] && !ptreOrionPendingCoords.has(coords)) {
            ptreOrionPendingCoords.add(coords);
            coordsToFetch.push(anomaly);
        }
    });
    links.forEach(link => {
        const coords = link.dataset.ptreOrion;
        if (!coords || !ptreOrionInfos[coords] || link.dataset.ptreOrionButton) {
            return;
        }
        if (place(link, createOrionInfosButton(coords))) {
            link.dataset.ptreOrionButton = '1';
        }
    });
    if (coordsToFetch.length > 0) {
        consoleDebug("[ORION] Fetching infos for " + coordsToFetch.length + " anomalies");
        getOrionInfos(coordsToFetch, function (anomalies) {
            coordsToFetch.forEach(c => ptreOrionPendingCoords.delete(c.galaxy + ':' + c.system + ':' + c.position));
            Object.assign(ptreOrionInfos, anomalies);
            // Tab may have been switched meanwhile: improve the displayed one
            improveOrionActiveTab();
        });
    }
}

function createOrionInfosButton(coords) {
    const btn = document.createElement('img');
    btn.className = 'ptreOrionButton ptreIconAnim';
    // No title: hovering already displays the anomaly infos popup
    btn.setAttribute('aria-label', 'EasyPTRE: anomaly infos');
    btn.src = imgPTREOK;
    btn.width = 16;
    btn.height = 16;
    bindOrionInfosPopUp(btn, coords, btn);
    return btn;
}

// Anomaly infos popup on an element: hover shows a preview, click pins it until closed
// anchor: icon animated while its popup is displayed
function bindOrionInfosPopUp(element, coords, anchor) {
    element.addEventListener('mouseenter', function () {
        if (!ptreOrionPopUpState || !ptreOrionPopUpState.pinned) {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, false);
        }
    });
    element.addEventListener('mouseleave', function () {
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor && !ptreOrionPopUpState.pinned) {
            ptreOrionPopUpState.cleanup();
        }
    });
    element.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor) {
            ptreOrionPopUpState.pinned = true;
        } else {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, true);
        }
    });
}

// Danger badge of an anomaly (PTRE summary), always displayed: same hover / click as the PTRE button (anomaly infos popup)
// Added in container (before "before" if given), recreated only when its level changes (page observer)
function addOrionDangerBadge(coords, container, before) {
    const summary = coords && ptreOrionInfos[coords] ? ptreOrionInfos[coords].summary : null;
    if (!summary) {
        return;
    }
    // Military top player in the same system (position owner included), else within the systems range
    const level = (summary.owner_top || summary.system_top > 0) ? 'danger' : summary.range_top > 0 ? 'warning' : 'safe';
    const previous = container.querySelector(':scope > .ptreOrionDanger');
    if (previous && previous.dataset.ptreOrionKey === level) {
        return;
    }
    previous?.remove();
    const badge = document.createElement('span');
    badge.className = 'ptreOrionDanger';
    badge.dataset.ptreOrionKey = level;
    const icon = document.createElement('img');
    icon.src = imgPTREOK;
    icon.width = 12;
    icon.height = 12;
    const text = document.createElement('span');
    text.className = {danger: 'ptreError', warning: 'ptreWarning', safe: 'ptreSuccess'}[level];
    text.textContent = level;
    badge.append(icon, text);
    bindOrionInfosPopUp(badge, coords, icon);
    container.insertBefore(badge, before);
}

// Info icon next to an Orion Helper badge (OGame tooltip: initPTRETooltips)
function createOrionDisableInfo() {
    const info = document.createElement('span');
    info.className = 'tooltip ptreToolbarTitle';
    info.title = 'EasyPTRE Orion Helper: it can be disabled<br>in EasyPTRE settings (Enable Orion Helper).';
    info.innerHTML = '&#9432;';
    return info;
}

// Currently displayed Orion popup: {anchor, pinned, cleanup}
let ptreOrionPopUpState = null;

const ptreMsuRates = {metal: 1, crystal: 1.5, deuterium: 3};

// Parses a displayed number ("1.234.567", "1,234,567"), ranges ("1.454 – 7.633") are ignored
function parseOrionNumber(text) {
    const value = String(text || '').replace(/[≈\s]/g, '');
    if (!value || /[–-]/.test(value)) {
        return NaN;
    }
    const digits = value.replace(/\D/g, '');
    return digits ? parseInt(digits) : NaN;
}

// Lithium cost of a scanner result: exact value from the cell tooltip, else the abbreviated text ("23,663M" / "23.663M")
function getOrionLithiumCost(card) {
    const cell = Array.from(card.querySelectorAll('.scannerResultRow:not(.header) .cell')).find(c => c.querySelector('lithium-icon'));
    if (!cell) {
        return NaN;
    }
    const exact = parseOrionNumber(cell.getAttribute('data-tooltip-title'));
    if (!isNaN(exact)) {
        return exact;
    }
    const match = cell.textContent.match(/(\d[\d.,]*)\s*M/i);
    if (!match) {
        return NaN;
    }
    // Abbreviated value: last separator is the decimal one, whatever the language
    const parts = match[1].split(/[.,]/);
    const decimals = parts.length > 1 ? parts.pop() : '0';
    return parseFloat(parts.join('') + '.' + decimals) * 1e6;
}

// Rewards of a scanner result: resources MSU (3:2:1), Lithium and Premium item rewards
// Random ships are only reported (amount text as displayed): their type is unknown, they are not counted in MSU
function getOrionRewards(card) {
    const rewards = {msu: 0, lithium: 0, hasLithium: false, hasPremium: false, randomShips: ''};
    card.querySelectorAll('.rewardLine').forEach(line => {
        const amount = parseOrionNumber(line.querySelector('.rewardAmount')?.textContent);
        if (line.querySelector('shopitem-icon.mysteryItem')) {
            rewards.hasPremium = true;
        } else if (line.querySelector('technology-icon.randomShips')) {
            rewards.randomShips = (line.querySelector('.rewardAmount')?.textContent || '?').replace(/\s+/g, ' ').trim();
        } else if (line.querySelector('lithium-icon, resource-icon.lithium')) {
            rewards.hasLithium = true;
            rewards.lithium += isNaN(amount) ? 0 : amount;
        } else {
            const icon = line.querySelector('resource-icon');
            const resource = icon && Object.keys(ptreMsuRates).find(res => icon.classList.contains(res));
            if (resource && !isNaN(amount)) {
                rewards.msu += amount * ptreMsuRates[resource];
            }
        }
    });
    return rewards;
}

// Scanner results: MSU per Lithium badge, Lithium / Premium item missions highlighted (Orion Helper feature)
function improveOrionScannerResults() {
    const target = getConfig('orionMsuTarget');
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionBox').forEach(box => box.remove());
        document.querySelectorAll('.ptreOrionHighlight').forEach(card => card.classList.remove('ptreOrionHighlight'));
        document.querySelectorAll('.ptreOrionTitle').forEach(title => title.classList.remove('ptreOrionTitle'));
        return;
    }
    const prod = getAccountData('lithiumHourlyProd');
    let boxAdded = false;
    document.querySelectorAll('.scannerResultCard').forEach(card => {
        const title = card.querySelector('.scannerResultTitle');
        if (!title) {
            return;
        }
        const cost = getOrionLithiumCost(card);
        const rewards = getOrionRewards(card);
        const ratio = cost > 0 && rewards.msu > 0 ? rewards.msu / cost : NaN;
        // Lithium cost in hours of account production (saved by the Lithium production tab)
        const hours = cost > 0 && prod > 0 ? Math.round(cost / prod) : NaN;
        // Values used by the scanner sort (attributes are not watched by the page observer)
        card.dataset.ptreOrionRatio = isNaN(ratio) ? '' : String(ratio);
        card.dataset.ptreOrionMsuValue = String(rewards.msu);
        // Nothing changed: no DOM update (would trigger the page observer again)
        const key = [ratio, hours, rewards.lithium, rewards.hasLithium, rewards.hasPremium, rewards.randomShips, target].join('|');
        const previousBox = title.querySelector('.ptreOrionBox');
        if (previousBox && card.dataset.ptreOrionMsu === key) {
            return;
        }
        card.dataset.ptreOrionMsu = key;
        previousBox?.remove();
        card.classList.toggle('ptreOrionHighlight', rewards.hasLithium || rewards.hasPremium);

        const box = document.createElement('span');
        box.className = 'ptreOrionBox';
        // Framed badge with PTRE logo (OGame tooltip: initPTRETooltips)
        const addBadge = (text, colorClass, tooltip) => {
            const badge = document.createElement('span');
            badge.className = 'tooltip ptreOrionBadge ' + colorClass;
            badge.textContent = text;
            const logo = document.createElement('img');
            logo.src = imgPTREOK;
            logo.width = 12;
            logo.height = 12;
            badge.prepend(logo);
            badge.title = tooltip;
            box.appendChild(badge);
        };
        if (rewards.hasPremium) {
            addBadge('Premium item', 'ptreWarning', 'EasyPTRE: Premium item in possible rewards');
        }
        if (rewards.hasLithium) {
            addBadge('Lithium', 'ptreWarning', 'EasyPTRE: Lithium in possible rewards' + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : ''));
        }
        if (rewards.randomShips) {
            addBadge('Random ships', 'ptreWarning', 'EasyPTRE: Random ships in possible rewards: ' + escapeHTML(rewards.randomShips)
                + '<br>Unknown types: not counted in MSU/Li');
        }
        if (!isNaN(ratio)) {
            addBadge(ratio.toFixed(2) + ' MSU/Li' + (isNaN(hours) ? '' : ' (' + hours + 'h)'),
                ratio >= target ? 'ptreSuccess' : ratio >= target * 0.75 ? 'ptreWarning' : 'ptreError',
                'MSU: ' + Math.round(rewards.msu).toLocaleString()
                + '<br>Lithium cost: ' + Math.round(cost).toLocaleString()
                + (isNaN(hours) ? '' : ' (' + hours + 'h of production: ' + prod.toLocaleString() + '/h)')
                + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : '')
                + (rewards.randomShips ? '<br>Random ships: not counted' : '')
                + '<br>Target: ' + target + ' MSU/Li (EasyPTRE settings)');
        }
        if (box.childElementCount > 0) {
            box.appendChild(createOrionDisableInfo());
        }
        title.classList.add('ptreOrionTitle');
        title.appendChild(box);
        boxAdded = true;
    });
    if (boxAdded) {
        initPTRETooltips('.ptreOrionBox');
    }
}

// Scanner sort options (Orion Helper feature), saved in config: also in EasyPTRE settings
const ptreOrionSortOptions = [
    {name: 'orionSortMsuLi', label: 'Sort by MSU/Li'},
    {name: 'orionSortMsu', label: 'Sort by MSU'},
    {name: 'orionDeliveryFirst', label: 'Delivery missions first'},
];

// Settings to save for a sort option: both sorts are exclusive, enabling one disables the other
function getOrionSortSettings(name, value) {
    const settings = {[name]: value};
    if (value && name === 'orionSortMsuLi') {
        settings.orionSortMsu = false;
    } else if (value && name === 'orionSortMsu') {
        settings.orionSortMsuLi = false;
    }
    return settings;
}

// Sort bar under the "Scanned anomalies" title: changes are applied at once on the displayed results
function addOrionScannerSortBar() {
    let bar = document.getElementById('ptreOrionScannerBar');
    if (!getConfig('enableOrionHelper')) {
        bar?.remove();
        return;
    }
    const title = document.getElementById('scannerResultTitle');
    if (!title) {
        return;
    }
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'ptreOrionScannerBar';
        bar.className = 'ptreOrionScannerBar';
        const logo = document.createElement('img');
        logo.src = imgPTREOK;
        logo.width = 14;
        logo.height = 14;
        bar.appendChild(logo);
        ptreOrionSortOptions.forEach(option => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.ptreOrionSort = option.name;
            input.addEventListener('change', () => {
                setConfigs(getOrionSortSettings(option.name, input.checked));
                updateOrionScannerSortBar();
                sortOrionScannerResults();
            });
            label.append(input, option.label);
            bar.appendChild(label);
        });
        bar.appendChild(createOrionDisableInfo());
        title.insertAdjacentElement('afterend', bar);
        initPTRETooltips('#ptreOrionScannerBar');
    }
    updateOrionScannerSortBar();
}

function updateOrionScannerSortBar() {
    document.querySelectorAll('#ptreOrionScannerBar input[data-ptre-orion-sort]').forEach(input => {
        input.checked = getConfig(input.dataset.ptreOrionSort);
    });
}

// Sorts the scanner results (DOM order only): delivery missions first, then MSU/Li or MSU (highest first)
// Game order is kept in data-ptre-orion-index to restore it when sort options are disabled
// Cards are moved only if the order changes: the page observer is triggered once, the next call changes nothing
function sortOrionScannerResults() {
    const holder = document.getElementById('scannerResultHolder');
    if (!holder) {
        return;
    }
    const cards = Array.from(holder.querySelectorAll(':scope > .scannerResultCard'));
    let nextIndex = cards.reduce((max, card) => card.dataset.ptreOrionIndex !== undefined ? Math.max(max, Number(card.dataset.ptreOrionIndex) + 1) : max, 0);
    cards.forEach(card => {
        if (card.dataset.ptreOrionIndex === undefined) {
            card.dataset.ptreOrionIndex = nextIndex++;
        }
    });
    const helper = getConfig('enableOrionHelper');
    const byRatio = helper && getConfig('orionSortMsuLi');
    const byMsu = helper && getConfig('orionSortMsu');
    const deliveryFirst = helper && getConfig('orionDeliveryFirst');
    // Mission type from its class (language independent)
    const isDelivery = card => card.querySelector('.scannerResultRow:not(.header) .scannerResultTypeIcon.delivery') !== null;
    const sortValue = card => {
        const value = parseFloat(byRatio ? card.dataset.ptreOrionRatio : card.dataset.ptreOrionMsuValue);
        return isNaN(value) ? -1 : value;
    };
    const sorted = cards.slice().sort((a, b) => {
        if (deliveryFirst && isDelivery(a) !== isDelivery(b)) {
            return isDelivery(a) ? -1 : 1;
        }
        if ((byRatio || byMsu) && sortValue(a) !== sortValue(b)) {
            return sortValue(b) - sortValue(a);
        }
        return Number(a.dataset.ptreOrionIndex) - Number(b.dataset.ptreOrionIndex);
    });
    if (sorted.every((card, i) => card === cards[i])) {
        return;
    }
    sorted.forEach(card => holder.appendChild(card));
    consoleDebug("[ORION] Scanner results sorted (MSU/Li: " + byRatio + " | MSU: " + byMsu + " | Delivery first: " + deliveryFirst + ")");
}

// Displays the Orion popup (top right corner), the anchor button is animated to show which anomaly it is about
function openPTREOrionPopUp(coords, html, anchor, pinned) {
    consoleDebug("[ORION] " + (pinned ? "Click" : "Hover") + " on anomaly " + coords);
    closePTREMenu();
    if (ptreOrionPopUpState) {
        ptreOrionPopUpState.cleanup();
    }

    const panel = document.createElement('div');
    panel.id = 'ptreOrionPopUp';
    panel.className = 'ptrePopup';
    // Anomaly content is HTML from PTRE, displayed as-is
    panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Orion Box</span>'
        + '<div id="btnCloseOrionPopUp" class="button btn_blue ptreHeaderBtn" title="Close">&#10005; Close</div></div>'
        + '<div class="ptrePopupBody">' + ptreSection('Anomaly [' + coords + ']', html) + '</div>'
        + '<div class="ptrePopupFooter ptreSmall">Hover an anomaly PTRE icon to preview its infos. Click it to pin this pop-up (or replace the pinned one).</div>';
    document.body.appendChild(panel);
    anchor.classList.add('ptreIconActive');

    const cleanupOrionBox = () => {
        panel.remove();
        anchor.classList.remove('ptreIconActive');
        document.removeEventListener('click', clickHandler);
        ptreOrionPopUpState = null;
    };
    const clickHandler = (event) => {
        if (!panel.contains(event.target) && event.target !== anchor) {
            cleanupOrionBox();
        }
    };
    document.addEventListener('click', clickHandler);
    document.getElementById('btnCloseOrionPopUp').addEventListener('click', cleanupOrionBox);
    ptreOrionPopUpState = {anchor: anchor, pinned: pinned, cleanup: cleanupOrionBox};
}
