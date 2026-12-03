// ****************************************
// ORION (page=ingame&component=orion)
// Tabs are loaded with AJAX (orion.fetchTabContent): improvePageOrion() (03-improve-view.js)
// calls improveOrionActiveTab() on each content change, every tab function must be idempotent
// ****************************************

// PTRE infos of anomalies, shared by all tabs for the page lifetime: {"g:s:p": html}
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
    return !nodes.length || !nodes.every(node => node.nodeType === Node.ELEMENT_NODE && node.matches('.ptreOrionButton, .ptreOrionBox'));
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
        link.after(btn);
        return true;
    });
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

// Scanner tab: MSU/Li badges, and PTRE button on the first galaxy link of each result
function improvePageOrionScanner() {
    improveOrionScannerResults();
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

// Hover shows a preview, click pins the popup until closed
function createOrionInfosButton(coords) {
    const btn = document.createElement('img');
    btn.className = 'ptreOrionButton ptreIconAnim';
    btn.title = 'EasyPTRE: anomaly infos';
    btn.src = imgPTREOK;
    btn.width = 16;
    btn.height = 16;
    btn.addEventListener('mouseenter', function () {
        if (!ptreOrionPopUpState || !ptreOrionPopUpState.pinned) {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords], btn, false);
        }
    });
    btn.addEventListener('mouseleave', function () {
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === btn && !ptreOrionPopUpState.pinned) {
            ptreOrionPopUpState.cleanup();
        }
    });
    btn.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === btn) {
            ptreOrionPopUpState.pinned = true;
        } else {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords], btn, true);
        }
    });
    return btn;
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

function getOrionRewards(card) {
    const rewards = {msu: 0, lithium: 0, hasLithium: false, hasPremium: false};
    card.querySelectorAll('.rewardLine').forEach(line => {
        const amount = parseOrionNumber(line.querySelector('.rewardAmount')?.textContent);
        if (line.querySelector('shopitem-icon.mysteryItem')) {
            rewards.hasPremium = true;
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

// Scanner results: MSU per Lithium badge, Lithium / Premium item missions highlighted (target 0 = disabled)
function improveOrionScannerResults() {
    const target = getConfig('orionMsuTarget');
    if (!(target > 0)) {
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
        // Nothing changed: no DOM update (would trigger the page observer again)
        const key = [ratio, hours, rewards.lithium, rewards.hasLithium, rewards.hasPremium, target].join('|');
        const previousBox = title.querySelector('.ptreOrionBox');
        if (previousBox && card.dataset.ptreOrionMsu === key) {
            return;
        }
        card.dataset.ptreOrionMsu = key;
        previousBox?.remove();
        card.classList.toggle('ptreOrionHighlight', rewards.hasLithium || rewards.hasPremium);

        const box = document.createElement('span');
        box.className = 'ptreOrionBox';
        const addTag = (text) => {
            const tag = document.createElement('span');
            tag.className = 'ptreOrionTag';
            tag.textContent = text;
            box.appendChild(tag);
        };
        if (rewards.hasPremium) {
            addTag('Premium item');
        }
        if (rewards.hasLithium) {
            addTag('Lithium');
        }
        if (!isNaN(ratio)) {
            const badge = document.createElement('span');
            badge.className = 'tooltip ptreOrionMsuBadge ' + (ratio >= target ? 'ptreSuccess' : ratio >= target * 0.75 ? 'ptreWarning' : 'ptreError');
            badge.textContent = ratio.toFixed(2) + ' MSU/Li' + (isNaN(hours) ? '' : ' (' + hours + 'h)');
            badge.title = 'MSU: ' + Math.round(rewards.msu).toLocaleString()
                + '<br>Lithium cost: ' + Math.round(cost).toLocaleString()
                + (isNaN(hours) ? '' : ' (' + hours + 'h of production: ' + prod.toLocaleString() + '/h)')
                + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : '')
                + '<br>Target: ' + target + ' MSU/Li (EasyPTRE settings)';
            box.appendChild(badge);
            const info = document.createElement('span');
            info.className = 'tooltip ptreToolbarTitle';
            info.title = 'EasyPTRE: MSU/Li badge can be disabled<br>in EasyPTRE settings (MSU/Li target: 0).';
            info.innerHTML = '&#9432;';
            box.appendChild(info);
        }
        title.classList.add('ptreOrionTitle');
        title.appendChild(box);
        boxAdded = true;
    });
    if (boxAdded) {
        initPTRETooltips('.ptreOrionBox');
    }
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
