// ****************************************
// IMPROVE VIEWS
// ****************************************

// Improve any pages except Empire page
function improvePageAny() {
    console.log("[EasyPTRE] Improving Any Page");

    // Setup Menu Button
    var ptreMenuName = ptreToolName;
    var lastAvailableVersion = GM_getValue(ptreLastAvailableVersion, -1);
    var updateClass = '';
    var ptreStoredTK = getConfig('teamKey');
    var configAlertActive = (lastAvailableVersion != -1 && isNewerVersion(lastAvailableVersion, GM_info.script.version)) || ptreStoredTK == '' || !isValidTeamKey(ptreStoredTK);
    if (configAlertActive) {
        ptreMenuName = "CLICK ME";
        updateClass = " ptreError";
    }
    // When alert is active, clicking the icon opens EasyPTRE settings instead of the PTRE website
    var iconLink = configAlertActive
        ? '<a id="ptreMenuIcon" href="#" target="_self">'
        : '<a id="ptreMenuIcon" href="https://ptre.chez.gg" target="blank_">';
    var aff_option = '<span class="menu_icon">' + iconLink + '<img id="ptreMenuImg" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a></span>';
    aff_option += '<a id="ptreMenuText" class="menubutton " href="#" accesskey="" target="_self"><span class="textlabel' + updateClass + '" id="ptreMenuName">' + ptreMenuName + '</span></a>';
    if (configAlertActive) {
        var badgeTitle = (ptreStoredTK == '')
            ? 'EasyPTRE: No Team Key set. Click to configure.'
            : 'EasyPTRE: Update available. Click to open settings.';
        aff_option += '<span id="ptreMissingTKBadge" title="' + badgeTitle + '">!</span>';
    }

    var tab = document.createElement("li");
    tab.innerHTML = aff_option;
    tab.id = 'optionPTRE';
    document.getElementById('menuTableTools').appendChild(tab);

    document.getElementById('ptreMenuText').addEventListener("click", function (event) {
        displayOverview();
    }, true);

    if (configAlertActive) {
        document.getElementById('ptreMenuIcon').addEventListener("click", function (event) {
            event.preventDefault();
            displaySettings();
        }, true);
        document.getElementById('ptreMissingTKBadge').addEventListener("click", function (event) {
            displaySettings();
        }, true);
    }

    // Add fixed button in top right corner
    var badge = document.createElement("div");
    badge.id = 'ptreTopRightMenuButton';
    badge.classList.add('button', 'btn_blue');
    badge.innerHTML = '&#9881; EasyPTRE';
    document.body.appendChild(badge);
    document.getElementById('ptreTopRightMenuButton').addEventListener("click", function (event) {
        displayOverview();
    });

    if (isAGREnabled() && !isOGLorOGIEnabled()) {
        if (document.getElementById('ago_panel_Player')) {
            let observer2 = new MutationObserver(updateLocalAGRList);
            var node2 = document.getElementById('ago_panel_Player');
            observer2.observe(node2, {
                attributes: true,
                childList: true, // observer les enfants directs
                subtree: true, // et les descendants aussi
                characterDataOldValue: true // transmettre les anciennes données au callback
            });
        }
        if (document.getElementById('ago_box_title')) {
            // Add PTRE link to AGR pinned player
            const pseudoAGR = document.getElementById('ago_box_title').innerHTML;
            updateLocalAGRList();
            const playerID = getAGRPlayerIDFromPseudo(pseudoAGR);
            if (playerID != 0) {
                document.getElementById('ago_box_title').innerHTML = pseudoAGR + ' [<a href="' + buildPTRELinkToPlayer(playerID) + '" target="_blank">PTRE</a>]';
            }
        }
    }
}

// Add PTRE buttons to messages page
function improvePageMessages() {
    console.log("[EasyPTRE] Improving Messages Page");
    if (!isOGLorOGIEnabled()) {
        if (getConfig('teamKey') != '') {
            // Update Message Page (spy report part)
            setTimeout(addPTREStuffsToMessagesPage, 1000);
            // Update AGR Spy Table
            if (isAGREnabled() && getConfig('improveAGRSpyTable')) {
                var nodeSpyTable = document.getElementById('messagescomponent');
                if (nodeSpyTable) {
                    let spyTableObserver = new MutationObserver(improveAGRSpyTable);
                    spyTableObserver.observe(nodeSpyTable, {
                        attributes: true,
                        childList: true, // observer les enfants directs
                        subtree: true, // et les descendants aussi
                    });
                } else {
                    consoleDebug("[SPY-TABLE] #messagescomponent not found. AGR Spy Table not improved.");
                }
            }
        }
    }
}

/*
    Called when Galaxy page is displayed
    - add PTRE TOOLBAR at the bottom of the page
    - setup the wait for the galaxy to be displayed
*/
function improvePageGalaxy() {
    console.log("[EasyPTRE] Improving Galaxy Page");
    const minerMode = getConfig('enableMinerMode');
    const galaxyPopupMode = getConfig('enableGalaxyPopup');
    const betaMode = getConfig('enableBetaMode');
    const ptreStoredTK = getConfig('teamKey');
    const detectedTools = getDetectedTools();

    // Enable Galaxy Pop-up for the entire galaxy browsing session
    if (!galaxyPopupMode || minerMode) {
        ptreDisplayGalaPopup = false;
    }

    // Write pending galaxy storage when leaving or hiding the page
    window.addEventListener('pagehide', flushGalaxyStorage);
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            flushGalaxyStorage();
        }
    });

    if (!minerMode) {
        // Add PTRE Toolbar (not if miner mode)
        // Counters (ptreGalaxyActivityCount, ptreGalaxyEventCount, ptreTrackedPlayerCount) are updated while browsing the galaxy
        const pushStatus = (id, sentByEasyPTRE) => sentByEasyPTRE
            ? '<span id="' + id + '" class="ptreSuccess" title="Sent by EasyPTRE">yes</span>'
            : '<span id="' + id + '" class="ptreWarning" title="Sent by OGL/OGI">no</span>';
        const legendItem = (className, label) => '<span class="ptreLegendItem"><img class="ptreLegendIcon ' + className + '" src="' + imgPTREOK + '">' + label + '</span>';

        var tempContent = '';
        if (ptreStoredTK == '') {
            tempContent += ptreMessageBlock('error', ptreMissingTKMessage);
        }
        tempContent += '<div class="ptreToolbarRow">';
        tempContent += '<span class="ptreToolbarTitle">EasyPTRE</span>';
        tempContent += '<span class="ptreSectionActions">'
            + ptreButton('ptreGalaxyPhalanxButton', '&#128101; FRIENDS & PHALANX')
            + ptreButton('ptreGalaxyGEEButton', '&#128225; GALAXY EVENTS')
            + ptreButton('ptreGalaxyFightEventsButton', '&#9876; FIGHT EVENTS') + '</span>';
        tempContent += '</div>';
        // Without Team Key, nothing is sent and there is no pop-up: no stats nor legend
        if (ptreStoredTK != '') {
            tempContent += '<div class="ptreToolbarRow">';
            tempContent += '<span>Activities: ' + pushStatus('ptreGalaxyActivityCount', ptrePushActivities === true)
                + ' | Galaxy Events: ' + pushStatus('ptreGalaxyEventCount', ptreSendGalaEvents === true);
            if (ptrePushActivities === true) {
                tempContent += '<span id="ptreTrackedPlayerBlock"> | Targets: <span id="ptreTrackedPlayerCount" class="ptreSuccess">?</span></span>';
            }
            tempContent += '</span>';
            if (ptreDisplayGalaPopup === true) {
                // Displayed on hover (desktop) or click (mobile)
                tempContent += '<span id="ptreLegendToggle" class="ptreLegendToggle"><span class="ptreToolbarTitle">&#9432; Pop-up legend</span>'
                    + '<span class="ptreLegendPopup">'
                    + legendItem('ptreLegend-hot', 'Hot target')
                    + legendItem('ptreLegend-event', 'Galaxy Event')
                    + legendItem('ptreLegend-dnp', 'Do Not Probe')
                    + legendItem('', 'Nothing') + '</span></span>';
            }
            tempContent += '</div>';
        }
        tempContent += '<div class="ptreToolbarFooter ptreSmall">Galaxy Popup: ' + galaxyPopupMode + ' | Beta Mode: ' + betaMode + ' | Miner Mode: ' + minerMode
            + ' | Detected tools: <span id="ptreDetectedTools">' + (detectedTools.length > 0 ? detectedTools.join(', ') : 'none') + '</span></div>';

        var tempDiv = document.createElement("div");
        tempDiv.innerHTML = tempContent;
        tempDiv.id = 'ptreGalaxyToolBar';
        const galaxyTables = document.getElementsByClassName("galaxyTable");
        if (galaxyTables.length > 0) {
            galaxyTables[0].appendChild(tempDiv);
        } else {
            consoleDebug("[GALAXY] .galaxyTable not found (vacation mode? V13 change?). Toolbar not attached.");
        }
        if (document.getElementById('ptreGalaxyPhalanxButton')) {
            document.getElementById('ptreGalaxyPhalanxButton').addEventListener("click", function (event) {
                getPhalanxInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyGEEButton')) {
            document.getElementById('ptreGalaxyGEEButton').addEventListener("click", function (event) {
                getGEEInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyFightEventsButton')) {
            document.getElementById('ptreGalaxyFightEventsButton').addEventListener("click", function (event) {
                getFightEventsFromXPD();
            });
        }
        if (document.getElementById('ptreLegendToggle')) {
            document.getElementById('ptreLegendToggle').addEventListener("click", function (event) {
                this.classList.toggle('ptreOpen');
            });
        }
    }

    // Toolbar is created first: its counters are updated while processing the galaxy
    if (ptreStoredTK == '') {
        consoleDebug("[GALAXY] No Team Key found: galaxy features disabled.");
    } else {
        // Prepare galaxy check and update
        waitForGalaxyToBeLoaded();
    }
}

// OGL / OGI detected: leave them the pushes and refresh the galaxy toolbar
function leaveGalaxyPushesToOGLorOGI() {
    consoleDebug("[GALAXY] OGL/OGI detected: leaving activities and galaxy events pushes to it");
    ptrePushActivities = false;
    ptreSendGalaEvents = false;
    ['ptreGalaxyActivityCount', 'ptreGalaxyEventCount'].forEach(function (id) {
        const elem = document.getElementById(id);
        if (elem) {
            elem.className = 'ptreWarning';
            elem.title = 'Sent by OGL/OGI';
            elem.textContent = 'no';
        }
    });
    document.getElementById('ptreTrackedPlayerBlock')?.remove();
    updateHtmlById('ptreDetectedTools', getDetectedTools().join(', '));
}

// Save lifeforms researchs
// Save JSON "API 2" from fleet page
function improvePageFleet() {
    console.log("[EasyPTRE] Improving Fleet Page");
    var currentTime = getIGCurrentTS();
    var lastRefresh = getConfig('lastTechnosRefresh');
    var nextAllowed = lastRefresh + ptreTechnosCheckTimeout;
    if (currentTime <= nextAllowed) {
        consoleDebug("[FLEET] Skipping techs refresh: cooldown active (last IG TS: " + lastRefresh + ", next allowed: " + nextAllowed + ", now: " + currentTime + ", " + (nextAllowed - currentTime) + " sec remaining)");
        return;
    }
    var spanElement = document.querySelector('.show_fleet_apikey');
    if (!spanElement) {
        //console.log("[EasyPTRE] [FLEET] Cant find .show_fleet_apikey element. Fleet page structure may have changed.");
        return;
    }
    consoleDebug("[FLEET] Found .show_fleet_apikey element");
    var tooltipContent = spanElement.getAttribute('data-tooltip-title');
    if (!tooltipContent) {
        //console.log("[EasyPTRE] [FLEET] .show_fleet_apikey has no data-tooltip-title attribute (empty or missing).");
        return;
    }
    //consoleDebug("[FLEET] data-tooltip-title length: " + tooltipContent.length);
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = tooltipContent;
    // New format: single input #FLEETAPI_JSON. Old format: 2 inputs, JSON in the second one.
    var jsonInput = tempDiv.querySelector('#FLEETAPI_JSON');
    if (!jsonInput) {
        var inputElements = tempDiv.querySelectorAll('input');
        consoleDebug("[FLEET] No #FLEETAPI_JSON input, falling back to last of " + inputElements.length + " input(s)");
        jsonInput = inputElements[inputElements.length - 1];
    }
    if (!jsonInput || !jsonInput.value) {
        console.log("[EasyPTRE] [FLEET] Cant find techs JSON input in tooltip. Tooltip HTML sample: " + tooltipContent.slice(0, 300));
        return;
    }
    var techJSON = jsonInput.value;
    try {
        var parsedTechs = JSON.parse(techJSON);
        if (!parsedTechs.researches || !parsedTechs.ships) {
            console.log("[EasyPTRE] [FLEET] Techs JSON missing expected keys (researches/ships).");
            return;
        }
    } catch (e) {
        console.log("[EasyPTRE] [FLEET] Invalid techs JSON: " + e);
        return;
    }
    consoleDebug("[FLEET] Techs JSON length: " + techJSON.length + " (sample: " + techJSON.slice(0, 120) + ")");
    GM_setValue(ptreTechnosJSON, techJSON);
    var tempMessage = 'Saving Lifeforms researches: <a href="https://ptre.chez.gg/?page=lifeforms_researchs" target="_blank">Display on PTRE</a>';
    displayPTREPopUpMessage(tempMessage, 'success');
    // Update last check TS (IG for cooldown, Unix companion for cross-context display on PTRE website)
    setConfigs({lastTechnosRefresh: currentTime, lastTechnosRefreshUnix: getCurrentUnixTS()});
    updateHtmlById("ptreLastTechnosRefreshField", getLastUpdateLabel(currentTime));
}

// Update Phalanx data
function improvePageFacilities() {
    console.log("[EasyPTRE] Improving Facilities Page");
    if (document.getElementById('technologies')) {
        const technologiesDiv = document.getElementById('technologies');
        if (technologiesDiv.querySelector('li.sensorPhalanx')) {
            const sensorPhalanxLi = technologiesDiv.querySelector('li.sensorPhalanx');
            const levelSpan = sensorPhalanxLi.querySelector('span.level');
            var phalanxLevel = levelSpan.getAttribute('data-value');
            var coords = document.getElementsByName('ogame-planet-coordinates')[0].content;
            var moonID = document.getElementsByName('ogame-planet-id')[0].content;
            consoleDebug("[PHALANX] " + coords + ': Found Phalanx level '+phalanxLevel);
            refreshPhalanxStorage(moonID, coords, phalanxLevel);
        }
    } else {
        consoleDebug("[PHALANX] Cant find technologies element");
    }
}

// Parse Buddies page
function improvePageBuddies() {
    console.log("[EasyPTRE] [BUDDIES] Improving Buddies Page");
    const currentTime = getIGCurrentTS();
    const playerLinks = document.querySelectorAll('a[data-playerid]');
    const playerIds = Array.from(playerLinks).map(link => link.getAttribute('data-playerid'));
    consoleDebug("[BUDDIES] " + playerIds);
    const dataJSON = JSON.stringify(playerIds);
    GM_setValue(ptreBuddiesList, dataJSON);
    setConfig('buddiesListLastRefresh', currentTime);
    displayPTREPopUpMessage('Saving buddies list (for Friends & Phalanx)', 'success');
}

// Orion page: add a PTRE button next to each anomaly coords (scanner results and missions tabs)
function improvePageOrion() {
    console.log("[EasyPTRE] [ORION] Improving Orion Page");
    const orionInfos = {};
    const pendingCoords = new Set();
    let debounceTimer = null;

    // Anomaly coords links: first galaxy link of each scanner result, and mission target coords
    const getOrionLinks = () => {
        const links = [];
        document.querySelectorAll('.scannerResultRow').forEach(row => {
            const link = row.querySelector('a[href*="component=galaxy"]');
            if (link) {
                links.push(link);
            }
        });
        // Missions tab: only the target cell (the one with the mission name), not our origin coords
        document.querySelectorAll('.anomalyMission .routeLabelCell').forEach(cell => {
            const link = cell.querySelector('a.nodeCoords');
            if (link && cell.querySelector('.missionNameCompact')) {
                links.push(link);
            }
        });
        return links;
    };

    const addOrionButtons = () => {
        getOrionLinks().forEach(link => {
            const coords = link.dataset.ptreOrion;
            if (!coords || !orionInfos[coords] || link.dataset.ptreOrionButton) {
                return;
            }
            const btn = document.createElement('img');
            btn.className = 'ptreOrionButton ptreIconAnim';
            btn.title = 'EasyPTRE: anomaly infos';
            btn.src = imgPTREOK;
            btn.width = 16;
            btn.height = 16;
            // Hover shows a preview, click pins the popup until closed
            btn.addEventListener('mouseenter', function () {
                if (!ptreOrionPopUpState || !ptreOrionPopUpState.pinned) {
                    openPTREOrionPopUp(coords, orionInfos[coords], btn, false);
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
                    openPTREOrionPopUp(coords, orionInfos[coords], btn, true);
                }
            });
            // Scanner coords cell is too narrow: use the lithium cost cell of the row instead
            const row = link.closest('.scannerResultRow');
            if (row) {
                const lithiumIcon = row.querySelector('lithium-icon');
                if (!lithiumIcon) {
                    return;
                }
                lithiumIcon.closest('.cell').appendChild(btn);
            } else {
                link.after(btn);
            }
            link.dataset.ptreOrionButton = '1';
        });
    };

    const processRows = () => {
        improveOrionScannerResults();
        const coordsToFetch = [];
        getOrionLinks().forEach(link => {
            if (link.dataset.ptreOrion) {
                return;
            }
            const params = new URL(link.href, location.origin).searchParams;
            let galaxy = parseInt(params.get('galaxy'));
            let system = parseInt(params.get('system'));
            let position = parseInt(params.get('position'));
            // Missions tab links have no position in href, only in text ("9:144:9")
            if (!position) {
                const match = link.textContent.match(/(\d+):(\d+):(\d+)/);
                if (match) {
                    galaxy = parseInt(match[1]);
                    system = parseInt(match[2]);
                    position = parseInt(match[3]);
                }
            }
            if (!galaxy || !system || !position) {
                return;
            }
            const coords = galaxy + ':' + system + ':' + position;
            link.dataset.ptreOrion = coords;
            if (!orionInfos[coords] && !pendingCoords.has(coords)) {
                pendingCoords.add(coords);
                coordsToFetch.push({galaxy: galaxy, system: system, position: position});
            }
        });
        addOrionButtons();
        if (coordsToFetch.length > 0) {
            consoleDebug("[ORION] Fetching infos for " + coordsToFetch.length + " anomalies");
            getOrionInfos(coordsToFetch, function (anomalies) {
                coordsToFetch.forEach(c => pendingCoords.delete(c.galaxy + ':' + c.system + ':' + c.position));
                Object.assign(orionInfos, anomalies);
                addOrionButtons();
            });
        }
    };

    processRows();

    // Scan button and tab switches refresh content without page reload
    const observerRoot = document.getElementById('orion') || document.getElementById('middle') || document.body;
    const observer = new MutationObserver(() => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(processRows, 300);
    });
    observer.observe(observerRoot, {childList: true, subtree: true});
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
    document.querySelectorAll('.scannerResultCard').forEach(card => {
        const title = card.querySelector('.scannerResultTitle');
        if (!title) {
            return;
        }
        const cost = getOrionLithiumCost(card);
        const rewards = getOrionRewards(card);
        const ratio = cost > 0 && rewards.msu > 0 ? rewards.msu / cost : NaN;
        // Nothing changed: no DOM update (would trigger the page observer again)
        const key = [ratio, rewards.lithium, rewards.hasLithium, rewards.hasPremium, target].join('|');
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
            badge.textContent = ratio.toFixed(2) + ' MSU/Li';
            badge.setAttribute('data-tooltip-title', 'MSU: ' + Math.round(rewards.msu).toLocaleString()
                + '<br>Lithium cost: ' + Math.round(cost).toLocaleString()
                + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : '')
                + '<br>Target: ' + target + ' MSU/Li (EasyPTRE settings)');
            box.appendChild(badge);
            // OGame tooltip (handled by the game)
            const info = document.createElement('span');
            info.className = 'tooltip ptreToolbarTitle';
            info.setAttribute('data-tooltip-title', 'EasyPTRE: MSU/Li badge can be disabled<br>in EasyPTRE settings (MSU/Li target: 0).');
            info.innerHTML = '&#9432;';
            box.appendChild(info);
        }
        title.classList.add('ptreOrionTitle');
        title.appendChild(box);
    });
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

// This function adds PTRE send SR button to AGR Spy Table
function improveAGRSpyTable(mutationList, observer) {
    if (document.getElementById('agoSpyReportOverview')) {
        // Stop observer
        observer.disconnect();
        var TKey = getConfig('teamKey');
        if (TKey != '') {
            console.log("[EasyPTRE] [SPY-TABLE] Updating AGR Spy Table");
            var table = document.getElementsByClassName("ago_reports")[0];
            for (var i = 0, row; row = table.rows[i]; i++) {
                var nbCol = row.cells.length;
                if (row.cells[0].tagName == "TD") {
                    var rowCurrent = table.getElementsByTagName("tr")[i];
                    // AGR row ID format: "m_<messageID>"
                    var messageID = rowCurrent.id.slice(2);
                    // Find API Key in page
                    var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                    if (rawMessageData) {
                        var apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                        var tdAGRButtons = rowCurrent.getElementsByTagName("td")[nbCol-1];
                        tdAGRButtons.style.width = "110px";
                        // Create PTRE button
                        var PTREbutton = document.createElement('a');
                        PTREbutton.style.cursor = 'pointer';
                        PTREbutton.className = "spyTableIcon icon_galaxy mouseSwitch";
                        PTREbutton.id = "sendSRFromAGRTable-" + apiKeyRE;
                        PTREbutton.setAttribute('apikey', apiKeyRE);
                        PTREbutton.innerHTML = "P";
                        tdAGRButtons.append(PTREbutton);
                        // Add event to button
                        document.getElementById('sendSRFromAGRTable-' + apiKeyRE).addEventListener("click", function (event) {
                            const srKey = this.getAttribute("apikey");
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: srKey}})
                                .then(function(reponse) {
                                    if (reponse.code == 1) {
                                        document.getElementById('sendSRFromAGRTable-'+srKey).remove();
                                    } else {
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        console.log("[EasyPTRE] [SPY-TABLE] Error. Cant find spy report data for message " + messageID);
                    }
                }
            }
        } else {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
    }
}

// Add PTRE button to spy reports
function addPTREStuffsToMessagesPage() {

    // Add PTRE button to messages
    var TKey = getConfig('teamKey');
    if (TKey != '') {
        if (document.getElementsByClassName('messagesHolder')[0]) {
            var maxCounterSpyTsSeen = getConfig('maxCounterSpyTsSeen');
            var maxCounterSpyTsSeenNow = 0;
            var tabActiPos = [];
            var messages = document.getElementsByClassName('msgWithFilter');
            Array.prototype.forEach.call(messages, function(current_message) {
                var apiKeyRE = "";

                var messageID = current_message.getAttributeNode("data-msg-id").value;
                var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                if (rawMessageData) {
                    // Obtenir la valeur de data-raw-hashcode
                    apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                    if (currentPlayerID !== rawMessageData.getAttribute('data-raw-targetplayerid')) {
                        // This is a Spy Report
                        var spanBtnPTRE = document.createElement("span"); // Create new div
                        spanBtnPTRE.innerHTML = '<a class="tooltip" target="ptre" title="Send to PTRE"><img id="sendRE-' + apiKeyRE + '" apikey="' + apiKeyRE + '" style="cursor:pointer;" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a>';
                        spanBtnPTRE.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE);
                        document.getElementById('sendRE-' + apiKeyRE).addEventListener("click", function (event) {
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: apiKeyRE}})
                                .then(function(reponse) {
                                    consoleDebug('[PUSH] [FROM PTRE] ' + reponse.message_verbose);
                                    if (reponse.code == 1) {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREOK;
                                    } else {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        var planet_acti;
                        var jsonLune;
                        const message_ts = Number(rawMessageData.dataset.rawTimestamp);
                        const spy_message_ts = message_ts * 1000;
                        var alreadySentLabel = "";

                        if (message_ts > maxCounterSpyTsSeen) {
                            if (message_ts > maxCounterSpyTsSeenNow) {
                                maxCounterSpyTsSeenNow = message_ts;
                            }
                            // Get Spy coords
                            var temp = current_message.getElementsByClassName("msgTitle")[0].innerHTML;
                            const regex = /\[(\d+):(\d+):(\d+)\]/;
                            var coords;
                            coords = temp.match(regex);
                            // Set both position as active
                            // TODO: [LOW] find a way to find out if planet or moon in text :(
                            planet_acti = "*";
                            jsonLune = {activity:"*"};
                            // Find Player ID
                            const tmpHTML = document.createElement('div');
                            tmpHTML.insertAdjacentHTML("afterbegin", current_message.querySelector("span.player").dataset.tooltipTitle);
                            const playerID = tmpHTML.querySelector("[data-playerId]").dataset.playerid;

                            // Send counter-spy messages
                            var jsonActiPos = {
                                messageID : messageID,
                                player_id : playerID,
                                teamkey : TKey,
                                coords : coords[1]+':'+coords[2]+':'+coords[3],
                                galaxy : coords[1],
                                system : coords[2],
                                position : coords[3],
                                main : false,
                                activity : planet_acti,
                                moon : jsonLune,
                                spy_message_ts: spy_message_ts
                            };
                            tabActiPos.push(jsonActiPos);
                        } else {
                            alreadySentLabel = " already";
                        }

                        // Add button
                        var spanBtnPTRE2 = document.createElement("span"); // Create new div
                        spanBtnPTRE2.innerHTML = '<a class="tooltip" target="ptre" title="Counter Spy' + alreadySentLabel + ' sent to PTRE"><img style="cursor:pointer;" class="mouseSwitch" src="' + imgPTREOK + '" height="26" width="26"></a>';
                        spanBtnPTRE2.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE2);
                    }
                }
            });

            if (tabActiPos.length > 0){
                // Build JSON
                const jsonSystemObj = {};
                tabActiPos.forEach(function(jsonPos) {
                    jsonSystemObj[jsonPos.coords+'-'+jsonPos.messageID] = jsonPos;
                });

                // Sent to PTRE
                ptreRequest(urlPTREPushActivity, {body: jsonSystemObj})
                    .then(function(reponseDecode) {
                        // PTRE answered: save new max TS to not re-send same counter spy messages
                        // (on network failure, it is not saved so messages will be pushed again next time)
                        setConfig('maxCounterSpyTsSeen', maxCounterSpyTsSeenNow);
                        displayPTREPopUpMessage(reponseDecode.message, reponseDecode.code == 1 ? 'success' : 'error');
                        if (reponseDecode.code != 1) {
                            addToLogs('[C-SPY] ' + reponseDecode.message);
                        }
                    })
                    .catch(function(error) {
                        displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                    });
                console.log('[EasyPTRE] [PUSH] Pushing counter spy messages');
            }
        }
    }
}

// Called when user clicks on the PTRE icon in galaxy view
function openPTREGalaxyActions(galaxy, system, pos, playerId, playerName) {
    consoleDebug("[POP-UP] Click on pos " + galaxy + ":" + system + ":" + pos);
    const currentTime = getIGCurrentTS();

    // Close PTRE menu
    closePTREMenu();

    // Clean previous Galaxy box
    if (window.ptreGalaxyCleanup) {
        window.ptreGalaxyCleanup();
    }

    const button = document.getElementById('ptreActionPos-' + galaxy + ":" + system + ":" + pos);
    if (button) {
        var dnpButtonLabel = "DNP";
        var targetComment = "";

        // If it our player
        if (playerId == Number(currentPlayerID)) {
            targetComment+= '<span class="ptreSuccess">This is you, but you already know that, right?</span><br>';
        }

        // Lookup in galaxy events
        const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
        if (galaEventsList.includes(galaxy+":"+system+":"+pos)) {
            targetComment+= '<span class="ptreWarning">This position has changed recently!</span><br>';
        }

        // Get players to highlight
        const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
        if (highlightedPlayersList[playerId]) {
            if (highlightedPlayersList[playerId]["status"] == "dnp") {
                const duration = round((highlightedPlayersList[playerId]["ts"] - currentTime) / 60);
                targetComment+= '<span class="ptreError">Do Not Probe ' + playerName + ' for ' + duration + ' min</span><br>';
                dnpButtonLabel = "DNP (+)";
            } else if (highlightedPlayersList[playerId]["status"] == "hot") {
                targetComment+= '<span class="ptreSuccess">' + playerName + ' Recently spied and shared to PTRE</span><br>';
            }
        }

        // Create panel
        const posKey = galaxy + ':' + system + ':' + pos;
        var body = ptreSection('Informations', '<div id="ptreGalaxyActionsContent">[' + posKey + '] - <b>' + playerName + '</b> - <a href="' + buildPTRELinkToPlayer(playerId) + '" target="_blank">PTRE Profile</a> - <a href="' + buildPTRELinkToAdvancedActivityTable(playerId) + '" target="_blank">Activity Table</a>'
            + (targetComment != '' ? '<br><br>' + targetComment : '') + '</div>');
        body += ptreSection('New Galaxy Events', '<div id="ptreGalaxyPosEvent-' + posKey + '"></div>');
        if (playerId > 0) {
            body += ptreSection('Actions', '<div class="ptreSectionActions">'
                + ptreButton('btnGetPlayerInfos2' + playerId, 'FLEET')
                + ptreButton('btnManageList', 'ADD TO LIST')
                + ptreButton('synctTargetsWithPTREViaGalaxy', 'SYNC TARGETS')
                + ptreButton('btnDNP', dnpButtonLabel) + '</div>');
            body += ptreSection('Shared notes (shared with PTRE Team)',
                '<div id="ptreGalaxyPlayerNoteStatus-' + playerId + '" class="ptreSmall"></div>'
                + '<textarea name="note" class="ptreNoteTextarea" id="ptreGalaxyPlayerNote-' + playerId + '" rows="4"></textarea>',
                ptreButton('savePlayerNote', 'SAVE NOTE'));
            body += ptreSection('Points and Ranks, last days', '<div id="ptreGalaxyPlayerRanksPopUp"><div id="ptreGalaxyPlayerRanksPlaceholder-' + playerId + '" class="ptreSmall">Highscores will be loaded after a 2 secs delay...</div></div>');
        } else {
            body += ptreSection('Deep space', 'Nothing here...');
        }
        const panel = document.createElement('div');
        panel.id = 'ptreGalaxyPopUp';
        panel.className = 'ptrePopup';
        panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Galaxy Box</span>'
            + '<div id="btnCloseGalaxyActions" class="button btn_blue ptreHeaderBtn" title="Close">&#10005; Close</div></div>'
            + '<div class="ptrePopupBody">' + body + '</div>';

        // Position panel next to button
        const planetList = document.getElementById('planetList');
        const rect = planetList.getBoundingClientRect();
        panel.style.top = (window.scrollY + rect.top) + 'px';
        panel.style.left = (window.scrollX + rect.left) + 'px';
        document.body.appendChild(panel);
        // Keep the pop-up inside the window
        const overflow = panel.getBoundingClientRect().right - (window.innerWidth - 10);
        if (overflow > 0) {
            panel.style.left = Math.max(window.scrollX + 10, window.scrollX + rect.left - overflow) + 'px';
        }

        // Close if we click outside the Div
        const cleanupGalaxyBox = () => {
            if (panel && panel.parentNode) {
                panel.parentNode.removeChild(panel);
            }
            document.removeEventListener('click', clickHandler);
        };
        const clickHandler = (event) => {
            if (!panel.contains(event.target) && event.target !== button) {
                cleanupGalaxyBox();
            }
        };
        document.addEventListener('click', clickHandler);
        window.ptreGalaxyCleanup = cleanupGalaxyBox;
        // Close button
        const closeBtn = document.getElementById('btnCloseGalaxyActions');
        if (closeBtn) {
            closeBtn.addEventListener("click", cleanupGalaxyBox);
        }

        if (playerId > 0) {
            // Target sync button
            if (document.getElementById('synctTargetsWithPTREViaGalaxy')) {
                document.getElementById('synctTargetsWithPTREViaGalaxy').addEventListener("click", function (event) {
                    syncTargets("manual");
                });
            }
            // Target list button
            const btnManageList = document.getElementById('btnManageList');
            if (btnManageList) {
                if (isPlayerInTheList(playerId, 'PTRE')) {
                    btnManageList.innerHTML = "REMOVE FROM LIST";
                    btnManageList.addEventListener("click", function (event) {
                        var retSupp = deletePlayerFromList(playerId, 'PTRE');
                        displayPTREPopUpMessage(retSupp);
                        btnManageList.style.display = 'none';
                    });
                } else {
                    btnManageList.addEventListener("click", function (event) {
                        var retAdd = addPlayerToList(playerId, playerName, 'PTRE');
                        displayPTREPopUpMessage(retAdd[1]);
                        btnManageList.style.display = 'none';
                    });
                }
            }
            // DNP button
            if (document.getElementById('btnDNP')) {
                document.getElementById('btnDNP').addEventListener("click", function (event) {
                    consoleDebug("[DNP] Adding " + playerId + " to DNP list");
                    // Push data to PTRE
                    ptreRequest(urlPTREIngameAction, {params: {team_key: getConfig('teamKey')}, body: {"0": {type: "dnp", id: playerId, val: 0, name: playerName}}})
                        .then(function(reponseDecode) {
                            displayPTREPopUpMessage(reponseDecode.message, reponseDecode.updated > 0 ? 'success' : 'warning');
                            if (reponseDecode.updated > 0) {
                                // Update button color
                                button.style.border = ptreBorderStyleDnpList;
                                // Add player to local list (this will be rewritten by the real update after)
                                const temp = GM_getValue(ptreHighlightedPlayers, {});
                                const ts_tmp = currentTime + 2*60*60;
                                temp[String(playerId)] = {name: playerName, status: "dnp", ts: ts_tmp};
                                GM_setValue(ptreHighlightedPlayers, temp);
                                // Enable Live
                                updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, -1);
                                consoleDebug("[DNP] Added player "+playerName+" to DNP ("+ts_tmp+")");
                            } else {
                                addToLogs('[DNP] ' + reponseDecode.message);
                            }
                        })
                        .catch(function(error) {
                            displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                        });
                });
            }
            // Note button
            if (document.getElementById('savePlayerNote')) {
                document.getElementById('savePlayerNote').addEventListener("click", function (event) {
                    pushPlayerNote(playerId);
                });
            }
            // Fleet button
            if (document.getElementById('btnGetPlayerInfos2'+playerId)) {
                document.getElementById('btnGetPlayerInfos2'+playerId).addEventListener("click", function (event) {
                    getPlayerInfos(playerId, playerName);
                });
            }
            // Get ranks call
            // Set a delay, so we dont fetch data if player closes the box too fast
            // Once function is run, it will check if Pop-up is still waiting
            setTimeout(function() {updateGalaxyBoxWithPlayerRanks(playerId)}, 2000);
        }
        // We still want event for empty positions
        setTimeout(function() {updateGalaxyBoxWithEventsAndPlayerNote(playerId, galaxy, system, pos)}, 200);
    }
}

